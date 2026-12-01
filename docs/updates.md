# Network updates (news and events)

Network news (events, openings, press coverage, recognitions). Each item appears in four places:

- the home page "News and events" row (`src/components/home/News.astro`, newest six), with "View all news and media";
- `/news/`, the full list (`src/pages/news/index.astro`);
- its own page, `/news/<file name without the date>/` (`src/pages/news/[slug].astro`): photo, the article text, a
  gallery of photos and press clippings, and more news;
- the About page "News and updates" (`src/components/about/Updates.astro`), text only, linking to the news page.

## Where they live

In Sanity, under **News** (since 2026-12-01). Publish there and the site rebuilds by itself, live within a few
minutes (`docs/sanity.md`); no pull request is needed. The fields match the list below. Photos are uploaded in the
Studio; the build downloads them and serves them from this site. The text never links out.

- **Page address:** the news page is `/news/<page address>/`. Changing it on a published item adds a redirect
  from the old address automatically.
- **Show on the site:** untick to hide an item everywhere without deleting it.

`src/content/updates/` (one Markdown file per item, photos in `src/assets/news/`) is the fallback used when the
site is built without Sanity, and the import source (`pnpm --dir studio import:markdown -- --only updates`). Editing
those files does not change the live site. The front matter, for reference:

```md
---
title: Bathukamma celebrations at Bharosa # ≤ 90 characters
summary: The Bharosa team celebrated Bathukamma together. # ≤ 240, shown on cards and under the title
date: 2026-10-19
where: Bharosa network # Bharosa network | Banjara Hills | LB Nagar | Kothapet | Achampet
photo: ../../assets/news/bathukamma-team.jpg # main photo (optional)
photoAlt: Dr. Uday Kiran with the Bharosa team holding Bathukamma flowers # required with a photo
photoCaption: Dr. Uday Kiran with the Bharosa team. # optional
cardPhoto: ../../assets/news/other.webp # optional: a different image for the cards
cardPhotoAlt: … # required with cardPhoto
gallery: # optional, up to 12 photos or press clippings
  - image: ../../assets/news/bathukamma-staff.jpg
    alt: Women staff of Bharosa holding Bathukamma
    caption: The Bharosa team in festive attire. # optional
show: true # false keeps the file but hides it everywhere
---
The article text, in plain paragraphs (Markdown).
```

File name: `YYYY-MM-DD-short-slug.md`; the date prefix is dropped from the page address.

## Rules (the build fails when one is broken)

- No links or web addresses in the title, summary or captions, including to the network's other sites.
- No "best", "top", "leading", "No. 1", "world-class", "expert", "excellence", "transforming", "cure", "guaranteed"
  or similar in the title, summary or captions (CLAUDE.md rule 4). Write the article text the same way.
- Every photo needs alt text. Photos are real ones supplied by Bharosa (CLAUDE.md rule 3).
- A new page path: `test/page-counts.test.mjs` already accepts `/news/…`; the visit-counting API must know it too.

# Home page "What's new" (highlights)

The carousel on the home page (`src/components/home/WhatsNew.astro`) shows openings and programmes, each with a
photo. Edited in Sanity under **What's new (home)** (since 2026-12-01); publish and the site rebuilds by itself. Never
copied from Dr. Uday Kiran's or any other Bharosa site. The section is hidden while there are no entries.
`src/content/highlights/` is the Markdown fallback and import source; editing it does not change the live site.

```md
---
status: Now open # short label above the title (≤ 24 characters)
title: Therapeutic rooftop wellness zone # ≤ 70
summary: An open-air space for exercise, yoga and quiet time. # optional, ≤ 140
where: LB Nagar # optional: Bharosa network | Banjara Hills | LB Nagar | Kothapet | Achampet
photo: ../../assets/highlights/rooftop-wellness-zone.jpg # optional; real, consented photo only
photoAlt: Open-air rooftop with a lawn and exercise equipment # required with a photo
link: lbNagar # optional "View details": lbNagar | kothapet | achampet | dayCare | services | contact | about
order: 1 # lower comes first
show: true
---
```

- **Photos (CLAUDE.md rule 3):** real photos the owner has supplied and confirmed as consented. No posters with
  stock or AI-generated people, no images from Figma page 15. Without a photo the card shows the visible placeholder.
- **Links** go to pages on this site only (`routes.*`), never to another site.
- **Wording:** the same checks as updates (no links in text, no "best", "expert", "transforming", "cure" …).
  Do not copy poster slogans; write one plain sentence.
- Remove or hide (`show: false`) a card once it is out of date, e.g. an event that has happened.
