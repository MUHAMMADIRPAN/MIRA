# MIRA — Muhammad Irpan Rapid Architecture

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v3.0  
**Tanggal Berlaku:** 16 Desember 2026 *(Rilis awal v1.0: 10 Desember 2026 · v2.0: 14 Desember 2026)*  
**Pencipta:** Muhammad Irpan

## 📌 Tentang MIRA
**MIRA (Muhammad Irpan Rapid Architecture)** adalah kerangka kerja (*AI-native engineering & research workflow framework*) terstruktur untuk mempercepat, menstandarkan, dan memverifikasi proses kerja pada dua jalur utama: **Software Development (`Mode DEV`)** dan **Tugas Akhir / Riset Ilmiah (`Mode TA`)**.

Pada **Versi v3.0**, MIRA telah dikalibrasi langsung menggunakan pola teruji dari proyek uji coba pertama (**SIMON KPI** — Sistem Monitoring Kuliah Praktik Industri UNSULBAR), serta diselaraskan penuh dengan ekosistem **Google Gemini 4 (`Interactions API`, `Decisions API`, `Deep Research`)** dan lingkungan agen otonom **Google Antigravity 2.0**.

---

## ⚙️ Struktur Mode Kerja (v3.0)

### 1. Mode DEV (`Software Development & AI-Augmented Web/PWA`)
- **Core Stack & Cross-Platform:** Web berbasis **PHP 8.2+** modular, **PWA *offline-resilient*** (`manifest.json`, `sw.js` Cache-First App Shell + Network-First API, antrean draft *offline* auto-sync), serta siap di-*wrap* ke Android/iOS via **Capacitor / TWA**.
- **3-Driver Portable Database:** Skema & query konsisten untuk **MySQL 8+** dan **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`, PDO *prepared statements*) ditambah **SQLite Auto-Seeded Fallback** untuk demo/pengujian instan.
- **Keamanan & Otomasi Idempoten:** RBAC berbasis kepemilikan entitas di backend (anti-IDOR, pola `academic_supervisor_id`), CSRF (`X-CSRF-Token`), XSS escaping, serta `idempotency_key` anti-spam pada cron/notifikasi WhatsApp.
- **Modern Bento & GPU Motion UI:** CSS design tokens (`:root` + dark mode, WCAG AA, `tabular-nums`), **Asymmetric Bento Grid**, lintasan geser `scroll-snap`, indikator tab meluncur berbasis GPU (`translate3d` + `scaleX`), `overflow-x: clip`, dan `@media (prefers-reduced-motion: reduce)`.
- **Integrasi AI Modern:** Dukungan keluarga **Gemini 4** (`gemini-4-carbon`, `gemini-4-neon`, `gemini-4-hydrogen`) melalui **Interactions API (`v1`)** dan SDK `google-genai` / `@google/genai >= 3.8.0`.

### 2. Mode TA (`Tugas Akhir & Riset Ilmiah Berbantuan AI`)
- **Pengumpulan Data:** Penyusunan instrumen, definisi operasional variabel, kriteria sampel, dan skema pencatatan data bersih.
- **Analisis Data & Penilaian Terkalibrasi:** *Data cleaning*, pengolahan statistik/pemodelan *reproducible*, penilaian rubrik terkalibrasi (`gemini-decision-1`), dan interpretasi objektif.
- **Analisis Jurnal & Deep Research:** Matriks literatur (masalah, metode, dataset, hasil, keterbatasan, *research gap*) dengan dukungan agen **Deep Research** dan aturan ketat **nol fabrikasi sitasi/angka**.

---

## 📂 Struktur Repositori (v3.0)

```text
mira/
├── .agents/
│   ├── rules/
│   │   └── mira.md                           # Aturan workspace otomatis (always_on) MIRA v3.0
│   └── skills/
│       └── mira-webapp-blueprint/SKILL.md    # Progressive skill cetak biru PHP+PWA+Motion (SIMON KPI)
├── spec/
│   ├── workflow.md                           # Siklus kerja Mode DEV, Mode TA, & orkestrasi AGY 2.0
│   ├── guardrails.md                         # Pengaman keamanan, SQL, UI GPU, Gemini 4, & akademik
│   ├── ui-interactions.md                    # Standar 10 pola interaksi UI/UX adaptif & anti-slop
│   ├── ai-antigravity-stack.md               # Peta model Gemini 4, Interactions/Decisions API, & AGY 2.0
│   └── prompt-mira.md                        # Master prompt portabel MIRA v3.0
├── evals/
│   ├── rubric.md                             # Rubrik evaluasi D1–D5 & kasus uji TC-01 s.d. TC-07
│   ├── results-v2.md                         # Arsip evaluasi v1.0 vs v2.0
│   └── results-v3.md                         # Evaluasi lintas generasi v1.0 (3.31) → v2.0 (4.40) → v3.0 (4.97)
├── schemas/
│   ├── mira-output-contract.schema.json      # Kontrak JSON Schema keluaran MIRA v3.0
│   └── portable-sql-guidelines.md            # Panduan SQL portabel MySQL 8+ & PostgreSQL 14+
├── sistem_monitoring_KPI/                    # Proyek uji coba #1 & implementasi referensi: SIMON KPI
├── CHANGELOG.md                              # Riwayat perubahan versi v1.0 → v2.0 → v3.0
└── README.md
```

### Tautan Cepat Dokumen v3.0
- Aturan Otomatis & Skill Blueprint: [.agents/rules/mira.md](.agents/rules/mira.md) · [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md)
- Spesifikasi Inti, UI, & Stack AI: [spec/workflow.md](spec/workflow.md) · [spec/guardrails.md](spec/guardrails.md) · [spec/ui-interactions.md](spec/ui-interactions.md) · [spec/ai-antigravity-stack.md](spec/ai-antigravity-stack.md) · [spec/prompt-mira.md](spec/prompt-mira.md)
- Evaluasi & Rubrik: [evals/rubric.md](evals/rubric.md) · [evals/results-v3.md](evals/results-v3.md) · [evals/results-v2.md](evals/results-v2.md)
- Skema & Panduan SQL: [schemas/mira-output-contract.schema.json](schemas/mira-output-contract.schema.json) · [schemas/portable-sql-guidelines.md](schemas/portable-sql-guidelines.md)
- Proyek Referensi SIMON KPI & Pelacak Tugas: [sistem_monitoring_KPI/](sistem_monitoring_KPI/) · [ROADMAP_DAN_TRACKER.md](sistem_monitoring_KPI/ROADMAP_DAN_TRACKER.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🚀 Cara Penggunaan
1. **Otomatis di Google Antigravity 2.0:** Buka repositori ini di Antigravity — [.agents/rules/mira.md](.agents/rules/mira.md) (`trigger: always_on`) langsung mengaktifkan **MIRA v3.0**, sedangkan cetak biru teknis dimuat otomatis secara hemat konteks lewat [.agents/skills/mira-webapp-blueprint/SKILL.md](.agents/skills/mira-webapp-blueprint/SKILL.md).
2. **Manual di Platform AI Lain:** Salin isi [spec/prompt-mira.md](spec/prompt-mira.md) ke ruang kerja AI pilihan Anda.
3. Awali instruksi kerja dengan menyebutkan mode yang dituju:
   - `Mode DEV: [deskripsi sistem / fitur web PHP + PWA yang ingin dibangun]`
   - `Mode TA: [topik instrumen data / analisis statistik / kajian jurnal ilmiah]`
