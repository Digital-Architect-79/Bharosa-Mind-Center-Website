# Bharosa Mind Center website: rules

This file is for anyone changing this repo, people and AI coding assistants alike (Claude Code reads it as
CLAUDE.md). Read it before changing anything. If a request conflicts with a rule here, stop and ask the owner.

The repo is the public marketing site for Bharosa Mind Center, Banjara Hills, Hyderabad
(https://www.bharosamindcenter.com). It is static Astro: no server code, no database and no secrets. Content is
edited in Sanity and pulled in at build time only. Staff software, booking and the patient portal live elsewhere and are not part of this repo.

Code comments sometimes cite `CLAUDE.md §n` or `D-nnn`. Those point to the platform's own rulebook and
decisions log, which the owner holds. The rules that apply here are all in this file.

## Stack (do not swap)

- Astro 7, static output, `trailingSlash: 'always'`, Tailwind 4. Node 22 and pnpm 10.
- **Content** is edited in **Sanity** (project `p5wugvm9`, dataset `production`; Studio in `studio/`) and read at
  build time into the content collections `services`, `doctors`, `posts`, `branches`, `faqs`, `videos`, `updates`
  (news) and `highlights` (`src/lib/sanity-loader.ts`, see `docs/sanity.md`). Their schemas are in `src/content.config.ts`, and every
  Sanity document must pass them.
  - Sanity is build-time only: no Sanity SDK, API call or `cdn.sanity.io` image in the browser. Images are
    downloaded at build and served through Astro's `<Image>`.
  - `CONTENT_SOURCE=sanity` (set in CI) reads from Sanity. Unset, the build uses the Markdown in `src/content/`,
    kept as a fallback and import source. While CI builds from Sanity, editing that Markdown does not change the
    live site.
  - A field change touches both `src/content.config.ts` and `studio/schemaTypes/`, in the same PR.
  - Do not add any other CMS, database or backend.
- **Fonts:** Poppins (headings) and Inter (body), self-hosted through `@fontsource`. The logo is shipped as
  image files from `src/assets/brand/`.
- **Colours:** Bharosa Yellow `#FFC933`, Linen `#FFFAF0`, Blue Berry `#172A3F`. Use only the tokens in
  `src/styles/global.css`, which come from Figma page "10 Web · Foundations". Do not invent new ones.
  - One exception (owner, 2026-12-15): `--whatsapp-green` `#25D366`, for the floating WhatsApp button only, with a dark icon.
- **Design source:** Figma file `KRsPNEqaoBxmYBPx343tti`.
  - "10 Web · Foundations": tokens, components and the "Read me · Website handoff" frame.
  - "11 Web · Desktop": frames W-01 to W-14 (W-14: psychologist profile, built on the doctor profile page).
  - "13 Web · Mobile": frames M-01 to M-06.
  - Do not use the images on page "15 Art direction".

## Code map

| Where | What |
|---|---|
| `src/lib/site.ts` | Contacts, address, hours, routes, placeholders. Build every link with `routes.*`. |
| `src/styles/global.css` | Figma tokens and type utilities (`text-h2`, `container-page`, `section-y` …) |
| `src/components/ui/` | Shared `Web/*` components from Figma |
| `src/components/<page>/` | Page sections |
| `src/pages/` | Routes: `/`, `/services/`, `/services/[slug]/`, `/doctors/`, `/doctors/[slug]/`, `/blog/`, `/blog/[slug]/`, `/contact/`, `/about/`, `/lb-nagar/`, `/kothapet/`, `/achampet/`, legal pages |
| `src/lib/sanity-loader.ts` | Build-time Sanity loader (documents, images, review state) |
| `studio/` | Sanity Studio (own `package.json`), schemas in `studio/schemaTypes/`, Markdown import in `studio/scripts/` |
| `src/assets/` | Photos, logos and graphics, processed by Astro at build time |
| `public/` | Files served as they are: favicons, `robots.txt`. Keep it small. |
| `scripts/` | `check-seo.mjs` (runs after every build), `check-placeholders.mjs`, `site-paths.mjs`, `seo-score.mjs` (score an article draft), `art/` (the illustrations, `pnpm art`), `deploy-web.sh` and `indexnow.mjs` (CI only) |
| `docs/sanity.md` | How content flows from Sanity, editing rules, rebuild webhook |
| `docs/launch-notes.md` | Facts still waiting on the client, plus design changes in progress |
| `docs/seo/` | Hand-over for the SEO team |

## Hard rules

1. **No third-party scripts, trackers, pixels, chat widgets, embeds or iframes.** This rules out Google Analytics,
   Tag Manager, Meta pixel, Hotjar, map and YouTube embeds, and font or icon CDNs.
   - The CDN's Content Security Policy blocks them anyway: `script-src 'self'; style-src 'self';
     img-src 'self' data:; font-src 'self'`, and frames are blocked except two.
   - **The one exception (owner, 2026-11-16, platform D-057):** the home page video cards
     (`src/components/home/Videos.astro`) create YouTube's privacy-enhanced player (`youtube-nocookie.com`) only
     when a visitor taps play. The CSP allows only that frame (`frame-src https://www.youtube-nocookie.com`). It does
     not allow any other embed, YouTube on any other page, or YouTube's own thumbnails (use `pnpm videos:frames`).
   - **The second exception (owner, 2026-12-18, platform D-107):** the contact page's address card
     (`src/components/ui/LocationCard.astro`) creates the Google map of the Mind Center only when a visitor taps
     "Show the map" (`frame-src https://www.google.com`). No Google script, image or style on our pages.
   - Everything must be bundled from this repo.
   - Other maps are plain links (`site.mapsUrl`).
   - The site counts its own visits without cookies (`SiteCounts.astro`). Do not add any other analytics.
2. **No inline `<script>` or `<style>`, and no `style="…"` attributes.** The CSP refuses them, so they work in
   `pnpm dev` and then break on the live site. Use Tailwind classes, `global.css` or a bundled script.
3. **Images: real, consented photos only.**
   - No AI-generated or stock images of the facility, staff, doctors or patients.
   - No images from Figma page 15.
   - A missing photo stays as the visible placeholder (`ImagePlaceholder.astro`) until the owner sends the real one. One exception (owner, 2026-12-18): a news card without a photo shows the news drawing.
   - Neutral graphics and icons are fine: SVG illustrations and Lucide icons through `Icon.astro`.
   - Illustrations (owner, 2026-12-18, second set, modelled on the doctors' own sites; Figma page "22 Web · Illustrations") are drawn in code: `scripts/art/*.mjs` → `pnpm art` → `src/assets/art/*.svg`. Edit the scene, never the SVG. Place them with `ui/Art.astro` (`live` for the large ones that move; they load as plain images and cost the first load nothing) and `ui/ArtCard.astro` (cards).
     - 800×400 scenes with the subject in the middle square, Bharosa colours, the logo's butterfly unchanged.
     - People are simple and faceless, in everyday clothes. This replaces the earlier "no people" rule. Never a real person's likeness, and never symptoms, distress, drug use, pills being taken, test pages or a chart that rises (that reads as an outcome promise).
     - A service's drawing is named after its slug, and the same one is used on its card, page and share image. A new service needs a new scene. Treatment, therapy, assessment and focus cards get theirs from the maps in `src/lib/art.ts`. `test/art.test.mjs` checks all of this.
     - Movement plays once, under 5 seconds, and is off with "reduce motion".
4. **Medical advertising rules (NMC):**
   - No "best", "top", "leading", "No. 1", "world-class" or similar claims.
   - No testimonials, ratings, reviews or star widgets.
   - No outcome promises ("cure", "guaranteed").
   - Doctor pages list facts only: degrees, registration, languages and availability.
5. **No crisis-line boxes and no visible breadcrumbs** (owner, 2026-12-01, platform D-068). The Tele-MANAS banner,
   the article and contact-page emergency boxes and the request-form line were removed on the owner's decision; do not
   add them back without a new decision. Page headers show no breadcrumb and no label that only repeats the page name;
   breadcrumb JSON-LD stays for search engines.
   - Exceptions, on the home page only (owner, 2026-12-15, client change list): "In an emergency, call …" with the Mind
     Center's own number above the call-back form, and "If a life is in immediate danger, call 112." in the emergency section.
6. **Medical text** (services, FAQs, articles) is approved by Dr. A. Uday Kiran.
   - Do not change its meaning, even when rewording.
   - Articles need `medicallyReviewedBy` and `reviewedOn`.
   - If medical copy has to change, say so in the PR so the owner can get it re-approved.
   - In Sanity the same applies: set "Medical review" to Approved only after Dr. Uday Kiran signs off. Sanity publishes skip PR
     review, so whoever publishes is responsible for that approval.
7. **Open facts are hidden, not bracketed** (owner, 2026-12-01, site audit; platform D-069).
   - An element whose value is not confirmed (a year, a bed count, a role, a certificate number) is left out of the
     page until the owner sends the value. Never show "[… confirm]" text and never invent a value.
   - List each missing value in `CLIENT_INPUTS.md` with where it goes.
   - A doctor field that is missing renders as nothing.
   - `pnpm build` runs `scripts/content-guard.mjs`, which fails on any bracketed placeholder in the built pages and warns
     on phrases repeated too often on one page; `scripts/check-placeholders.mjs` is the release check.
8. **Copy:** plain English, short labels and no superlatives. Use the brand names "Bharosa Mind Center" and "A unit of
   Bharosa Neuro Psychiatry Hospital", and the one logo lockup.
   - **Bharosa Mind Center is a hospital, never a "clinic"** (owner, 2026-12-10, platform D-078): in page copy,
     articles, FAQs, legal pages, alt text, structured data (`Hospital`, not `MedicalClinic`) and Sanity. The address
     `/services/memory-clinic/` stays until a redirect is set up.
9. **No vendor, agency or developer names anywhere** on the site: no "Designed by …", no credits, no comments
   naming a company.
10. **No secrets.** Every `PUBLIC_` value ends up in the HTML. This repo needs no keys, and none may be added.
11. **Links:** use `routes.*` from `src/lib/site.ts`, never hand-typed paths.
    - When you add a new page, also add its SEO title and description.
    - `test/page-counts.test.mjs` will tell you if the visit counter needs the owner to add the new path.

## Performance budget (release gate)

- Lighthouse mobile ≥ 95 in all four categories.
- LCP under 2.0 s on 4G.
- Under 50 KB of JavaScript per page (gzipped).
- No layout shift from images: always use Astro's `<Image>` with width and height.
- Animation libraries count against the JavaScript budget. Prefer CSS.

## Photos and graphics: how to add them

1. Put the file in `src/assets/` (for example `src/assets/facility/reception.jpg` or
   `src/assets/doctors/<slug>.jpg`). Source photos should be JPG, at most about 2500 px on the long side and
   under 4 MB. Keep full-resolution shoots in the shared drive, not in git.
2. Use it through Astro: `import { Image } from 'astro:assets'`, or the `image()` fields in content collections
   (`photo`, `cover`). Astro makes the resized WebP/AVIF files at build time. Never link straight to a file
   in `public/` for photos.
3. Every photo needs meaningful `alt` text (the schemas require `coverAlt` and `photoAlt`).
4. Only use photos the owner has supplied and confirmed as consented.
5. On `/doctors/` people stand at the windows without the background of their photo. That is a cut-out: a transparent
   WebP with the photo's name in `cutouts/` next to it, and the photo's SHA-1 in `src/lib/cutouts-from.ts`. Only the
   background may go, nothing about the person changes. Without a cut-out the window shows the photo as it is.

## Workflow

- Branch from `main` (`feat/…`, `fix/…`), open a pull request, and name the Figma frame it implements.
- Every PR runs `astro check`, the tests, the build (with the SEO check) and the dependency audit. It must pass.
- The owner reviews and merges. **Merging to `main` publishes the live site** within a few minutes.
- **Publishing in Sanity also rebuilds and publishes the live site** (webhook → `repository_dispatch`, see
  `docs/sanity.md`).
- Before you open a PR: `pnpm check && pnpm build`.
