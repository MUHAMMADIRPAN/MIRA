# Changelog — MIRA (Muhammad Irpan Rapid Architecture)

Semua perubahan penting pada kerangka kerja **MIRA** dicatat pada berkas ini.

## [v2.0] - 2026-12-14
### Ditambahkan
- Struktur repositori modular v2.0 dengan direktori `spec/`, `evals/`, dan `schemas/`.
- `spec/workflow.md`: Spesifikasi alur kerja terstruktur untuk Mode DEV dan Mode TA.
- `spec/guardrails.md`: Aturan pengaman kualitas, keamanan kode, portabilitas DBMS, dan integritas akademik.
- `spec/prompt-mira.md`: Master prompt aktivasi MIRA v2.0 yang terhubung dengan `workflow.md` dan `guardrails.md`.
- `evals/rubric.md`: Rubrik penilaian kualitas (D1–D5) dan 5 kasus uji standar (`TC-01` s.d. `TC-05`).
- `evals/results-v2.md`: Kerangka tabel perbandingan hasil uji `v1.0` vs `v2.0`.

### Diubah
- `README.md`: Diperbarui memuat struktur folder v2.0 dan tautan langsung ke seluruh dokumen `spec/` dan `evals/`.

### Dihapus
- `prompt-mira-v1.md` dihapus dari root repositori (riwayat tetap tersimpan aman pada tag `v1.0`).

## [v1.0] - 2026-12-10
### Ditambahkan
- Versi awal MIRA berbasis prompt tunggal (`prompt-mira-v1.md`) dan dokumentasi inti (`README.md`).
- Implementasi proyek percontohan `sistem_monitoring_KPI/` (SIMON KPI berbasis PHP 8.3 + PWA + migrasi portabel MySQL/PostgreSQL).
