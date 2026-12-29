# MIRA v5.0 — Referensi Stack AI Gemini Terbaru & Antigravity 2.0 (`spec/ai-antigravity-stack.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Pembaruan:** 30 Desember 2026

Acuan resmi pemilihan model **Google Gemini**, permukaan API (`v1` & `v1beta`), pola integrasi PHP/Laravel/WebRTC, pengujian otomatis **Playwright**, serta fitur orkestrasi **Google Antigravity 2.0** di bawah kerangka kerja MIRA.

---

## 1. Peta Pemilihan Model Gemini Terbaru

| Kebutuhan di MIRA (`DEV` / `TA`) | Model Resmi Utama | API Surface & Catatan Teknis |
| :--- | :--- | :--- |
| Penalaran arsitektur mendalam, *Differential Security Review* OWASP/SQL, pembuktian ilmiah | `gemini-4-carbon` | `v1` Interactions · 1M token, penalaran frontier terkuat |
| Penyelesaian *coding* & tugas *end-to-end* cepat tingkat frontier | `gemini-4-neon` | `v1` Interactions · 1M token, kecepatan tinggi |
| **Default harian** chat, *coding*, ekstraksi, & alur kerja agen hemat token | **`gemini-helium`** | `v1` Interactions · 1M token (utamakan dibanding `gemini-4-hydrogen` untuk beban kerja baru) |
| Pemrosesan batch volume tinggi & latensi sangat rendah | `gemini-3.5-flash-lite` | `v1` Interactions · 1M token, *high-throughput* |
| Keputusan terkalibrasi (`yes/no` `noul` `[0,1]`, pilihan, skor rubrik) | **`gemini-decision-2`** | `v1beta` Decisions API (`decisions.create`), 262k input / 0 output token |
| Percakapan suara & video *real-time* (WebRTC browser / WebSocket server) | **`gemini-live-1`** / **`gemini-live-duplex-1`** | `v1beta` Live Interactions (`store=False`, ephemeral `auth_tokens`); SDK `>= 3.11.0` untuk tipe penuh |
| Terjemahan suara langsung (70+ bahasa) & STT *streaming* | `gemini-4-live-translate` / `gemini-transcribe-live-1` | `v1beta` `BidiGenerateContent` (WebSocket) |
| Transkripsi rekaman wawancara/kuliah/rapat panjang (hingga 8 jam, 93 bahasa) | **`gemini-transcribe-1`** | `v1beta` · *custom vocabulary* (1.000 istilah), *word timestamps*, & *diarization* (≤8 pembicara) |
| Riset literatur mendalam & pemetaan *research gap* (Mode TA) | `deep-research-preview-04-2026` / `deep-research-max-preview-04-2026` | `v1beta` Managed Agents (`background=True`) |
| Embedding & RAG multimodal (teks, PDF jurnal, gambar, audio, video) | `gemini-embedding-2` | `v1` `models.embed_content` |
| Generasi aset UI, OG Image (`1200×630`), ilustrasi, upscale, & SVG berlapis | `gemini-nano-banana-3` / `gemini-nano-banana-2.1` | Tanpa `max_output_tokens`; fitur `8K`/`svg_layering`/PNG transparan memakai `v1beta` |
| Suara TTS ekspresif, Musik 48 kHz multi-turn, Video, & Dunia Interaktif | `gemini-3.8-flash-tts`, **`lyria-4`**, `gemini-omni-1.2-flash`, `models/genie-4` | `lyria-4` & `genie-4` wajib `v1beta` (`lyria-realtime-exp` telah dihentikan 15 Des 2026) |

---

## 2. Standar SDK & Pola Integrasi pada Aplikasi PHP / Laravel (Mode DEV)

- **SDK Resmi:** Python `google-genai >= 3.8.0` (`>= 3.11.0` disarankan) · TypeScript/JS `@google/genai >= 3.8.0` (`>= 3.11.0` disarankan).
- **Integrasi Backend PHP Native / Laravel:**
  1. Simpan `GEMINI_API_KEY` eksklusif di `.env` server (bebas `Insecure Defaults`, dilarang pernah dikirim ke frontend/bundle Vite/PWA).
  2. Untuk teks/asisten/keputusan: panggil `POST /v1/interactions` (`gemini-helium` / `gemini-4-neon`) atau `POST /v1beta/decisions` (`gemini-decision-2`) dari service PHP/Laravel Http Client dengan *timeout* terukur dan pencatatan audit.
  3. Untuk fitur suara/kamera *real-time* di browser (`gemini-live-1`): backend membuat sesi Live Interaction (`store=False`, `v1beta`) lalu menerbitkan **ephemeral `auth_token` terbatas-interaksi** agar browser terhubung langsung via **WebRTC** tanpa membocorkan `GEMINI_API_KEY`.

---

## 3. Orkestrasi Google Antigravity 2.0 & Verifikasi UI Otomatis

| Komponen Ekosistem | Standar Pemanfaatan pada MIRA v5.0 |
| :--- | :--- |
| **Workspace Rules (`.agents/rules/mira.md`)** | `trigger: always_on` — menegakkan aturan inti, Design System `60/30/10`, guardrail OWASP, dan format respons MIRA v5.0. |
| **Progressive Skills (`.agents/skills/*/SKILL.md`)** | Memuat cetak biru *Dual-Track PHP*, komponen `v5.0`, Pre-Launch SEO/OG/404, serta skrip uji secara hemat konteks. |
| **Design System Modular (`spec/`)** | Tiga pilar terpisah: [color-tokens.md](color-tokens.md) (`60/30/10`), [ui-components.md](ui-components.md) (komponen & 404/SEO/OG), dan [ui-interactions.md](ui-interactions.md) (gerak GPU & fokus keyboard). |
| **Playwright & Browser Subagent** | Gunakan **Playwright** (*Webapp Testing*) dan subagen `browser` (`flash` + `BROWSER_HOST_FACTS`) untuk memverifikasi responsivitas, `Focus-Visible Ring`, *toast/skeleton loading*, status `HTTP 404` kustom, serta memastikan nol console error. |
| **Subagents & Dynamic Workflows** | `research` (eksplorasi read-only), `image-generator` (termasuk pembuatan aset `og:image` `1200×630`), dan `run_workflow` (fan-out paralel Python). |
| **Automations, MCP Apps, & Generative UI** | `/schedule` & skill `automation` untuk tugas terjadwal, `gemini-api-docs` MCP untuk validasi parameter API terkini, serta widget visual interaktif di chat/artifact. |
