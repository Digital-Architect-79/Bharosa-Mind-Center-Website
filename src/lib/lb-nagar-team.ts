/**
 * Doctors and psychologists at the LB Nagar hospital. Shown on /lb-nagar/ and /doctors/.
 * Roles and qualifications as listed on bharosahospitals.com (owner, 2026-12-13). An empty field renders as nothing.
 * Dr. B. Nikitha Reddy, Dr. Priyanka, Dr. Madhu Vamsi Ganduri, Dr. Pavan Chandanam and Dr. Rajesh Kumar R were
 * removed from the site (owner, 2026-12-14).
 */
import type { ImageMetadata } from 'astro';
import rajKumarPhoto from '@/assets/team/dr-raj-kumar.webp';
import anilPhoto from '@/assets/team/anil-kumar.webp';
import gayathriPhoto from '@/assets/team/rapulu-gayathri.webp';
import raghutejaPhoto from '@/assets/team/dr-raghuteja.webp';
import yaminiPhoto from '@/assets/team/ballepu-yamini.webp';

export interface TeamMember {
  name: string;
  photo?: ImageMetadata;
  role: string;
  quals: string;
}

export const lbNagarTeam: TeamMember[] = [
  { name: 'Dr. Raghuteja', photo: raghutejaPhoto, role: 'Consultant General and Minimally Invasive Surgeon', quals: 'MBBS, DNB, FMAS' },
  { name: 'Dr. Raj Kumar', photo: rajKumarPhoto, role: 'Psychiatrist', quals: 'MBBS, MD (Psychiatry), TSMC Reg. No. TSMC/FMR/15622' },
  { name: 'Anil Kumar', photo: anilPhoto, role: '', quals: '' },
  { name: 'Ballepu Yamini', photo: yaminiPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology' },
  { name: 'Rapulu Gayathri', photo: gayathriPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology' },
];
