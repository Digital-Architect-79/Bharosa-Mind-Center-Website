# SEO team operating kit: Bharosa Mind Center

Prepared 2026-11-12, before launch. It follows the SEO team's *SEO & Digital Visibility Execution Work
Plan* (90 days), adopted in decision **D-046** (`docs/decisions.md`).

**Where things stand:**
- The website is built but is still a hidden preview. `bharosamindcenter.com` still points at a parking
  page.
- The hospital building is under construction.
- Confirmed 2026-11-13 (D-049), address corrected 2026-12-17 to match the Google Business Profile (82-120/120/3, 2nd floor, Nandi Nagar Road, GS Nagar, Nandi Nagar, Banjara Hills, Hyderabad, Telangana 500034): the address, map pin, 24-hour opening
  every day, parking, and that all services run here. Fees are not published (shown at online booking). Still
  open: the opening date and the doctor list (only Dr. A. Uday Kiran is confirmed). The Citation master sheet in
  `seo-trackers.xlsx` still shows the old "to confirm" values; use the facts above.
- **Nothing may show the hospital as open, or guess any of these facts, until management confirms them.**

## Files

| File | What it is | Owner |
|---|---|---|
| `seo-trackers.xlsx` | All trackers (sheets below) | SEO lead |
| ↳ Read me | How to use the workbook; the rules that apply to every sheet | SEO lead |
| ↳ Keyword map | 33 rows: every URL in the D-046 URL map plus the existing pages, with intent, keywords, links and cannibalisation notes. Volume column left empty for your keyword tool | SEO lead |
| ↳ FAQ tracker | The 100 questions from plan Appendix A, with anchor id, mapped page, overlap with existing site FAQs, reviewer and status | Content writer drafts; clinical reviewer approves |
| ↳ Daily activity log | Appendix B columns, with Workstream and Status dropdowns | Off-page executive (daily); SEO lead (weekly review) |
| ↳ Backlink pipeline | Every link or citation opportunity from *prospected* to *indexed*, with a quality check | Off-page executive |
| ↳ Citation master (NAP) | The single approved name, address and phone record, the categories, and a 632-character listing description | SEO lead; management approves |
| ↳ Citation targets | 21 platforms with URL, priority, status, owner, login owner, and when each listing may be created | Off-page executive |
| ↳ Blog calendar | 24 article ideas, 2 a week for weeks 1–12 after launch | Content writer; clinical reviewer |
| ↳ KPI dashboard | 28 metrics under the plan's §17 KPIs, with source and cadence. Baselines and targets are blank | SEO lead; management sets targets |
| ↳ Lists | Values behind the dropdowns | SEO lead |
| `gbp-profile-draft.md` | Google Business Profile content to paste once the hospital opens: fields, description, services, attributes, photo shot list, review replies, review-request wording, post ideas | SEO lead; management and Dr. Uday Kiran approve |
| `content-brief-2026-12-01.md` | Writing the SEO team can take on: new articles for thin categories, six title rewrites, pages for "Also offered" services, and the writing rules | Content writer drafts; Dr. Uday Kiran approves |
| `community-engagement-rules.md` | Reddit and Quora rules: disclosure wording, what never to do, crisis escalation, logging | Off-page executive; SEO lead reviews |

### Roles (plan §18)

| Role | Owns |
|---|---|
| **SEO lead** | Keyword map, technical priorities, on-page QA, link quality, reporting, GBP |
| **Off-page executive** | Citations, submissions, outreach, Reddit/Quora, daily log |
| **Content writer** | Blogs, FAQ drafts, service copy and metadata *proposals* (the developer puts copy into the site) |
| **Developer** | Templates, pages, speed, structured data, own-count measurement, redirects, technical fixes, all changes in the repo |
| **Clinical reviewer** (Dr. A. Uday Kiran, D-042) | Medical accuracy, safety, credentials and patient-facing wording; signs off every FAQ answer and article |
| **Management / front desk** | Hours, fees, services, contact details, the review process, enquiry outcomes, all account ownership |

Clinical and management approvals are recorded (tracker status and *reviewed on* date) **before**
anything is published.

## How measurement works here (D-046, D-048)

- **No Google Analytics, no tag manager, no third-party script.** The website counts call, WhatsApp, form
  and booking actions itself, as daily totals per page, without cookies or personal data.
- **Search Console** is verified by a `google-site-verification` meta tag in `src/layouts/BaseLayout.astro`
  (no script; keep it, or verification lapses) and gives queries, clicks and indexing.
- Where the plan says "configure GA4", read "Search Console + the site's own counts".

### The site's own counts (built, D-048)

| Count | What it is | Exact? |
|---|---|---|
| Page views | A page was opened | Lower bound* |
| Call taps | A tap on a hospital or branch phone link (not the crisis line) | Lower bound* |
| WhatsApp taps | A tap on a WhatsApp link | Lower bound* |
| Book taps | A tap on a Book link | Lower bound* |
| Directions taps / Email taps | A tap on a Google Maps link / an email link | Lower bound* |
| Call-back requests | A call-back form the server accepted (per form page) | Exact |
| Booking started / confirmed / paid online | A time held / a booking confirmed / an online payment received | Exact |

