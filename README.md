# MIRA — Muhammad Irpan Rapid Architecture

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v4.0  
**Tanggal Berlaku:** 26 Desember 2026 *(Riwayat: v1.0 10 Des · v2.0 14 Des · v3.0 16 Des · v3.1 22 Des 2026)*  
**Pencipta:** Muhammad Irpan

## 📌 Tentang MIRA
**MIRA (Muhammad Irpan Rapid Architecture)** adalah kerangka kerja (*AI-native software engineering & scientific research framework*) terstruktur untuk mempercepat, mengamankan, dan memverifikasi hasil kerja pada dua jalur utama: **Software Development (`Mode DEV`)** dan **Tugas Akhir / Riset Ilmiah (`Mode TA`)**.

Pada **Versi v4.0**, MIRA telah teruji lintas multi-proyek nyata (**SIMON KPI** produksi CloudPanel, **Sistem PoleiCard** Laravel+Vite+Capacitor, dan **e-Santri**), dilengkapi standar pengerasan keamanan **OWASP**, katalog **10 Pola Interaksi UI/UX Anti-Slop**, serta diselaraskan penuh dengan stack **Google Gemini Terbaru (`Gemini Helium`, `Gemini 4 Carbon/Neon`, `Decision 2`, `Live 1`, `Transcribe 1`, `Lyria 4`)** dan **Google Antigravity 2.0**.

---

## ⚙️ Struktur Mode Kerja (v4.0)

### 1. Mode DEV (`Dual-Track PHP, OWASP Production Web/PWA, & Mobile Ready`)
- **Dual-Track PHP 8.2+:** Mendukung *Track A* (**Native Modular PHP** ringan siap CloudPanel/VPS) maupun *Track B* (**Laravel 11/12 + Vite + PHPUnit/Pest**), lengkap dengan **PWA *offline-resilient*** (`manifest.json`, `sw.js`, antrean draft *offline* auto-sync) dan kesiapan pembungkusan mobile (**Capacitor / TWA**).
- **3-Driver Portable Database & CLI Migrasi:** Kesetaraan skema & query di **MySQL 8+** dan **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, prepared statements) + **SQLite Auto-Seeded Fallback** + CLI migrasi produksi aman (`--init-prod`).
- **Pengerasan Keamanan OWASP & Idempotensi:** RBAC berbasis kepemilikan entitas (anti-IDOR), CSRF (`X-CSRF-Token`), XSS escaping, *rate limiting* login (`429`), header CSP/HSTS/XFO/`nosniff`, sanitasi error/PII (`AppException`), modal konfirmasi aksesibel untuk aksi destruktif, serta `idempotency_key` pada cron/notifikasi.
- **Anti-Slop UI/UX & Gerak GPU (`spec/ui-interactions.md`):** Design tokens `:root` + dark mode WCAG AA, `tabular-nums`, **Asymmetric Bento Grid**, 10 pola interaksi adaptif ramah GPU (`transform`, `opacity`), `overflow-x: clip`, dan `@media (prefers-reduced-motion: reduce)`.
- **Integrasi AI Generasi Terbaru:** **`gemini-helium`** (default cepat hemat token), **`gemini-4-neon`**, **`gemini-4-carbon`**, **`gemini-decision-2`**, **`gemini-live-1`** (WebRTC ephemeral `auth_tokens`), menggunakan **Interactions API (`v1`)** / `v1beta` dan SDK `google-genai` / `@google/genai >= 3.8.0` (`>= 3.11.0` untuk Live).

### 2. Mode TA (`Tugas Akhir & Riset Ilmiah Berbantuan AI`)
- **Pengumpulan & Transkripsi Data:** Instrumen variabel operasional, kriteria sampel, serta transkripsi wawancara/audio panjang hingga 8 jam dengan **`gemini-transcribe-1`** (*speaker diarization* & *custom vocabulary*).
- **Analisis Data & Penilaian Terkalibrasi:** *Data cleaning*, pengolahan statistik/pemodelan *reproducible*, penilaian rubrik terkalibrasi (**`gemini-decision-2`**), dan interpretasi objektif.
- **Analisis Jurnal & Deep Research:** Matriks literatur terstruktur, RAG multimodal (**`gemini-embedding-2`**), agen **Deep Research**, serta aturan mutlak **nol fabrikasi sitasi/angka**.

