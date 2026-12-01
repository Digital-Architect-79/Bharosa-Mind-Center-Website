# Content brief for the SEO team (2026-12-01)

This is the website writing the SEO team can take on. Each piece still needs Dr. A. Uday Kiran's approval before it
goes live, and a few need facts from the owner first, as marked.

Counts and search data were checked on 2026-12-01 against the live site and Google Search Console.

## Can start now

### New articles for thin blog categories

Current counts:

| Category | Articles now | New articles needed (to reach 4) |
|---|---|---|
| Anxiety | 1 | 3 |
| Depression | 1 | 3 |
| Sleep | 1 | 3 |
| Stress | 1 | 3 |
| Children and teens | 2 | 2 |
| Families | 3 | 1 |
| **Total** | | **15** |

Each article needs:

- card text and three to five key points;
- references from reliable sources (WHO, NICE, government health sites);
- a link to the matching service page.

### Rename six articles whose titles read like search keywords

Rewrite the title, heading and search description as a plain question, and keep the web address the same.

- Keep the place name (Banjara Hills or Hyderabad) in the new question. These pages already appear in Google for
  local searches, and the title and heading carry most of that relevance.
- This matters most for `mental-health-hospital-in-hyderabad`. In the last 28 days it showed up for searches such
  as "psychiatric hospital in hyderabad" and "bharosa hospital hyderabad".

The six articles:

- `sexologist-in-banjara-hills`
- `psychologist-in-banjara-hills`
- `rehabilitation-centre-in-banjara-hills`
- `right-psychiatrist-in-banjara-hills`
- `seeing-a-psychiatrist-in-banjara-hills`
- `mental-health-hospital-in-hyderabad`

Example: "Who treats sexual health problems in Banjara Hills: a sexologist, psychiatrist or urologist?"

### Pages for services listed without one

These sit on the services page as plain "Also offered" items:

- somatoform disorders
- shopping addiction
- pornography addiction
- biofeedback training
- electrosleep therapy
- brain polariser therapy
- the 100-day programme

Each page follows the depression page's layout: signs, how we treat it, a typical plan, and 4 to 6 FAQs.

- First confirm with Dr. Uday Kiran that each one is actually offered.
- Electrosleep and brain polariser therapy need extra care: describe what the treatment is and who it may suit, with
  no claims about results.

### FAQ topic introductions (low priority)

An introduction for each FAQ topic, if the 100-question FAQ page is later split into its 8 topic pages.

## Need facts from the owner first

The missing facts are listed in `CLIENT_INPUTS.md` at the repo root. Send that file to whoever supplies them.

- **Online consultation page:** who it suits, how it works, the platform, and its limits. Needs the fee and the
  platform.
- **Fees page:** consultation, follow-up, therapy, day care, payment methods, insurance. Needs the fee amounts.
- **New sections on the existing LB Nagar, Kothapet and Achampet pages:** what to bring for an admission, travel time
  from Banjara Hills, visiting rules. The pages are already live. Needs these details from each centre:
  - LB Nagar: the NABH certificate number and the doctors' roles.
  - Kothapet: bed numbers, visiting times and the daily routine.
  - Achampet: room types and the distance from Hyderabad.
- **Profiles for other doctors and psychologists:** facts only (degrees, registration, languages, hours). Needs their
  details.
- **Self-check questionnaires (depression, anxiety, alcohol, sleep):** result wording and "what this means" text.
  These are clinical, so Dr. Uday Kiran must sign off. Low priority.

## Already drafted, so not for the SEO team

The ten thin service pages are written and waiting for Dr. Uday Kiran's approval
(`docs/review-thin-service-pages-2026-12-01.md`). This includes the alcohol and drugs and the gaming and betting
overviews.

## Rules for the team

Facts only, by the medical advertising rules:

- no "best", "top" or "leading";
- no testimonials, ratings or promised results.

Style: British spelling, sentence case and plain words. No bold, italics or bullet symbols in article text.

Safety:

- No crisis-line boxes or helpline numbers.
- Where safety matters, write "call 112 or go to the nearest emergency department" as plain text.
- No visible breadcrumbs or page-name labels in page headers.

Banned phrasing:

- no "Here is how…" openers;
- no "not just X but Y";
- no "unhurried", "holistic" or "journey";
- no middle dots.

The website build (`scripts/content-guard.mjs`) flags "Here is how", "unhurried" and middle dots on its own.
"Not just X but Y", "holistic" and "journey" have to be caught by hand.

No AI-generated or stock photos.

Hand over drafts only. They go into Sanity as drafts, and only Dr. Uday Kiran's approval publishes them.

Models to follow: the depression service page (`/services/depression/`) and the blog writing guide
(`docs/blog-writing-prompt.md`).
