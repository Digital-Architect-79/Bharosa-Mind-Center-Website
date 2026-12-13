/**
 * Doctors and psychologists at the LB Nagar hospital. Shown on /lb-nagar/ and /doctors/.
 * Roles and qualifications as listed on bharosahospitals.com (owner, 2026-12-13). An empty field renders as nothing.
 */
import type { ImageMetadata } from 'astro';
import nikithaPhoto from '@/assets/team/dr-b-nikitha-reddy.webp';
import priyankaPhoto from '@/assets/team/dr-priyanka.webp';
import madhuPhoto from '@/assets/team/dr-madhu-vamsi-ganduri.webp';
import rajKumarPhoto from '@/assets/team/dr-raj-kumar.webp';
import anilPhoto from '@/assets/team/anil-kumar.webp';
import rajeshPhoto from '@/assets/team/dr-rajesh-kumar-r.webp';
import gayathriPhoto from '@/assets/team/rapulu-gayathri.webp';
import raghutejaPhoto from '@/assets/team/dr-raghuteja.webp';
import pavanPhoto from '@/assets/team/dr-pavan-chandanam.webp';
import yaminiPhoto from '@/assets/team/ballepu-yamini.webp';

export interface TeamMember {
  name: string;
  photo?: ImageMetadata;
  role: string;
  quals: string;
}

export const lbNagarTeam: TeamMember[] = [
  { name: 'Dr. B. Nikitha Reddy', photo: nikithaPhoto, role: 'Chief Psychiatrist', quals: 'MBBS, MD (Psychiatry), IMH Visakhapatnam, TSMC Reg. No. 12065' },
  { name: 'Dr. Priyanka', photo: priyankaPhoto, role: 'Consultant Psychiatrist', quals: 'MBBS, MD (Psychiatry)' },
  { name: 'Dr. Raghuteja', photo: raghutejaPhoto, role: 'Consultant General and Minimally Invasive Surgeon', quals: 'MBBS, DNB, FMAS' },
  { name: 'Dr. Madhu Vamsi Ganduri', photo: madhuPhoto, role: 'Consultant Psychiatrist, Sexologist', quals: 'MBBS, MD (Psychiatry), DNB (Psychiatry), PGCAMH' },
  { name: 'Dr. Pavan Chandanam', photo: pavanPhoto, role: 'Complex Trauma and Joint Replacement Surgeon', quals: 'MBBS, MS (Ortho)' },
  { name: 'Dr. Rajesh Kumar R', photo: rajeshPhoto, role: 'Anaesthetist, ECT', quals: 'MBBS, DNB (Anaesthesia), IDCCM (Critical Care)' },
  { name: 'Dr. Raj Kumar', photo: rajKumarPhoto, role: 'Psychiatrist', quals: 'MBBS, MD (Psychiatry), TSMC Reg. No. TSMC/FMR/15622' },
  { name: 'Anil Kumar', photo: anilPhoto, role: '', quals: '' },
  { name: 'Ballepu Yamini', photo: yaminiPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology' },
  { name: 'Rapulu Gayathri', photo: gayathriPhoto, role: 'Psychologist (Counsellor)', quals: 'M.A. Psychology' },
];
