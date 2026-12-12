import { test, expect } from 'vitest';
import { site } from '../../src/data/site';
import { organizationJsonLd } from '../../src/lib/seo';

const ld = organizationJsonLd(site, {
  url: 'https://academykira.com/',
  logo: 'https://academykira.com/logo.png',
  image: 'https://academykira.com/og.png',
});

test('JSON-LD: lembaga kursus lokal dengan nama, url, logo', () => {
  expect(ld['@context']).toBe('https://schema.org');
  expect(ld['@type']).toEqual(['EducationalOrganization', 'LocalBusiness']);
  expect(ld.name).toBe('KIRA Academy');
  expect(ld.url).toBe('https://academykira.com/');
  expect(ld.logo).toBe('https://academykira.com/logo.png');
  expect(ld.image).toBe('https://academykira.com/og.png');
});

test('JSON-LD: kontak dari site.ts (telepon internasional, email, Instagram)', () => {
  expect(ld.telephone).toBe('+6281295031000');
  expect(ld.email).toBe('admisikira@gmail.com');
  expect(ld.sameAs).toEqual(['https://www.instagram.com/kira_academy/']);
});

test('JSON-LD: alamat terstruktur, titik peta & area layanan', () => {
  expect(ld.address).toEqual({
    '@type': 'PostalAddress',
    streetAddress: 'Ruko Daan Mogot Baru, Jl. Bedugul No.15a Blok 5B, RT.8/RW.12',
    addressLocality: 'Kalideres, Jakarta Barat',
    addressRegion: 'DKI Jakarta',
    postalCode: '11840',
    addressCountry: 'ID',
  });
  expect(ld.geo).toEqual({ '@type': 'GeoCoordinates', latitude: -6.148316, longitude: 106.708004 });
  expect(ld.hasMap).toBe('https://maps.app.goo.gl/isP6mHfPRoXkJAxd9');
  expect(ld.areaServed).toBe('Jakarta Barat');
});

test('alamat terstruktur konsisten dengan alamat lengkap di site.ts', () => {
  expect(site.address).toContain(site.postalAddress.streetAddress);
  expect(site.address).toContain(site.postalAddress.postalCode);
});
