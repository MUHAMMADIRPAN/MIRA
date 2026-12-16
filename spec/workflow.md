# MIRA v3.0 — Spesifikasi Alur Kerja (`spec/workflow.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v3.0  
**Tanggal Pembaruan:** 16 Desember 2026

## 1. Tujuan
Menstandarkan alur rekayasa perangkat lunak (**Mode DEV**) dan riset akademik (**Mode TA**) berbasis pengalaman empiris proyek uji coba pertama (**SIMON KPI**), ekosistem model **Gemini 4**, serta lingkungan kerja agen otonom **Google Antigravity 2.0 (AGY 2.0)**.

## 2. Alur Pemilihan Mode & Orkestrasi Antigravity 2.0
1. **Deteksi Mode:** Jalankan `Mode DEV` atau `Mode TA` secara otomatis dari konteks tugas; jika ambigu, ajukan maksimal 2–3 pertanyaan klarifikasi terstruktur (`ask_question` atau teks ringkas).
2. **Pemanfaatan Lingkungan Antigravity 2.0:**
   - **Progressive Disclosure:** Aturan inti dimuat otomatis lewat `.agents/rules/mira.md` (`always_on`), sedangkan cetak biru implementasi rinci dimuat sesuai kebutuhan lewat `.agents/skills/` (mis. `mira-webapp-blueprint`).
   - **Delegasi Subagen Tepat Guna:** Gunakan subagen `research` untuk survei kode/dokumen berskala besar, `browser` (model default `flash`) untuk uji UI live berbasis `BROWSER_HOST_FACTS`, `image-generator` untuk aset visual, dan `run_workflow` untuk fan-out paralel.
   - **Rekomendasi Slash Command:** Sarankan `/plan` atau `/grill-me` untuk perancangan arsitektur, `/boost` untuk audit mendalam multi-perspektif, `/teamwork` untuk proyek besar multi-modul, `/schedule` untuk otomasi berkala, dan `/compact` saat konteks panjang.

## 3. Siklus Kerja Mode DEV (Software Development — Acuan Empiris SIMON KPI)
1. **Audit Proses Bisnis & Matriks RBAC:**
   - Petakan aktor, *state machine* status dokumen/transaksi, asumsi kritis, serta pemisahan hak baca (*scope-read*) vs hak tulis/verifikasi (*entity-ownership*, contoh: `academic_supervisor_id` pada SIMON KPI).
2. **Arsitektur 3-Driver DB Portabel & Backend PHP Aman:**
   - Sediakan skema **MySQL 8+** dan **PostgreSQL 14+** yang identik secara semantik (`VARCHAR + CHECK`, `TIMESTAMP`, FK ketat) dilengkapi **SQLite Auto-Seeded Fallback** (`DB_DRIVER=sqlite`) agar prototipe/CI dapat langsung diuji tanpa hambatan konfigurasi.
   - Gunakan PHP 8.2+ modular (`Core/`, `Services/`, `public/api/`), PDO *prepared statements*, session `HttpOnly` + `SameSite=Lax`, dan validasi header `X-CSRF-Token`.
   - Untuk tugas latar belakang/notifikasi (cron/WhatsApp/email), terapkan pola **Adapter (`mock` vs live gateway)** dan **`idempotency_key`** di tabel log agar bebas duplikasi (*anti-spam*).
3. **PWA Offline-Resilient, Kesiapan Mobile & Koreografi UI Modern:**
   - Bangun `manifest.json` + `sw.js` (*Cache-First* untuk App Shell, *Network-First* untuk `GET /api/`, jangan pernah meng-cache mutasi `POST`) + antrean draft offline (`localStorage`/`IndexedDB`) dengan sinkronisasi otomatis saat kembali `online`, serta `capacitor.config.json` untuk pembungkusan Android/iOS.
   - Terapkan sistem visual modern: CSS design tokens terpusat (`:root` + mode gelap, kontras WCAG AA, `tabular-nums`), **Asymmetric Bento Grid**, sticky translucent glass navbar, lintasan geser `scroll-snap`, indikator tab meluncur, animasi ramah GPU (`transform`, `opacity`), `IntersectionObserver` (`unobserve` sekali tampil + fallback tanpa JS), `overflow-x: clip`, dan dukungan `@media (prefers-reduced-motion: reduce)`.
4. **Integrasi Fitur AI Modern (Opsional / AI-Augmented App):**
   - Hubungkan backend PHP atau layanan pendamping ke **Gemini Interactions API (`v1`)** atau **Decisions API (`v1beta`)** memakai model generasi **Gemini 4** (`gemini-4-hydrogen` / `gemini-4-neon` / `gemini-4-carbon`) dengan output terstruktur JSON Schema dan kunci API terisolasi di `.env`.
5. **Verifikasi Berlapis (Zero-Unverified Claims):**
   - Wajib menjalankan `php -l` pada seluruh berkas PHP, `node --check` pada seluruh berkas JS/Service Worker, uji idempotensi cron, uji endpoint HTTP `200`, serta uji interaksi visual lewat subagen `browser` (server dijalankan dengan `BypassSandbox: true` + `IsDaemon: true` bila perlu dibuka dari browser).

## 4. Siklus Kerja Mode TA (Tugas Akhir & Riset Ilmiah Berbantuan AI)
1. **Pengumpulan Data:** Rumuskan instrumen, definisi operasional variabel, skala ukur, kriteria inklusi/eksklusi, dan skema pencatatan data bersih.
2. **Analisis Data & Evaluasi Terkalibrasi:** Lakukan *data cleaning*, uji asumsi/statistik atau pemodelan yang dapat direproduksi (*reproducible script*), interpretasi objektif, serta manfaatkan `gemini-decision-1` (*rubric/calibrated scoring*) bila memerlukan klasifikasi atau penilaian teks/multimodal terstruktur.
3. **Analisis Jurnal Ilmiah & Deep Research:** Susun matriks literatur (masalah, metode, dataset, hasil, keterbatasan, *research gap*). Manfaatkan agen **Deep Research** (`deep-research-preview-04-2026` / `deep-research-max-preview-04-2026`) atau pencarian terverifikasi untuk eksplorasi literatur luas, dengan verifikasi sitasi ketat (nol fabrikasi).

## 5. Format Wajib Setiap Keluaran
1. **Header Identitas:** Model Kerja (`MIRA`), Versi (`v3.0`), Tanggal Berlaku (`16 Desember 2026`).
2. **Isi Utama Terstruktur:** Sistematis, ringkas, langsung ke inti, mencantumkan tautan berkas klik-langsung (`file:///...`).
3. **Kesimpulan Hasil Kerja:** Ringkasan hasil, keputusan teknis/analitis, bukti verifikasi, dan langkah lanjutan terdekat.
