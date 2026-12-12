import type { SiteConfig } from '../data/types';

interface OrgUrls {
  /** URL halaman utama (absolut) */
  url: string;
  /** URL logo (absolut) */
  logo: string;
  /** URL gambar representatif (absolut) */
  image: string;
}

/**
 * Data terstruktur schema.org agar Google memahami KIRA sebagai tempat kursus
 * di Kalideres, Jakarta Barat (nama, alamat, kontak, titik peta).
 */
export function organizationJsonLd(site: SiteConfig, urls: OrgUrls) {
  const [lat, lng] = (site.mapsCoords ?? '').split(',').map(Number);
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: site.name,
    description:
      'Kursus robotik, coding, drone & AI untuk anak SD, SMP, dan SMA di Kalideres, Jakarta Barat, termasuk ekstrakurikuler sekolah.',
    url: urls.url,
    logo: urls.logo,
    image: urls.image,
    ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
    ...(site.email && { email: site.email }),
    address: { '@type': 'PostalAddress', ...site.postalAddress },
    ...(Number.isFinite(lat) && Number.isFinite(lng) && { geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } }),
    ...(site.mapsPlaceUrl && { hasMap: site.mapsPlaceUrl }),
    areaServed: 'Jakarta Barat',
    sameAs: [site.instagram.url],
  };
}
