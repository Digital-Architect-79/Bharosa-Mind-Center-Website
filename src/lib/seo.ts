import { fullAddress, routes, site } from './site';

/** Real, Bharosa-owned profile URLs from `site.social` (for `sameAs`). Empty until one is confirmed. */
export const socialProfiles = () => site.social.map((s) => s.href).filter((h): h is string => !!h);

/**
 * schema.org Hospital for the Banjara Hills branch, on every page. Facts only (NMC 2026: no ratings, reviews
 * or claims), and only what the page footer and location card also show: name, phone, email, address, hours, map.
 */
export function hospitalJsonLd(siteUrl: URL, media?: { logo: string; image: string }) {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    '@id': new URL(`${routes.home}#hospital`, siteUrl).href,
    name: `${site.name} · ${site.branch}`,
    url: new URL(routes.home, siteUrl).href,
    ...(media && { logo: new URL(media.logo, siteUrl).href, image: new URL(media.image, siteUrl).href }),
    telephone: site.phone.tel,
    email: site.email,
    medicalSpecialty: 'Psychiatric',
    parentOrganization: { '@type': 'Hospital', name: site.legalEntity },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.building}, ${a.street}, ${a.locality}, ${a.area}`,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: a.geo.lat, longitude: a.geo.lng },
    openingHours: site.hours.schema,
    hasMap: site.mapsUrl,
    description: `Psychiatry, psychology, de-addiction, day care, inpatient care, and emergency and acute care at ${fullAddress()}.`,
    ...(socialProfiles().length ? { sameAs: socialProfiles() } : {}),
  };
}

export function breadcrumbJsonLd(siteUrl: URL, items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.href, siteUrl).href,
    })),
  };
}
