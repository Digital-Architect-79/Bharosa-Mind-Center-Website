# Bharosa Mind Center website

The public site at https://www.bharosamindcenter.com: static Astro + Tailwind.

**Read [CLAUDE.md](CLAUDE.md) before changing anything.** It holds the rules (no third-party scripts, real photos
only, medical advertising rules, crisis line), the code map and how to add photos.

## Run it locally

```bash
corepack enable          # once; gives you the pinned pnpm
pnpm install
pnpm dev                 # http://localhost:4321
```

Optional: copy `.env.example` to `.env`. The defaults work without it.

## Before a pull request

```bash
pnpm check               # astro check + tests
pnpm build               # static build to dist/, then the SEO check
ALLOW_PLACEHOLDERS=1 pnpm check:placeholders   # lists the [placeholder] facts still waiting on the client
```

## How changes go live

1. Push a branch and open a pull request. CI builds and checks it.
2. The owner reviews and merges to `main`.
3. GitHub Actions publishes `dist/` to the site's storage in Mumbai and refreshes the CDN, in about 3 minutes.

No one needs AWS access for this, and the repo holds no keys.
