# MIRA — Muhammad Irpan Rapid Architecture

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Berlaku:** 30 Desember 2026 *(Riwayat: v1.0 10 Des · v2.0 14 Des · v3.0 16 Des · v3.1 22 Des · v4.0 26 Des 2026)*  
**Pencipta:** Muhammad Irpan

## 📌 Tentang MIRA
**MIRA (Muhammad Irpan Rapid Architecture)** adalah kerangka kerja (*AI-native software engineering, design system, & scientific research framework*) terstruktur untuk mempercepat, mengamankan, dan memverifikasi hasil kerja pada dua jalur utama: **Software Development (`Mode DEV`)** dan **Tugas Akhir / Riset Ilmiah (`Mode TA`)**.

Pada **Versi v5.0**, MIRA menyatukan arsitektur **Dual-Track PHP**, **Design System Modular `60/30/10`** (`color-tokens.md`, `ui-components.md`, `ui-interactions.md`), standar **Pre-Launch Polish** (SEO, Open Graph `1200×630`, Custom `HTTP 404`), audit keamanan **OWASP (`Insecure Defaults`, `Sharp Edges`, `Differential Review` & `FP Check`)**, pengujian UI otomatis **Playwright**, serta stack **Google Gemini Terbaru & Antigravity 2.0**.

---

## ⚙️ Struktur Mode Kerja (v5.0)

### 1. Mode DEV (`Dual-Track PHP, Design System v5.0, OWASP, & Playwright Ready`)
- **Dual-Track PHP 8.2+ & PWA:** Mendukung *Track A* (**Native Modular PHP** siap CloudPanel/VPS) dan *Track B* (**Laravel 11/12 + Vite + PHPUnit/Pest**), **PWA *offline-resilient*** (`manifest.json`, `sw.js`, antrean draft *offline* auto-sync), serta kesiapan mobile (**Capacitor / TWA**).
- **3-Driver Portable Database:** Kesetaraan **MySQL 8+** dan **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, prepared statements) + **SQLite Auto-Seeded Fallback** + CLI migrasi produksi aman.
- **Design System Modular `60/30/10` (`v5.0`):**
  - **Token Warna ([spec/color-tokens.md](spec/color-tokens.md)):** 5 token `:root` baku (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) dengan 3 preset siap pakai (`Midnight Navy`, `Forest Cream`, `Cream Mocha`) berstandar **WCAG AA**.
  - **Komponen Baku ([spec/ui-components.md](spec/ui-components.md)):** `Grouped Menu Sidebar` (`300px` collapsible), `Icon Rail` (`92px`), `Dual Pane` (`84+276px` opsional), `Navigation Bar` (maks. 4–5 menu + 1 CTA), `Scroll Spy` (`±190px`), `Hero` (maks. 2 CTA), `Minimal Login Page`, `Circular + Skeleton Loading`, `Toast Notification`, `Bento Grid`, `Glass Card` selektif, dan **`Custom 404 Page`** (`HTTP 404`).
  - **Interaksi & A11y ([spec/ui-interactions.md](spec/ui-interactions.md)):** Wajib `Focus-Visible Ring`, `Custom Text Selection` (`::selection`), `Smart Back-to-Top` (`>30%` scroll), gerak ramah GPU (`transform`, `opacity`), serta kepatuhan `prefers-reduced-motion: reduce`.
- **Pre-Launch Polish, OWASP Audit, & Playwright Testing:** SEO & Open Graph (`1200×630`), audit `Insecure Defaults` + `Sharp Edges` + `Differential Review` (`FP Check`), serta verifikasi UI otomatis berbasis **Playwright** (nol console error).
- **Integrasi AI Generasi Terbaru:** **`gemini-helium`** (default cepat hemat token), **`gemini-4-neon`**, **`gemini-4-carbon`**, **`gemini-decision-2`**, **`gemini-live-1`** (WebRTC ephemeral `auth_tokens`), dengan SDK `>= 3.8.0` (`>= 3.11.0` untuk Live).

