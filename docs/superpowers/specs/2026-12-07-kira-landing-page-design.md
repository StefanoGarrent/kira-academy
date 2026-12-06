# Desain Landing Page KIRA Academy

Tanggal: 2026-12-07 · Status: draf untuk persetujuan

## 1. Maksud dan alasan

KIRA Academy adalah pusat belajar teknologi (Robotics, Drone, AI) untuk anak dan remaja jenjang SD–SMA. Lokasi kelas on-site: Ruko Daan Mogot Baru, Jl. Bedugul, Kalideres, Kec. Kalideres, Kota Jakarta Barat, DKI Jakarta 11840. KIRA juga mengisi ekstrakurikuler teknologi di sekolah.

Landing page ini adalah wajah KIRA untuk **calon klien**:

- **Orang tua**, dan siapa pun yang ingin mengenal KIRA. Ini pengunjung utama, kebanyakan datang dari Instagram.
- **Pihak sekolah** yang ingin mengisi ekstrakurikuler, kunjungan sekolah, atau workshop.

Halaman harus **menarik, interaktif, dan mengundang** calon klien untuk menghubungi KIRA. Untuk sementara, semua tindakan "daftar" atau "hubungi" diarahkan ke Instagram **@kira_academy** (DM). Nantinya akan diarahkan ke web LMS + CRM KIRA yang sedang dibangun dengan Laravel.

Ukuran keberhasilan: pengunjung paham dalam beberapa detik apa itu KIRA, menemukan kelas yang cocok untuk anaknya (atau paket untuk sekolahnya), lalu menekan tombol untuk menghubungi.

## 2. Tujuan, bukan tujuan, anti-tujuan

**Tujuan**
- Satu halaman panjang (Layout A) yang melayani orang tua dan sekolah.
- Tampilan sama baiknya di **desktop/laptop dan HP**. Desktop bukan sekadar versi HP yang dilebarkan.
- Elemen interaktif yang membuat halaman terasa hidup dan membantu orang tua menemukan kelas yang tepat.
- Semua link kontak dan pendaftaran diatur dari **satu tempat** agar mudah dipindah dari Instagram → WhatsApp → LMS.
- Patuh pada brand guideline KIRA (warna, font, gaya membulat, playful).

**Bukan tujuan (untuk versi ini)**
- Formulir pendaftaran, login, pembayaran, atau integrasi CRM. Itu tugas LMS Laravel.
- Halaman detail per program, blog, atau multi-bahasa.
- Menampilkan harga.
- CMS untuk mengubah isi tanpa developer. Isi diubah lewat satu file data di repo.

**Anti-tujuan (gagal walaupun "berfungsi")**
- Halaman lambat atau patah-patah di HP biasa karena animasi berlebihan.
- Menjanjikan detail yang belum ada, misalnya kurikulum lengkap Drone/UGOT, angka siswa, atau testimoni karangan.
- Pengunjung tidak tahu apa yang terjadi setelah menekan tombol. Tombol ke Instagram harus jelas menyatakan "DM kami di Instagram".
- Tampilan keluar dari brand: warna di luar palet, logo diubah bentuknya, atau logo diberi efek bayangan/glow.

## 3. Batasan

- **Brand:** Teal `#009B91`, Turquoise `#00BDAA`, Orange `#FF8A00`, White `#FFFFFF`, Light Aqua `#DDF7F3`. Gradien teal `#009B91 → #00BDAA`, gradien orange `#FFB347 → #FF8A00`. Heading memakai Montserrat (Bold/SemiBold/Medium), isi memakai Poppins (Regular/Medium/SemiBold). Gaya modern & playful, bersih, ramah, sudut membulat. Elemen grafis: gelombang, blob, pola titik, garis aksen orange. Logo: hormati ruang aman (X = tinggi huruf "K"), jangan mengubah proporsi atau warna, jangan beri efek, jangan diletakkan di latar ramai. Ukuran minimum digital 72 px.
- **Aset yang tersedia** (di `referensi/`):
  - `KIRA_Academy_HD_Master_Assets/`: PNG transparan untuk logo horizontal, vertikal, simbol, monokrom, dan negatif. **Pakai PNG.** SVG di folder itu hasil trace dan bergerigi; hanya `Symbol_Trace.svg` yang boleh dicoba untuk favicon jika hasilnya rapi.
  - `KIRA_Academy_Instagram_Feed/`: 5 desain feed 1080×1080, sudah berisi teks.
  - `Images/`: brand guideline (poster & sheet), infografis ide konten, dan `Logo.jpeg`.
  - `Files/Kurikulum Kira.xlsx`: kurikulum Robotics.
