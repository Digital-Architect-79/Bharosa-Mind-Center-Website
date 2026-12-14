/**
 * Doctors and psychologists at the LB Nagar hospital. Shown on /lb-nagar/ and /doctors/.
 * Roles and qualifications as listed on bharosahospitals.com (owner, 2026-12-13). An empty field renders as nothing.
 * Dr. B. Nikitha Reddy, Dr. Priyanka, Dr. Madhu Vamsi Ganduri, Dr. Pavan Chandanam and Dr. Rajesh Kumar R were
 * removed from the site (owner, 2026-12-14).
 */
import type { ImageMetadata } from 'astro';
import rajKumarPhoto from '@/assets/team/dr-raj-kumar.webp';
import anilReddyPhoto from '@/assets/team/dr-j-anil-reddy.webp';
import gayathriPhoto from '@/assets/team/rapulu-gayathri.webp';
import raghutejaPhoto from '@/assets/team/dr-raghuteja.webp';
import yaminiPhoto from '@/assets/team/ballepu-yamini.webp';
// New doctors (owner, 2026-12-14): photos supplied, names and details still to come. Local review only; do not publish
// with the bracketed placeholders.
import newPhoto1 from '@/assets/team/lb-nagar-new-1.webp';
import newPhoto3 from '@/assets/team/lb-nagar-new-3.webp';
import newPhoto4 from '@/assets/team/lb-nagar-new-4.webp';
import newPhoto5 from '@/assets/team/lb-nagar-new-5.webp';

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
  { name: 'Dr. Raghuteja', photo: raghutejaPhoto, role: 'Consultant General and Minimally Invasive Surgeon', quals: 'MBBS, DNB, FMAS' },
  { name: 'Dr. Raj Kumar', photo: rajKumarPhoto, role: 'Psychiatrist', quals: 'MBBS, MD (Psychiatry), TSMC Reg. No. TSMC/FMR/15622' },
  // Details from the hospital and Dr. Anil Reddy (2026-12-14). His "expert" wording is stated as plain facts (NMC: no
  // claims). Years of experience and registration number to be confirmed (CLIENT_INPUTS 17).
  { name: 'Dr. J. Anil Reddy', photo: anilReddyPhoto, role: 'Duty Medical Officer', quals: 'MBBS', experience: 'ICU and HDU experience; trained in ACLS and BLS' },
  { name: '[Name: photo 1]', photo: newPhoto1, role: '[Role]', quals: '[Degrees, Reg. No.]' },
  { name: '[Name: photo 3]', photo: newPhoto3, role: '[Role]', quals: '[Degrees, Reg. No.]' },
  { name: '[Name: photo 4]', photo: newPhoto4, role: '[Role]', quals: '[Degrees, Reg. No.]' },
  { name: '[Name: photo 5]', photo: newPhoto5, role: '[Role]', quals: '[Degrees, Reg. No.]' },
  { name: 'Ballepu Yamini', photo: yaminiPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology', experience: '2 years at Bharosa', paper: visualProcessingPaper },
  { name: 'Rapulu Gayathri', photo: gayathriPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology', experience: '2 years at Bharosa', paper: visualProcessingPaper },
];
