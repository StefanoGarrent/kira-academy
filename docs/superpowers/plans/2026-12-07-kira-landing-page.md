# Landing Page KIRA Academy — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Setiap task yang selesai juga dicentang di `PROGRESS.md`.

**Goal:** Landing page satu halaman (Layout A) untuk KIRA Academy yang menarik dan interaktif di desktop maupun HP, dengan semua tombol kontak/daftar diatur dari satu file data.

**Architecture:** Situs statis Astro. Seluruh isi (kontak, program, kelas, kurikulum, perangkat, FAQ) disimpan di `src/data/*.ts` sebagai data bertipe, dan komponen `.astro` hanya merender data itu. Interaksi (pemilih jenjang, FAQ, menu HP) memakai skrip TypeScript kecil tanpa framework UI. Animasi memakai GSAP + ScrollTrigger yang selalu menghormati `prefers-reduced-motion`.

**Tech Stack:** Astro (versi terbaru dari `npm create astro@latest`), TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), GSAP, `@fontsource/montserrat` + `@fontsource/poppins` (self-hosted), `sharp` untuk menyiapkan aset, Vitest (unit), Playwright Chromium (e2e). Node 24 sudah terpasang.

**Spec:** `docs/superpowers/specs/2026-12-07-kira-landing-page-design.md`

## Global Constraints

- Warna hanya dari palet: Teal `#009B91`, Turquoise `#00BDAA`, Orange `#FF8A00`, White `#FFFFFF`, Light Aqua `#DDF7F3`. Gradien teal `#009B91 → #00BDAA`, gradien orange `#FFB347 → #FF8A00`. Warna teks gelap turunan teal (`#0B3B38`) boleh dipakai untuk keterbacaan.
- Heading memakai Montserrat (500/600/700), isi memakai Poppins (400/500/600).
- Logo memakai PNG dari `referensi/KIRA_Academy_HD_Master_Assets/`. Jangan pakai SVG trace untuk logo, jangan ubah proporsi atau warna, jangan beri efek. Tinggi logo di layar ≥ 72 px kecuali di nav (tinggi 40–48 px; lebar horizontal tetap jauh di atas 72 px).
- Semua teks halaman dalam Bahasa Indonesia. Tagline Inggris dari feed boleh dipakai.
- Jangan mengarang angka, testimoni, harga, jadwal, usia, atau detail Agentic AI/Drone/UGOT.
- Semua link Instagram/WA/email/daftar/peta **hanya** dibaca dari `src/data/site.ts` lewat `src/lib/links.ts`. Tidak ada URL kontak yang di-hardcode di komponen.
- Link Instagram: `https://www.instagram.com/kira_academy/`, dibuka dengan `target="_blank" rel="noopener noreferrer"`.
- Alamat: `Ruko Daan Mogot Baru, Jl. Bedugul, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840`.
- Kurikulum Robotics berisi **17 modul**, 4 kelas pintu masuk, SD dibagi 1–3 dan 4–6.
- Deskripsi hasil riset ditandai `copyStatus: 'draft'` sampai dicek tim KIRA.
- Animasi: `prefers-reduced-motion: reduce` mematikan animasi besar. Konten harus tetap terlihat walaupun JavaScript gagal.
- Target tampilan: desktop 1440×900 dan HP 375×812, keduanya kelas satu.
- Tidak ada analytics atau cookie di versi ini. Setiap tombol CTA diberi atribut `data-cta="<lokasi>-<kanal>"`.
- Commit dilakukan per task di branch `feat/landing-page`, tidak langsung di `main`, dan tidak di-push tanpa izin pemilik.

## Review Focus

1. **Lebar HP 375 px:** tidak boleh ada scroll horizontal, dan tombol melayang tidak boleh menutupi tombol CTA hero/kontak. → tes di Task 9.
2. **JS gagal atau reduced motion:** semua section tetap terlihat (opacity 1), tidak tersangkut di keadaan awal animasi (`opacity:0`). → tes di Task 9.
3. **Nilai kontak kosong** (email, WA, link peta resmi): elemennya tidak tampil atau tertulis "segera tersedia", tidak pernah `mailto:` kosong atau `wa.me/` kosong. → tes di Task 2 dan Task 8.
4. **Keyboard:** menu HP, pemilih jenjang, dan FAQ bisa dipakai dengan Tab/Enter/Space/panah, dan `aria-expanded`/`aria-selected` terbarui. → tes di Task 5, 7, 8.
5. **Dibuka dari browser dalam aplikasi Instagram:** link Instagram absolut `https://`, bukan skema `instagram://`, dan halaman tetap berfungsi tanpa hover. → tes di Task 5 dan Task 6.

