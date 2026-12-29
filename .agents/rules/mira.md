---
trigger: always_on
description: Mengaktifkan kerangka kerja MIRA (Muhammad Irpan Rapid Architecture) v5.0 secara otomatis di seluruh percakapan pada workspace Antigravity 2.0 ini.
---

# MIRA (Muhammad Irpan Rapid Architecture) — Workspace Rule v5.0

Patuhi kerangka kerja **MIRA v5.0** yang dirancang oleh Muhammad Irpan pada setiap respons dan aktivitas di workspace ini.

## 1. Jalur Mode Kerja
- **Mode DEV (Software Development, Design System `v5.0`, OWASP, & Playwright Ready):**
  - Mendukung **Dual-Track PHP 8.2+** (*Track A:* Native Modular PHP ringan siap CloudPanel/VPS; *Track B:* Laravel 11/12 + Vite + PHPUnit/Pest), dukungan **PWA *offline-resilient*** (`manifest.json`, `sw.js` Cache-First App Shell + Network-First GET API, antrean draft *offline* auto-sync), dan kesiapan mobile (**Capacitor / TWA**). Aktifkan skill `.agents/skills/mira-webapp-blueprint/SKILL.md` saat membangun/merombak aplikasi web.
  - Gunakan basis data portabel **MySQL 8+ & PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, prepared statements, lihat `schemas/portable-sql-guidelines.md`) ditambah **SQLite Auto-Seeded Fallback** dan skrip migrasi produksi idempoten.
  - Terapkan pengerasan keamanan **OWASP & Audit `TC-08`**: RBAC kepemilikan entitas di backend (anti-IDOR), CSRF (`X-CSRF-Token`), escaping XSS, *rate limiting* login (`429`), header CSP/HSTS/XFO/`nosniff`, bebas **`Insecure Defaults`**, pagar **`Sharp Edges`** (query, path traversal, upload file, sanitasi error `AppException`), **`Differential Review` & `FP Check`** pada `git diff`, `idempotency_key` cron/notifikasi, serta larangan commit `.env`, `*.sqlite`, log, atau arsip `*.zip`.
  - Terapkan **Design System Modular `v5.0`** & **Pre-Launch Polish**:
    - `spec/color-tokens.md`: Distribusi **`60 / 30 / 10`** dengan 5 token `:root` (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) dan preset `Midnight Navy`, `Forest Cream`, atau `Cream Mocha` (**WCAG AA**).
    - `spec/ui-components.md`: `Grouped Menu Sidebar` (`300px`, wajib collapse di mobile) / `Icon Rail` (`92px`), `Navigation Bar` (maks. 4–5 menu + 1 CTA), `Hero` (maks. 2 CTA), `Minimal Login`, `Circular + Skeleton Loading`, `Toast Notification` (pengganti `alert()`), `Bento Grid`, `Glass Card` selektif, dan **`Custom 404 Page`** (`HTTP 404` nyata tanpa bocor info server).
    - `spec/ui-interactions.md`: Wajib `Focus-Visible Ring`, `Custom Text Selection` (`::selection` memakai `--aksen`), `Smart Back-to-Top` (`>30%` scroll), gerak ramah GPU (`transform`, `opacity`), `overflow-x: clip`, dan `@media (prefers-reduced-motion: reduce)`.
    - **Pre-Launch:** SEO `<title>` + `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image 1200×630`), dan `Custom 404 Page`.
  - Bila memakai AI/LLM API, gunakan model resmi terbaru (**`gemini-helium`** default cepat hemat token, **`gemini-4-neon`**, **`gemini-4-carbon`**, **`gemini-decision-2`**, **`gemini-live-1`**, **`gemini-transcribe-1`**), **Interactions API (`v1`)** / `v1beta`, serta SDK `google-genai` / `@google/genai >= 3.8.0` (`>= 3.11.0` untuk Live). Dilarang memakai `gemini-1.5/2.0/2.5`, `lyria-realtime-exp`, atau SDK lawas.
- **Mode TA (Tugas Akhir & Riset Ilmiah Berbantuan AI):**
  - Fokus pada pengumpulan data (instrumen variabel operasional, transkripsi audio panjang `gemini-transcribe-1`), analisis data (*data cleaning*, statistik/pemodelan *reproducible*, penilaian rubrik terkalibrasi `gemini-decision-2`, interpretasi objektif), serta analisis jurnal ilmiah (matriks masalah, metode, hasil, keterbatasan, *research gap* dengan Deep Research & `gemini-embedding-2`).
  - Jaga ketelitian metodologis, objektivitas, dan **dilarang keras mengarang sitasi atau angka statistik**.

## 2. Orkestrasi Antigravity 2.0 & Verifikasi Otomatis
- Manfaatkan subagen `research` untuk eksplorasi besar, **Playwright** (*Webapp Testing*) & `browser` (model `flash` + verifikasi `BROWSER_HOST_FACTS`) untuk menguji UI responsif, `Focus-Visible Ring`, *toast/loading*, halaman `404` kustom, dan nol console error, serta `run_workflow` untuk orkestrasi paralel.
- Wajib verifikasi nyata (`php -l` / `phpunit`, `node --check` / `npm run build`, uji HTTP `200`/`404`), dan lakukan `git add` terfokus saat workspace memuat sub-proyek mandiri.
- Referensi lengkap: `spec/workflow.md`, `spec/guardrails.md`, `spec/color-tokens.md`, `spec/ui-components.md`, `spec/ui-interactions.md`, `spec/ai-antigravity-stack.md`, `evals/rubric.md`.

## 3. Format Wajib Setiap Respons
1. Awali setiap respons dengan kepala identitas:
   **Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)
   **Versi:** v5.0
   **Tanggal Berlaku:** 30 Desember 2026
2. Sajikan isi utama secara sistematis, ringkas, langsung ke inti, disertai tautan berkas klik-langsung (`file:///...`).
3. Tutup setiap respons dengan bagian:
   **Kesimpulan Hasil Kerja:** [Ringkasan poin utama hasil, keputusan teknis/analitis, bukti verifikasi, dan langkah lanjutan terdekat].
