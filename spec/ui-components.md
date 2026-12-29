# MIRA v5.0 — Standar Komponen UI & Kesiapan Rilis (`spec/ui-components.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Berlaku:** 30 Desember 2026  
**Acuan Terkait:** [spec/color-tokens.md](color-tokens.md) (`60/30/10`) · [spec/ui-interactions.md](ui-interactions.md) · **WCAG AA**

Dokumen ini menetapkan katalog komponen antarmuka resmi **MIRA v5.0** beserta batas dimensi, perilaku responsif, kontras aksesibilitas, dan daftar periksa *Pre-Launch Polish*.

---

## 1. Navigasi Dashboard (Aplikasi Privat & Sistem Monitoring)

Pilih **satu** pola sidebar sesuai kedalaman informasi aplikasi (dilarang menggabungkan pola yang saling bertumpuk tanpa alasan fungsional):

### A. `Grouped Menu Sidebar` (`300px` — Standar Utama Dashboard)
- **Struktur Wajib:** Lebar tetap `300px` di desktop (`>= 1024px`), memuat:
  1. Identitas aplikasi di puncak.
  2. Input **pencarian cepat (*quick filter/search*)** menu.
  3. **Grup menu bernama** (label seksi memakai token `--redup`) beserta ikon dan **badge** angka/status (`tabular-nums`).
  4. **Kartu profil pengguna aktif** + aksi keluar/pengaturan yang tertambat di dasar sidebar (`margin-top: auto`).
- **Aturan Responsif Wajib:** Pada layar kecil (`< 1024px`), sidebar **wajib *collapse*** menjadi *off-canvas drawer* ber-backdrop (ditutup via klik luar / tombol `Escape`) atau dipadukan dengan navigasi bawah ringkas, sehingga area konten utama tidak pernah terjepit.

### B. `Icon Rail Sidebar` (`92px` — Mode Ringkas / Fokus Ruang Kerja)
- **Struktur:** Lebar ramping `92px` berisi ikon aksi terpusat dan indikator aktif vertikal memakai `--aksen`.
- **Aksesibilitas:** Setiap item wajib memiliki `aria-label` dan menampilkan **tooltip** instan saat `hover` maupun `:focus-visible`. Dapat digunakan sebagai mode terlipat (*collapsed state*) dari `Grouped Menu Sidebar`.

### C. `Dual Pane Sidebar` (`84px + 276px` — Opsional Khusus Aplikasi Besar)
- **Ruang Lingkup:** **Opsional**, hanya diaktifkan pada aplikasi enterprise/modul besar yang benar-benar memiliki hierarki modul primer (`84px` icon rail) dan pohon submenu bertingkat (`276px` secondary pane).
- **Responsif:** Panel kedua (`276px`) harus dapat disembunyikan, dan di layar `< 1024px` keduanya wajib melebur ke dalam satu *drawer* responsif.

---

## 2. Navigasi & Komponen Halaman Publik

### A. `Navigation Bar` (3 Varian: Terang, Gelap, Glass)
- **Varian Resmi:**
  1. *Terang* (mengacu preset `Cream Mocha` / permukaan solid terang).
  2. *Gelap* (mengacu preset `Midnight Navy` / `Forest Cream` solid).
  3. *Glass* (`color-mix(in srgb, var(--permukaan) 78%, transparent)` + `backdrop-filter: blur(14px)` + border bawah tipis, wajib tetap memenuhi kontras teks **WCAG AA**).
- **Batas Kepadatan:** Maksimal **4–5 menu navigasi utama + 1 tombol CTA** (`--aksen`). Di mobile (`< 768px`), menu melipat ke panel menu responsif dengan dukungan keyboard penuh.

### B. `Scroll Spy Sidebar` (`±190px`)
- **Fungsi:** Navigasi daftar isi samping untuk halaman dokumentasi, panduan teknis, atau laporan panjang.
- **Indikator:** Lebar `±190px`, menampilkan **titik aktif (*active dot*)** pada subjudul yang sedang berada di viewport serta **garis progres baca vertikal** berbasis `IntersectionObserver` / rasio scroll. Otomatis tersembunyi atau menjadi akordeon ringkas di layar mobile.

### C. `Hero Section`
- **Struktur Anti-Slop:** Fokus pada satu proposisi nilai utama (judul tegas, subjudul ringkas `--redup`, dan visual/preview fungsional).
- **Batas Aksi:** **Maksimal 2 tombol CTA** — `1 Primary CTA` (warna `--aksen`) dan `1 Secondary CTA` (gaya *outline/ghost* di atas `--permukaan`).

