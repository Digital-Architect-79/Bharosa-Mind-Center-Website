/**
 * Single source for facts shown across the website.
 * Values in [square brackets] are open decisions (CLAUDE.md §20). They render as-is so they
 * stay visible until replaced; `pnpm check:placeholders` fails a production build that still has any.
 */

/** Mind Center pages sit at the site root (decision D-020). Kept as a constant so a prefix can return later. */
export const BRANCH_BASE = '';

export const site = {
  name: 'Bharosa Mind Center',
  branch: 'Banjara Hills',
  legalLine: 'A unit of Bharosa Neuro Psychiatry Hospital',
  legalEntity: 'Bharosa Neuro Psychiatry Hospital',
  phone: { display: '+91 63010 47730', tel: '+916301047730' },
  /** Pre-filled message so the visitor need not type, and the desk sees the chat came from the website. */
  whatsapp: {
    display: '+91 63010 47730',
    href: `https://wa.me/916301047730?text=${encodeURIComponent("Hi, I'd like to book a consultation at Bharosa Mind Center (website)")}`,
  },
  email: 'hello@bharosamindcenter.com',
  /** Call-back promise on the request form (owner, 2026-11-28). The centre is open 24 hours. */
  callbackTime: 'usually within 2 hours',
  lbNagarEmergency: { display: '+91 95050 58886', tel: '+919505058886' },
  /**
   * As on the Google Business Profile (owner, 2026-12-17): 82-120/120/3, 2nd floor, Nandi Nagar Rd, GS Nagar, Nandi Nagar,
   * Banjara Hills, Hyderabad, Telangana 500034. It replaces the door number and "Road No. 14" read from a site photo (D-049).
   */
  address: {
    building: '82-120/120/3, 2nd floor',
    locality: 'GS Nagar, Nandi Nagar',
    street: 'Nandi Nagar Road',
    area: 'Banjara Hills',
    city: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500034',
    country: 'IN',
    /** The pin of the Google Business Profile (owner, 2026-12-17). */
    geo: { lat: 17.4199508, lng: 78.4337035 },
  },
  hours: {
    short: 'Open 24 hours, every day',
    /** Shown next to every "24 hours" (client change list, 2026-12-15): who is on site when. */
    staff: 'Consultants 9 AM to 5 PM, support staff through the night',
    long: 'Open 24 hours, every day (consultants 9 AM to 5 PM, support staff through the night)',
    days: 'every day, 24 hours',
    /** schema.org openingHours; update together with `long`. */
    schema: ['Mo-Su 00:00-23:59'],
  },
  parking: 'Parking is available at the centre.',
  /**
   * Nearest metro and landmarks, from OpenStreetMap (2026-12-17, owner: "check from Google Maps"). Distances are in a straight
   * line, so the text says "about"; the walk or drive is longer.
   */
  /** The patient app, "Bharosa: Talk to a Clinician" (store links from bharosaconnect.com, owner 2026-12-17). */
  app: {
    name: 'Bharosa: Talk to a Clinician',
    playStore: 'https://play.google.com/store/apps/details?id=com.bharosaconnect.app',
    appStore: 'https://apps.apple.com/in/app/id6823255403',
  },
  gettingHere: {
    metro: 'Nearest metro: Road No. 5 Jubilee Hills station on the Blue Line, about 1.6 km away.',
    landmarks: 'Near Asha Hospital, the Nandi Nagar bus stop and Banjara Hills Police Station.',
  },
  /**
   * Fees are not printed on the website (owner, 2026-11-13): online booking shows the fee before payment, and the
   * front desk tells callers and walk-ins. The amounts live in the database settings (booking.appointment_types).
   */
  fees: {
    howToKnow: 'We can tell you the fee by phone or WhatsApp before you book.',
  },
  /** Service-model facts confirmed by the owner (2026-11-13). FAQ hub answers use them through tokens. */
  serviceFacts: {
    online: 'consultations are available in person, by video and by phone',
    insurance: 'many health insurance policies are accepted; the front desk can check yours before your visit',
    referral: 'your psychiatrist refers you directly, and the Bharosa team arranges the admission or stay with you and your family',
  },
  /**
   * Plain links only: no map embed or map script on the site (CLAUDE.md §4 rule 12). `mapsUrl` opens the hospital's Google
   * Business Profile (its listing ID, from the owner's Maps link of 2026-12-17); directions go to the same pin.
   */
  mapsUrl: 'https://maps.google.com/?cid=11323773061178554587',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.4199508%2C78.4337035',
  patientPortalUrl: null as string | null, // Phase 3
  /** The network's own profiles, as linked from bharosahospitals.com (owner, 2026-11-13; D-051). */
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/bharosaneuropsychiatryhospital/' as string | null },
    { label: 'Facebook', href: 'https://www.facebook.com/p/Bharosa-NEURO-Psychiatry-Hospitals-61573830419066/' as string | null },
    { label: 'YouTube', href: 'https://www.youtube.com/@BharosaNeuroPsychiatryHospital' as string | null },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bharosa-neuo-psychiatry-hospitals/' as string | null },
  ],
  /** DPDP grievance officer (CLAUDE.md §13, D-050). No person is named (owner, 2026-12-13): the role, email and phone only. */
  grievanceOfficer: {
    designation: 'Grievance Officer',
    email: 'grievance@bharosamindcenter.com',
    phone: '+91 63010 47730',
    /** When the grievance officer can be reached (owner, 2026-12-17). */
    hours: '10 am to 6 pm',
  },
} as const;