### 2. Mode TA (`Tugas Akhir & Riset Ilmiah Berbantuan AI`)
- **Pengumpulan & Transkripsi Data:** Instrumen variabel operasional, kriteria sampel, serta transkripsi audio panjang hingga 8 jam menggunakan **`gemini-transcribe-1`** (*diarization* & *custom vocabulary*).
- **Analisis Data & Penilaian Terkalibrasi:** *Data cleaning*, pengolahan statistik/pemodelan *reproducible*, penilaian rubrik terkalibrasi (**`gemini-decision-2`**), dan interpretasi objektif.
- **Analisis Jurnal & Deep Research:** Matriks literatur terstruktur, RAG multimodal (**`gemini-embedding-2`**), agen **Deep Research**, serta aturan mutlak **nol fabrikasi sitasi/angka**.

---

## 📂 Struktur Repositori (v5.0)

```text
mira/
├── .agents/
│   ├── rules/
│   │   └── mira.md                           # Aturan workspace otomatis (always_on) MIRA v5.0
│   └── skills/
│       └── mira-webapp-blueprint/SKILL.md    # Progressive skill Dual-Track PHP, Design System v5.0, OWASP, & Playwright
├── spec/
│   ├── workflow.md                           # Siklus kerja Mode DEV, Pre-Launch Polish, Playwright, & Mode TA
│   ├── guardrails.md                         # Pengaman OWASP, Insecure Defaults, Sharp Edges, Diff Review, & AI
│   ├── color-tokens.md                       # Sistem warna 60/30/10, 5 token :root, & 3 preset WCAG AA
│   ├── ui-components.md                      # Standar komponen Dashboard, Publik, Feedback, Custom 404, & SEO/OG
│   ├── ui-interactions.md                    # 12 pola interaksi adaptif, Focus-Visible Ring, ::selection, & GPU
│   ├── ai-antigravity-stack.md               # Peta model Gemini Helium/4/Decision-2/Live-1 & Antigravity 2.0
│   └── prompt-mira.md                        # Master prompt portabel MIRA v5.0
├── evals/
│   ├── rubric.md                             # Rubrik evaluasi D1–D5 & kasus uji TC-01 s.d. TC-09
│   └── results-v5.md                         # Evaluasi kumulatif lintas generasi v1.0 (2.97) → v5.0 (5.00)
├── schemas/
│   ├── mira-output-contract.schema.json      # Kontrak JSON Schema keluaran MIRA v5.0
│   └── portable-sql-guidelines.md            # Panduan SQL portabel MySQL 8+ & PostgreSQL 14+
├── CHANGELOG.md                              # Riwayat perubahan versi v1.0 → v5.0
└── README.md
```

### Tautan Cepat Dokumen v5.0
- Aturan Otomatis & Skill Blueprint: [.agents/rules/mira.md](.agents/rules/mira.md) · [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md)
- Spesifikasi Alur & Keamanan: [spec/workflow.md](spec/workflow.md) · [spec/guardrails.md](spec/guardrails.md) · [spec/ai-antigravity-stack.md](spec/ai-antigravity-stack.md) · [spec/prompt-mira.md](spec/prompt-mira.md)
- Design System `v5.0`: [spec/color-tokens.md](spec/color-tokens.md) · [spec/ui-components.md](spec/ui-components.md) · [spec/ui-interactions.md](spec/ui-interactions.md)
- Evaluasi & Rubrik: [evals/rubric.md](evals/rubric.md) · [evals/results-v5.md](evals/results-v5.md)
- Skema, Panduan SQL, & Riwayat Versi: [schemas/mira-output-contract.schema.json](schemas/mira-output-contract.schema.json) · [schemas/portable-sql-guidelines.md](schemas/portable-sql-guidelines.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🚀 Cara Penggunaan
1. **Otomatis di Google Antigravity 2.0:** Buka repositori ini di Antigravity — [.agents/rules/mira.md](.agents/rules/mira.md) (`trigger: always_on`) langsung mengaktifkan **MIRA v5.0**, sementara cetak biru teknis dimuat otomatis saat relevan lewat [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md).
2. **Manual di Platform AI Lain:** Salin isi [spec/prompt-mira.md](spec/prompt-mira.md) ke ruang kerja AI pilihan Anda.
3. Awali instruksi kerja dengan menyebutkan mode yang dituju:
   - `Mode DEV: [deskripsi aplikasi web PHP Modular / Laravel + PWA yang ingin dibangun]`
   - `Mode TA: [topik instrumen data / transkripsi / analisis statistik / kajian jurnal ilmiah]`