- **Belum tersedia:** file ilustrasi karakter dan maskot terpisah (hanya ada di dalam gambar guideline), foto kegiatan asli, nomor WhatsApp admin, email, kurikulum Drone dan UGOT, testimoni.
- **Pengunjung:** sebagian besar membuka dari Instagram di HP, tapi desktop juga harus memuaskan.
- **Bahasa:** Bahasa Indonesia. Tagline bahasa Inggris dari feed boleh dipakai ("Learn Today, Create Tomorrow.", "Think. Build. Create.", "Explore Beyond Limits.", "Imagine. Explore. Innovate.").

## 4. Pendekatan yang dipertimbangkan

| Pendekatan | Kelebihan | Kekurangan |
|---|---|---|
| **Astro + Tailwind + GSAP, situs terpisah** (dipilih) | Output statis yang cepat. Isi di satu file data. Optimasi gambar bawaan. Komponen interaktif hanya dimuat di bagian yang perlu. Bisa di-hosting di mana saja. Bisa dirilis sekarang tanpa menunggu LMS. | Perlu Node.js untuk build. Codebase terpisah dari LMS. |
| HTML/CSS/JS biasa | Paling sederhana, tanpa build. | Teks dan link tersebar di HTML. Gambar dioptimasi manual. Sulit dikembangkan. |
| Next.js | Cocok jika menyatu dengan aplikasi. | Terlalu berat untuk satu halaman promosi. LMS memakai Laravel, jadi tidak menyatu juga. |
| Di dalam Laravel LMS (Blade) | Satu codebase dan satu domain dengan LMS. | Rilis ikut menunggu LMS yang masih dikerjakan. Gangguan di LMS ikut menjatuhkan halaman promosi. |

**Dipilih: Astro, terpisah dari Laravel.** Pilihan ini diusulkan Claude dan diterima oleh pemilik proyek, yang menyerahkan keputusan teknis. Rencana hubungan dengan LMS: landing page di domain utama (mis. `kiraacademy.id`) dan LMS di subdomain (mis. `app.kiraacademy.id`). Tombol "Daftar" nantinya diarahkan ke LMS cukup dengan mengganti link di file data.

## 5. Yang sudah diputuskan

### 5.1 Struktur halaman (Layout A, dipilih pemilik proyek)

Urutan dari atas ke bawah:

1. **Navigasi**, menempel di atas: logo horizontal, lalu link anchor Program · Jenjang · Untuk Sekolah · Kontak, ditambah tombol "DM Instagram". Di HP menjadi menu hamburger.
2. **Hero**: judul utama (mis. "Belajar Robotics, Drone & AI sejak SD"), subjudul dari feed ("Pusat pembelajaran teknologi untuk anak dan remaja, yang mengembangkan kreativitas, logika, dan keterampilan masa depan."), penyebutan "Jakarta Barat", tombol utama orange **"DM kami di Instagram"**, dan tombol kedua **"Untuk Sekolah ↓"**. Visual berupa ilustrasi karakter dan maskot, bukan foto feed.
3. **Kenapa KIRA**: belajar lewat praktik & proyek · didampingi instruktur berpengalaman · untuk jenjang SD, SMP, SMA · kelas reguler, workshop, dan event khusus (sumber: feed 05).
4. **Program Unggulan**: Robotics, Drone, AI. Poin "yang dipelajari" diambil dari feed 02–04. Drone diberi label "Kurikulum segera hadir — tanya via Instagram".
5. **Kelas per Jenjang + Jalur Belajar** (lihat 5.3).
6. **Perangkat yang Dipakai**: uKit, UGOT, LiteBee, Agentic AI. Ditulis dalam bahasa orang tua (mis. "merakit & memprogram robot", "menerbangkan & memprogram drone"). UGOT juga diberi label "segera hadir".
7. **Untuk Sekolah**: bagian berlatar gelap atau teal yang berbeda nuansa. Isinya ekstrakurikuler rutin · program kunjungan sekolah · paket workshop Robotics/Drone/AI, dengan tombol hubungi (sementara ke Instagram).
8. **Galeri / Ikuti Kami**: 5 feed Instagram dalam bentuk slider, dengan judul "Ikuti kami di @kira_academy" dan link ke profil.
9. **FAQ** model buka-tutup.
10. **Kontak & Lokasi**: Instagram, WhatsApp (sementara diarahkan ke Instagram), email (placeholder), alamat lengkap, Google Maps tersemat, dan tombol "Petunjuk Arah".
11. **Footer**: logo negatif, tagline, kontak singkat, hak cipta.