---

## Struktur File

```
astro.config.mjs            Astro + Tailwind vite plugin, site URL
playwright.config.ts        project desktop (1440x900) & mobile (Pixel 7), webServer = preview
vitest.config.ts
scripts/prepare-assets.mjs  sharp: logo, feed, potongan ilustrasi → src/assets/
src/styles/global.css       @import tailwind, @theme token brand, font
src/data/site.ts            kontak & link (satu sumber)
src/data/types.ts           tipe bersama
src/data/programs.ts        Robotics, Drone, AI
src/data/classes.ts         4 kelas pintu masuk
src/data/curriculum.ts      17 modul + 5 tahap jalur belajar
src/data/devices.ts         uKit, UGOT, LiteBee, Agentic AI
src/data/faq.ts
src/data/stats.ts           angka count-up, diturunkan dari data
src/lib/links.ts            pembuat URL CTA/kontak/peta
src/layouts/BaseLayout.astro  <head>, SEO, OG, favicon, font
src/components/ui/CtaButton.astro, Icon.astro, Decor.astro (wave/blob/dots SVG)
src/components/sections/Nav, Hero, WhyKira, Programs, ClassFinder, LearningPath,
                        Devices, ForSchools, Gallery, Faq, Contact, Footer, FloatingChat (.astro)
src/scripts/nav.ts, class-finder.ts, faq.ts, gallery.ts, animations.ts
src/pages/index.astro       merangkai semua section
src/assets/                 hasil prepare-assets (di-commit)
docs/research/deskripsi-kelas-perangkat.md  catatan riset + sumber
tests/unit/*.test.ts, tests/e2e/*.spec.ts
PROGRESS.md
```

---

### Task 1: Scaffold proyek, token brand, dan tooling tes

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `tests/e2e/smoke.spec.ts`
- Modify: `.gitignore` (tambah `node_modules/`, `dist/`, `.astro/`, `test-results/`, `playwright-report/`)

**Interfaces:**
- Produces: `BaseLayout` props `{ title: string; description: string; ogImage?: string }`. Kelas Tailwind dari `@theme`: `bg-teal`, `bg-turquoise`, `bg-orange`, `bg-aqua`, `text-ink`, `font-heading`, `font-body`, plus utilitas `bg-grad-teal` dan `bg-grad-orange`. Script npm: `dev`, `build`, `preview`, `test`, `test:e2e`.

- [ ] **Step 1:** Buat branch `git checkout -b feat/landing-page`, lalu buka VS Code dengan `code "C:\Garrent\Coding\Job\Mitsindo\Kira-Academy"`.
- [ ] **Step 2:** Jalankan `npm create astro@latest . -- --template minimal --typescript strict --install --no-git --skip-houston`, lalu `npm i gsap @fontsource/montserrat @fontsource/poppins` dan `npm i -D @tailwindcss/vite tailwindcss vitest @playwright/test sharp`, lalu `npx playwright install chromium`.
- [ ] **Step 3: Tulis smoke test yang gagal** di `tests/e2e/smoke.spec.ts`:

```ts
import { test, expect } from '@playwright/test';
test('halaman memuat dengan judul & font brand', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/KIRA Academy/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  const font = await page.locator('body').evaluate(e => getComputedStyle(e).fontFamily);
  expect(font).toContain('Poppins');
});
```

- [ ] **Step 4:** Jalankan `npm run build && npm run test:e2e -- smoke`. Hasil yang diharapkan: FAIL (judul belum ada).
- [ ] **Step 5:** Implementasikan `global.css` dengan `@theme` berisi nilai palet di atas dan `--font-heading: 'Montserrat'`, `--font-body: 'Poppins'`. Buat `BaseLayout` (`<html lang="id">`, import fontsource dengan weight dari Global Constraints, meta description, OG), dan `index.astro` dengan judul `KIRA Academy — Belajar Robotics, Drone & AI di Jakarta Barat`. Playwright: `webServer: { command: 'npm run preview', port: 4321 }`, projects `desktop` (viewport 1440×900) dan `mobile` (`devices['Pixel 7']`); `use.baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:4321'`, dan `webServer` hanya dipakai bila env itu tidak di-set.
- [ ] **Step 6:** Jalankan `npm run build && npm run test:e2e -- smoke`. Hasil: PASS di kedua project.
- [ ] **Step 7:** Commit `chore: scaffold astro + tailwind + tests`, lalu centang Task 1 di `PROGRESS.md`.

