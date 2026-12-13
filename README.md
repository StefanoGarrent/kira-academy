# Landing Page KIRA Academy

Website satu halaman KIRA Academy, dibuat dengan [Astro](https://astro.build), Tailwind CSS, dan GSAP.
Progres pengerjaan dipantau di [`PROGRESS.md`](PROGRESS.md).

## Menjalankan di laptop

Butuh Node.js 22.23+ (sudah teruji di Node 24).

```bash
npm install        # sekali saja
npm run dev        # buka http://localhost:4321 — berubah otomatis saat file diedit
npm run build      # membuat versi siap tayang di folder dist/
npm run preview    # melihat hasil build
```

## Mengubah kontak & link (paling sering)

Semua link ada di **satu file**: [`src/data/site.ts`](src/data/site.ts).

| Mau mengubah | Isi field |
|---|---|
| Nomor WhatsApp admin sudah ada | `whatsapp: '62812xxxxxxx'` → tombol "Chat Admin" otomatis pindah ke WhatsApp |
| Email resmi | `email: 'halo@kiraacademy.id'` → muncul di Kontak & Footer |
| Lokasi tepat di Google Maps | `mapsPlaceUrl: 'https://maps.app.goo.gl/...'` → tombol "Petunjuk Arah" |
| Pendaftaran (formulir LMS) | `registerUrl: 'https://lms.academykira.com/daftar'` → semua tombol "Daftar Sekarang" / "Daftar kelas ini" |

## Mengubah isi

| Isi | File |
|---|---|
| Program unggulan (Robotics, Drone, AI) | `src/data/programs.ts` — ubah `availability` ke `'available'` bila kurikulum sudah siap |
| Kelas per jenjang | `src/data/classes.ts` — deskripsi masih `copyStatus: 'draft'`, ubah ke `'final'` setelah dicek |
| Kurikulum 17 modul & 5 tahap | `src/data/curriculum.ts` |
| Perangkat (uKit, UGOT, LiteBee, Agentic AI) | `src/data/devices.ts` |
| FAQ | `src/data/faq.ts` |

Catatan riset & sumber deskripsi: [`docs/research/deskripsi-kelas-perangkat.md`](docs/research/deskripsi-kelas-perangkat.md).

## Gambar

Aset dibuat dari folder `referensi/` (tidak ikut git) dengan `npm run assets`, hasilnya di `src/assets/`.
Ilustrasi karakter & maskot (`src/assets/illustrations/`) **sementara** dipotong dari brand guideline —
ganti file dengan nama yang sama bila file asli dari desainer sudah ada.

## Tes

```bash
npm test           # tes data (Vitest)
npm run test:e2e   # tes tampilan desktop 1440px & HP (Playwright), termasuk aksesibilitas
```

## Deploy

Situs live: **https://academykira.com** (hosting Rumahweb, panel DirectAdmin).

Deploy otomatis lewat GitHub Actions (`.github/workflows/deploy.yml`): setiap merge ke `main`
→ tes unit, cek tipe, build, tes e2e → isi `dist/` di-upload ke `public_html` via FTPS.
Kalau ada tes yang gagal, situs **tidak** diubah. Bisa juga dijalankan manual dari tab
**Actions → Deploy ke Rumahweb → Run workflow**.

Secrets repo yang dipakai: `FTP_SERVER` (`ftp.academykira.com`), `FTP_USERNAME`
(`deploy@academykira.com`, hanya akses `public_html`), `FTP_PASSWORD`.

`public/.htaccess` mengalihkan `www.` dan `http://` ke `https://academykira.com`.
Sitemap (`/sitemap-index.xml`) dan `robots.txt` dibuat otomatis untuk Google Search Console.

Vercel tidak lagi menjadi situs utama: `vercel.json` mengalihkan (308) `kira-academy-eight.vercel.app`
ke `https://academykira.com`. Preview PR di Vercel tetap berfungsi untuk review sebelum merge.
