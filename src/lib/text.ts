/**
 * Small text helpers for headings and short labels (site review 2026-12-13).
 *
 * `keepName` glues titles and initials to the name that follows ("Dr. A. Uday Kiran" never breaks as "Dr. A." /
 * "Uday Kiran") and keeps short place names whole ("LB Nagar", "Road No. 14"). It inserts no-break spaces
 * (U+00A0), so use it only for visible text, never for structured data, URLs or attributes that are compared.
 */
const NBSP = ' ';

/** True when an image's alt text marks it as a design render (every render's alt text starts this way). */
export const isRender = (alt: string | undefined): boolean => /^Design render\b/i.test(alt ?? '');

export function keepName(text: string): string {
  return text
    .replace(/\b(Dr\.|[A-Z]\.)\s+(?=[A-Z])/g, `$1${NBSP}`)
    .replace(/\bLB Nagar\b/g, `LB${NBSP}Nagar`)
    .replace(/\bRoad No\. (\d+)/g, `Road No.${NBSP}$1`)
    .replace(/\b(MBBS|MD|MS|DNB|DM|DPM) \(/g, `$1${NBSP}(`)
    .replace(/\bReg\. No\. /g, `Reg.${NBSP}No.${NBSP}`);
}