/**
 * Refund and cancellation terms for online bookings (/refund-cancellation/). One source for the numbers the
 * page and the terms show. Text awaits Bharosa's legal review (docs/website-launch-notes.md A5).
 */
export const refundPolicy = {
  /** Cancel at least this many hours before the appointment for a full refund. */
  cancelNoticeHours: 24,
  /** Usual time for a refund to reach the original payment method. */
  refundWorkingDays: '5–7',
} as const;

/** When the legal pages were last changed (shown as "Last updated"). */
export const legalUpdatedOn = new Date('2026-12-17');

/**
 * Build-time booking switch (CLAUDE.md §10), `PUBLIC_BOOKING_MODE`:
 * - `request` (default, Phase 1): every Book link goes to the call-back request form on the contact page.
 * - `live` (Phase 2): Book links go to the booking pages in apps/patient (`${PUBLIC_BOOKING_API_URL}/book`).
 * The call-back form itself is unchanged in both modes. `live` adds one small script, on doctor pages only (NextTimes).
 */
export const bookingMode: 'request' | 'live' = import.meta.env.PUBLIC_BOOKING_MODE === 'live' ? 'live' : 'request';
const bookingOrigin = ((import.meta.env.PUBLIC_BOOKING_API_URL as string | undefined) ?? '').replace(/\/$/, '');
const requestForm = `${BRANCH_BASE}/contact/#request`;
const liveBooking = bookingMode === 'live' && bookingOrigin !== '';

/**
 * Doctors who can be booked online now, by page slug: `PUBLIC_BOOKING_DOCTORS`, comma-separated. Their own page, cards
 * and buttons open online booking even in `request` mode, so booking can open one doctor at a time while day care,
 * counselling and the other doctors keep the request form. Empty: every doctor follows `PUBLIC_BOOKING_MODE`.
 */
const onlineDoctors = ((import.meta.env.PUBLIC_BOOKING_DOCTORS as string | undefined) ?? '')
  .split(',')
  .map((d) => d.trim())
  .filter(Boolean);
export const booksOnline = (slug: string): boolean =>
  bookingOrigin !== '' && (onlineDoctors.length > 0 ? onlineDoctors.includes(slug) : liveBooking);

/** The doctor whose page this is, or null. */
const doctorOnPage = (pathname: string): string | null => pathname.match(/\/doctors\/([a-z0-9-]+)\/$/)?.[1] ?? null;

/**
 * Button wording: "Book" only once online booking is live; until then every button opens the call-back form and
 * says "Request" (site audit 2026-12-01: the site promised online booking it did not have).
 */
const buttonWords = (live: boolean) => ({
  long: live ? 'Book an appointment' : 'Request an appointment',
  /** Header button: short enough to fit beside the nav from 1000 px. */
  header: live ? 'Book appointment' : 'Request appointment',
  short: live ? 'Book' : 'Request',
});
export const bookLabel = {
  ...buttonWords(liveBooking),
  first: liveBooking ? 'Book a first consultation' : 'Request a first consultation',
  assessment: liveBooking ? 'Book an assessment' : 'Request an assessment',
  live: liveBooking,
} as const;
/** The same words for one doctor, and for the header and phone bar of a page (a doctor's page speaks for that doctor). */
export const bookLabelFor = (slug: string) => buttonWords(booksOnline(slug));
export const bookLabelOn = (pathname: string) => {
  const doctor = doctorOnPage(pathname);
  return doctor ? bookLabelFor(doctor) : buttonWords(liveBooking);
};

/** Online booking for one appointment type (keys from the `booking.appointment_types` setting). */
const bookType = (type: 'new_consultation' | 'follow_up' | 'day_care_assessment') =>
  liveBooking ? `${bookingOrigin}/book?type=${type}` : requestForm;

