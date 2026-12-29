# MIRA v5.0 — Spesifikasi Alur Kerja (`spec/workflow.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Pembaruan:** 30 Desember 2026

## 1. Tujuan
Menstandarkan alur rekayasa perangkat lunak siap produksi (**Mode DEV**) dan riset akademik berbantuan AI (**Mode TA**) dengan Design System modular (`60/30/10`), kesiapan rilis publik (*Pre-Launch Polish*), tinjauan keamanan diferensial, pengujian UI otomatis berbasis **Playwright**, ekosistem **Google Gemini Generasi Terbaru**, serta platform agen otonom **Google Antigravity 2.0**.

## 2. Pemilihan Mode & Orkestrasi Antigravity 2.0
1. **Deteksi Mode:** Jalankan `Mode DEV` atau `Mode TA` otomatis sesuai konteks; bila ambigu, ajukan maksimal 2–3 pertanyaan klarifikasi ringkas.
2. **Orkestrasi Lingkungan Antigravity 2.0:**
   - **Progressive Disclosure:** Aturan inti aktif otomatis via `.agents/rules/mira.md` (`always_on`), sedangkan cetak biru implementasi dimuat sesuai kebutuhan via `.agents/skills/mira-webapp-blueprint/SKILL.md`.
   - **Delegasi Subagen & Workflow:** Gunakan `research` untuk eksplorasi kode/literatur besar, `browser` (model `flash` + verifikasi `BROWSER_HOST_FACTS`) serta **Playwright** untuk pengujian UI otomatis, `image-generator` untuk aset visual/OG image, dan `run_workflow` (Python) untuk eksekusi paralel.
   - **Slash Commands:** Rekomendasikan `/plan` atau `/grill-me` (desain arsitektur), `/boost` (audit multi-perspektif), `/teamwork` (tim agen otonom), `/goal` (eksekusi panjang), `/schedule` (otomasi berkala), `/learn`, dan `/compact`.

## 3. Siklus Kerja Mode DEV (Dual-Track PHP, Design System `v5.0`, OWASP, & Playwright)
1. **Audit Proses Bisnis & Pemilihan Jalur Arsitektur PHP (*Dual-Track*):**
   - **Track A — Native Modular PHP 8.2+ (`app/Core`, `app/Services`, `public/api`):** Ringan tanpa dependensi berat, siap deploy cepat di CloudPanel/VPS/Shared Hosting (acuan: `SIMON KPI`, `e-Santri`).
   - **Track B — Laravel 11/12 + Vite (`artisan`, `app/`, `routes/`, `resources/`, `tests/`):** Untuk ekosistem berskala menengah-besar dengan migrasi Eloquent multi-driver, Vite, dan PHPUnit/Pest (acuan: `Sistem PoleiCard`).
2. **Basis Data Portabel 3-Driver & Migrasi Produksi Aman:**
   - Sediakan kesetaraan skema **MySQL 8+** dan **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, FK ketat; lihat [schemas/portable-sql-guidelines.md](../schemas/portable-sql-guidelines.md)) ditambah **SQLite Auto-Seeded Fallback** dan CLI migrasi produksi idempoten (`--init-prod` / `artisan migrate --force`).
3. **Pengerasan Keamanan OWASP & Review Diferensial (`TC-08`):**
   - Terapkan RBAC berbasis kepemilikan entitas di backend (anti-IDOR), CSRF (`X-CSRF-Token`), escaping XSS, *rate limiting* login (`429`), header CSP/HSTS/XFO/`nosniff`, sanitasi error & PII (`AppException`), serta `idempotency_key` pada cron/notifikasi.
   - Wajib audit tiga titik kritis sebelum rilis: bebas **`Insecure Defaults`** (tanpa secret/kredensial default atau mode debug aktif di produksi), pengamanan **`Sharp Edges`** (query, path traversal, upload file, sanitasi error), serta **`Differential Review` & `FP Check`** (tinjau `git diff` khusus regresi keamanan dan pastikan setiap temuan terverifikasi bukan *false positive*).
