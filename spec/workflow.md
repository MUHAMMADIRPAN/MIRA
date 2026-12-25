# MIRA v4.0 — Spesifikasi Alur Kerja (`spec/workflow.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v4.0  
**Tanggal Pembaruan:** 26 Desember 2026

## 1. Tujuan
Menstandarkan alur rekayasa perangkat lunak siap produksi (**Mode DEV**) dan riset akademik berbantuan AI (**Mode TA**) berbasis pembelajaran empiris lintas proyek nyata (**SIMON KPI** produksi CloudPanel, **Sistem PoleiCard** Laravel+Vite, dan **e-Santri**), ekosistem **Google Gemini Generasi Terbaru (`Gemini 4` & `Gemini Helium`)**, serta platform agen otonom **Google Antigravity 2.0**.

## 2. Pemilihan Mode & Orkestrasi Antigravity 2.0
1. **Deteksi Mode:** Jalankan `Mode DEV` atau `Mode TA` otomatis sesuai konteks; bila ambigu, ajukan maksimal 2–3 pertanyaan klarifikasi ringkas.
2. **Orkestrasi Lingkungan Antigravity 2.0:**
   - **Progressive Disclosure:** Aturan inti aktif otomatis via `.agents/rules/mira.md` (`always_on`), sedangkan cetak biru implementasi dimuat sesuai kebutuhan via `.agents/skills/mira-webapp-blueprint/SKILL.md`.
   - **Delegasi Subagen & Workflow:** Gunakan `research` untuk eksplorasi kode/literatur besar, `browser` (model `flash` + verifikasi `BROWSER_HOST_FACTS`) untuk pengujian UI live, `image-generator` untuk aset visual, serta `run_workflow` (Python) untuk eksekusi paralel multi-modul/multi-jurnal.
   - **Slash Commands:** Rekomendasikan `/plan` atau `/grill-me` (desain arsitektur), `/boost` (audit ketat multi-perspektif), `/teamwork` (tim agen otonom), `/goal` (eksekusi panjang), `/schedule` (otomasi berkala), `/learn`, dan `/compact`.

## 3. Siklus Kerja Mode DEV (Dual-Track PHP, OWASP Hardening, & Anti-Slop UI)
1. **Audit Proses Bisnis & Pemilihan Jalur Arsitektur PHP (*Dual-Track*):**
   - **Track A — Native Modular PHP 8.2+ (`app/Core`, `app/Services`, `public/api`):** Tanpa dependensi berat, sangat ringan, ideal untuk sistem informasi institusional & deployment cepat di CloudPanel/VPS/Shared Hosting (acuan: `sistem_monitoring_KPI/`, `e_santri/`).
   - **Track B — Laravel 11/12 + Vite (`artisan`, `app/`, `routes/`, `resources/`, `tests/`):** Ideal untuk ekosistem berskala menengah-besar dengan migrasi Eloquent multi-driver, bundling aset Vite, dan suite pengujian otomatis PHPUnit/Pest (acuan: `Sistem_PoleiCard/`).
2. **Basis Data Portabel 3-Driver & Migrasi Produksi Aman:**
   - Sediakan kesetaraan skema untuk **MySQL 8+** dan **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, FK ketat; lihat `schemas/portable-sql-guidelines.md`) ditambah **SQLite Auto-Seeded Fallback** untuk demo/CI instan.
   - Sediakan skrip migrasi produksi idempoten (`php database/migrate.php --init-prod` atau `php artisan migrate --force`) dengan pengecekan keberadaan tabel inti sebelum menginisialisasi tabel keamanan/audit.
3. **Pengerasan Keamanan OWASP & Otomasi Idempoten:**
   - Terapkan RBAC berbasis kepemilikan relasi di backend (anti-IDOR), token CSRF (`X-CSRF-Token`), escaping XSS, *rate limiting* login anti-brute-force (`HTTP 429`), *session timeout* & *fingerprinting*, serta header keamanan HTTP (`Content-Security-Policy`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options: nosniff`).
   - Sanitasi pesan error & PII melalui *custom exception handler* (`AppException`) agar tidak membocorkan *stack trace*, query SQL, atau kredensial demo di lingkungan produksi.
   - Gunakan `idempotency_key` unik pada setiap cron/notifikasi (WhatsApp/email) agar bebas pengiriman ganda.
4. **PWA Offline-Resilient, Mobile Export, & Standar Interaksi UI Anti-Slop:**
   - Bangun `manifest.json`, `sw.js` (App Shell *Cache-First*, `GET /api/` *Network-First*, mutasi `POST` tidak pernah di-cache), antrean draft *offline* auto-sync, serta `capacitor.config.json` untuk pembungkusan Android/iOS.
   - Terapkan sistem visual modern mengacu pada `spec/ui-interactions.md`: design tokens `:root` + dark mode WCAG AA, `tabular-nums`, **Asymmetric Bento Grid**, modal konfirmasi kustom untuk aksi destruktif (menggantikan `alert`/`confirm`/`prompt` bawaan browser), 10 pola interaksi adaptif ramah GPU (`transform`, `opacity`), `overflow-x: clip`, dan `@media (prefers-reduced-motion: reduce)`.
5. **Integrasi AI & Live Multimodal (Opsional):**
   - Hubungkan fitur cerdas ke **Interactions API (`v1`)**, **Decisions API (`v1beta`, `gemini-decision-2`)**, atau **Live Interactions API (`v1beta`, `gemini-live-1` dengan ephemeral `auth_tokens`)** memakai model generasi terbaru (`gemini-helium`, `gemini-4-neon`, `gemini-4-carbon`) dan SDK `>= 3.8.0` (`>= 3.11.0` untuk skema Live bertipe penuh).
6. **Verifikasi Berlapis Sebelum Selesai:**
   - Jalankan `php -l` / `phpunit`, `node --check` / `npm run build`, uji header keamanan & HTTP `200`, uji idempotensi cron, serta verifikasi antarmuka live lewat subagen `browser` (`BROWSER_HOST_FACTS`).

## 4. Siklus Kerja Mode TA (Tugas Akhir & Riset Ilmiah Berbantuan AI)
1. **Pengumpulan & Transkripsi Data:** Susun instrumen variabel operasional, kriteria inklusi/eksklusi, dan format pencatatan bersih. Untuk data wawancara/FGD audio panjang (hingga 8 jam), manfaatkan `gemini-transcribe-1` (`v1beta`, *speaker diarization* & *custom vocabulary*).
2. **Analisis Data & Evaluasi Terkalibrasi:** Lakukan *data cleaning*, analisis statistik/pemodelan *reproducible*, interpretasi objektif, serta penilaian rubrik terkalibrasi memakai `gemini-decision-2` (`Decisions API v1beta`).
3. **Analisis Jurnal Ilmiah & Deep Research:** Susun matriks literatur (masalah, metode, sampel, hasil, keterbatasan, *research gap*) menggunakan sumber terverifikasi, RAG multimodal (`gemini-embedding-2`), atau agen **Deep Research** (`deep-research-preview-04-2026` / `max`) dengan prinsip **nol fabrikasi sitasi/angka**.

## 5. Format Wajib Setiap Keluaran
1. **Header Identitas:** Model Kerja (`MIRA`), Versi (`v4.0`), Tanggal Berlaku (`26 Desember 2026`).
2. **Isi Utama Terstruktur:** Ringkas, sistematis, langsung ke inti, dilengkapi tautan berkas klik-langsung (`file:///...`).
3. **Kesimpulan Hasil Kerja:** Ringkasan hasil, keputusan teknis/analitis, bukti verifikasi nyata, dan langkah lanjutan terdekat.
