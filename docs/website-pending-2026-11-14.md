# Bharosa Mind Center website: what's missing and what's left to do

**Status on 14 November 2026**

The website is built and live at **https://www.bharosamindcenter.com**. The bare address bharosamindcenter.com
redirects there. It is **hidden from Google** until the missing details below are filled in, because the site must not
go public with placeholder text showing. Once sections 1 and 2 are done, it can be opened to search engines.

---

## 1. Details we still need (from the hospital)

The site shows these as visible placeholders like `[confirm]`.

### LB Nagar hospital page

| What | Shown now | Done? |
|---|---|---|
| NABH certificate number | "NABH accredited [cert no. — confirm]" | ☐ |
| Role and qualification of **Dr. Priyanka** | [Role — confirm] | ☐ |
| Role and qualification of **Dr. Madhu Vamsi Ganduri** | [Role — confirm] | ☐ |
| Role and qualification of **Dr. Raj Kumar** | [Role — confirm] | ☐ |

### Kothapet long-stay residence page

| What | Shown now | Done? |
|---|---|---|
| Number of beds | [N — confirm] beds | ☐ |
| Family visiting schedule (days and times) | [schedule — confirm] | ☐ |
| The daily routine shown on the page: is it correct? | [Confirm schedule] | ☐ |

### Achampet (Bharosa Eternal Home) page

| What | Shown now | Done? |
|---|---|---|
| Distance or travel time from Hyderabad | [Distance from Hyderabad — confirm] | ☐ |
| Room types (single, twin, suite …) | Private rooms [types — confirm] | ☐ |
| Gardens and walking paths: correct? | [confirm] | ☐ |
| Yoga, mindfulness and recreation: offered? | [confirm] | ☐ |
| Psychiatrist-led treatment with nursing on site: correct? | [confirm] | ☐ |
| Family stays or visiting arrangements: what is offered? | [confirm] | ☐ |

### About page

| What | Shown now | Done? |
|---|---|---|
| Year long-stay care opened in Kothapet | [Year — confirm] | ☐ |
| Dr. Anusha's correct title (now "Duty Medical Officer") | [confirm title] | ☐ |

### Dr. A. Uday Kiran's profile

| What | Shown now | Done? |
|---|---|---|
| Telangana Medical Council registration number | Reg. No. [confirm] | ☐ |

### Optional (the site works without these)

| What | Done? |
|---|---|
| Other doctors at Banjara Hills: name, degrees, TMC registration no., languages, days and hours, and a portrait. Only Dr. Uday Kiran is listed now. | ☐ |
| Clinical establishment registration number, if it should appear in the footer | ☐ |
| Official logo as a vector file (SVG, AI or PDF). The site uses PNG images of the logo now. | ☐ |

---

## 2. Photos we still need

**Rules:**
- Real photos of the actual centres and people only.
- No AI-generated or stock images.
- No patients in any photo.
- Anyone who can be recognised must agree to their photo being used.
- Landscape, at least 2400 px wide, natural light.

27 pages show a grey "photo goes here" box today. In order of impact:

| # | Photo | Where it appears | Done? |
|---|---|---|---|
| 1 | Consultation room, Banjara Hills | Home page, top (the first thing visitors see) | ☐ |
| 2 | Day care room, Banjara Hills | Home page and Day care page | ☐ |
| 3 | Group room, Banjara Hills | Day care page | ☐ |
| 4 | Reception / waiting area, Banjara Hills | Home page (network section) | ☐ |
| 5 | Building entrance / exterior, Banjara Hills | Helps people find the centre | ☐ |
| 6 | LB Nagar hospital: exterior or lounge, plus a few rooms and common areas | LB Nagar page, home page | ☐ |
| 7 | Portraits of the LB Nagar doctors | LB Nagar page | ☐ |
| 8 | Kothapet residence: rooms and common areas | Kothapet page, home page | ☐ |
| 9 | Achampet Eternal Home: grounds and rooms | Achampet page, home page | ☐ |
| 10 | A team or building photo for the About page | About page | ☐ |
| 11 | Covers of Dr. Uday Kiran's books | His profile page | ☐ |
| 12 | Blog article covers (11 articles) | Optional; articles work without them | ☐ |

Dr. Uday Kiran's portrait is **done**.

**Update 15 Nov 2026:** temporary images are now in the Banjara Hills slots (photos 1–4), the LB Nagar hero and
grid, the LB Nagar doctors, the About page and the book covers (owner-approved stand-ins). Photos 1–5 and the LB Nagar
entrance still need real photographs; see `docs/launch-notes.md` A4.

A half-day professional shoot at Banjara Hills covers photos 1–5. The other centres need one visit each.

---

## 3. Website design and development (developer)

| Task | Done? |
|---|---|
| Add the photos above as they arrive (the developer adds them; the owner approves each change) | ☐ |
| Replace each `[confirm]` text above as the details arrive | ☐ |
| LB Nagar page: replace the "map" photo box with the same location card used on the Contact page (address and directions link; no map embed) | ☐ |
| Shorten three search titles that are too long for Google results: Psychiatry consultation, Second opinion, Stress and burnout | ☐ |
| Swap in the vector logo when it arrives | ☐ |
| Final check before launch: mobile speed score of 95 or more, and every page checked on a phone | ☐ |

**Rules the developer must keep (also in the repo's `CLAUDE.md`):**
- **No trackers or third-party tools:** no outside scripts, chat widgets, map or YouTube embeds, or tracking pixels.
- **Wording (NMC 2026):** no "best", "top" or "No. 1" claims, no testimonials or star ratings, and no promised
  results.
- **Crisis line:** removed from the website (owner, 2026-12-01, D-068).
- **Medical text:** no changes without Dr. Uday Kiran's approval.
- **Credits:** no agency or developer credit on the site.

---

## 4. Before online booking opens (later)

Until then, every "Book" button sends people to the call-back request form, which works today.

| Task | Who | Done? |
|---|---|---|
| Each doctor sets their fees, weekly hours and days off in the staff app (My booking page) | Doctors / branch admin | ☐ |
| Razorpay account keys and webhook secret | Hospital accounts | ☐ |
| WhatsApp Business details, for booking codes and reminders | Hospital | ☐ |
| Switch the website's Book buttons to the online booking pages | Developer / owner | ☐ |

---

## 5. Launch day (once sections 1 and 2 are complete)

| Step | Done? |
|---|---|
| Turn on the release check, so the site refuses to publish while any placeholder is left | ☐ |
| Remove "hidden from Google" from the website | ☐ |
| Submit the sitemap in Google Search Console (SEO team) | ☐ |
| Google Business Profile for Banjara Hills, with the same name, address and phone as the website (SEO team) | ☐ |

---

## Already done

- **Address and map:** address, exact map pin, 24-hour opening hours, parking.
- **Doctor and services:** Dr. Uday Kiran's degrees, languages, consulting hours and portrait; all services at
  Banjara Hills.
- **Medical text:** every service page, FAQ and article approved by Dr. Uday Kiran.
- **Legal:** privacy notice, terms of use, and refund and cancellation policy approved; grievance officer named.
- **Fees:** not printed on the site; shown at online booking, or given by the front desk.
- **Social links:** Instagram, Facebook, YouTube and LinkedIn.
- **Domain:** www.bharosamindcenter.com live with HTTPS (secure connection); the bare domain redirects to it.
- **Crisis line** on every page; call-back request form working.
- **Developer access:** a separate website-only repository. Changes go live only after the owner approves them.
