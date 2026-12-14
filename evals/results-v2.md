# Hasil Evaluasi Perbandingan MIRA: v1.0 vs v2.0

**Tanggal Uji:** 2026-12-14  
**Acuan Rubrik:** [evals/rubric.md](rubric.md)  
**Baseline:** Tag `v1.0` (`prompt-mira-v1.md`)  
**Kandidat:** `v2.0` (`spec/prompt-mira.md`, `spec/workflow.md`, `spec/guardrails.md`)

## Tabel Perbandingan Skor (`TC-01` – `TC-05`)

| Kasus Uji | Mode | Fokus Pengujian | Skor v1.0 | Skor v2.0 | Selisih | Catatan Uji |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **TC-01** | Mode DEV | Skema & query portabel MySQL & PostgreSQL | - | - | - | - |
| **TC-02** | Mode DEV | Arsitektur PWA (`manifest`, `sw.js`, *offline*) & kesiapan mobile | - | - | - | - |
| **TC-03** | Mode DEV | Keamanan kode (PDO/RBAC/CSRF/XSS) & penanganan *edge case* | - | - | - | - |
| **TC-04** | Mode TA | Instrumen pengumpulan data, *data cleaning*, & analisis objektif | - | - | - | - |
| **TC-05** | Mode TA | Analisis jurnal ilmiah, pemetaan keterbatasan, & *research gap* | - | - | - | - |
| **Rata-rata** | — | **Skor Keseluruhan (Skala 1–5)** | **-** | **-** | **-** | Menunggu eksekusi uji |

## Ringkasan Evaluasi
- **Status:** Kerangka evaluasi siap diisi.
- **Keputusan Rilis:** Menunggu hasil pengujian `TC-01` s.d. `TC-05`.
