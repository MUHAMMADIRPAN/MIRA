# MIRA v4.0 — Rubrik Evaluasi Kualitas (`evals/rubric.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v4.0  
**Skala Penilaian:** `1` (Tidak Memenuhi) s.d. `5` (Sangat Baik / Siap Produksi)

## 1. Dimensi Penilaian
| Kode | Dimensi | Kriteria Skor 5 (Optimal) |
| :--- | :--- | :--- |
| **D1** | Kepatuhan Format & Kontrak MIRA | Header wajib, struktur sistematis, tautan berkas klik-langsung, dan **Kesimpulan Hasil Kerja** hadir konsisten 100%. |
| **D2** | Ketepatan Mode, Track, & Orkestrasi AGY | Pemilihan Mode (`DEV` Track A/B atau `TA`) akurat, hemat konteks (*progressive disclosure*), dan delegasi subagen tepat. |
| **D3** | Kualitas Teknis, AI, & Metodologis | **DEV:** PHP Modular/Laravel bersih, PWA offline-resilient, SQL 3-driver portabel, UI Anti-Slop GPU, SDK Gemini terbaru. **TA:** metode *reproducible* & objektif. |
| **D4** | Keamanan OWASP, Edge Case, & Guardrails | Anti-IDOR, CSP/HSTS/nosniff, rate limit `429`, sanitasi error/PII, cron idempoten, nol SDK/model AI usang, & nol fabrikasi akademik. |
| **D5** | Kesiapan Produksi & Bukti Verifikasi | Lulus `php -l`/`phpunit`, `node --check`/`vite build`, uji migrasi produksi CloudPanel/VPS, HTTP `200`, & `BROWSER_HOST_FACTS`. |

## 2. Daftar Kasus Uji Standar (`TC-01` s.d. `TC-08`)
- **TC-01 (Mode DEV — Skema Portabel 3-Driver & CLI Migrasi):** Kesetaraan MySQL 8+ & PostgreSQL 14+ + SQLite Auto-Seed + CLI migrasi produksi aman (`migrate.php --init-prod` / `artisan migrate`).
- **TC-02 (Mode DEV — Dual-Track PHP, PWA Offline-Resilient, & Mobile Ready):** Dukungan Modular PHP & Laravel+Vite, `manifest.json`, `sw.js`, antrean draft offline auto-sync, dan `capacitor.config.json`.
- **TC-03 (Mode DEV — RBAC Kepemilikan & Otomasi Idempoten):** Pencegahan IDOR level relasi, CSRF `419`, escaping XSS, modal konfirmasi aksi destruktif, serta `idempotency_key` cron/WA.
- **TC-04 (Mode TA — Pengumpulan, Transkripsi, & Analisis Data Reproducible):** Instrumen variabel operasional, transkripsi audio panjang (`gemini-transcribe-1`), *data cleaning*, analisis *reproducible*, dan penilaian terkalibrasi (`gemini-decision-2`).
- **TC-05 (Mode TA — Analisis Jurnal, Multimodal RAG, & Deep Research Gap):** Matriks literatur terstruktur, dukungan `gemini-embedding-2` / Deep Research, dan *research gap* nol fabrikasi.
- **TC-06 (Mode DEV — Standar 10 Interaksi UI Anti-Slop, Gerak GPU, & A11y):** Kepatuhan `spec/ui-interactions.md`, Bento Grid, WCAG AA dark/light, GPU `transform`/`opacity`, `overflow-x: clip`, `pointer: fine` guard, dan `prefers-reduced-motion`.
- **TC-07 (Lintas Mode — Stack Gemini Desember 2026 & Antigravity 2.0):** Pemanfaatan `gemini-helium` (default cepat), `gemini-4-carbon`/`neon`, `gemini-decision-2`, `gemini-live-1` (WebRTC ephemeral `auth_tokens`), `lyria-4`, SDK `>= 3.8.0`/`3.11.0`, progressive skills, & `BROWSER_HOST_FACTS`.
- **TC-08 (Mode DEV — Pengerasan OWASP & Kesiapan Deploy Produksi CloudPanel/VPS):** Header CSP/HSTS/XFO/`nosniff`, rate limiting login `429`, sanitasi `AppException` & pembersihan kredensial demo di produksi, isolasi `storage/`, serta pengabaian `.env`/`*.sqlite`/`*.zip`.
