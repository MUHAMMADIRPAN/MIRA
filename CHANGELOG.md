# Changelog — MIRA (Muhammad Irpan Rapid Architecture)

Semua perubahan penting pada kerangka kerja **MIRA** dicatat pada berkas ini.

## [v3.1] - 2026-12-22
### Ditambahkan
- `spec/ui-interactions.md`: Spesifikasi standar 10 pola interaksi UI/UX adaptif MIRA (*sticky header*, *dropdown menu* aksesibel, *smooth scrolling*, *back to top*, *hover feedback*, *scroll reveal*, serta efek ekspresif desktop *magnetic button*, *spotlight card*, *tilt card*, dan *custom cursor*) dengan prinsip *anti-slop*, ramah GPU (`transform`, `opacity`), kontras WCAG AA, dan kepatuhan `prefers-reduced-motion: reduce`.

### Diubah
- `spec/prompt-mira.md`: Menambahkan rujukan eksplisit ke `spec/ui-interactions.md` untuk tugas pembuatan UI/frontend.
- `README.md`: Menambahkan `spec/ui-interactions.md` pada diagram struktur repositori dan daftar tautan cepat spesifikasi.

## [v3.0] - 2026-12-16
### Ditambahkan
- `spec/ai-antigravity-stack.md`: Referensi resmi pemilihan model **Gemini 4** (`gemini-4-carbon`, `gemini-4-neon`, `gemini-4-hydrogen`, `gemini-3.5-flash-lite`), model spesialis (`gemini-decision-1`, `deep-research-*`, `gemini-embedding-2`, `gemini-nano-banana-3`, `gemini-omni-1.2-flash`, `models/genie-4`), penggunaan **Interactions API (`v1`)** dengan SDK `>= 3.8.0`, serta orkestrasi penuh **Google Antigravity 2.0**.
- `.agents/skills/mira-webapp-blueprint/SKILL.md`: *Progressive disclosure skill* hasil distilasi proyek uji coba pertama (**SIMON KPI**) yang memuat arsitektur PHP 8.3 modular, 3-driver DB (MySQL/PostgreSQL + SQLite auto-seed), RBAC anti-IDOR (`academic_supervisor_id`), cron idempoten, PWA *offline queue*, dan koreografi UI Bento/Motion ramah GPU.
- `.agents/rules/mira.md`: Aturan workspace otomatis generasi baru (`v3.0`, menggantikan `mira-v2.md`).
- `evals/results-v3.md`: Evaluasi lintas generasi `v1.0` (`3.31`) → `v2.0` (`4.40`) → `v3.0` (`4.97`) pada 7 kasus uji standar (`TC-01` s.d. `TC-07`).

### Diubah
- `spec/workflow.md`, `spec/guardrails.md`, & `spec/prompt-mira.md`: Diperbarui ke **v3.0** dengan siklus verifikasi berlapis (`php -l`, `node --check`, HTTP `200`, `BROWSER_HOST_FACTS`), guardrail UI GPU & `prefers-reduced-motion`, serta larangan penggunaan SDK/model Gemini usang.
- `evals/rubric.md` & `schemas/mira-output-contract.schema.json`: Diperluas mencakup `TC-06` (UI/UX Bento & Gerak GPU), `TC-07` (Stack Gemini 4 & Antigravity 2.0), serta metadata kepatuhan AI dan UI.
- `README.md`: Diperbarui ke dokumentasi lengkap MIRA v3.0.

### Dihapus
- `.agents/rules/mira-v2.md` digantikan oleh `.agents/rules/mira.md` agar penamaan aturan permanen tidak terikat nomor versi lama.

## [v2.0] - 2026-12-14
### Ditambahkan
- Struktur repositori modular v2.0 dengan direktori `spec/`, `evals/`, dan `schemas/`.
- `spec/workflow.md`, `spec/guardrails.md`, `spec/prompt-mira.md`, `evals/rubric.md`, `evals/results-v2.md`.
- `schemas/mira-output-contract.schema.json` & `schemas/portable-sql-guidelines.md`.
- `.agents/rules/mira-v2.md`: Aturan workspace permanen (`trigger: always_on`).

### Diubah
- `README.md`: Diperbarui memuat struktur folder v2.0 dan tautan dokumen inti.

### Dihapus
- `prompt-mira-v1.md` dihapus dari root repositori (riwayat tetap tersimpan aman pada tag `v1.0`).

## [v1.0] - 2026-12-10
### Ditambahkan
- Versi awal MIRA berbasis prompt tunggal (`prompt-mira-v1.md`) dan dokumentasi inti (`README.md`).
- Implementasi proyek percontohan `sistem_monitoring_KPI/` (SIMON KPI berbasis PHP 8.3 + PWA + migrasi portabel MySQL/PostgreSQL).