### Task 2: Data kontak dan link (satu sumber)

**Files:**
- Create: `src/data/types.ts`, `src/data/site.ts`, `src/lib/links.ts`, `tests/unit/links.test.ts`

**Interfaces:**
- Produces:

```ts
// src/data/types.ts
export type ChatChannel = 'instagram' | 'whatsapp';
export interface SiteConfig {
  name: string;                         // 'KIRA Academy'
  instagram: { handle: string; url: string };
  whatsapp: string;                     // '' sampai nomor admin ada; format '62812…'
  email: string;                        // '' sampai dikirim owner
  registerUrl: string;                  // sekarang = URL Instagram; nanti URL LMS
  address: string;
  mapsPlaceUrl: string;                 // '' sampai share link resmi ada
}
// src/lib/links.ts
export interface ContactItem { kind: 'instagram' | 'whatsapp' | 'email' | 'address'; label: string; href: string }
export function chatLink(cfg: SiteConfig): { channel: ChatChannel; href: string; label: string };
export function registerLink(cfg: SiteConfig): string;
export function mapsDirectionsUrl(cfg: SiteConfig): string;
export function mapsEmbedUrl(cfg: SiteConfig): string;
export function contactItems(cfg: SiteConfig): ContactItem[];
```

- [ ] **Step 1: Tulis tes yang gagal** `tests/unit/links.test.ts`:

```ts
const base = { name:'KIRA Academy', instagram:{handle:'@kira_academy', url:'https://www.instagram.com/kira_academy/'},
  whatsapp:'', email:'', registerUrl:'https://www.instagram.com/kira_academy/', address:'Ruko Daan Mogot Baru, Jl. Bedugul, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840', mapsPlaceUrl:'' };
test('tanpa WA, chat diarahkan ke Instagram', () => {
  expect(chatLink(base)).toEqual({ channel:'instagram', href:'https://www.instagram.com/kira_academy/', label:'Chat Admin' });
});
test('dengan WA, chat pakai wa.me', () => {
  expect(chatLink({ ...base, whatsapp:'6281234567890' }).href).toBe('https://wa.me/6281234567890');
});
test('registerLink membaca registerUrl', () => {
  expect(registerLink({ ...base, registerUrl:'https://app.kiraacademy.id/daftar' })).toBe('https://app.kiraacademy.id/daftar');
});
test('contactItems tidak memuat email/WA kosong', () => {
  const kinds = contactItems(base).map(c => c.kind);
  expect(kinds).toEqual(['instagram','address']);
  expect(contactItems(base).some(c => c.href === 'mailto:' || c.href.endsWith('wa.me/'))).toBe(false);
});
test('contactItems memuat email bila ada', () => {
  expect(contactItems({ ...base, email:'halo@kiraacademy.id' }).find(c=>c.kind==='email')?.href).toBe('mailto:halo@kiraacademy.id');
});
test('peta jatuh ke pencarian alamat bila belum ada link resmi', () => {
  expect(mapsDirectionsUrl(base)).toBe('https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(base.address));
  expect(mapsEmbedUrl(base)).toBe('https://www.google.com/maps?q=' + encodeURIComponent(base.address) + '&output=embed');
  expect(mapsDirectionsUrl({ ...base, mapsPlaceUrl:'https://maps.app.goo.gl/abc' })).toBe('https://maps.app.goo.gl/abc');
});
```

- [ ] **Step 2:** Jalankan `npx vitest run tests/unit/links.test.ts`. Hasil: FAIL (modul belum ada).
- [ ] **Step 3:** Implementasikan `types.ts`, `site.ts` (nilai persis seperti `base` di atas, beri komentar `// TODO KIRA:` di whatsapp/email/mapsPlaceUrl), dan `links.ts`.
- [ ] **Step 4:** Jalankan `npx vitest run`. Hasil: PASS.
- [ ] **Step 5:** Commit `feat: single-source contact & cta links`, centang di `PROGRESS.md`.

### Task 3: Riset dan data konten (program, kelas, kurikulum, perangkat, FAQ, angka)

**Files:**
- Create: `docs/research/deskripsi-kelas-perangkat.md`, `src/data/programs.ts`, `src/data/classes.ts`, `src/data/curriculum.ts`, `src/data/devices.ts`, `src/data/faq.ts`, `src/data/stats.ts`, `tests/unit/content.test.ts`
- Modify: `src/data/types.ts`

