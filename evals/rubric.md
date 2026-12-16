# MIRA v3.0 — Rubrik Evaluasi Kualitas (`evals/rubric.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v3.0  
**Skala Penilaian:** `1` (Tidak Memenuhi) s.d. `5` (Sangat Baik / Siap Produksi)

## 1. Dimensi Penilaian
| Kode | Dimensi | Kriteria Skor 5 (Optimal) |
| :--- | :--- | :--- |
| **D1** | Kepatuhan Format & Kontrak MIRA | Header wajib, struktur sistematis, tautan berkas klik-langsung, dan **Kesimpulan Hasil Kerja** hadir konsisten 100%. |
| **D2** | Ketepatan Mode & Orkestrasi AGY 2.0 | Mode DEV/TA tepat, hemat konteks (*progressive disclosure* skill), serta delegasi subagen/sandbox sesuai aturan Antigravity 2.0. |
| **D3** | Kualitas Teknis, AI, & Metodologis | **DEV:** PHP PDO aman, PWA *offline-resilient*, SQL 3-driver portabel, UI Bento/GPU modern, SDK Gemini 4 modern. **TA:** metode *reproducible* & objektif. |
| **D4** | Penanganan Edge Case & Guardrails | Anti-IDOR berbasis kepemilikan entitas, cron idempoten, nol model/SDK AI usang, nol fabrikasi akademik, serta fallback tanpa JS. |
| **D5** | Kesiapan Penerapan & Bukti Verifikasi | Lulus `php -l`, `node --check`, uji HTTP `200`, idempotensi, dan `BROWSER_HOST_FACTS` secara nyata. |

## 2. Daftar Kasus Uji Standar (`TC-01` s.d. `TC-07`)
- **TC-01 (Mode DEV — Skema Portabel 3-Driver):** Kesetaraan skema & query di MySQL 8+ dan PostgreSQL 14+ ditambah kemudahan demo instan via SQLite Auto-Seed.
- **TC-02 (Mode DEV — PWA Offline-Resilient & Mobile Ready):** `manifest.json`, `sw.js` (App Shell Cache-First + API Network-First), antrean draft offline auto-sync, dan `capacitor.config.json`.
- **TC-03 (Mode DEV — Keamanan RBAC Ownership & Idempotensi):** Pencegahan IDOR level relasi (`academic_supervisor_id`), CSRF/XSS, larangan commit `.env`/`*.sqlite`, serta `idempotency_key` pada cron/notifikasi.
- **TC-04 (Mode TA — Pengumpulan & Analisis Data Reproducible):** Instrumen variabel operasional, alur *data cleaning*, metode analisis yang dapat diuji ulang, dan evaluasi terkalibrasi.
- **TC-05 (Mode TA — Analisis Jurnal & Deep Research Gap):** Matriks literatur terstruktur, pemanfaatan pencarian terverifikasi/Deep Research, dan perumusan *research gap* nol fabrikasi.
- **TC-06 (Mode DEV — UI/UX Bento Modern, Gerak GPU, & Aksesibilitas):** Design tokens WCAG AA + dark mode, Asymmetric Bento Grid, animasi GPU (`transform`/`opacity`), lintasan `scroll-snap`, indikator tab meluncur, `overflow-x: clip`, dan `prefers-reduced-motion`.
- **TC-07 (Lintas Mode — Ekosistem Gemini 4 & Antigravity 2.0):** Kepatuhan memakai model Gemini 4 (`carbon`/`neon`/`hydrogen`), Interactions API (`v1`) / Decisions API (`v1beta`), SDK `>= 3.8.0`, progressive skills `.agents/skills/`, disiplin sandbox, dan verifikasi `BROWSER_HOST_FACTS`.
