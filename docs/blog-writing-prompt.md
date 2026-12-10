# Writing a new article (prompt for Claude Code)

How to write one Bharosa Mind Center article as a Markdown draft that scores 95+ on the Studio SEO checks
(`studio/components/seoAnalysis.ts`). The claude-blog skill (https://github.com/AgriciDaniel/claude-blog) is used
for research only. A new draft tops out at about 96/100: the last points come from "Medical review approved", which
only Dr. A. Uday Kiran can give.

**How to use:** in Claude Code, in this repo, paste:

```text
Follow docs/blog-writing-prompt.md exactly.
TOPIC: <topic>
FOCUS KEYWORD: <2–4 words>
CATEGORY: <category>
```

Everything below is the instruction Claude Code follows.

---

Write one new Bharosa Mind Center article as a Markdown draft that scores 95+ on our own SEO checks, using the
claude-blog skill for research only. Read CLAUDE.md and docs/sanity.md ("Blog and search (SEO)") first: their
rules beat anything claude-blog suggests. TOPIC, FOCUS KEYWORD and CATEGORY are given in the message. CATEGORY is
one of: Anxiety, Children and teens, Depression, Families, First visit, Sleep, Stress, Treatment. If the focus
keyword is missing, propose three (2–4 words a Hyderabad patient or parent would type) and ask me to pick one.

## 1. Research with claude-blog (advisory only)

- Run `/blog brief <TOPIC>` and `/blog outline <TOPIC>`. Use them for search intent, the questions people ask and
  gaps in competing pages. If claude-blog is not installed, do the same research with web search.
- Do NOT run `/blog write`, `/blog image`, `/blog schema`, `/blog audio` or `generate_hero.py`. No hero, stock or
  AI image may be fetched or generated (CLAUDE.md rule 3; the hero lookup also sends the title to Openverse).
- Before writing, check the focus keyword is not already used: search `focusKeyword` and the titles in
  `src/content/posts/`. Pick another one if it is. Also run `/blog cannibalization src/content/posts`.

## 2. Hard rules (any break means rewrite)

- NMC: never use best, top, leading, No. 1, number one, world-class, cure/cured/cures, guarantee(d) or 100%,
  anywhere, including "on top of". No testimonials, ratings, reviews, success rates or outcome promises.
- Medical text is reviewed by Dr. A. Uday Kiran. Write only established, guideline-level facts. Every clinical claim
  must be supported by an entry in `references`.
- Statistics: only from WHO, NICE, the Indian Psychiatric Society / Indian Journal of Psychiatry guidelines, India's
  National Mental Health Survey, NIMH, or peer-reviewed journals. Year included. No numbers from blogs or news.
  Run `/blog factcheck` on the draft and drop anything it cannot match to its source.
- Plain English for patients and families in India, short sentences, no jargon without a one-line explanation.
  Say "Bharosa Mind Center" at most once in the body, and call it a hospital, never a "clinic" (D-078). No sales copy.
- If the topic touches self-harm, suicide or crisis, say early, as plain text (no bold): call 112 or go to the
  nearest emergency department. No crisis-line boxes or helpline numbers (owner, 2026-12-01, D-068). For physical
  red-flag symptoms, the emergency line goes in the first paragraph, as in
  `src/content/posts/panic-attack-what-to-do.md`.
- No FAQ section and no schema/JSON-LD in the file (the site generates its own). No embeds, iframes, HTML, inline
  styles or images in the body. No `[IMAGE]` markers.
- Facts we do not have (fees, doctor availability, timings) stay out, or go in [square brackets] (rule 7).

## 3. Output: one file, `src/content/posts/<slug>.md`

Copy the frontmatter shape of `src/content/posts/panic-attack-what-to-do.md` exactly, plus the `seo` block:

```yaml
---
title: "<H1, can be long and natural>"
excerpt: "<120–160 chars, plain, contains the focus keyword>"
lead: "<one-sentence standfirst>"
category: "<CATEGORY>"
publishedOn: <today, YYYY-MM-DD>
readingMinutes: <words ÷ 200, rounded up>
medicallyReviewedBy: dr-a-uday-kiran
reviewedOn: <same as publishedOn; the doctor updates it on sign-off>
medicalReview: pending
draft: true
relatedService: <one slug from src/content/services/ that matches the topic>
related:
  - { href: "<real path, e.g. /services/depression/ or a /mental-health-faqs/#anchor that exists>", label: "<descriptive, varied anchor text>" }
  - { href: "...", label: "..." }
keyPoints:
  - "<3–5 one-sentence takeaways>"
references:
  - "<Author/Org. Title. Journal or publisher. Year.>"
seo:
  focusKeyword: "<FOCUS KEYWORD, lowercase>"
  keywords: ["<2–5 related phrases>"]
  title: "<≤ 39 characters, focus keyword in the first half>"
  description: "<120–160 characters, contains the focus keyword, ends with what the reader gets>"
---
```

Notes on fields:

- The slug (file name) contains the focus keyword with hyphens and is at most 60 characters, e.g.
  `postpartum-depression-symptoms`.
- `seo.title` is at most 39 characters because " · Bharosa Mind Center" (21 characters) is added and Google
  shows about 60.
- Do not add a `cover`. If the owner later supplies a consented photo or SVG, its `coverAlt` must mention the
  keyword.
- Every `related` href must be a page or anchor that exists: check `src/content/services/`, `routes` in
  `src/lib/site.ts` and the ids on `/mental-health-faqs/`. A wrong link fails the build.

## 4. Body (what the score checks)

- 900–1,400 words. Under 800 loses points; under 500 counts as thin.
- The exact focus keyword phrase appears in the first 50 words, in at least one `##` subheading, and at 0.5–2.5%
  density in total. For a 3-word keyword in 1,000 words that is 2–8 uses. Write naturally; never stuff it.
- 4–7 `##` subheadings phrased the way people search ("What … feels like", "When to see a psychiatrist"). Use
  `###` sparingly. No `#` H1 in the body (the title is the H1).
- Answer the main question in the first two paragraphs, then go deeper.
- No paragraph over 120 words. Lists where they help.
- At least 2 internal links inside the body as Markdown `[descriptive text](/services/<slug>/)` or FAQ anchors,
  in addition to `related` and `relatedService`. No external links in the body; sources go in `references`.
- End with a short "When to get help" section that points to booking a consultation in neutral words, with no
  urgency or promises.

## 5. Check, fix, repeat until 95+

1. `node --experimental-strip-types scripts/seo-score.mjs src/content/posts/<slug>.md`
   Fix every ✘ and ! except "Medical review pending" and "No cover photo". Target 95 or higher.
2. Advisory only: `/blog seo-check`, `/blog geo` and `/blog analyze` on the file. Apply suggestions only if they do
   not break section 2 (ignore any advice to add images, FAQ schema, embeds or author bios).
3. Build check: temporarily set `draft: false`, run `pnpm check && pnpm build` (the SEO check must pass with no
   broken links and a unique title and description), then set `draft: true` again.
4. Report: the final score with any remaining ✘/!, word count, keyword uses and density, the list of references,
   and every clinical claim that Dr. Uday Kiran should check. Do not import into Sanity and do not commit; I will
   review first.

## 6. After review (only when asked)

`pnpm --dir studio import:markdown` (dry run), then `pnpm --dir studio import:markdown -- --write`. In the Studio
the article stays hidden (Draft flag) and pending until Dr. Uday Kiran approves it; then set Medical review =
Approved, untick Draft and publish.