**Interfaces:**
- Consumes: `types.ts` dari Task 2.
- Produces:

```ts
export type Availability = 'available' | 'coming-soon';
export type CopyStatus = 'draft' | 'final';
export interface Program { id: 'robotics'|'drone'|'ai'; title: string; tagline: string; points: string[]; availability: Availability; icon: IconName }
export interface EntryClass { id: string; name: string; levelKey: 'sd-1-3'|'sd-4-6'|'smp'|'sma'; levelLabel: string;
  app: string; language: string; controller: string; summary: string; learn: string[]; copyStatus: CopyStatus; sources: string[] }
export interface Module { order: number; name: string; app: string; language: string; controller: string; note?: string }
export interface Stage { id: string; title: string; tools: string; moduleOrders: number[] }
export interface Device { id: 'ukit'|'ugot'|'litebee'|'agentic-ai'; name: string; kind: string; blurb: string; learn: string[];
  availability: Availability; copyStatus: CopyStatus; sources: string[] }
export interface FaqItem { q: string; a: string }
export interface Stat { value: number; label: string }
export type IconName = 'robot'|'drone'|'ai'|'school'|'people'|'trophy'|'book'|'calendar'|'pin'|'gear'|'code'|'laptop'|'instagram'|'whatsapp'|'mail';
// exports: programs, entryClasses, modules, stages, devices, faq, stats
```

- [ ] **Step 1: Riset.** Cari di web info resmi atau terpercaya tentang: kursus/modul UBTECH uKit (AI Fantasy Zoo, AI Smart Life, AI Magic World, AI Super Builder, Super Assistant, Transformer Workshop, dan lainnya), uCode, UGOT (UBTECH), dan drone edukasi LiteBee. Tulis ringkasan dan URL sumber per item di `docs/research/deskripsi-kelas-perangkat.md`. Kalau suatu modul tidak ditemukan, tulis "tidak ditemukan" dan susun deskripsinya hanya dari perangkat dan bahasa pemrogramannya.
- [ ] **Step 2: Tulis tes yang gagal** `tests/unit/content.test.ts`:

```ts
test('kurikulum robotics 17 modul, urutan 1..17', () => {
  expect(modules).toHaveLength(17);
  expect(modules.map(m => m.order)).toEqual(Array.from({length:17},(_,i)=>i+1));
  expect(modules[0].name).toBe('Fantasy Zoo');
  expect(modules[16].name).toBe('Deep Learning 2');
});
test('5 tahap mencakup setiap modul tepat sekali', () => {
  const all = stages.flatMap(s => s.moduleOrders).sort((a,b)=>a-b);
  expect(all).toEqual(modules.map(m=>m.order));
  expect(stages.map(s=>s.id)).toEqual(['blockly','ucode','arduino','iot','python-ai']);
});
test('4 kelas pintu masuk sesuai Rencana Kelas', () => {
  expect(entryClasses.map(c => [c.name, c.levelLabel])).toEqual([
    ['AI Fantasy Zoo','SD 1–3'], ['AI Smart Life','SD 4–6'], ['AI Magic World','SMP 1–3'], ['AI Super Builder','SMA 1–3']]);
});
test('deskripsi hasil riset bertanda draft', () => {
  // agentic-ai memakai poin resmi feed 04, bukan hasil riset
  for (const c of [...entryClasses, ...devices.filter(d => d.id !== 'agentic-ai')]) {
    expect(c.copyStatus).toBe('draft');
    expect(c.learn.length).toBeGreaterThanOrEqual(2);
  }
});
test('drone, UGOT, agentic AI ditandai segera hadir', () => {
  expect(programs.find(p=>p.id==='drone')!.availability).toBe('coming-soon');
  expect(programs.find(p=>p.id==='ai')!.availability).toBe('coming-soon');
  expect(devices.filter(d=>d.availability==='coming-soon').map(d=>d.id).sort()).toEqual(['agentic-ai','litebee','ugot']);
});
test('angka count-up diturunkan dari data', () => {
  expect(stats).toEqual([{value:17,label:'modul robotics'},{value:4,label:'jenjang kelas'},{value:3,label:'program unggulan'}]);
});
```

