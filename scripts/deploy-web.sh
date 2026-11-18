#!/usr/bin/env bash
# Upload dist to the website bucket and invalidate CloudFront.
# Usage: WEBSITE_BUCKET=bharosa-mc-website-staging WEBSITE_DISTRIBUTION_ID=E123 scripts/deploy-web.sh
# Cache (CLAUDE.md §10): hashed assets 1 year immutable, HTML and everything else 5 minutes.
set -euo pipefail

: "${WEBSITE_BUCKET:?set WEBSITE_BUCKET}"
: "${WEBSITE_DISTRIBUTION_ID:?set WEBSITE_DISTRIBUTION_ID}"
DIST="${DIST:-dist}"
REGION="${AWS_REGION:-ap-south-1}"

[ -f "$DIST/index.html" ] || { echo "No build at $DIST — run pnpm build" >&2; exit 1; }

# 1. Hashed assets first, so new HTML never references a file that is not there yet.
aws s3 sync "$DIST/_astro" "s3://$WEBSITE_BUCKET/_astro" \
  --region "$REGION" \
  --cache-control "public, max-age=31536000, immutable"

# 2. Everything else (HTML, sitemap, robots, favicons), short cache; remove files no longer built.
#    The ETags (MD5) of the HTML already live are kept first, so IndexNow (step 5) can submit only real changes.
BEFORE="$(mktemp)"
if [ -n "${INDEXNOW_HOST:-}" ]; then
  aws s3api list-objects-v2 --bucket "$WEBSITE_BUCKET" --region "$REGION" \
    --query "Contents[?ends_with(Key, '.html')].[Key, ETag]" --output text > "$BEFORE" || : > "$BEFORE"
fi
aws s3 sync "$DIST" "s3://$WEBSITE_BUCKET" \
  --region "$REGION" \
  --exclude "_astro/*" \
  --cache-control "public, max-age=300" \
  --delete

# 3. Remove stale hashed assets only after the new HTML is live.
aws s3 sync "$DIST/_astro" "s3://$WEBSITE_BUCKET/_astro" --region "$REGION" --delete \
  --cache-control "public, max-age=31536000, immutable"

aws cloudfront create-invalidation --distribution-id "$WEBSITE_DISTRIBUTION_ID" --paths "/*" >/dev/null
echo "Deployed $DIST to s3://$WEBSITE_BUCKET and invalidated $WEBSITE_DISTRIBUTION_ID"

# 5. IndexNow: tell Bing and other IndexNow engines which pages changed or were removed (scripts/indexnow.mjs).
#    On only when INDEXNOW_HOST is set (production). Never fails the deploy.
if [ -n "${INDEXNOW_HOST:-}" ]; then
  node scripts/indexnow.mjs "$BEFORE" "$DIST" "$INDEXNOW_HOST" || true
fi
rm -f "$BEFORE"
