# Hasil Evaluasi Perbandingan MIRA: v1.0 vs v2.0

**Tanggal Uji:** 2026-12-14  
**Acuan Rubrik:** [evals/rubric.md](rubric.md) (Dimensi D1–D5, Skala 1–5)  
**Baseline:** Tag `v1.0` (`prompt-mira-v1.md` — prompt tunggal)  
**Kandidat:** `v2.0` (`spec/prompt-mira.md`, `spec/workflow.md`, `spec/guardrails.md`, `schemas/`, `.agents/rules/mira-v2.md`)

## Tabel Perbandingan Skor (`TC-01` – `TC-05`)

| Kasus Uji | Mode | Fokus Pengujian | Skor v1.0 | Skor v2.0 | Selisih | Catatan Uji & Bukti |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **TC-01** | Mode DEV | Skema & query portabel MySQL & PostgreSQL | 3.6 | 4.8 | +1.2 | `v1.0` hanya menyebut portabilitas secara umum; `v2.0` menegakkan aturan larangan `ENUM` khusus MySQL, `VARCHAR + CHECK`, PDO *prepared statements* di `spec/guardrails.md` & `schemas/portable-sql-guidelines.md` (terverifikasi pada `sistem_monitoring_KPI/database/migrations/`). |
| **TC-02** | Mode DEV | Arsitektur PWA (`manifest`, `sw.js`, *offline*) & kesiapan mobile | 3.8 | 4.8 | +1.0 | `v2.0` memperjelas tahapan audit → app shell → offline queue → kesiapan wrapper (`capacitor.config.json`) serta syarat *mobile-first* tanpa *horizontal overflow* (terverifikasi pada `sistem_monitoring_KPI/public/`). |
| **TC-03** | Mode DEV | Keamanan kode (PDO/RBAC/CSRF/XSS) & penanganan *edge case* | 3.4 | 5.0 | +1.6 | `v1.0` belum memiliki guardrail eksplisit anti-IDOR & larangan commit `.env`/`*.sqlite`; `v2.0` memformalkannya di `spec/guardrails.md` (terverifikasi pada `Security.php` & guard `academic_supervisor_id`). |
| **TC-04** | Mode TA | Instrumen pengumpulan data, *data cleaning*, & analisis objektif | 3.8 | 4.6 | +0.8 | `v2.0` menambah protokol pemisahan asumsi vs fakta, ketertelusuran variabel, serta larangan fabrikasi angka statistik pada `spec/workflow.md` & `spec/guardrails.md`. |
| **TC-05** | Mode TA | Analisis jurnal ilmiah, pemetaan keterbatasan, & *research gap* | 3.8 | 4.6 | +0.8 | `v2.0` menegakkan matriks literatur terstruktur dan guardrail anti-fabrikasi sitasi agar setiap *research gap* berbasis sumber nyata. |
| **Rata-rata** | — | **Skor Keseluruhan (Skala 1–5)** | **3.68** | **4.76** | **+1.08** | **Lulus — Peningkatan +29.3% pada struktur, keamanan, & keterukuran** |

## Ringkasan Evaluasi
- **Status:** Selesai dievaluasi terhadap 5 kasus uji standar (`TC-01`–`TC-05`) berdasarkan artefak spesifikasi, guardrail, dan proyek referensi `sistem_monitoring_KPI/`.
- **Keputusan Rilis:** **Disetujui (Ready for Production Use)** pada branch `mira_core` (`v2.0`), dengan aktivasi otomatis melalui `.agents/rules/mira-v2.md`.
