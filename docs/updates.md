# Network updates

Short news from across Bharosa (events, openings, programmes), shown as "News and updates" on the About page
(`src/components/about/Updates.astro`). The section is hidden while there are no entries.

## Where they live

One Markdown file per update in `src/content/updates/`. They are kept in this repo only: they are **not** read from
Sanity, from Dr. Uday Kiran's site or from any other Bharosa site, and nothing links out to those sites.

```md
---
title: Free mental health awareness talk at LB Nagar
summary: A one-hour talk for families on recognising early signs of depression. Open to all, no registration needed.
date: 2026-11-20
where: LB Nagar # Bharosa network | Banjara Hills | LB Nagar | Kothapet | Achampet
show: true # false keeps the file but hides it
---
```

File name: `YYYY-MM-DD-short-slug.md`. The newest six are shown.

## Rules (the build fails when one is broken)

- Text only: `title` (≤ 90 characters) and `summary` (≤ 240). No body, cover, photo or link fields.
- No links or web addresses, including to the network's other sites.
- No "best", "top", "leading", "No. 1", "world-class", "expert", "excellence", "transforming", "cure", "guaranteed"
  or similar (CLAUDE.md rule 4). Do not copy poster or award wording.
- Rewrite in plain words; do not paste text from other sites.
- Anything medical in an update needs Dr. A. Uday Kiran's approval (rule 6). Say so in the PR.