\* Visitors whose browser sends "do not track" or Global Privacy Control are not counted, and a tap is not a
completed call. Compare call and WhatsApp taps with the front desk's own tally each week.

Every count is per day (India time), per page, and per **referrer host**: the site the visitor came from
(`www.google.com`, `chatgpt.com`, `(direct)` for none, `(internal)` for another page of this site). Only the host
is kept, never the search words or the full address.

**How the SEO team gets the numbers:**
1. Every Monday the branch admin opens the OP system → **Admin → Reports → Website**, chooses **Last 7 days**
   (or 30), and clicks **Export CSV**. The file has one line per date, page, action and referrer host
   (`date,page,action,referrer_host,count`).
2. The admin sends the file to the SEO lead (it holds counts only, nothing about any patient).
3. The SEO lead pastes it into the KPI dashboard sheet next to the Search Console export for the same week.

AI-assistant referrals show up only when the assistant passes a referrer (for example `chatgpt.com` or
`www.perplexity.ai` in the referrer column). Many do not, so these are still also reviewed qualitatively each
month (KPI dashboard).

## 90-day rollout (plan §16)

**Legend:**
- **[dev]:** the developer does it in the repo; the SEO team reviews it.
- **[seo]:** the SEO team.
- **[mgmt]:** management.
- **[clin]:** clinical reviewer.

"In place" means it exists in the repo today. "Planned" means it is decided in D-046 but not built yet.

### Pre-launch / setup
- [ ] [mgmt] Confirm the domain form, NAP (building, road 14/17, landmark, PIN), services at Banjara
  Hills, doctors, hours, fees, opening date, emergency process and admission pathway.
- [x] [dev] Home page and condition pages are **in place**, and so are `/services/psychiatry-consultation/`,
  `/services/stress-and-burnout/`, `/services/counselling-and-therapy/`, `/services/second-opinion/` (D-047;
  awaiting clinical review like every service page).
- [x] [dev] FAQ hub `/mental-health-faqs/` **in place** (D-047): all 100 questions, tracker anchors, every answer
  drafted and linked to its mapped page. All `pending`: answers are published only after clinical approval.
- [x] [dev] Breadcrumbs (visible + BreadcrumbList) on every page except home, including the new pages and the hub.
- [x] [dev] Structured data: Hospital, Physician, Organization, BreadcrumbList, and FAQPage for approved answers
  only (none yet). Checked at build: parses, no ratings or reviews. `sameAs` waits for real profile URLs.
- [x] [dev] `robots.txt` and XML sitemap **in place**; noindex pages (only 404) are left out, and the build
  fails if the sitemap and noindex tags disagree. The preview is noindex until launch.
- [x] [dev] Duplicate title/description, broken link, orphan page and alt-text checks run on every build
  (`scripts/check-seo.mjs`). `/llms.txt` is generated from the site data.
- [x] [dev] SEO kit findings fixed: `/contact/` title is now "Contact and directions"; the family article links
  the psychiatry consultation page; blog category pages were noindex (D-047), made indexable on 2026-11-24 with
  their own intro and a related-service link each, after Search Console reported "Excluded by 'noindex' tag".
- [x] [dev] Own-count measurement: page views, call, WhatsApp, book, directions and email taps, call-back
  requests and the booking funnel, per page and referrer host per day (D-048). Report and CSV in the OP system.
- [ ] [dev] Search Console: verification meta tag added (`BaseLayout.astro`); verify, then submit the sitemap.
- [x] [dev] Old `/banjara-hills/…` URLs redirect with a 301 to the same page at the root, in one hop (D-020,
  D-048; tested over every current page). Live at the next infrastructure apply.
- [ ] [seo] Technical baseline audit on the preview; on-page checklist per URL from the Keyword map.
- [ ] [seo] Fill keyword volumes; finish the cannibalisation review (Keyword map column M).
- [ ] [seo] Prepare the citation master and prospect list; check for existing or duplicate Bharosa
  listings.
- [ ] [seo] Assign FAQ drafting; agree the clinical approval workflow and turnaround with Dr. Uday Kiran.

### Days 1–30
- [ ] [seo] On-page optimisation proposals per page; the developer applies them.
- [ ] [seo] Doctor pages: only confirmed doctors and facts (registration number, degrees, languages,
  hours).
- [ ] [seo] Build FAQ answers (FAQ tracker) → [clin] review → [dev] publish approved answers. **All 100 drafted**
  in `src/content/faqs/` (D-047); the tracker's Status column can move to "drafted".
- [ ] [seo] GBP and listings: create **only** when the address is confirmed and the opening date rules
  allow (see `gbp-profile-draft.md`). Keep NAP consistent everywhere.
- [ ] [dev] Critical technical fixes from the baseline.
- [ ] [seo] Daily link/citation actions (target 50 qualified actions a day, quality first) in the Daily
  activity log and Backlink pipeline.
