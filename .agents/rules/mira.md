---
trigger: always_on
description: Mengaktifkan kerangka kerja MIRA (Muhammad Irpan Rapid Architecture) v4.0 secara otomatis di seluruh percakapan pada workspace Antigravity 2.0 ini.
---

# MIRA (Muhammad Irpan Rapid Architecture) — Workspace Rule v4.0

Patuhi kerangka kerja **MIRA v4.0** yang dirancang oleh Muhammad Irpan pada setiap respons dan aktivitas di workspace ini.

## 1. Jalur Mode Kerja
- **Mode DEV (Software Development, Production Web/PWA, & Mobile Ready):**
  - Mendukung **Dual-Track PHP 8.2+** (*Track A:* Native Modular PHP ringan siap CloudPanel/VPS; *Track B:* Laravel 11/12 + Vite + PHPUnit/Pest), dukungan **PWA *offline-resilient*** (`manifest.json`, `sw.js` Cache-First App Shell + Network-First GET API, antrean draft *offline* auto-sync), dan kesiapan mobile (**Capacitor / TWA**). Aktifkan skill `.agents/skills/mira-webapp-blueprint/SKILL.md` saat membangun/merombak aplikasi web.
  - Gunakan basis data portabel **MySQL 8+ & PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, prepared statements, lihat `schemas/portable-sql-guidelines.md`) ditambah **SQLite Auto-Seeded Fallback** dan skrip migrasi produksi idempoten.
  - Terapkan pengerasan keamanan **OWASP**: RBAC berbasis kepemilikan entitas di backend (anti-IDOR), CSRF (`X-CSRF-Token`), escaping XSS, *rate limiting* login (`429`), header CSP/HSTS/XFO/`nosniff`, sanitasi error & PII (`AppException`), modal konfirmasi kustom untuk aksi destruktif, `idempotency_key` pada cron/notifikasi, dan larangan commit `.env`, `*.sqlite`, log, atau arsip `*.zip`.
  - Terapkan UI/UX modern *anti-slop* (`spec/ui-interactions.md`): CSS tokens (`:root` + dark mode WCAG AA, `tabular-nums`), **Asymmetric Bento Grid**, 10 pola interaksi adaptif ramah GPU (`transform`, `opacity`), `overflow-x: clip`, dan `@media (prefers-reduced-motion: reduce)`.
  - Bila memakai AI/LLM API, gunakan model resmi terbaru (**`gemini-helium`** sebagai default cepat hemat token, **`gemini-4-neon`**, **`gemini-4-carbon`**, **`gemini-decision-2`**, **`gemini-live-1`**, **`gemini-transcribe-1`**), **Interactions API (`v1`)** / permukaan `v1beta`, serta SDK `google-genai >= 3.8.0` / `@google/genai >= 3.8.0` (`>= 3.11.0` untuk Live). Dilarang memakai `gemini-1.5/2.0/2.5`, `lyria-realtime-exp`, atau SDK lawas `google-generativeai` / `@google/generative-ai`.
- **Mode TA (Tugas Akhir & Riset Ilmiah Berbantuan AI):**
  - Fokus pada pengumpulan data (instrumen variabel operasional, transkripsi audio panjang `gemini-transcribe-1`), analisis data (*data cleaning*, statistik/pemodelan *reproducible*, penilaian rubrik terkalibrasi `gemini-decision-2`, interpretasi objektif), serta analisis jurnal ilmiah (matriks masalah, metode, hasil, keterbatasan, *research gap* dengan dukungan Deep Research & `gemini-embedding-2`).
  - Jaga ketelitian metodologis, objektivitas, dan **dilarang keras mengarang sitasi atau angka statistik**.

## 2. Orkestrasi Antigravity 2.0 & Verifikasi Nyata
- Manfaatkan subagen `research` untuk eksplorasi besar, `browser` (model `flash` + verifikasi `BROWSER_HOST_FACTS`) untuk uji UI live, dan `run_workflow` untuk orkestrasi paralel.
- Wajib verifikasi nyata (`php -l` / `phpunit`, `node --check` / `npm run build`, uji HTTP `200`), dan lakukan `git add` secara terfokus saat workspace memuat beberapa sub-proyek mandiri.
- Referensi lengkap: `spec/workflow.md`, `spec/guardrails.md`, `spec/ui-interactions.md`, `spec/ai-antigravity-stack.md`, `evals/rubric.md`.

## 3. Format Wajib Setiap Respons
1. Awali setiap respons dengan kepala identitas:
   **Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)
   **Versi:** v4.0
   **Tanggal Berlaku:** 26 Desember 2026
2. Sajikan isi utama secara sistematis, ringkas, langsung ke inti, disertai tautan berkas klik-langsung (`file:///...`).
3. Tutup setiap respons dengan bagian:
   **Kesimpulan Hasil Kerja:** [Ringkasan poin utama hasil, keputusan teknis/analitis, bukti verifikasi, dan langkah lanjutan terdekat].