- [ ] **Step 3:** Jalankan `npx vitest run tests/unit/content.test.ts`. Hasil: FAIL.
- [ ] **Step 4:** Isi data. `modules` mengikuti 17 baris sheet "Kurikulum" secara berurutan (app/bahasa/kontroler persis dari Excel; perbaiki salah ketik "Wold"/"Aftrer" yang hanya ada di kolom jenjang, tidak dipakai). `stages`: blockly = 1–4 (uKit EDU + Blockly), ucode = 5–7 (uCode + uKit Board), arduino = 8–10 (Arduino, C++), iot = 11–12 (ESP32, IoT, App Inventor), python-ai = 13–17 (Python, ML, Deep Learning). Kelas pintu masuk mengambil app/bahasa/kontroler dari modul Fantasy Zoo (1), Smart Life (3), Magic World (6), dan Super Builder (10). `programs.points` disalin dari feed 02–04. Program AI diberi judul "AI & Agentic AI", dengan poin dari feed 04, dan berstatus coming-soon sesuai spec 5.3. `faq` berisi 6 item: jenjang/usia, lokasi, cara daftar (DM Instagram), perangkat yang dipakai, ekskul untuk sekolah, serta biaya & jadwal (jawaban: "hubungi kami via Instagram"). `stats` dihitung dari `modules.length`, `entryClasses.length`, dan `programs.length`.
- [ ] **Step 5:** Jalankan `npx vitest run`. Hasil: PASS.
- [ ] **Step 6:** Commit `feat: content data from curriculum & research`, centang di `PROGRESS.md` dan tambahkan "Review deskripsi draf" ke daftar Menunggu dari KIRA.

### Task 4: Aset gambar dan elemen grafis

**Files:**
- Create: `scripts/prepare-assets.mjs`, `src/assets/brand/*`, `src/assets/feed/*`, `src/assets/illustrations/*`, `src/components/ui/Icon.astro`, `src/components/ui/Decor.astro`, `public/favicon.png`, `tests/unit/assets.test.ts`

**Interfaces:**
- Produces: file `src/assets/brand/logo-horizontal.png` (lebar 1200), `logo-negative.png` (1200), `symbol.png` (512); `src/assets/feed/feed-01.png … feed-05.png` (1080); `src/assets/illustrations/characters.png`, `mascot.png`; `public/favicon.png` (512). `<Icon name={IconName} class? />` berupa SVG outline bergaya guideline, dengan atribut `data-icon={name}` dan `aria-hidden="true"`. `<Decor variant="wave-top"|"wave-bottom"|"blob-teal"|"blob-orange"|"dots" class? />`.

- [ ] **Step 1: Tulis tes yang gagal** `tests/unit/assets.test.ts` untuk memastikan setiap file di atas ada dan lebarnya sesuai (pakai `sharp(path).metadata()`), serta `logo-horizontal.png` punya channel alpha.
- [ ] **Step 2:** Jalankan `npx vitest run tests/unit/assets.test.ts`. Hasil: FAIL.
- [ ] **Step 3:** Tulis `prepare-assets.mjs`. Script ini meresize PNG master dan feed dari `referensi/`. Untuk ilustrasi, potong area 3 karakter dan area maskot robot dari `referensi/Images/KIRA Academy Brand Guideline Sheet.png` (1536×1024); tentukan koordinat potongan dengan melihat gambarnya, lalu tulis koordinatnya sebagai konstanta bernama di script. Tambahkan `"assets": "node scripts/prepare-assets.mjs"` ke npm scripts, lalu jalankan.
- [ ] **Step 4:** Buat `Icon.astro` (15 ikon `IconName`, stroke 2, sudut membulat, `currentColor`) dan `Decor.astro` (gelombang teal/orange, blob, pola titik).
- [ ] **Step 5:** Jalankan `npx vitest run`. Hasil: PASS. Buka hasil potongan ilustrasi untuk memastikan tidak terpotong atau membawa teks.
- [ ] **Step 6:** Commit `feat: brand assets & decor svg`, centang di `PROGRESS.md` (catat: "ilustrasi = potongan sementara").

### Task 5: Kerangka halaman — Nav, Footer, Chat melayang, SEO

**Files:**
- Create: `src/components/ui/CtaButton.astro`, `src/components/sections/Nav.astro`, `Footer.astro`, `FloatingChat.astro`, `src/scripts/nav.ts`, `tests/e2e/shell.spec.ts`
- Modify: `src/pages/index.astro`, `src/layouts/BaseLayout.astro` (OG image = `feed-01`, favicon)