Ditambah **tombol melayang "Chat Admin"** di pojok kanan bawah, yang mengikuti saat di-scroll. Selama belum ada WhatsApp, ikonnya **Instagram** dan link-nya ke Instagram. Ikon dan link diatur di file data yang sama.

### 5.2 Kontak dan link: satu sumber

Satu file data (mis. `src/data/site.ts`) berisi link Instagram, link "daftar", link "chat admin" beserta jenis ikonnya, nomor WhatsApp (kosong), email (placeholder), alamat, dan link Google Maps. Semua tombol di halaman membaca dari file ini. Bila suatu nilai kosong (mis. email), elemennya disembunyikan atau tampil sebagai "segera tersedia". Placeholder palsu tidak boleh muncul di produksi.

### 5.3 Data kelas dan kurikulum

Sumber: `referensi/Files/Kurikulum Kira.xlsx`, yang hanya berisi kurikulum **Robotics**.

**Kelas pintu masuk** (sheet "Rencana Kelas", dipakai untuk pemilih jenjang):

| Kelas | Jenjang |
|---|---|
| AI Fantasy Zoo | SD 1–3 |
| AI Smart Life | SD 4–6 |
| AI Magic World | SMP 1–3 |
| AI Super Builder | SMA 1–3 |

Pembagian jenjang SD mengikuti sheet "Rencana Kelas" (1–3 / 4–6), bukan sheet "Kurikulum" (1–2 / 3–4 / 5–6). Ini keputusan Claude yang belum dikoreksi pemilik proyek.

**Jalur Belajar** (sheet "Kurikulum", **17 modul**; baris bernomor 1–6 dan 8–18 — nomor 7 hanya salah ketik penomoran, tidak ada modul yang hilang): Fantasy Zoo → uKit Advanced → Smart Life → Adv. Smart Life → Super Assistant → Magic World → Transformer Workshop → Robot Explorer → Super Engineer → Super Builder → AI Connected World (IoT) → AI Future Town → Super Designer → Supervised Learning → Unsupervised Learning → Deep Learning 1 → Deep Learning 2. Di halaman, alur ini diringkas menjadi tahap-tahap besar menurut perangkat dan bahasa: **uKit + Blockly → uCode/uKit Board → Arduino & C++ → ESP32 & IoT → Python, Machine Learning & Deep Learning**. Daftar modul lengkap boleh ditampilkan dalam detail yang bisa dibuka, bukan sebagai tampilan utama.

**Hubungan Robotics dan AI** (dijelaskan pemilik proyek): program Robotics memakai modul-modul resmi dari **uKit** (UBTECH), seperti AI Fantasy Zoo, AI Smart Life, AI Magic World, dan AI Super Builder. Di dalam Robotics juga ada pelajaran AI yang menunjang robotik, sehingga awalan "AI" pada nama kelas itu wajar. Jadi pemilih jenjang dan Jalur Belajar adalah bagian dari **program Robotics**.

**Agentic AI** adalah program **berbeda** dan terpisah dari jalur uKit. Detailnya (isi, sasaran usia, format) **belum diketahui** dan menunggu konfirmasi owner. Sampai ada konfirmasi, kartu AI/Agentic AI hanya memakai poin umum dari feed 04 dan diberi label "segera hadir — tanya via Instagram". Jangan mengarang usia, durasi, atau isi kelas Agentic AI. Isi kartu ini harus diambil dari file data agar mudah diperbarui.

**Deskripsi "yang dipelajari" per kelas** (disetujui pemilik proyek): builder **meriset di internet** modul uKit (AI Fantasy Zoo, AI Smart Life, AI Magic World, AI Super Builder, dan seterusnya), perangkat uKit/uCode, UGOT (UBTECH), dan LiteBee (drone edukasi). Dari hasil riset itu, builder menulis deskripsi singkat yang ramah orang tua untuk tiap kelas dan perangkat. Sumber riset dicatat. Setiap deskripsi ditandai **draf — perlu dicek tim KIRA** (mis. kolom `status: "draft"` di file data dan daftar di checklist), dan baru dianggap final setelah dicek.

Kurikulum Drone (LiteBee) dan UGOT **sedang disusun**. Struktur data harus bisa menerima program baru tanpa mengubah komponen.

### 5.4 Elemen interaktif

Disetujui secara umum oleh pemilik proyek ("menarik, interaktif, mengundang"):

