/**
 * Doctors and psychologists at the LB Nagar hospital. Shown on /lb-nagar/ and /doctors/.
 * Roles and qualifications as listed on bharosahospitals.com (owner, 2026-12-13). An empty field renders as nothing.
 * Dr. Priyanka, Dr. Madhu Vamsi Ganduri, Dr. Pavan Chandanam and Dr. Rajesh Kumar R were removed from the site
 * (owner, 2026-12-14). Dr. B. Nikitha Reddy was removed and added back the same day, with her earlier details.
 */
import type { ImageMetadata } from 'astro';
import rajKumarPhoto from '@/assets/team/dr-raj-kumar.webp';
import anilReddyPhoto from '@/assets/team/dr-j-anil-reddy.webp';
import gayathriPhoto from '@/assets/team/rapulu-gayathri.webp';
import raghutejaPhoto from '@/assets/team/dr-raghuteja.webp';
import yaminiPhoto from '@/assets/team/ballepu-yamini.webp';
import akhilMannePhoto from '@/assets/team/dr-akhil-manne.webp';
import nikithaPhoto from '@/assets/team/dr-b-nikitha-reddy.webp';
import prathimaPhoto from '@/assets/team/prathima.webp';
// Dr. Raj Kumar's photo is his current one (owner, 2026-12-14). Missing details render as nothing (CLIENT_INPUTS 24).

export interface TeamMember {
  name: string;
  photo?: ImageMetadata;
  role: string;
  quals: string;
  /** Experience, in the person's own words (owner, 2026-12-14). */
  experience?: string;
  /** A published paper: shown as a link under the card. */
  paper?: { label: string; href: string };
}

// Ballepu Yamini and R. Gayathri co-authored this paper with Dr. Ayesha Anjum (IJFMR, Volume 6, Issue 3, 20 May 2024).
const visualProcessingPaper = {
  label: 'Co-author: research paper, IJFMR (2024)',
  href: 'https://doi.org/10.36948/ijfmr.2024.v06i03.20755',
};

export const lbNagarTeam: TeamMember[] = [
  // Added back with her earlier details (owner, 2026-12-14); a real photo is still wanted (CLIENT_INPUTS 24).
  { name: 'Dr. B. Nikitha Reddy', photo: nikithaPhoto, role: 'Chief Psychiatrist', quals: 'MBBS, MD (Psychiatry), IMH Visakhapatnam, TSMC Reg. No. 12065' },
  { name: 'Dr. Raghuteja', photo: raghutejaPhoto, role: 'Consultant General and Minimally Invasive Surgeon', quals: 'MBBS, DNB, FMAS' },
  { name: 'Dr. Raj Kumar', photo: rajKumarPhoto, role: 'Psychiatrist', quals: 'MBBS, MD (Psychiatry), TSMC Reg. No. TSMC/FMR/15622' },
  // Details from the hospital and Dr. Anil Reddy (2026-12-14). His "expert" wording is stated as plain facts (NMC: no
  // claims). Years of experience and registration number to be confirmed (CLIENT_INPUTS 17).
  { name: 'Dr. J. Anil Reddy', photo: anilReddyPhoto, role: 'Duty Medical Officer', quals: 'MBBS', experience: 'ICU and HDU experience; trained in ACLS and BLS' },
  // Name and photo from the owner (2026-12-14); role, degrees and registration to come (CLIENT_INPUTS 24).
  { name: 'Dr. Akhil Manne', photo: akhilMannePhoto, role: 'Duty Medical Officer', quals: '' },
  // A psychologist, not a doctor (owner, 2026-12-17); degrees and registration to come (CLIENT_INPUTS 24).
  { name: 'Prathima', photo: prathimaPhoto, role: 'Psychologist', quals: '' },
  { name: 'Ballepu Yamini', photo: yaminiPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology', experience: '2 years at Bharosa', paper: visualProcessingPaper },
  { name: 'Rapulu Gayathri', photo: gayathriPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology', experience: '2 years at Bharosa', paper: visualProcessingPaper },
];