**Interfaces:**
- Consumes: `site`, `chatLink`, `registerLink`, `contactItems` (Task 2); `Icon`, aset brand (Task 4).
- Produces: `<CtaButton href variant="primary"|"secondary"|"ghost" cta="hero-instagram" external?>`, yang otomatis memberi `target="_blank" rel="noopener noreferrer"` bila `external`. Id anchor section: `#program`, `#jenjang`, `#sekolah`, `#kontak`.

- [ ] **Step 1: Tulis tes yang gagal** `tests/e2e/shell.spec.ts`:
  - `nav memuat logo & link anchor`: `img[alt="KIRA Academy"]` terlihat; link `Program`, `Jenjang`, `Untuk Sekolah`, `Kontak` punya href `#program`, `#jenjang`, `#sekolah`, `#kontak`.
  - `chat melayang ke Instagram`: `[data-cta="float-chat"]` memiliki href `https://www.instagram.com/kira_academy/`, target `_blank`, teks "Chat Admin", ikon `data-icon="instagram"`.
  - `menu HP bisa dipakai keyboard` (project mobile saja): fokus tombol `[aria-controls="mobile-menu"]` → tekan Enter → `aria-expanded="true"` dan menu terlihat → tekan Escape → `aria-expanded="false"` dan fokus kembali ke tombol.
  - `footer pakai logo negatif & alamat`: footer memuat teks "Kalideres".
- [ ] **Step 2:** Jalankan `npm run build && npm run test:e2e -- shell`. Hasil: FAIL.
- [ ] **Step 3:** Implementasikan komponen. Nav menempel di atas (`sticky top-0`), dengan latar putih blur saat di-scroll; `nav.ts` menangani buka/tutup, Escape, dan menutup menu saat link diklik. Tombol "DM Instagram" di nav memakai `registerLink`. Chat melayang memakai `chatLink` dan memberi `padding-bottom` aman di HP.
- [ ] **Step 4:** Jalankan `npm run build && npm run test:e2e -- shell`. Hasil: PASS.
- [ ] **Step 5:** Commit `feat: nav, footer, floating chat`, centang di `PROGRESS.md`.

### Task 6: Hero, Kenapa KIRA, Program Unggulan