/**
 * Online booking with one doctor. Their page slug is also their link name in the booking system (platform D-092); a
 * doctor who is not bookable online yet gets a note there, never another doctor without being told.
 */
const bookDoctor = (slug: string) => (booksOnline(slug) ? `${bookingOrigin}/book?doctor=${slug}` : requestForm);

export const routes = {
  home: `${BRANCH_BASE}/`,
  services: `${BRANCH_BASE}/services/`,
  service: (slug: string) => `${BRANCH_BASE}/services/${slug}/`,
  dayCare: `${BRANCH_BASE}/services/day-care/`,
  /** The 90-day residential programme (Figma W-17, platform D-130). */
  ninetyDay: `${BRANCH_BASE}/services/90-day-programme/`,
  doctors: `${BRANCH_BASE}/doctors/`,
  doctor: (slug: string) => `${BRANCH_BASE}/doctors/${slug}/`,
  firstVisit: `${BRANCH_BASE}/#first-visit`,
  /** FAQ hub (D-046). `faq(anchor)` links one question or a category section. */
  faqs: `${BRANCH_BASE}/mental-health-faqs/`,
  faq: (anchor: string) => `${BRANCH_BASE}/mental-health-faqs/#${anchor}`,
  blog: `${BRANCH_BASE}/blog/`,
  post: (slug: string) => `${BRANCH_BASE}/blog/${slug}/`,
  blogRss: `${BRANCH_BASE}/blog/rss.xml`,
  contact: `${BRANCH_BASE}/contact/`,
  /** `request` mode: the request form on the contact page. `live` mode: the booking pages (BK-01). */
  book: liveBooking ? `${bookingOrigin}/book` : requestForm,
  bookType,
  bookDoctor,
  /** One doctor's free times for an appointment type (public JSON from the booking site). Used for doctors who book online. */
  slotsApi: (slug: string, type: string) => `${bookingOrigin}/api/slots?doctor=${slug}&type=${type}`,
  /** On the home page in `request` mode, Book scrolls to the call-back form on the page instead of leaving it. */
  bookOnHome: liveBooking ? `${bookingOrigin}/book` : '#callback',
  bookDoctorOnHome: (slug: string) => (booksOnline(slug) ? bookDoctor(slug) : '#callback'),
  /** Book in the header and the phone bar: on the home page its own form, on a doctor's page that doctor. */
  bookFrom: (pathname: string): string => {
    if (pathname === `${BRANCH_BASE}/`) return routes.bookOnHome;
    const doctor = doctorOnPage(pathname);
    return doctor ? bookDoctor(doctor) : routes.book;
  },
  /** Always the call-back request form, whatever the booking mode. */
  requestCallback: requestForm,
  about: '/about/',
  /** A section of the About page, e.g. `aboutSection('founder-title')`. */
  aboutSection: (id: string) => `/about/#${id}`,
  /** News and events from across the network (src/content/updates/). */
  news: '/news/',
  newsItem: (slug: string) => `/news/${slug}/`,
  /** Photos from across the Bharosa network (src/pages/gallery.astro). */
  gallery: '/gallery/',
  lbNagar: '/lb-nagar/',
  kothapet: '/kothapet/',
  achampet: '/achampet/',
  privacy: '/privacy/',
  terms: '/terms/',
  refundCancellation: '/refund-cancellation/',
  grievance: '/privacy/#grievance-officer',
  /** Home page sections linked from the menu (client change list, 2026-12-15). */
  emergency: '/#emergency',
  homeCare: '/#home-care',
  counselling: '/services/counselling-and-therapy/',
  internship: '/internship/',
} as const;

/** Policy links shown in every footer (also what payment-gateway site checks look for). */
export const legalNav = [
  { label: 'Privacy notice', href: routes.privacy },
  { label: 'Terms of use', href: routes.terms },
  { label: 'Refund & cancellation', href: routes.refundCancellation },
  { label: 'Contact', href: routes.contact },
  { label: 'Grievance officer', href: routes.grievance },
] as const;

