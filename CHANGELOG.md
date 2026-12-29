# Changelog — MIRA (Muhammad Irpan Rapid Architecture)

Semua perubahan penting pada kerangka kerja **MIRA** dicatat pada berkas ini.

## [v5.0] - 2026-12-30
### Ditambahkan
- `spec/color-tokens.md`: Standar distribusi warna **`60 / 30 / 10`** dengan 5 token CSS `:root` baku (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) dan 3 preset resmi (`Midnight Navy`, `Forest Cream`, `Cream Mocha`) berstandar kontras **WCAG AA**.
- `spec/ui-components.md`: Standar komponen terpilih Dashboard (`Grouped Menu Sidebar` `300px` collapsible, `Icon Rail` `92px`, `Dual Pane` `84+276px` opsional), Halaman Publik (`Navigation Bar` 3 varian maks. 4–5 menu + 1 CTA, `Scroll Spy` `±190px`, `Hero` maks. 2 CTA, `Minimal` & `Multi-Column Footer`), Komponen Inti (`Minimal Login Page`, `Circular Loader`, `Skeleton Loading`, `Toast Notification`, `Bento Grid`, `Glass Card` selektif, dan `Custom 404 Page` `HTTP 404`), serta checklist *Pre-Launch Polish* (**SEO Metadata** & **Open Graph `1200×630`**).
- `evals/results-v5.md` & kasus uji **`TC-09`**: Evaluasi kumulatif lintas 5 generasi (`v1.0` → `v5.0`) termasuk kesiapan rilis & pengujian UI otomatis berbasis **Playwright** (*Webapp Testing*).

### Diubah
- `spec/ui-interactions.md`: Diperluas (tanpa menghapus 10 pola awal) dengan **`Focus-Visible Ring`** wajib keyboard `Tab`, **`Custom Text Selection`** (`::selection` memakai `--aksen`), penajaman ambang **`Smart Back-to-Top` (`>30%` scroll)**, serta penandaan `View Transitions API` dan `Spring Easing` sebagai *opsional* (otomatis nonaktif pada `prefers-reduced-motion: reduce`).
- `spec/guardrails.md` (`TC-08`): Diperkuat dengan checklist **`Insecure Defaults`**, **`Sharp Edges`**, serta **`Differential Review` & `FP Check`** pada `git diff` sebelum push.
- `spec/workflow.md`, `spec/ai-antigravity-stack.md`, `spec/prompt-mira.md`, `evals/rubric.md`, `schemas/mira-output-contract.schema.json`, `.agents/rules/mira.md`, `.agents/skills/mira-webapp-blueprint/SKILL.md`, & `README.md`: Diselaraskan penuh ke **MIRA v5.0**.

## [v4.0] - 2026-12-26
### Ditambahkan
- **Dukungan Dual-Track PHP pada Mode DEV (`workflow.md` & `mira-webapp-blueprint`):** Membakukan *Track A* (Zero-Dependency Modular PHP 8.2+ dari proyek produksi `SIMON KPI` & `e_santri`) serta *Track B* (Laravel 11/12 + Vite + PHPUnit + Capacitor dari `Sistem_PoleiCard`).
- **Standar Pengerasan Keamanan OWASP & Produksi CloudPanel (`guardrails.md`, `TC-08`):** Header `Content-Security-Policy`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, *rate limiting* login (`429`), sanitasi `AppException`/PII & pembersihan kredensial demo di produksi, modal konfirmasi kustom untuk aksi destruktif, serta CLI migrasi produksi aman (`--init-prod`).
- **Pembaruan Katalog Model AI Desember 2026 (`ai-antigravity-stack.md`):** Menetapkan **`gemini-helium`** sebagai default cepat hemat token, **`gemini-decision-2`** untuk Decisions API (`noul` `[0,1]`), **`gemini-live-1`** & **`gemini-live-duplex-1`** pada Live Interactions API (`v1beta`, WebRTC ephemeral `auth_tokens`, SDK `>= 3.11.0`), **`gemini-transcribe-1`** (STT hingga 8 jam + diarization), serta **`lyria-4`** (menggantikan `lyria-realtime-exp` yang dihentikan 15 Des 2026).
- `evals/results-v4.md`: Evaluasi lintas 4 generasi (`v1.0` `3.14` → `v2.0` `4.24` → `v3.0` `4.75` → `v4.0` `5.00`) pada `TC-01` s.d. `TC-08`.

### Diubah
- `.agents/rules/mira.md`, `.agents/skills/mira-webapp-blueprint/SKILL.md`, `spec/workflow.md`, `spec/guardrails.md`, `spec/prompt-mira.md`, `evals/rubric.md`, `schemas/mira-output-contract.schema.json`, & `README.md`: Diselaraskan penuh ke **MIRA v4.0** termasuk integrasi langsung `spec/ui-interactions.md`.

## [v3.1] - 2026-12-22
### Ditambahkan
- `spec/ui-interactions.md`: Spesifikasi standar 10 pola interaksi UI/UX adaptif MIRA berprinsip *anti-slop*, ramah GPU (`transform`, `opacity`), kontras WCAG AA, dan kepatuhan `prefers-reduced-motion: reduce`.

### Diubah
- `spec/prompt-mira.md` & `README.md`: Menambahkan rujukan ke `spec/ui-interactions.md`.

## [v3.0] - 2026-12-16
### Ditambahkan
- `spec/ai-antigravity-stack.md`, `.agents/skills/mira-webapp-blueprint/SKILL.md`, `.agents/rules/mira.md`, dan `evals/results-v3.md`.

### Diubah
- `spec/workflow.md`, `spec/guardrails.md`, `spec/prompt-mira.md`, `evals/rubric.md`, `schemas/mira-output-contract.schema.json`, & `README.md` diperbarui ke v3.0.

### Dihapus
- `.agents/rules/mira-v2.md` diarsipkan dan digantikan oleh `.agents/rules/mira.md`.

## [v2.0] - 2026-12-14
### Ditambahkan
- Struktur repositori modular v2.0 (`spec/`, `evals/`, `schemas/`), `schemas/portable-sql-guidelines.md`, dan `.agents/rules/mira-v2.md`.

### Dihapus
- `prompt-mira-v1.md` dihapus dari root repositori (riwayat tetap tersimpan aman pada tag `v1.0`).

## [v1.0] - 2026-12-10
### Ditambahkan
- Versi awal MIRA berbasis prompt tunggal (`prompt-mira-v1.md`) dan implementasi referensi `sistem_monitoring_KPI/`.
