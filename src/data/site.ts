import type { SiteConfig } from './types';

/**
 * SATU-SATUNYA tempat untuk mengubah kontak & link di website.
 * - Nomor WA admin sudah ada  → isi `whatsapp` (format 62812xxxx). Tombol "Chat Admin" otomatis pindah ke WhatsApp.
 * - `registerUrl`             → formulir pendaftaran calon siswa di LMS (tombol "Daftar Sekarang").
 */
export const site: SiteConfig = {
  name: 'KIRA Academy',
  instagram: { handle: '@kira_academy', url: 'https://www.instagram.com/kira_academy/' },
  whatsapp: '6281295031000', // WA admin (+62 812-9503-1000)
  email: 'admisikira@gmail.com',
  registerUrl: 'https://lms.academykira.com/daftar',
  address:
    'Ruko Daan Mogot Baru, Jl. Bedugul No.15a Blok 5B, RT.8/RW.12, Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840',
  mapsPlaceUrl: 'https://maps.app.goo.gl/isP6mHfPRoXkJAxd9', // tombol Petunjuk Arah
  mapsCoords: '-6.148316,106.708004', // titik ruko dari link Google Maps di atas (untuk peta tersemat)
  // Alamat yang sama, dipecah untuk Google (data terstruktur). Ubah bersamaan dengan `address`.
  postalAddress: {
    streetAddress: 'Ruko Daan Mogot Baru, Jl. Bedugul No.15a Blok 5B, RT.8/RW.12',
    addressLocality: 'Kalideres, Jakarta Barat',
    addressRegion: 'DKI Jakarta',
    postalCode: '11840',
    addressCountry: 'ID',
  },
};
