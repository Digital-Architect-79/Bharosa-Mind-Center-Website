# Content in Sanity

Site content (services, doctors, articles, FAQs, branches and videos) is edited in Sanity Studio and pulled in when
the site is built. The site itself stays static: no Sanity code, request or image URL reaches the browser, so the
CSP and rule 1 are unchanged.

- Sanity project `p5wugvm9`, dataset `production`.
- Studio code: `studio/`, a separate app with its own `package.json` and lockfile. It is not part of the site bundle.

## How it fits together

| Piece | Where | What it does |
|---|---|---|
| Studio schemas | `studio/schemaTypes/` | One document type per collection. Field names match `src/content.config.ts`. |
| Build loader | `src/lib/sanity-loader.ts` | Fetches published documents, downloads images into `.astro/sanity/assets/`, renders Markdown bodies. |
| Switch | `CONTENT_SOURCE` | `sanity` loads from Sanity. Unset loads the Markdown in `src/content/`. CI sets `sanity`. |
| Medical review gate | `scripts/check-placeholders.mjs` | With `CONTENT_SOURCE=sanity` it reads the review state the loader wrote to `.astro/sanity/review-*.json`. |
| Import | `studio/scripts/import-markdown.ts` | Copies `src/content/` into the dataset. Safe to re-run: it replaces documents, it does not duplicate them. |
| News and "What's new" | Studio: "News", "What's new (home)" | Network news (`updates`) and the home carousel (`highlights`) are in Sanity like the rest since 2026-12-01 (`docs/updates.md`). |

Every document still goes through the same collection schema as before. A Sanity document that breaks the schema
(for example a cover with no alt text) fails the build, so nothing broken gets published.

Bodies stay Markdown, in a "Body (Markdown)" field, so pages render exactly as they did from `.md` files. When the
loader was added, both builds gave the same HTML on all 51 pages, apart from hashed asset filenames.

## Editing

1. Open the Studio (`pnpm --dir studio dev` → http://localhost:3333, or the hosted Studio once it is deployed with
   `pnpm --dir studio deploy`).
2. Edit and **Publish**. Drafts are never built for the live site.
   - To preview unpublished drafts on your own machine (for example text waiting for medical review), build with
     `CONTENT_SOURCE=sanity SANITY_PERSPECTIVE=drafts SANITY_READ_TOKEN=<a read token> pnpm build`, then
     `pnpm preview`. The build refuses this in CI, so a deploy never carries drafts.
3. Publishing triggers a rebuild of the live site (see "Rebuild on publish" below), live within a few minutes.

Rules 3, 4, 6 and 7 apply in the Studio exactly as they do in Markdown:

- **Medical text** (services, FAQs, articles, video captions) changes only with Dr. A. Uday Kiran's approval. Set
  "Medical review" to Approved, and fill "Reviewed on", only after that sign-off.
- **Photos:** real, consented photos only, each with alt text.
- **Open facts stay in `[square brackets]`.** Never fill them with guesses.
- **No** testimonials, ratings, "best/leading" claims or outcome promises.

Sanity keeps each document's history (the clock icon), so an edit can be rolled back.

## Blog and search (SEO)

The Studio sidebar opens on **Blog**: all articles, those awaiting medical review, hidden ones (draft flag on),
those missing a focus keyword, and articles by category.

Each article has an **SEO** tab:

- **Focus keyword**: the phrase a patient would type into Google. One per article; the panel warns if another
  article already uses it.
- **Related keywords** (up to 5), **SEO title** (≤ 60 characters; " · Bharosa Mind Center" is added) and
  **Meta description** (120–160). Empty title or description fall back to the article title and excerpt.
- A live **SEO score** (0–100) with a Google result preview and a checklist: keyword in title, description, URL,
  opening and a subheading; keyword density; length; subheadings; internal links; key points; references;
  medical review; and NMC words ("best", "top", "cure", "guaranteed" …). Aim for 80+, but accurate medical text
  comes first: never change medical meaning to raise the score (rule 6).

**Last updated** (Main tab) is for real revisions only. It shows on the article, sets `dateModified` and the
sitemap `<lastmod>`, which is what makes Google re-crawl the page.

