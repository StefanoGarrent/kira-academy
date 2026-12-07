import type { ChatChannel, SiteConfig } from '../data/types';

export interface ContactItem {
  kind: 'instagram' | 'whatsapp' | 'email' | 'address';
  label: string;
  href: string;
}

const whatsappUrl = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

export function chatLink(cfg: SiteConfig): { channel: ChatChannel; href: string; label: string } {
  if (cfg.whatsapp) return { channel: 'whatsapp', href: whatsappUrl(cfg.whatsapp), label: 'Chat Admin' };
  return { channel: 'instagram', href: cfg.instagram.url, label: 'Chat Admin' };
}

export function registerLink(cfg: SiteConfig): string {
  return cfg.registerUrl;
}

export function mapsDirectionsUrl(cfg: SiteConfig): string {
  return cfg.mapsPlaceUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cfg.address)}`;
}

export function mapsEmbedUrl(cfg: SiteConfig): string {
  if (cfg.mapsCoords) return `https://www.google.com/maps?q=${cfg.mapsCoords.replace(/\s/g, '')}&z=17&output=embed`;
  return `https://www.google.com/maps?q=${encodeURIComponent(cfg.address)}&output=embed`;
}

export function contactItems(cfg: SiteConfig): ContactItem[] {
  const items: ContactItem[] = [{ kind: 'instagram', label: cfg.instagram.handle, href: cfg.instagram.url }];
  if (cfg.whatsapp) items.push({ kind: 'whatsapp', label: `+${cfg.whatsapp.replace(/\D/g, '')}`, href: whatsappUrl(cfg.whatsapp) });
  if (cfg.email) items.push({ kind: 'email', label: cfg.email, href: `mailto:${cfg.email}` });
  items.push({ kind: 'address', label: cfg.address, href: mapsDirectionsUrl(cfg) });
  return items;
}