### D. `Minimal Footer` & `Multi-Column Footer`
- **`Minimal Footer`:** Satu baris responsif berisi identitas/hak cipta dan 3–4 tautan kebijakan/bantuan; gunakan pada aplikasi dashboard, portal login, atau mikro-aplikasi.
- **`Multi-Column Footer`:** Susunan 3–5 kolom terstruktur (profil singkat, kelompok tautan layanan, kontak/tautan resmi) di atas permukaan `--permukaan`; gunakan pada landing page publik atau portal institusi.

---

## 3. Komponen Inti, Umpan Balik, & Penanganan Error

1. **`Minimal Login Page`:**
   - Memuat kartu terpusat yang bersih di atas `--permukaan` dengan 4 elemen standar: input **Email/Identitas** (`autocomplete="username"`), input **Password** (`autocomplete="current-password"`) lengkap dengan **tombol *toggle visibility*** (`type="password" <-> "text"`, `aria-label="Tampilkan kata sandi"`), checkbox **`Remember me`**, serta tautan **`Forgot password`**.
   - Wajib terintegrasi dengan proteksi CSRF dan pesan error generik yang aman (tidak membocorkan apakah akun terdaftar).
2. **`Circular Loader / Progress Ring`:**
   - Digunakan untuk aksi tombol (*inline spinner*), unggah berkas, atau indikator persentase capaian KPI/progres berbasis SVG `stroke-dashoffset` / CSS `transform: rotate(...)` ramah GPU (`role="status"`).
3. **`Skeleton Loading` (Pendamping Circular Loader):**
   - Wajib ditampilkan saat memuat tabel, daftar riwayat, atau kartu Bento secara asinkron (*data fetching*) dengan dimensi yang menyerupai konten asli agar mencegah pergeseran tata letak mendadak (*Cumulative Layout Shift / CLS = 0*).
4. **`Toast Notification`:**
   - Umpan balik aksi cepat (*simpan berhasil, gagal validasi, status koneksi offline/online*) di sudut layar yang tidak memblokir alur kerja pengguna — **menggantikan sepenuhnya `window.alert()`**. Wajib memiliki `role="status"` dan `aria-live="polite"`.
5. **`Bento Grid`:**
   - Tata letak kartu metrik dan fitur unggulan berbasis grid 12-kolom asimetris di desktop (mis. kombinasi bentang `7 + 5` atau `5 + 4 + 3`), mengalir alami menjadi 2 kolom di tablet dan 1 kolom penuh di mobile (`360px`) tanpa *horizontal overflow*.
6. **`Glass Card` (Selektif & Wajib WCAG AA):**
   - Hanya digunakan secara selektif pada kartu sorotan atau panel mengambang di atas latar bertekstur/gradien halus. Dilarang menurunkan kontras teks di bawah ambang **WCAG AA (`>= 4.5:1`)** dan wajib memiliki fallback warna `--permukaan` solid bila `backdrop-filter` tidak didukung.
7. **`Custom 404 Page` (Wajib Aman & Ramah Pengguna):**
   - Setiap rute/halaman yang tidak ditemukan **wajib mengembalikan kode status `HTTP 404` asli** dari server (bukan `200 OK` palsu atau redirect diam-diam).
   - Menampilkan kode `404` yang jelas, pesan ramah berbahasa manusia **tanpa pernah membocorkan path internal server, nama controller, stack trace, atau parameter query mentah**, serta menyediakan **tombol utama Kembali ke Beranda**.

---

## 4. Checklist Kesiapan Rilis (*Pre-Launch Polish*)

Sebelum menyatakan antarmuka web/PWA siap rilis, pastikan seluruh poin berikut terpenuhi:

- [ ] **SEO Metadata Dasar:** Setiap halaman publik wajib memiliki `<title>` unik yang deskriptif, `<meta name="description">` yang relevan (`120–160` karakter), `<link rel="canonical">` bila relevan, serta `<meta name="robots" content="noindex, nofollow">` pada halaman dashboard/admin privat.
- [ ] **Open Graph Metadata (Pratinjau Chat/Sosial):** Halaman publik utama wajib menyertakan `og:title`, `og:description`, `og:type`, `og:url`, dan **`og:image` berukuran standar `1200×630` piksel** agar tautan tampil utuh dan profesional saat dibagikan di WhatsApp, Telegram, atau media sosial.
- [ ] **Custom 404 Page Terverifikasi:** Permintaan ke URL acak (mis. `/halaman-tidak-ada-404`) mengembalikan header `HTTP/1.1 404 Not Found` dengan komponen `Custom 404 Page` berdesain selaras token warna aktif dan tombol kembali ke beranda yang berfungsi.
- [ ] **Kepatuhan Proporsi `60/30/10` & WCAG AA:** Seluruh halaman konsisten memakai token `--latar`, `--permukaan`, `--teks`, `--aksen`, dan `--redup` tanpa scrollbar horizontal di `360px`, `768px`, dan `1280px+`.
