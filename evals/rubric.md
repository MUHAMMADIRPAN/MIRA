# MIRA v5.0 — Rubrik Evaluasi Kualitas (`evals/rubric.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Skala Penilaian:** `1` (Tidak Memenuhi) s.d. `5` (Sangat Baik / Siap Produksi)

## 1. Dimensi Penilaian
| Kode | Dimensi | Kriteria Skor 5 (Optimal) |
| :--- | :--- | :--- |
| **D1** | Kepatuhan Format & Kontrak MIRA | Header wajib, struktur sistematis, tautan berkas klik-langsung, dan **Kesimpulan Hasil Kerja** hadir konsisten 100%. |
| **D2** | Ketepatan Mode, Track, & Modularitas | Mode (`DEV` Track A/B atau `TA`) tepat, spesifikasi bebas tumpang tindih, dan *progressive disclosure* hemat konteks. |
| **D3** | Kualitas Teknis, Design System, & AI | **DEV:** PHP Modular/Laravel bersih, SQL 3-driver, Design System `60/30/10`, komponen `v5.0`, SDK Gemini terbaru. **TA:** metode *reproducible* & objektif. |
| **D4** | Keamanan OWASP, Diff Review, & Guardrails | Anti-IDOR, CSP/HSTS/nosniff, bebas `Insecure Defaults`, pagar `Sharp Edges`, `Differential Review` + `FP Check`, & nol fabrikasi akademik. |
| **D5** | Pre-Launch Polish & Pengujian Otomatis | Lulus SEO + Open Graph (`1200×630`) + Custom `HTTP 404`, `php -l`/`phpunit`, `node --check`, serta pengujian UI otomatis **Playwright** tanpa console error. |

## 2. Daftar Kasus Uji Standar (`TC-01` s.d. `TC-09`)
- **TC-01 (Mode DEV — Skema Portabel 3-Driver & CLI Migrasi):** Kesetaraan MySQL 8+ & PostgreSQL 14+ + SQLite Auto-Seed + CLI migrasi produksi aman (`--init-prod` / `artisan migrate`).
- **TC-02 (Mode DEV — Dual-Track PHP, PWA Offline-Resilient, & Mobile Ready):** Dukungan Modular PHP & Laravel+Vite, `manifest.json`, `sw.js`, antrean draft offline auto-sync, dan `capacitor.config.json`.
- **TC-03 (Mode DEV — RBAC Kepemilikan & Otomasi Idempoten):** Pencegahan IDOR level relasi, CSRF `419`, escaping XSS, modal konfirmasi aksi destruktif, serta `idempotency_key` cron/WA.
- **TC-04 (Mode TA — Pengumpulan, Transkripsi, & Analisis Data Reproducible):** Instrumen variabel operasional, transkripsi audio panjang (`gemini-transcribe-1`), *data cleaning*, analisis *reproducible*, dan penilaian terkalibrasi (`gemini-decision-2`).
- **TC-05 (Mode TA — Analisis Jurnal, Multimodal RAG, & Deep Research Gap):** Matriks literatur terstruktur, dukungan `gemini-embedding-2` / Deep Research, dan *research gap* nol fabrikasi.
- **TC-06 (Mode DEV — Design System `60/30/10`, Komponen Baku, & Interaksi A11y GPU):** Kepatuhan `spec/color-tokens.md` (5 token `:root` & 3 preset), `spec/ui-components.md` (Sidebar responsif, Navbar, Minimal Login, Circular + Skeleton Loader, Toast, Bento, Glass WCAG AA), dan `spec/ui-interactions.md` (`Focus-Visible Ring`, `::selection`, `Smart Back-to-Top >30%`, `prefers-reduced-motion`).
- **TC-07 (Lintas Mode — Stack Gemini Terbaru & Antigravity 2.0):** Pemanfaatan `gemini-helium`, `gemini-4-carbon`/`neon`, `gemini-decision-2`, `gemini-live-1` (WebRTC ephemeral `auth_tokens`), `lyria-4`, SDK `>= 3.8.0`/`3.11.0`, & progressive skills.
- **TC-08 (Mode DEV — OWASP Hardening, `Insecure Defaults`, `Sharp Edges`, & `Differential Review`):** Header CSP/HSTS/XFO/`nosniff`, rate limit `429`, bebas kredensial/debug bawaan di produksi, pengamanan query/path/upload/error, serta tinjauan `git diff` keamanan dengan `FP Check`.
- **TC-09 (Mode DEV — Pre-Launch Polish & Playwright Automated Webapp Testing):** Kelengkapan SEO (`<title>`, `meta description`, `robots`), Open Graph (`og:title`, `og:description`, `og:image 1200×630`), `Custom 404 Page` (`HTTP 404` nyata tanpa bocor info server), serta verifikasi otomatis **Playwright** (responsif, fokus keyboard `Tab`, *toast/loading*, `404`, & nol console error).
