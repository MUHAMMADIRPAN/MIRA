# MIRA v3.0 — Referensi Stack AI Gemini 4 & Antigravity 2.0 (`spec/ai-antigravity-stack.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v3.0  
**Tanggal Pembaruan:** 16 Desember 2026

Dokumen ini menjadi acuan pemilihan model **Gemini 4**, API/SDK resmi, serta fitur orkestrasi **Google Antigravity 2.0** di dalam kerangka kerja MIRA.

---

## 1. Peta Pemilihan Model Gemini Terbaru

| Kebutuhan di MIRA (`DEV` / `TA`) | Model Resmi yang Digunakan | Catatan Teknis |
| :--- | :--- | :--- |
| Penalaran arsitektur kompleks, audit keamanan RBAC/SQL, sintesis pembuktian ilmiah | `gemini-4-carbon` | Konteks 1M token, penalaran frontier terkuat |
| Eksekusi *coding* & analisis *end-to-end* cepat tingkat frontier | `gemini-4-neon` | Konteks 1M token, kecepatan penyelesaian tinggi |
| Tugas agen harian, ekstraksi multimodal, asisten aplikasi web | `gemini-4-hydrogen` | Konteks 1M token, seimbang & pengganti default model lawas |
| Pemrosesan batch berkecepatan tinggi & hemat biaya | `gemini-3.5-flash-lite` | Konteks 1M token, *high-throughput* |
| Penilaian rubrik terkalibrasi (`yes/no`, pilihan, skor 1–5) | `gemini-decision-1` | Gunakan `decisions.create` (`v1beta`), bukan sekadar prompt biasa |
| Penelusuran literatur ilmiah mendalam & pemetaan *research gap* (Mode TA) | `deep-research-preview-04-2026` / `deep-research-max-preview-04-2026` | Managed Agent (`v1beta`, `background=True`) |
| Pencarian semantik & RAG multimodal (teks, PDF jurnal, gambar, audio) | `gemini-embedding-2` | `models.embed_content` lintas modalitas |
| Generasi & penyuntingan aset UI / ilustrasi / SVG berlapis | `gemini-nano-banana-3` / `gemini-nano-banana-2.1` | Tanpa `max_output_tokens`; fitur `8K`/`svg_layering` memerlukan `v1beta` |
| Suara (TTS), Transkripsi, Musik, Video, & Simulasi Dunia Live | `gemini-3.8-flash-tts`, `gemini-3.5-transcribe`, `lyria-3.5`, `gemini-omni-1.2-flash`, `models/genie-4` | Gunakan sesuai kebutuhan aplikasi multimodal |

> **Catatan Migrasi Ketat:** Jangan pernah memakai `gemini-1.5-*`, `gemini-2.0-*`, `gemini-2.5-*`, atau SDK `google-generativeai` / `@google/generative-ai`. Gunakan selalu `google-genai >= 3.8.0` (Python) atau `@google/genai >= 3.8.0` (JS/TS) dengan **Interactions API** (`client.interactions.create`).

---

## 2. Pola Integrasi AI pada Aplikasi PHP (Mode DEV)

Saat aplikasi web PHP/PWA (seperti perluasan cerdas pada **SIMON KPI**) membutuhkan fitur AI (misalnya ringkasan otomatis jurnal harian mahasiswa, deteksi anomali laporan, atau asisten bimbingan):
1. **Penyimpanan Kunci:** Simpan `GEMINI_API_KEY` hanya di `.env` backend (tidak pernah diekspos ke JavaScript browser/PWA).
2. **Panggilan Endpoint Stabil:** Panggil REST endpoint `POST https://generativelanguage.googleapis.com/v1/interactions` melalui service PHP (`curl` dengan timeout terukur) atau *microservice* Python/Node menggunakan SDK resmi `google-genai` / `@google/genai`.
3. **Stateful Multi-Turn:** Simpan `interaction.id` di tabel database portabel dan kirimkan kembali sebagai `previous_interaction_id` untuk percakapan berkelanjutan tanpa mengirim ulang seluruh riwayat.
4. **Audit & Fallback:** Catat penggunaan di tabel log idempoten dan sediakan fallback UI yang tetap berfungsi normal apabila koneksi API eksternal sedang offline.

---

## 3. Orkestrasi Lingkungan Kerja Google Antigravity 2.0

| Fitur Antigravity 2.0 | Penerapan Standar di MIRA v3.0 |
| :--- | :--- |
| **Workspace Rules (`.agents/rules/mira.md`)** | `trigger: always_on` — menegakkan identitas, guardrail keamanan, dan format output MIRA v3.0 secara otomatis di setiap sesi. |
| **Workspace Skills (`.agents/skills/*/SKILL.md`)** | *Progressive disclosure* — menyimpan pola arsitektur teknis mendalam (seperti cetak biru PHP+PWA+Motion dari SIMON KPI) agar dimuat hanya saat relevan dan menghemat *context window*. |
| **Subagents (`research`, `browser`, `image-generator`)** | Isolasi riset besar ke `research`; uji & verifikasi antarmuka aplikasi live dengan `browser` (model `flash` + verifikasi `BROWSER_HOST_FACTS`). |
| **Dynamic Workflows (`run_workflow`)** | Orkestrasi kode Python (`parallel`, `pipeline`) saat mengaudit banyak modul, menguji sekumpulan kasus uji `TC-*`, atau menganalisis puluhan artikel jurnal sekaligus di Mode TA. |
| **MCP Servers & Generative UI** | Gunakan `gemini-api-docs` MCP untuk memastikan akurasi parameter SDK terbaru, serta widget HTML interaktif saat mempresentasikan diagram/data kompleks. |
| **Slash Commands Produktivitas** | `/plan`, `/grill-me` (desain), `/boost` (verifikasi ketat), `/teamwork` (tim agen), `/goal` (tugas panjang), `/schedule` (otomasi cron), `/learn` (persistensi koreksi), `/compact` (optimasi konteks). |
