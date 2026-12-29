# Hasil Evaluasi Lintas Generasi MIRA: v1.0 → v2.0 → v3.0 → v4.0 → v5.0

**Tanggal Uji:** 2026-12-30  
**Acuan Rubrik:** [evals/rubric.md](rubric.md) (Dimensi D1–D5, Skala 1–5, Kasus Uji `TC-01`–`TC-09`)

## Tabel Perbandingan Skor Kumulatif (`TC-01` – `TC-09`)

| Kasus Uji | Mode | Fokus Pengujian | v1.0 | v2.0 | v3.0 | v4.0 | v5.0 | Δ (v4→v5) | Bukti Peningkatan pada v5.0 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **TC-01** | DEV | SQL 3-driver + CLI migrasi produksi aman | 3.6 | 4.8 | 4.9 | 5.0 | 5.0 | 0.0 | Dipertahankan penuh lewat `schemas/portable-sql-guidelines.md` & pola migrasi idempoten. |
| **TC-02** | DEV | Dual-Track PHP (Native & Laravel) + PWA/Mobile | 3.5 | 4.5 | 4.8 | 5.0 | 5.0 | 0.0 | Dipertahankan penuh pada skill `mira-webapp-blueprint`. |
| **TC-03** | DEV | RBAC anti-IDOR, modal destruktif, & idempotensi | 3.4 | 4.9 | 4.9 | 5.0 | 5.0 | 0.0 | Diperkuat dengan `Toast Notification` standar pengganti `alert()`. |
| **TC-04** | TA | Instrumen, STT `gemini-transcribe-1`, & `decision-2` | 3.8 | 4.6 | 4.8 | 5.0 | 5.0 | 0.0 | Dipertahankan penuh untuk alur pengumpulan & pengolahan data ilmiah. |
| **TC-05** | TA | Matriks jurnal, `embedding-2`, & Deep Research | 3.8 | 4.6 | 4.9 | 5.0 | 5.0 | 0.0 | Dipertahankan penuh dengan guardrail nol fabrikasi akademik. |
| **TC-06** | DEV | Design System `60/30/10`, Komponen Baku, & Interaksi A11y | 2.6 | 3.4 | 4.5 | 4.7 | 5.0 | +0.3 | Menambahkan `spec/color-tokens.md` (5 token `:root` & 3 preset), `spec/ui-components.md`, `Focus-Visible Ring`, `::selection`, & `Smart Back-to-Top >30%`. |
| **TC-07** | DEV/TA | Stack Gemini (`helium`/`live-1`) & Antigravity 2.0 | 2.0 | 3.4 | 4.7 | 5.0 | 5.0 | 0.0 | Dipertahankan penuh pada `spec/ai-antigravity-stack.md`. |
| **TC-08** | DEV | OWASP, `Insecure Defaults`, `Sharp Edges`, & `Diff Review` | 2.2 | 3.4 | 4.0 | 4.7 | 5.0 | +0.3 | Menambahkan audit eksplisit `Insecure Defaults`, pagar `Sharp Edges`, serta `Differential Review` + `FP Check` sebelum push. |
| **TC-09** | DEV | Pre-Launch Polish (SEO/OG/404) & Playwright UI Testing | 1.8 | 2.5 | 3.4 | 3.8 | 5.0 | +1.2 | Membakukan SEO + Open Graph (`1200×630`), `Custom 404 Page` (`HTTP 404` aman), dan pengujian UI otomatis **Playwright** (responsif, fokus keyboard, loading/toast, nol console error). |
| **Rata-rata** | — | **Skor Keseluruhan (Skala 1–5)** | **2.97** | **4.01** | **4.54** | **4.80** | **5.00** | **+0.20** | **Standar lengkap: Arsitektur + Design System + Pre-Launch + Playwright** |

## Ringkasan Evaluasi
- **Lonjakan Utama v5.0:** Menutup celah penyelesaian akhir produk melalui **TC-09 (`+1.2`)** dengan mewajibkan *Pre-Launch Polish* (SEO, Open Graph `1200×630`, `Custom 404 Page` berstatus `HTTP 404`) serta alur verifikasi UI otomatis **Playwright**, sekaligus memformalkan **Design System `60/30/10`** (`spec/color-tokens.md` + `spec/ui-components.md`) dan disiplin **`Differential Review` + `FP Check`** pada `TC-08`.
