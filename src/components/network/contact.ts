import { site } from '@/lib/site';

/**
 * The LB Nagar number (+91 95050 58886) is the Bharosa hospital line: 24×7 emergency, phone and WhatsApp
 * (Figma W-10 Visit "Phone and WhatsApp"). Figma also uses it on the Kothapet and Achampet pages.
 * Derived from `site.lbNagarEmergency` so the number lives in one place.
 */
export const hospitalLine = {
  display: site.lbNagarEmergency.display,
  telHref: `tel:${site.lbNagarEmergency.tel}`,
  whatsappHref: `https://wa.me/${site.lbNagarEmergency.tel.replace(/\D/g, '')}`,
} as const;
