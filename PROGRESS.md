# Progres Landing Page KIRA Academy

Terakhir diperbarui: 2026-12-07

Dokumen terkait:
- Desain: `docs/superpowers/specs/2026-12-07-kira-landing-page-design.md`
- Rencana kerja: `docs/superpowers/plans/2026-12-07-kira-landing-page.md`

## Alur pengerjaan

```mermaid
flowchart LR
  A[0. Persiapan<br/>desain & rencana] --> B[1. Fondasi<br/>proyek, data, aset]
  B --> C[2. Bangun halaman<br/>section demi section]
  C --> D[3. Interaksi & animasi]
  D --> E[4. QA<br/>desktop + HP]
  E --> F[5. Review owner]
  F --> G[6. Deploy Vercel]
```

Setiap task diselesaikan dengan urutan: tulis tes → bangun → tes lulus → commit → centang di sini.

## Checklist

### Fase 0 — Persiapan
- [x] Analisis brand guideline, logo, feed Instagram, kurikulum
- [x] Brainstorming kebutuhan & susunan halaman (Layout A)
- [x] Dokumen desain disetujui
- [x] Rencana kerja disetujui

### Fase 1 — Fondasi
- [x] Task 1 · Siapkan proyek Astro + Tailwind + alat tes, warna & font brand
- [x] Task 2 · Data kontak & link dari satu tempat (Instagram sekarang, WA/LMS nanti)
- [x] Task 3 · Riset modul uKit / UGOT / LiteBee + data program, kelas, kurikulum, FAQ
- [x] Task 4 · Aset: logo, feed, ilustrasi sementara, ikon & elemen grafis

### Fase 2 — Bangun halaman
- [x] Task 5 · Navigasi, footer, tombol "Chat Admin" melayang
- [x] Task 6 · Hero, Kenapa KIRA, Program Unggulan
- [x] Task 7 · Pemilih jenjang "Kelas yang cocok untuk anak saya" + Jalur Belajar
- [x] Task 8 · Perangkat, Untuk Sekolah, Galeri, FAQ, Kontak & Peta

### Fase 3 — Interaksi & animasi
- [x] Task 9 · Animasi hero, scroll, count-up; aman untuk HP & reduced motion

### Fase 4 — QA
- [x] Task 10 · Tes lengkap, skor performa, screenshot desktop & HP, README

### Fase 5–6 — Review & rilis
- [x] Revisi animasi dari review internal (kartu program, tab jenjang, jalur belajar, FAQ) + nomor WA
- [ ] Review tampilan oleh owner KIRA (revisi 1: ikon hero & pita gelombang ✅)
- [x] Task 11 · Deploy ke Vercel — live di https://kira-academy-eight.vercel.app (tes e2e 60/60 lulus di situs live; Lighthouse HP: performa 82, aksesibilitas/best practices/SEO 100)

## Menunggu dari KIRA

| Item | Status | Dipakai di |
|---|---|---|
| Nomor WhatsApp admin | ✅ +62 812-9503-1000 (terpasang) | Tombol Chat Admin, Untuk Sekolah, Kontak |
| Alamat email | ✅ admisikira@gmail.com (terpasang) | Kontak |
| Alamat lengkap (No.15a Blok 5B, RT.8/RW.12) + link Google Maps | ✅ terpasang | Kontak, Peta, Petunjuk Arah, Footer, FAQ |
| Detail program Agentic AI | ⏳ ditanyakan ke owner | Kartu AI & Agentic AI |
| Kurikulum Drone (LiteBee) & UGOT | ⏳ sedang disusun | Program & Perangkat |
| File ilustrasi karakter & maskot asli | ⏳ (sementara dipotong dari guideline) | Hero, dekorasi |
| Foto kegiatan asli | ⏳ opsional | Galeri, Hero |
| Review deskripsi kelas & perangkat (draf hasil riset, lihat docs/research/deskripsi-kelas-perangkat.md) | ⏳ siap direview | Pemilih jenjang, Perangkat |
| Domain sendiri | ✅ academykira.com (Rumahweb, deploy otomatis via GitHub Actions + FTPS) | Deploy |
| Tombol daftar ke formulir LMS | ✅ 2026-12-13: semua tombol daftar → https://lms.academykira.com/daftar ("Daftar Sekarang"); Instagram tetap di Galeri & Kontak | Hero, Nav, Pemilih jenjang, Kontak |

## Catatan
- Semua link kontak/daftar diubah di satu file: `src/data/site.ts`.