---

## 📂 Struktur Repositori (v4.0)

```text
mira/
├── .agents/
│   ├── rules/
│   │   └── mira.md                           # Aturan workspace otomatis (always_on) MIRA v4.0
│   └── skills/
│       └── mira-webapp-blueprint/SKILL.md    # Progressive skill Dual-Track PHP, OWASP, PWA, & Anti-Slop UI
├── spec/
│   ├── workflow.md                           # Siklus kerja Mode DEV (Track A/B), Mode TA, & AGY 2.0
│   ├── guardrails.md                         # Pengaman OWASP, SQL 3-driver, UI GPU, Gemini terbaru, & akademik
│   ├── ui-interactions.md                    # Standar 10 pola interaksi UI/UX adaptif & anti-slop
│   ├── ai-antigravity-stack.md               # Peta model Gemini Helium/4/Decision-2/Live-1 & AGY 2.0
│   └── prompt-mira.md                        # Master prompt portabel MIRA v4.0
├── evals/
│   ├── rubric.md                             # Rubrik evaluasi D1–D5 & kasus uji TC-01 s.d. TC-08
│   ├── results-v2.md & results-v3.md         # Arsip evaluasi generasi sebelumnya
│   └── results-v4.md                         # Evaluasi 4 generasi v1.0 (3.14) → v4.0 (5.00)
├── schemas/
│   ├── mira-output-contract.schema.json      # Kontrak JSON Schema keluaran MIRA v4.0
│   └── portable-sql-guidelines.md            # Panduan SQL portabel MySQL 8+ & PostgreSQL 14+
├── CHANGELOG.md                              # Riwayat perubahan versi v1.0 → v4.0
└── README.md
```

### Tautan Cepat Dokumen v4.0
- Aturan Otomatis & Skill Blueprint: [.agents/rules/mira.md](.agents/rules/mira.md) · [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md)
- Spesifikasi Inti, UI, & Stack AI: [spec/workflow.md](spec/workflow.md) · [spec/guardrails.md](spec/guardrails.md) · [spec/ui-interactions.md](spec/ui-interactions.md) · [spec/ai-antigravity-stack.md](spec/ai-antigravity-stack.md) · [spec/prompt-mira.md](spec/prompt-mira.md)
- Evaluasi & Rubrik: [evals/rubric.md](evals/rubric.md) · [evals/results-v4.md](evals/results-v4.md) · [evals/results-v3.md](evals/results-v3.md)
- Skema, Panduan SQL, & Riwayat Versi: [schemas/mira-output-contract.schema.json](schemas/mira-output-contract.schema.json) · [schemas/portable-sql-guidelines.md](schemas/portable-sql-guidelines.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🚀 Cara Penggunaan
1. **Otomatis di Google Antigravity 2.0:** Buka repositori ini di Antigravity — [.agents/rules/mira.md](.agents/rules/mira.md) (`trigger: always_on`) langsung mengaktifkan **MIRA v4.0**, sementara cetak biru teknis dimuat otomatis saat relevan lewat [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md).
2. **Manual di Platform AI Lain:** Salin isi [spec/prompt-mira.md](spec/prompt-mira.md) ke ruang kerja AI pilihan Anda.
3. Awali instruksi kerja dengan menyebutkan mode yang dituju:
   - `Mode DEV: [deskripsi aplikasi web PHP Modular / Laravel + PWA yang ingin dibangun]`
   - `Mode TA: [topik instrumen data / transkripsi / analisis statistik / kajian jurnal ilmiah]`