1. **Hero hidup**: maskot melambai atau melayang, drone kecil melayang, gelombang teal–orange bergerak pelan. Di desktop ada parallax halus mengikuti kursor; di HP diganti animasi otomatis yang ringan.
2. **"Kelas yang cocok untuk anak saya"**: pilih jenjang SD 1–3 / SD 4–6 / SMP / SMA, lalu muncul kartu kelas berisi nama modul, perangkat, dan yang dipelajari, dengan tombol "Tanya kelas ini via Instagram".
3. **Jalur Belajar beranimasi**: garis perjalanan tergambar saat di-scroll. Di desktop arahnya horizontal atau zig-zag, di HP vertikal.
4. **Kartu program dan perangkat** yang membalik atau terbuka saat di-hover (desktop) atau di-tap (HP).
5. **Angka yang menghitung naik**, hanya untuk angka yang benar dari data (mis. 17 modul · 4 jenjang · 3 program unggulan).
6. **FAQ** buka-tutup dan **slider galeri** Instagram.
7. Animasi masuk halus saat bagian muncul ketika di-scroll.

Aturan animasi: halus dan tidak mengganggu. Hormati `prefers-reduced-motion` dengan mematikan animasi besar. Tidak boleh membuat halaman patah-patah di HP kelas menengah.

### 5.5 Tampilan desktop dan HP

Keduanya adalah target utama (permintaan eksplisit pemilik proyek).

- **Desktop/laptop:** hero dua kolom (teks kiri, ilustrasi kanan), grid kartu 3–4 kolom, jalur belajar horizontal, efek hover dan parallax kursor, navigasi lengkap.
- **HP:** satu kolom, menu hamburger, jalur belajar vertikal, kartu bisa digeser, tombol cukup besar untuk jari, tombol melayang tidak menutupi isi penting.
- Tablet ikut menyesuaikan di antara keduanya.

### 5.6 Checklist progres dan alur pengerjaan

Permintaan pemilik proyek: **sebelum pembangunan dimulai**, buat checklist progres yang bisa dipantau beserta alur pengerjaannya.
- Buat file `PROGRESS.md` di root repo, berisi diagram alur fase pengerjaan dan checklist per tugas (`- [ ]` / `- [x]`).
- Checklist diperbarui setiap kali satu tugas selesai.
- Sertakan bagian **"Menunggu dari KIRA"**: nomor WhatsApp, email, share link Google Maps, detail Agentic AI, kurikulum Drone/UGOT, ilustrasi asli, foto kegiatan, dan review deskripsi draf.

## 6. Diserahkan ke builder

- Penulisan teks akhir (copywriting) dalam Bahasa Indonesia yang ramah orang tua, berdasarkan sumber di atas. Jangan mengarang angka, testimoni, atau klaim.
- Isi FAQ: tulis 5–7 pertanyaan yang jawabannya didukung data (jenjang/usia, lokasi, cara daftar via Instagram, perangkat, ekskul sekolah). Pertanyaan yang jawabannya belum diketahui (harga, jadwal, durasi kelas) dijawab "hubungi kami via Instagram".
- Teknik detail animasi (GSAP, CSS, atau gabungan) dan library slider.
- Cara menyiapkan ilustrasi sementara. Ilustrasi karakter dan maskot belum ada sebagai file terpisah; builder boleh memotongnya dari `KIRA Academy Brand Guideline Sheet.png` atau `Poster.png` sebagai placeholder sementara dan menandainya untuk diganti. Ikon dan elemen grafis sederhana (gelombang, blob, pola titik, ikon outline robot/drone/AI) dibuat ulang sebagai SVG sesuai gaya guideline.
- Optimasi gambar (WebP/AVIF, ukuran responsif), SEO dasar (title, meta description, Open Graph memakai logo atau feed), favicon dari simbol "K".
- Target hosting: output statis yang bisa di-deploy ke Vercel/Netlify atau hosting biasa.

## 7. Keputusan Claude setelah pemeriksaan builder (bisa dikoreksi)

- **Jumlah modul:** 17, bukan 18 (Excel berisi baris 1–6 dan 8–18).
- **Peta lokasi:** alamat belum mencantumkan nomor blok/unit. Peta dan tombol "Petunjuk Arah" memakai link Google Maps yang disimpan di file data. Selama link resmi (share link Google Maps atau Google Business) belum dikirim pemilik, link dibuat dari pencarian alamat lengkap dan ditandai untuk diganti sebelum rilis.
- **Analytics / Meta Pixel:** tidak dipasang di versi pertama, supaya tidak perlu banner cookie dan halaman tetap ringan. Semua tombol kontak diberi atribut penanda (mis. `data-cta="hero-instagram"`), sehingga pelacakan klik bisa ditambahkan nanti tanpa mengubah markup.
