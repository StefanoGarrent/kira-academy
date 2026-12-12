import { test, expect } from 'vitest';
import { chatLink, registerLink, contactItems, mapsDirectionsUrl, mapsEmbedUrl } from '../../src/lib/links';
import type { SiteConfig } from '../../src/data/types';

const base: SiteConfig = {
  name: 'KIRA Academy',
  instagram: { handle: '@kira_academy', url: 'https://www.instagram.com/kira_academy/' },
  whatsapp: '',
  email: '',
  registerUrl: 'https://www.instagram.com/kira_academy/',
  address:
    'Ruko Daan Mogot Baru, Jl. Bedugul, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840',
  mapsPlaceUrl: '',
  postalAddress: {
    streetAddress: 'Ruko Daan Mogot Baru, Jl. Bedugul',
    addressLocality: 'Kalideres, Jakarta Barat',
    addressRegion: 'DKI Jakarta',
    postalCode: '11840',
    addressCountry: 'ID',
  },
};

test('tanpa WA, chat diarahkan ke Instagram', () => {
  expect(chatLink(base)).toEqual({
    channel: 'instagram',
    href: 'https://www.instagram.com/kira_academy/',
    label: 'Chat Admin',
  });
});

test('dengan WA, chat pakai wa.me', () => {
  expect(chatLink({ ...base, whatsapp: '6281234567890' }).href).toBe('https://wa.me/6281234567890');
  expect(chatLink({ ...base, whatsapp: '6281234567890' }).channel).toBe('whatsapp');
});

test('registerLink membaca registerUrl', () => {
  expect(registerLink({ ...base, registerUrl: 'https://app.kiraacademy.id/daftar' })).toBe(
    'https://app.kiraacademy.id/daftar',
  );
});

test('contactItems tidak memuat email/WA kosong', () => {
  const items = contactItems(base);
  expect(items.map((c) => c.kind)).toEqual(['instagram', 'address']);
  expect(items.some((c) => c.href === 'mailto:' || c.href.endsWith('wa.me/'))).toBe(false);
});

test('contactItems memuat email bila ada', () => {
  expect(contactItems({ ...base, email: 'halo@kiraacademy.id' }).find((c) => c.kind === 'email')?.href).toBe(
    'mailto:halo@kiraacademy.id',
  );
});

test('peta jatuh ke pencarian alamat bila belum ada link resmi', () => {
  expect(mapsDirectionsUrl(base)).toBe(
    'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(base.address),
  );
  expect(mapsEmbedUrl(base)).toBe('https://www.google.com/maps?q=' + encodeURIComponent(base.address) + '&output=embed');
  expect(mapsDirectionsUrl({ ...base, mapsPlaceUrl: 'https://maps.app.goo.gl/abc' })).toBe('https://maps.app.goo.gl/abc');
});

test('peta tersemat memakai koordinat tepat bila ada', () => {
  expect(mapsEmbedUrl({ ...base, mapsCoords: '-6.148316,106.708004' })).toBe(
    'https://www.google.com/maps?q=-6.148316,106.708004&z=17&output=embed',
  );
});