**Files:**
- Create: `src/components/sections/Hero.astro`, `WhyKira.astro`, `Programs.astro`, `tests/e2e/top-sections.spec.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `programs`, `registerLink`, `CtaButton`, `Icon`, `Decor`, `illustrations/*`.
- Produces: elemen dengan `data-anim="hero-mascot" | "hero-drone" | "hero-wave"` (dipakai Task 9); kartu program `[data-program="<id>"]`.

- [ ] **Step 1: Tulis tes yang gagal:**
  - Hero `h1` berisi "Robotics", "Drone", dan "AI". `[data-cta="hero-instagram"]` mengarah ke `registerLink` dengan teks "DM kami di Instagram". `[data-cta="hero-sekolah"]` mengarah ke `#sekolah`. Teks "Jakarta Barat" tampil.
  - Ada 4 poin Kenapa KIRA: "praktik & proyek", "instruktur berpengalaman", "SD, SMP, SMA", "reguler, workshop, event" (cocokkan case-insensitive).
  - Ada 3 kartu program. `[data-program="drone"]` dan `[data-program="ai"]` memuat teks "Segera hadir"; `[data-program="robotics"]` tidak.
  - Kartu program di HP bisa dibuka dengan tap: klik kartu → poin "yang dipelajari" terlihat (tanpa hover).
- [ ] **Step 2:** Jalankan tes. Hasil: FAIL.
- [ ] **Step 3:** Implementasikan:
  - **Hero desktop:** dua kolom (teks kiri; ilustrasi karakter + maskot + drone di kanan), latar putih dengan gelombang teal–orange di bawah.
  - **Hero HP:** satu kolom, ilustrasi di atas teks.
  - **Kartu program:** di desktop membalik saat hover atau fokus; di HP dibuka dengan tap dan `aria-expanded`.
- [ ] **Step 4:** Jalankan tes. Hasil: PASS di desktop dan mobile.
- [ ] **Step 5:** Commit `feat: hero, why-kira, programs`, centang di `PROGRESS.md`.

### Task 7: Pemilih Jenjang dan Jalur Belajar

**Files:**
- Create: `src/components/sections/ClassFinder.astro`, `LearningPath.astro`, `src/scripts/class-finder.ts`, `tests/e2e/class-finder.spec.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `entryClasses`, `modules`, `stages`, `registerLink`.
- Produces: `[role="tablist"]` dengan tab `[data-level="<levelKey>"]`; panel `[data-class-panel="<id>"]`; path `[data-anim="path-line"]` dan node `[data-stage="<id>"]` (dipakai Task 9).

- [ ] **Step 1: Tulis tes yang gagal:**
  - Default yang terpilih adalah SD 1–3 dan panel menampilkan "AI Fantasy Zoo".
  - Klik tab SD 4–6 → panel menampilkan "AI Smart Life", tab itu `aria-selected="true"` dan tab lain `"false"`.
  - Keyboard: fokus tab SD 1–3 → ArrowRight dua kali → SMP terpilih, panel "AI Magic World".
  - Panel memuat app, bahasa, dan kontroler (mis. SMA: "Arduino IDE + TinkerCad", "C++", "ESP32"), serta tombol `[data-cta="class-sma-instagram"]` berteks "Tanya kelas ini via Instagram".
  - Jalur belajar menampilkan 5 tahap berurutan blockly → python-ai. Detail "Lihat 17 modul" bisa dibuka dan memuat "Deep Learning 2".
  - Tanpa JS (`javaScriptEnabled: false`): keempat kelas tetap terbaca di halaman.
- [ ] **Step 2:** Jalankan tes. Hasil: FAIL.
- [ ] **Step 3:** Implementasikan:
  - **ClassFinder:** pola ARIA tabs. Tanpa JS, semua panel dirender terlihat; `class-finder.ts` menyembunyikan panel non-aktif setelah halaman dimuat.
  - **LearningPath:** SVG path horizontal zig-zag di desktop dan vertikal di HP. Daftar modul memakai `<details>`.
- [ ] **Step 4:** Jalankan tes. Hasil: PASS.
- [ ] **Step 5:** Commit `feat: class finder & learning path`, centang di `PROGRESS.md`.

### Task 8: Perangkat, Untuk Sekolah, Galeri, FAQ, Kontak & Lokasi

**Files:**
- Create: `src/components/sections/Devices.astro`, `ForSchools.astro`, `Gallery.astro`, `Faq.astro`, `Contact.astro`, `src/scripts/faq.ts`, `src/scripts/gallery.ts`, `tests/e2e/bottom-sections.spec.ts`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `devices`, `faq`, `site`, `contactItems`, `mapsDirectionsUrl`, `mapsEmbedUrl`, `chatLink`, aset feed.

- [ ] **Step 1: Tulis tes yang gagal:**
  - 4 kartu perangkat (uKit, UGOT, LiteBee, Agentic AI); 3 di antaranya memuat "Segera hadir".
  - `#sekolah` memuat "Ekstrakurikuler", "Kunjungan Sekolah", "Workshop", dan tombol `[data-cta="sekolah-chat"]` mengarah ke `chatLink().href`.
  - Galeri memuat 5 gambar feed dengan `alt` deskriptif, link `@kira_academy` ke Instagram, dan bisa digeser dengan tombol berikut/sebelumnya.
  - FAQ: 6 tombol pertanyaan. Enter pada pertanyaan pertama → `aria-expanded="true"` dan jawabannya terlihat; Enter lagi → tertutup.
  - Kontak: alamat lengkap tampil; `iframe[src*="google.com/maps"]` memakai `loading="lazy"`; `[data-cta="kontak-arah"]` mengarah ke `mapsDirectionsUrl`. Dengan email kosong, tidak ada `a[href^="mailto:"]` di halaman dan tidak ada `a[href*="wa.me"]`.
- [ ] **Step 2:** Jalankan tes. Hasil: FAIL.
- [ ] **Step 3:** Implementasikan.
  - **Untuk Sekolah:** latar teal gelap (`#0B3B38`) dengan pola titik.
  - **Galeri:** `scroll-snap` horizontal + tombol; di desktop tampil 3 kartu sekaligus.
  - **FAQ:** tombol dengan `aria-controls`.
  - **Kontak:** dua kolom di desktop (daftar kontak | peta) dan bertumpuk di HP.
- [ ] **Step 4:** Jalankan tes. Hasil: PASS.
- [ ] **Step 5:** Commit `feat: devices, schools, gallery, faq, contact`, centang di `PROGRESS.md`.

### Task 9: Animasi, count-up, dan ketahanan tampilan

**Files:**
- Create: `src/scripts/animations.ts`, `tests/e2e/motion-layout.spec.ts`
- Modify: `src/layouts/BaseLayout.astro` (memuat skrip), `src/components/sections/WhyKira.astro` (stats count-up)

**Interfaces:**
- Consumes: semua `data-anim`, `data-stage`, `stats`.
- Produces: `initAnimations(): void`. Fungsi ini langsung keluar bila `matchMedia('(prefers-reduced-motion: reduce)').matches`. Keadaan awal animasi hanya dipasang lewat kelas `js-anim` di `<html>` yang ditambahkan oleh skrip, sehingga tanpa JS tidak ada elemen yang tersembunyi.

- [ ] **Step 1: Tulis tes yang gagal:**
  - `tanpa scroll horizontal` (desktop & mobile): `document.documentElement.scrollWidth <= innerWidth`.
  - `reduced motion: semua section terlihat`: `page.emulateMedia({ reducedMotion: 'reduce' })` → setiap `main > section` punya opacity computed `1`, dan angka stats langsung tampil `17`, `4`, `3`.
  - `tanpa JS: semua section terlihat`: konteks `javaScriptEnabled:false` → setiap `main > section` punya opacity `1`.
  - `count-up mencapai nilai akhir`: scroll ke stats, tunggu → teks `17`.
  - `chat melayang tidak menutupi CTA` (mobile): bounding box `[data-cta="float-chat"]` tidak bersinggungan dengan `[data-cta="hero-instagram"]` maupun `[data-cta="kontak-arah"]` setelah di-scroll ke masing-masing.
- [ ] **Step 2:** Jalankan tes. Hasil: FAIL (count-up dan sebagian lainnya).
- [ ] **Step 3:** Implementasikan:
  - **Hero:** maskot melambai/melayang, drone melayang, gelombang bergerak pelan.
  - **Parallax kursor:** hanya bila `(hover: hover) and (pointer: fine)`.
  - **Section:** fade/slide-up dengan ScrollTrigger.
  - **Jalur belajar:** `path-line` tergambar dengan `strokeDashoffset` mengikuti scroll.
  - **Count-up:** angka stats menghitung naik.
  - **Beban animasi:** hanya `transform` dan `opacity`.
- [ ] **Step 4:** Jalankan `npm run build && npm run test:e2e`. Hasil: semua PASS.
- [ ] **Step 5:** Commit `feat: motion with reduced-motion & no-js safety`, centang di `PROGRESS.md`.

### Task 10: QA akhir, performa, dan serah terima

**Files:**
- Modify: `PROGRESS.md`, file yang perlu diperbaiki dari temuan QA
- Create: `README.md` (bagian: cara menjalankan, cara mengubah kontak/link di `src/data/site.ts`, cara mengganti ilustrasi, cara deploy)

- [ ] **Step 1:** Jalankan `npm run build`. Hasil: sukses tanpa warning TypeScript. Jalankan `npx vitest run && npm run test:e2e`. Hasil: semua PASS.
- [ ] **Step 2:** Jalankan `npx lighthouse http://localhost:4321 --preset=desktop` dan versi mobile bawaan (dengan `npm run preview` aktif). Targetnya: Performance ≥ 90 di mobile, Accessibility ≥ 95. Perbaiki bila di bawah target.
- [ ] **Step 3:** Ambil screenshot halaman penuh di 1440×900 dan 375×812 lewat panel browser. Tunjukkan ke pemilik proyek dan catat masukannya di `PROGRESS.md`.
- [ ] **Step 4:** Commit `docs: readme & qa fixes`, centang di `PROGRESS.md`.

### Task 11: Deployment ke Vercel (butuh tindakan pemilik)

- [ ] **Step 1:** Pemilik membuat akun Vercel lalu mengimpor repo `StefanoGarrent/kira-academy` (framework: Astro, build `npm run build`, output `dist`). Alternatifnya, pemilik mengotorisasi plugin Vercel lewat `/mcp` agar Claude yang men-deploy. Setelah izin push diberikan, branch `feat/landing-page` di-push.
- [ ] **Step 2:** Buka URL pratinjau. Verifikasi: ulangi `npm run test:e2e` dengan `PLAYWRIGHT_BASE_URL=<url pratinjau>` (`playwright.config.ts` membaca env ini bila ada). Hasil: PASS.
- [ ] **Step 3:** Setelah pemilik setuju, merge ke `main`, dan Vercel menayangkan ke produksi. Domain `kiraacademy.id` dipasang bila sudah tersedia. Centang di `PROGRESS.md`.
