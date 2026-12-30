import type { ImageMetadata } from 'astro';
import { routes } from './site';
import timesHealthAward from '@/assets/news/times-health-award-2026.jpg';
import hybizAward from '@/assets/news/hybiz-award.jpg';
import apjKalamCeremony from '@/assets/honours/apj-kalam-award-ceremony.webp';
import vaidyaSree from '@/assets/honours/vaidya-sree-award-2026.webp';
import governorMeeting from '@/assets/news/governor-meeting.webp';
import timesProfilingClip from '@/assets/news/times-health-excellence-profiling-2026.jpg';
import icmrCertificate from '@/assets/honours/icmr-nie-certification.webp';
import sleepWebinar from '@/assets/news/sleep-webinar-2026-12-25.webp';

/**
 * Honours, awards and certifications of Bharosa and its founder (home "Honours and recognition", src/components/home/Honours.astro).
 * Facts only: the name of the award, who gave it and when. Award names are quoted as given (CLAUDE.md rule 4:
 * no claims of our own). `fit: 'contain'` shows a poster or certificate whole instead of cropping it.
 */
export type Honour = {
  title: string;
  by: string;
  when?: string;
  who: 'Bharosa' | 'Dr. A. Uday Kiran';
  image: ImageMetadata;
  alt: string;
  fit?: 'cover' | 'contain';
  href?: string;
  /** Card label icon: `award` (default) or `calendar` for an event. */
  icon?: 'award' | 'calendar';
};

export const honours: Honour[] = [
  {
    // Upcoming event, first while it is current (owner, 2026-12-17). Text from Bharosa's own announcement and poster.
    // Remove after 25 December 2026, or move it down the list.
    title: "Free webinar: Why Can't I Sleep?",
    by: 'Understanding sleep problems, with Dr. Raj Kumar, Consultant Psychiatrist. 6:00 PM to 7:00 PM IST, live on Zoom',
    when: '25 Dec 2026',
    who: 'Bharosa',
    image: sleepWebinar,
    alt: "Why Can't I Sleep? free webinar poster with Dr. Raj Kumar, Bharosa Neuro Psychiatry Hospitals, 25 December 2026",
    fit: 'contain',
    href: routes.newsItem('sleep-webinar-2026-12-25'),
    icon: 'calendar',
  },
  {
    // Official name as on bharosahospitals.com (owner, 2026-12-17: "fetch from main website").
    title: 'Times Health Excellence Award 2026',
    by: 'Excellence in Neuro Psychiatry, The Times of India, Telangana & AP, Park Hyatt, Hyderabad',
    when: 'Nov 2026',
    who: 'Bharosa',
    image: timesHealthAward,
    alt: 'Dr. A. Uday Kiran on stage receiving the trophy and certificate for Bharosa at The Times of India health awards 2026',
    href: routes.newsItem('times-health-award-neuropsychiatry'),
  },
  {
    // Press feature, not an award (owner, 2026-12-14). The date is not on the clipping, so none is shown.
    title: 'Featured in Times Health Excellence Profiling',
    by: '“Mental Health is as Important as Physical Health: Bharosa’s Focus on Awareness and Care”',
    who: 'Bharosa',
    image: timesProfilingClip,
    alt: 'Newspaper article titled "Mental Health is as Important as Physical Health: Bharosa’s Focus on Awareness and Care", with a photo of Dr. A. Uday Kiran',
    fit: 'contain',
    href: `${routes.about}#media-title`,
  },
  {
    title: 'HYBIZ TV Healthcare Awards 2026',
    by: '6th edition, for mental health and de-addiction care',
    when: 'Nov 2026',
    who: 'Bharosa',
    image: hybizAward,
    alt: 'HYBIZ TV Healthcare Awards 2026 poster with Dr. Uday Kiran and the award trophy',
    href: routes.newsItem('hybiz-tv-healthcare-awards'),
  },
  {
    title: '16th Vaidya Sree Award',
    by: 'Presented by the Mother Foundation',
    when: '2026',
    who: 'Dr. A. Uday Kiran',
    image: vaidyaSree,
    alt: 'Vaidya Sree Award 2026 graphic with the award medal and Dr. A. Uday Kiran',
  },
  {
    title: 'Dr. APJ Abdul Kalam Award',
    by: 'Excellence in Psychiatry & Mental Health Care, presented by Act Now at HITEX, Hyderabad',
    when: 'Aug 2025',
    who: 'Dr. A. Uday Kiran',
    image: apjKalamCeremony,
    alt: 'Dr. Uday Kiran on stage receiving the Dr. APJ Abdul Kalam Award',
  },
  {
    title: 'Met the Governor of Telangana',
    by: 'Raj Bhavan, Hyderabad, and the launch of 100 Stories of Healing',
    when: '30 May 2026',
    who: 'Dr. A. Uday Kiran',
    image: governorMeeting,
    alt: 'Dr. Uday Kiran presenting the book 100 Stories of Healing to the Governor of Telangana',
    fit: 'contain',
    href: routes.newsItem('meeting-governor-of-telangana'),
  },
  {
    title: 'ICMR–NIE certification',
    by: 'Basic Course in Biomedical Research, as required by the National Medical Commission',
    when: 'Dec 2025',
    who: 'Dr. A. Uday Kiran',
    image: icmrCertificate,
    alt: 'ICMR–National Institute of Epidemiology certificate for the Basic Course in Biomedical Research, awarded to A. Uday Kiran',
    fit: 'contain',
  },
];
