import type { SiteConfig } from './types';

/**
 * SATU-SATUNYA tempat untuk mengubah kontak & link di website.
 * - Nomor WA admin sudah ada  → isi `whatsapp` (format 62812xxxx). Tombol "Chat Admin" otomatis pindah ke WhatsApp.
 * - LMS sudah siap            → ganti `registerUrl` ke halaman pendaftaran LMS.
 */
export const site: SiteConfig = {
  name: 'KIRA Academy',
  instagram: { handle: '@kira_academy', url: 'https://www.instagram.com/kira_academy/' },
  whatsapp: '6281295031000', // WA admin (+62 812-9503-1000)
  email: 'admisikira@gmail.com',
  registerUrl: 'https://www.instagram.com/kira_academy/',
  address:
    'Ruko Daan Mogot Baru, Jl. Bedugul No.15 Blok 5B, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840',
  mapsPlaceUrl: '', // TODO KIRA: share link Google Maps lokasi ruko
};
