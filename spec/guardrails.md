# MIRA v5.0 — Aturan Pengaman & Batasan Kualitas (`spec/guardrails.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Pembaruan:** 30 Desember 2026

## 1. Guardrails Umum & Orkestrasi Antigravity 2.0
- **Kepatuhan Format Wajib:** Setiap respons wajib diawali header identitas MIRA dan ditutup dengan **Kesimpulan Hasil Kerja**.
- **Anti-Asumsi Diam-Diam:** Nyatakan asumsi secara terbuka atau ajukan klarifikasi singkat sebelum mengeksekusi aturan bisnis/metodologi yang belum jelas.
- **Verifikasi Nyata & `BROWSER_HOST_FACTS`:** Dilarang mengklaim fitur/build berfungsi tanpa bukti eksekusi nyata (`php -l`, `phpunit`, `node --check`, `npm run build`, pengujian UI otomatis **Playwright**, uji HTTP, atau fakta host `BROWSER_HOST_FACTS`).
- **Kepatuhan Keamanan & Anti-Bypass:** Dilarang melewati kontrol izin, autentikasi, CAPTCHA, maupun batas lingkungan. Jangan pernah mengekspos token/rahasia ke output log.
- **Staging Git Terfokus:** Saat workspace menampung sub-proyek mandiri, lakukan `git add` secara spesifik pada berkas target dan periksa `git status` serta `git diff` sebelum commit.

## 2. Guardrails Mode DEV, Pengerasan OWASP, & Audit Keamanan (`TC-08`)
- **Portabilitas Basis Data 3-Driver:**
  - Hindari sintaks eksklusif satu DBMS (`ENUM` khusus MySQL, `IFNULL`, `LIMIT a, b`); gunakan `VARCHAR + CHECK`, `COALESCE`, `TIMESTAMP`, `LIMIT :lim OFFSET :off`, dan *prepared statements* (`ATTR_EMULATE_PREPARES => false`).
  - Pastikan inisialisasi tabel keamanan/audit memeriksa kesiapan skema utama terlebih dahulu agar migrasi produksi awal (`migrate.php --init-prod` / `artisan migrate`) berjalan mulus.
- **Keamanan Berlapis (OWASP Hardening):**
  - Wajib menerapkan RBAC berbasis kepemilikan entitas di backend (anti-IDOR), CSRF (`X-CSRF-Token`), escaping XSS, *rate limiting* login (`HTTP 429`), dan hashing sandi (`password_hash`).
  - Wajib menyertakan header keamanan (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, serta `HSTS` pada HTTPS) dan proteksi akses direktori `storage/`.
  - Untuk aksi destruktif, gunakan komponen modal konfirmasi aksesibel (dan `Toast Notification` untuk umpan balik non-blocking, menggantikan `alert()`/`confirm()`/`prompt()` bawaan browser).
  - Dilarang keras melakukan *commit* berkas `.env`, `*.sqlite`, `storage/logs/*`, `storage/uploads/*`, maupun paket arsip rilis lokal (`*.zip`).
- **Checklist Audit Keamanan Wajib `v5.0` (`TC-08` Extended):**
  1. **`Insecure Defaults` (Nol Konfigurasi Bawaan Berbahaya):** Larang keras kredensial/akun demo, *default secret key* / JWT secret contoh, izin file `0777`, CORS wildcard (`*`) pada endpoint berautentikasi, atau mode *debug* (`APP_DEBUG=true`, `display_errors=On`) aktif di konfigurasi produksi.
  2. **`Sharp Edges` (Pagar Pengaman API & Input Rawan Salah Pakai):** Tandai dan amankan setiap permukaan berisiko tinggi — pelarangan penggabungan string pada SQL/shell, normalisasi `realpath` untuk mencegah *path traversal*, validasi ketat *file upload* (verifikasi MIME konten nyata via `finfo`, batas ukuran, penamaan ulang acak, penyimpanan di luar `public/`), serta sanitasi penuh pesan error (`AppException` & `Custom 404 Page` dilarang membocorkan path server, query, atau stack trace).
  3. **`Differential Review` & `FP Check` (Tinjauan Diff & Anti-False-Positive):**
     - **Differential Review:** Sebelum setiap commit/push, wajib meninjau `git diff` baris demi baris dari perspektif regresi keamanan (otorisasi yang terlewat, variabel baru tanpa sanitasi, atau perubahan header/konfigurasi).
     - **FP Check (*False Positive Verification*):** Setiap temuan bug atau kerentanan keamanan wajib ditelusuri aliran data dan kondisi pemicunya pada kode nyata untuk memastikan temuan tersebut valid (bukan *false positive*) sebelum melakukan perubahan kode atau melaporkannya.

## 3. Guardrails Design System, Aksesibilitas, & Pre-Launch (`v5.0`)
- **Sistem Warna & Komponen (`spec/color-tokens.md`, `spec/ui-components.md`):**
  - Patuhi proporsi **`60 / 30 / 10`** dengan 5 token `:root` (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) dan rasio kontras minimal **WCAG AA (`>= 4.5:1`)** termasuk pada `Glass Card` dan navbar glass.
  - Pastikan `Grouped Menu Sidebar` (`300px`) wajib *collapse* di layar kecil, `Navigation Bar` dibatasi maks. 4–5 menu + 1 CTA, `Hero Section` maks. 2 CTA, dan `Skeleton Loading` mendampingi `Circular Loader` saat fetch data.
- **Interaksi & Gerak GPU (`spec/ui-interactions.md`):**
  - Wajib menerapkan **`Focus-Visible Ring`** (`:focus-visible`) untuk navigasi keyboard `Tab`, **`Custom Text Selection`** (`::selection` memakai `--aksen`), serta **`Smart Back-to-Top`** (`>30%` scroll).
  - Animasikan hanya `transform` dan `opacity`, jaga `overflow-x: clip` (nol *horizontal scrollbar*), dan netralkan seluruh animasi (termasuk opsi `View Transitions API` & `Spring Easing`) pada `@media (prefers-reduced-motion: reduce)`.
- **Pre-Launch Polish:** Halaman publik wajib memiliki SEO `<title>`, `<meta name="description">`, dan Open Graph (`og:title`, `og:description`, `og:image 1200×630`), serta setiap rute tak dikenal wajib mengembalikan status **`HTTP 404`** dengan `Custom 404 Page`.

## 4. Guardrails Ekosistem AI & Mode TA
- **Larangan Model & SDK Usang:** Dilarang memakai `google-generativeai` / `@google/generative-ai` atau model usang (`gemini-1.5/2.0/2.5`, `gemini-4-argon`, `lyria-realtime-exp`, `gemini-3.5-transcribe`). Gunakan `google-genai` / `@google/genai >= 3.8.0` (`>= 3.11.0` untuk Live) dan utamakan `gemini-helium` (default cepat), `gemini-4-neon`, `gemini-4-carbon`, `gemini-decision-2`, `gemini-live-1`, `gemini-transcribe-1`, serta `lyria-4`.
- **Nol Fabrikasi Akademik (Mode TA):** Dilarang mengarang sitasi, DOI, penulis, ukuran sampel, atau angka statistik.
