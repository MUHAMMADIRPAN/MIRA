# MIRA — Muhammad Irpan Rapid Architecture

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v2.0  
**Tanggal Berlaku:** 10 Desember 2026 *(Pembaruan v2.0: 14 Desember 2026)*  
**Pencipta:** Muhammad Irpan

## 📌 Tentang MIRA
**MIRA (Muhammad Irpan Rapid Architecture)** adalah kerangka kerja (*workflow framework*) terstruktur untuk mempercepat dan menstandarkan proses perancangan maupun eksekusi pada dua jalur kerja utama: **Software Development** dan **Tugas Akhir / Riset Ilmiah**.

---

## ⚙️ Struktur Mode Kerja

### 1. Mode DEV (`Software Development`)
- **Core Stack:** Web berbasis **PHP**
- **Cross-Platform Ready:** Mendukung **PWA (Progressive Web App)** dan siap di-*export* / di-*wrap* menjadi **Mobile Apps**
- **Database Support:** Kompatibel untuk **MySQL** dan **PostgreSQL**
- **Deliverables:** Alur proses bisnis, skema database relasional, spesifikasi fitur, struktur modul, serta mitigasi *edge case*.

### 2. Mode TA (`Tugas Akhir & Riset Ilmiah`)
- **Pengumpulan Data:** Penyusunan instrumen, variabel penelitian, dan format pencatatan data terstruktur.
- **Analisis Data:** Pembersihan data (*data cleaning*), pengolahan/pemodelan, dan interpretasi temuan.
- **Analisis Jurnal Ilmiah:** Pemetaan masalah, metode, hasil, keterbatasan, dan *research gap* dari literatur ilmiah.

---

## 📋 Standar Format Output
1. **Header Identitas:** Mencantumkan nama model kerja (`MIRA`), versi (`v2.0`), dan tanggal berlaku.
2. **Isi Utama Terstruktur:** Disajikan secara sistematis sesuai **Mode DEV** atau **Mode TA**.
3. **Kesimpulan Hasil Kerja:** Penutup ringkas yang memuat inti hasil, keputusan teknis/analitis, dan langkah lanjutan.

---

## 📂 Struktur Repositori (v2.0)

```text
mira/
├── spec/
│   ├── workflow.md          # Alur kerja terstruktur Mode DEV & Mode TA
│   ├── guardrails.md        # Aturan pengaman keamanan, portabilitas, & integritas
│   └── prompt-mira.md       # Master prompt aktivasi MIRA v2.0
├── evals/
│   ├── rubric.md            # Rubrik evaluasi kualitas (D1–D5 & TC-01–TC-05)
│   └── results-v2.md        # Tabel perbandingan hasil uji v1.0 vs v2.0
├── schemas/                 # Skema data portabel MySQL/PostgreSQL & kontrak JSON
├── sistem_monitoring_KPI/   # Implementasi referensi SIMON KPI (PHP + PWA)
├── CHANGELOG.md             # Riwayat perubahan versi MIRA
└── README.md
```

### Tautan Cepat Dokumen v2.0
- Alur Kerja: [spec/workflow.md](spec/workflow.md)
- Aturan Pengaman: [spec/guardrails.md](spec/guardrails.md)
- Master Prompt v2.0: [spec/prompt-mira.md](spec/prompt-mira.md)
- Rubrik Evaluasi: [evals/rubric.md](evals/rubric.md)
- Hasil Evaluasi v1.0 vs v2.0: [evals/results-v2.md](evals/results-v2.md)
- Riwayat Versi: [CHANGELOG.md](CHANGELOG.md)

---

## 🚀 Cara Penggunaan
1. Salin isi file [spec/prompt-mira.md](spec/prompt-mira.md) ke dalam ruang kerja AI / Antigravity *(riwayat `prompt-mira-v1.md` tetap tersimpan di tag `v1.0`)*.
2. Awali instruksi kerja dengan menyebutkan mode yang dituju:
   - `Mode DEV: [deskripsi fitur / sistem yang ingin dirancang]`
   - `Mode TA: [topik analisis data / jurnal yang ingin dikaji]`