4. **Design System Modular `v5.0` & PWA Offline-Resilient:**
   - **Sistem Warna (`spec/color-tokens.md`):** Terapkan proporsi **`60 / 30 / 10`** dengan 5 token `:root` baku (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) memakai preset `Midnight Navy` (default analitik/B2B), `Forest Cream`, atau `Cream Mocha` dengan kontras **WCAG AA**.
   - **Komponen Standar (`spec/ui-components.md`):** Gunakan `Grouped Menu Sidebar` (`300px`, wajib collapse di mobile) / `Icon Rail` (`92px`) / `Dual Pane` (`84+276px` opsional), `Navigation Bar` (maks. 4–5 menu + 1 CTA), `Scroll Spy` (`±190px`), `Hero` (maks. 2 CTA), `Minimal Login Page`, `Circular Loader` + `Skeleton Loading`, `Toast Notification` (pengganti `alert()`), `Bento Grid`, `Glass Card` selektif, dan **`Custom 404 Page`** (`HTTP 404` nyata tanpa bocor detail server).
   - **Interaksi Adaptif (`spec/ui-interactions.md`):** Wajib `Focus-Visible Ring` keyboard `Tab`, `Custom Text Selection` (`::selection` memakai `--aksen`), `Smart Back-to-Top` (`>30%` scroll), animasi ramah GPU (`transform`, `opacity`), `overflow-x: clip`, dan kepatuhan `@media (prefers-reduced-motion: reduce)`.
   - **PWA & Mobile:** `manifest.json`, `sw.js` (Cache-First App Shell + Network-First GET API), antrean draft *offline* auto-sync, serta `capacitor.config.json`.
5. **Checklist Kesiapan Rilis (*Pre-Launch Polish*):**
   - **SEO Metadata:** Setiap halaman publik wajib memiliki `<title>` dan `<meta name="description">` relevan; area dashboard/admin privat wajib `<meta name="robots" content="noindex, nofollow">`.
   - **Open Graph:** Wajib menyertakan `og:title`, `og:description`, dan **`og:image` (`1200×630`)** agar pratinjau tautan tampil utuh saat dibagikan ke WhatsApp/Telegram.
   - **Custom 404 Page:** Pastikan rute tidak dikenal mengembalikan status **`HTTP 404`** dengan tampilan kustom ramah pengguna dan tombol kembali ke beranda.
6. **Integrasi AI & Verifikasi Berlapis (Termasuk Playwright Webapp Testing):**
   - Untuk fitur AI, gunakan model resmi terbaru (`gemini-helium`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-decision-2`, `gemini-live-1`, `gemini-transcribe-1`) mengacu pada [spec/ai-antigravity-stack.md](ai-antigravity-stack.md).
   - Jalankan verifikasi berlapis:
     1. Backend & Aset: `php -l` / `phpunit`, `node --check` / `npm run build`, uji idempotensi cron, dan `Differential Review` atas `git diff`.
     2. **Playwright Automated UI Testing (*Webapp Testing*)** / Live Browser Check (`BROWSER_HOST_FACTS`): uji responsivitas (`360px`, `768px`, `1280px`), navigasi keyboard `Tab` (`Focus-Visible Ring`), kemunculan `Toast Notification` & `Circular/Skeleton Loading`, status & tampilan `Custom 404 Page` (`HTTP 404`), serta pastikan **nol error di konsol browser**.

## 4. Siklus Kerja Mode TA (Tugas Akhir & Riset Ilmiah Berbantuan AI)
1. **Pengumpulan & Transkripsi Data:** Susun instrumen variabel operasional, kriteria sampel, dan skema pencatatan bersih; gunakan `gemini-transcribe-1` (`v1beta`) untuk rekaman wawancara/FGD panjang hingga 8 jam.
2. **Analisis Data & Evaluasi Terkalibrasi:** Lakukan *data cleaning*, analisis statistik/pemodelan *reproducible*, interpretasi objektif, serta penilaian rubrik terkalibrasi via `gemini-decision-2` (`Decisions API v1beta`).
3. **Analisis Jurnal Ilmiah & Deep Research:** Susun matriks literatur (masalah, metode, sampel, hasil, keterbatasan, *research gap*) berbasis sumber nyata, `gemini-embedding-2`, atau agen **Deep Research** dengan prinsip **nol fabrikasi sitasi/angka**.

## 5. Format Wajib Setiap Keluaran
1. **Header Identitas:** Model Kerja (`MIRA`), Versi (`v5.0`), Tanggal Berlaku (`30 Desember 2026`).
2. **Isi Utama Terstruktur:** Ringkas, sistematis, langsung ke inti, dilengkapi tautan berkas klik-langsung (`file:///...`).
3. **Kesimpulan Hasil Kerja:** Ringkasan hasil, keputusan teknis/analitis, bukti verifikasi nyata, dan langkah lanjutan terdekat.