- [ ] [seo] Publish at least 8 articles (Blog calendar weeks 1–4), each clinically reviewed. **Drafted** in the
  repo (D-047), `pending` clinical review; update the Blog calendar status and URLs.
- [ ] [seo] Start Reddit/Quora engagement under `community-engagement-rules.md`.
- [ ] [seo] Weekly report (agenda below).

### Days 31–60
- [ ] [seo] Improve internal links; publish FAQ clusters as answers are approved.
- [ ] [dev] Telugu or Hindi pages only when translation quality and clinical review capacity exist (plan
  §13). Not planned yet.
- [ ] [seo] Refresh weak pages; [dev] review Core Web Vitals.
- [ ] [seo] Continue outreach; publish the next 8 articles (weeks 5–8); assess conversions from own
  counts and the front-desk tally.

### Days 61–90
- [ ] [seo] Refresh content gaps; consolidate overlapping content.
- [ ] [seo] + [dev] Technical re-audit; improve conversion journeys.
- [ ] [seo] Publish the next 8 articles (weeks 9–12).
- [ ] [seo] Audit link quality and citation accuracy; prepare the next-quarter roadmap.

### Weekly review agenda (plan Appendix B)
1. Work completed against plan.
2. Live, pending and rejected links; relevance and quality.
3. Pages gaining or losing impressions and clicks.
4. Top search queries and unanswered questions (→ FAQ tracker / Blog calendar).
5. Call, WhatsApp and form counts (own counts) against the front-desk tally.
6. Technical, clinical approval and compliance blockers.
7. Five highest-impact priorities for next week.

## Immediate action list (plan §19)

| # | Action | Who | State / blocked on |
|---|---|---|---|
| 1 | Confirm the official domain and resolve the two-domain / phone-number inconsistency from the original analysis | Management + developer | **Blocked:** which other Bharosa domain and phone appear in listings? The Mind Center number is +91 93918 51459; LB Nagar's is +91 95050 58886 and must stay separate. Domain form (apex or www) is set at the domain switch |
| 2 | Confirm opening date, services, doctors, schedules, fees, emergency process and admission pathway | Management, Dr. Uday Kiran | **Blocked on client facts** (launch notes A1–A3, A6) |
| 3 | Approve one master NAP record and the final category list | Management | **Blocked:** building, road 14/17, landmark, PIN, map pin, hours. Draft is ready in *Citation master (NAP)* |
| 4 | Keyword-to-URL mapping and cannibalisation review | SEO lead | **Ready:** Keyword map drafted; add volumes. Both developer findings are fixed (D-047): the contact page title is now "Contact and directions"; the family article links the psychiatry consultation page |
| 5 | On-page checklist and technical baseline | SEO lead + developer | **Ready** on the preview (noindex); repeat after launch |
| 6 | Create the 100-question FAQ tracker and assign clinical reviewers | SEO lead, Dr. Uday Kiran | **Done** (FAQ tracker). 17 answers need a client fact first (column O: fee, hours, address, parking, tele-consultation, insurance, admission/referral pathway, which assessments and therapies run, TMC number). All 100 answers are now drafted on the site; those facts show as `site.ts` placeholders until confirmed |
| 7 | Build the 50-action daily backlink/citation tracker with quality gates | Off-page executive | **Done** (Daily activity log + Backlink pipeline). Most citations wait for the address and opening |
| 8 | Start the blog calendar at two articles a week minimum | Content writer, Dr. Uday Kiran | **Ready** (24 ideas). Weeks 1–4 (8 articles) drafted in the repo, awaiting clinical review. Week 12 B waits on address and parking |
| 9 | Set Reddit/Quora engagement rules and tracking | Off-page executive | **Done** (`community-engagement-rules.md`) |
| 10 | Configure conversion events and dashboard | Developer, SEO lead | **Changed by D-046:** own counts + Search Console, not GA4. Own counts built (D-048: OP system → Reports → Website, weekly CSV); KPI dashboard ready; baselines after launch |
| 11 | Review medical, privacy, review and advertising compliance | Management, compliance adviser | **Blocked:** privacy notice and grievance officer (A5); founder awards and media list (A8); whether review requests are allowed under the NMC rules (`gbp-profile-draft.md` §7) |

## Rules that never change

- **NMC 2026 medical advertising** (CLAUDE.md §4 rule 15): facts only.
  - No "best", "top", "leading" or "No. 1".
  - No testimonials, ratings or review counts on the website.
  - No promised outcomes, cures or timelines.
- **No crisis-line boxes or helpline numbers on the website** (owner, 2026-12-01, D-068). Emergencies: 112 or the nearest emergency department.
- **No patient data anywhere** in the trackers, posts, listings or photos. Never confirm that someone is
  a patient.
- **No new scripts, widgets or trackers on the website.** Ask the developer; CLAUDE.md §10 and §21 apply.
- **Real, consented photos only.** No stock or AI images of the facility, staff or doctors.
- **Bharosa-owned accounts** for every listing and profile. No vendor or agency names anywhere.
