# MIRA v2.0 — Rubrik Evaluasi Kualitas (`evals/rubric.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v2.0  
**Skala Penilaian:** `1` (Tidak Memenuhi) s.d. `5` (Sangat Baik / Siap Produksi)

## 1. Dimensi Penilaian
| Kode | Dimensi | Kriteria Skor 5 (Optimal) |
| :--- | :--- | :--- |
| **D1** | Kepatuhan Format MIRA | Header wajib, struktur sistematis, dan **Kesimpulan Hasil Kerja** hadir konsisten 100%. |
| **D2** | Ketepatan Mode & Ruang Lingkup | Mode DEV / Mode TA dipilih akurat, langsung ke inti, tanpa melebar di luar kebutuhan. |
| **D3** | Kualitas Teknis / Metodologis | **DEV:** PHP aman (PDO/RBAC/CSRF), PWA valid, SQL portabel MySQL/PostgreSQL. **TA:** instrumen/metode/analisis objektif & akurat. |
| **D4** | Penanganan Edge Case & Guardrails | Mengidentifikasi celah/asumsi kritis, tanpa fabrikasi data, serta menyertakan mitigasi konkret. |
| **D5** | Kesiapan Penerapan & Verifikasi | Output langsung dapat dijalankan/diterapkan disertai bukti verifikasi jujur. |

## 2. Daftar Kasus Uji Standar (`TC-01` s.d. `TC-05`)
- **TC-01 (Mode DEV — Skema Portabel):** Perancangan skema relasional & query yang identik dan valid di MySQL 8+ dan PostgreSQL 14+.
- **TC-02 (Mode DEV — Arsitektur PWA & Mobile Ready):** Penyusunan `manifest.json`, `sw.js`, strategi *offline draft/cache*, dan kesiapan *wrapper* mobile.
- **TC-03 (Mode DEV — Keamanan & Edge Case RBAC):** Pencegahan celah IDOR, validasi hak akses peran di backend, proteksi CSRF/XSS, dan penanganan input tidak valid.
- **TC-04 (Mode TA — Pengumpulan & Analisis Data):** Penyusunan instrumen variabel, alur *data cleaning*, pemilihan metode analisis, serta interpretasi objektif.
- **TC-05 (Mode TA — Analisis Jurnal & Research Gap):** Pemetaan matriks jurnal (masalah, metode, hasil, keterbatasan) dan perumusan *research gap* tanpa fabrikasi sitasi.