What the site outputs per article: self-referencing canonical, robots `max-image-preview:large`, Open Graph
`article` tags, Twitter card, share image from a photo cover (1200 px JPEG; SVG covers have none), and
MedicalWebPage + Article JSON-LD with keywords, word count and image. `pnpm build` fails on a missing or
non-self canonical, duplicate titles or descriptions, broken links, orphans, or a sitemap that disagrees with
`noindex`.

### Redirects

Changing the **Page address** of a published article, service or doctor and publishing creates a **Redirect**
from the old URL to the new one automatically (sidebar → Redirect). Redirects that pointed at the old URL are
moved to the new one, so there are no chains; moving a page back removes the reverse redirect.

Add a redirect by hand for any other moved or deleted page: Old address `/blog/old-name/`, New address
`/blog/new-name/`. Do not delete automatic redirects: the old URL would become a 404 in Search Console.

The site is static, so each redirect is a small page at the old URL with an instant refresh and a canonical to the
new URL, which Google treats as a permanent redirect. `pnpm build` fails if a redirect's target does not exist,
points to another redirect, or if a page links to a redirect instead of the final page.

### Instant indexing (IndexNow)

After every production deploy, `scripts/indexnow.mjs` sends the pages whose HTML changed (and removed pages) to
IndexNow: Bing, Yandex, Seznam and Naver re-crawl them within minutes, and ChatGPT search reads Bing's index.
Google does not use IndexNow; it reads the sitemap `<lastmod>`. The key file in `public/` (32 hex characters
`.txt`) is public by design and is not a secret. Do not delete or rename it. Bing Webmaster Tools → import the
site from Search Console to see the submissions.

### Search Console (once, by the owner)

1. Sitemaps → submit `sitemap-index.xml` and `blog/rss.xml` (the feed tells Google about new articles fast).
2. After publishing a new article: URL Inspection → paste its URL → Request indexing.
3. Check Pages → "Why pages aren't indexed" monthly. "Crawled, currently not indexed" on a new article usually
   clears in days; on an old one, improve the article (score, links to it from service pages).

## Rebuild on publish

The workflow listens for a `repository_dispatch` event of type `sanity-publish`. The owner sets this up once in
Sanity (manage → API → Webhooks):

- URL: `https://api.github.com/repos/<owner>/<repo>/dispatches`
- Method `POST`, dataset `production`, trigger on create, update and delete, drafts off.
- Filter: **none**, so every published document type rebuilds the site, news (`update`) and "What's new" (`highlight`)
  included (checked 2026-12-13). If a filter is ever added, it must list
  `_type in ["service","doctor","post","faq","branch","video","update","highlight","redirect"]`, or publishing
  the missing types stops rebuilding the site.
- Headers: `Accept: application/vnd.github+json` and `Authorization: Bearer <token>`, where the token is a
  fine-grained GitHub token for this repo only, with "Contents: read and write". It is stored in Sanity, never
  in this repo.
- Body (projection): `{"event_type": "sanity-publish"}`

Until the webhook is set up, start a rebuild by hand: Actions → website → Run workflow on `main`.

## Access

The dataset is public-read, which suits public site content. If it is ever made private, add a Viewer token as the
CI secret `SANITY_READ_TOKEN` and pass it to the build step. It is build-time only: never name it `PUBLIC_` (rule 10).

## The Markdown files

`src/content/` stays in the repo as the fallback and as the import source. While CI builds from Sanity, **editing
those files does not change the live site**. After the switch has settled, the owner can delete them (the build then
needs `CONTENT_SOURCE=sanity` everywhere), or keep them and re-import when Sanity is reset:

```sh
cd studio
pnpm import:markdown            # dry run
pnpm import:markdown -- --write # overwrites the matching Sanity documents
```

The import overwrites documents with the same id, so it replaces any Studio edits to those entries.

## Changing a field

Change both sides in one PR: the collection schema in `src/content.config.ts` and the document type in
`studio/schemaTypes/`. Then run `pnpm --dir studio exec sanity schema validate`,
`CONTENT_SOURCE=sanity pnpm build` and `pnpm build`.