export const mainNav = [
  { label: 'Emergency', mobileLabel: 'Emergency care, 24 hours', href: routes.emergency, emphasis: 'danger' },
  { label: 'Services', href: routes.services },
  { label: 'Counselling', mobileLabel: 'Counselling and therapy', href: routes.counselling },
  { label: 'Home care', href: routes.homeCare },
  { label: 'Day care', href: routes.dayCare },
  { label: '90-day programme', mobileLabel: '90-day residential programme', href: routes.ninetyDay },
  { label: 'Doctors', href: routes.doctors },
  { label: 'Your first visit', href: routes.firstVisit },
  { label: 'FAQs', mobileLabel: 'Mental health FAQs', href: routes.faqs },
  { label: 'Guides and articles', href: routes.blog },
  { label: 'About Bharosa', href: routes.about },
  { label: 'Dr. A. Uday Kiran', mobileLabel: 'Dr. A. Uday Kiran, founder', href: routes.aboutSection('founder-title') },
  { label: 'News and media', href: routes.news },
  { label: 'Gallery', href: routes.gallery },
  { label: 'Internship', mobileLabel: 'Internships', href: routes.internship },
  { label: 'Contact', mobileLabel: 'Contact and visit', href: routes.contact },
] as const;

/**
 * Desktop header (C8): the visitor guides sit under one "Patient guide" menu and the services under "Services"; the
 * mobile menu keeps the flat `mainNav` list.
 */
export const desktopNav = [
  { label: 'Emergency', href: routes.emergency, emphasis: 'danger' },
  {
    label: 'Services',
    children: [
      { label: 'All services', note: 'Every condition and service we treat', href: routes.services },
      { label: 'Counselling', note: 'Counselling, therapy and assessments', href: routes.counselling },
      { label: 'Home care', note: 'Treatment support at home', href: routes.homeCare },
      { label: '90-day programme', note: 'A stay in our private rooms, for every condition', href: routes.ninetyDay },
    ],
  },
  { label: 'Day care', href: routes.dayCare },
  { label: 'Doctors', href: routes.doctors },
  {
    label: 'Patient guide',
    children: [
      { label: 'Your first visit', note: 'What happens, step by step', href: routes.firstVisit },
      { label: 'Mental health FAQs', note: 'Answers to common questions', href: routes.faqs },
      { label: 'Guides and articles', note: 'Reviewed by our doctors', href: routes.blog },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'About Bharosa', note: 'Our story and what we stand for', href: routes.about },
      { label: 'Dr. A. Uday Kiran', note: 'Our founder and his journey', href: routes.aboutSection('founder-title') },
      { label: 'Books and recognition', note: 'Published works and awards', href: routes.aboutSection('books-title') },
      { label: 'Our centres', note: 'Four centres in Telangana', href: routes.aboutSection('network-title') },
      { label: 'News and media', note: 'Events and press coverage', href: routes.news },
      { label: 'Gallery', note: 'Photos from our centres and events', href: routes.gallery },
      { label: 'Internship', note: 'Train with our clinical team', href: routes.internship },
    ],
  },
  { label: 'Contact', href: routes.contact },
] as const;

export const footerCare = [
  { label: 'Psychiatry consultation', href: routes.service('psychiatry-consultation') },
  { label: 'Depression', href: routes.service('depression') },
  { label: 'Anxiety and panic', href: routes.service('anxiety') },
  { label: 'Stress and burnout', href: routes.service('stress-and-burnout') },
  { label: 'Sleep problems', href: routes.service('sleep') },
  { label: 'Counselling and therapy', href: routes.service('counselling-and-therapy') },
  { label: 'Child and adolescent', href: routes.service('child-and-adolescent') },
  { label: 'Psychiatric day care', href: routes.dayCare },
  { label: '90-day programme', href: routes.ninetyDay },
  { label: 'All services', href: routes.services },
] as const;

/** Footer "Help" column: reading and planning a visit. */
export const footerHelp = [
  { label: 'Your first visit', href: routes.firstVisit },
  { label: 'Mental health FAQs', href: routes.faqs },
  { label: 'Second opinion', href: routes.service('second-opinion') },
  { label: 'Our doctors', href: routes.doctors },
  { label: 'Guides and articles', href: routes.blog },
  { label: 'News and events', href: routes.news },
  { label: 'Gallery', href: routes.gallery },
  { label: 'Internship', href: routes.internship },
  { label: 'About Bharosa', href: routes.about },
] as const;

/**
 * Footer descriptor (SEO plan §8): brand, location and only the services actually offered, in one line.
 * Not a keyword list.
 */
export const footerDescriptor = `${site.name}, ${site.branch}, ${site.address.city} – psychiatry, counselling, emergency and acute care, and mental health support.`;

export const network = [
  { label: 'Mind Center, Banjara Hills', href: routes.home },
  { label: 'Hospital, LB Nagar (NABH)', href: routes.lbNagar },
  { label: 'Long-stay care, Kothapet', href: routes.kothapet },
  { label: 'Eternal Home, Achampet', href: routes.achampet },
] as const;

export const fullAddress = () => {
  const a = site.address;
  return `${a.building}, ${a.street}, ${a.locality}, ${a.area}, ${a.city} ${a.postalCode}`;
};
