export type ChatChannel = 'instagram' | 'whatsapp';

export interface SiteConfig {
  name: string;
  instagram: { handle: string; url: string };
  /** '' sampai nomor admin ada; format '62812…' */
  whatsapp: string;
  /** '' sampai dikirim owner */
  email: string;
  /** Sekarang = URL Instagram; nanti URL pendaftaran LMS */
  registerUrl: string;
  address: string;
  /** '' sampai share link Google Maps resmi ada */
  mapsPlaceUrl: string;
}
