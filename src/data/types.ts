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
  /** Opsional: 'lat,lng' titik ruko untuk peta tersemat (lebih tepat dari pencarian teks alamat) */
  mapsCoords?: string;
  /** Alamat terpecah untuk data terstruktur Google (schema.org). Harus sama dengan `address`. */
  postalAddress: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
}

export type Availability = 'available' | 'coming-soon';
export type CopyStatus = 'draft' | 'final';
export type IconName =
  | 'robot' | 'drone' | 'ai' | 'school' | 'people' | 'trophy' | 'book' | 'calendar'
  | 'pin' | 'gear' | 'code' | 'laptop' | 'instagram' | 'whatsapp' | 'mail';

export interface Program {
  id: 'robotics' | 'drone' | 'ai';
  title: string;
  tagline: string;
  points: string[];
  availability: Availability;
  icon: IconName;
}

export type LevelKey = 'sd-1-3' | 'sd-4-6' | 'smp' | 'sma';

export interface EntryClass {
  id: string;
  name: string;
  levelKey: LevelKey;
  levelLabel: string;
  app: string;
  language: string;
  controller: string;
  summary: string;
  learn: string[];
  copyStatus: CopyStatus;
  sources: string[];
}

export interface Module {
  order: number;
  name: string;
  app: string;
  language: string;
  controller: string;
  note?: string;
}

export interface Stage {
  id: 'blockly' | 'ucode' | 'arduino' | 'iot' | 'python-ai';
  title: string;
  tools: string;
  moduleOrders: number[];
}

export interface Device {
  id: 'ukit' | 'ugot' | 'litebee' | 'agentic-ai';
  name: string;
  kind: string;
  blurb: string;
  learn: string[];
  availability: Availability;
  copyStatus: CopyStatus;
  sources: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Stat {
  value: number;
  label: string;
}
