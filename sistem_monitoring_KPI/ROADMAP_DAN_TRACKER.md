# SIMON KPI — Peta Jalan, Pelacak Tugas, & Instruksi Lanjutan

**Model Kerja Acuan:** MIRA (Muhammad Irpan Rapid Architecture) v3.0  
**Proyek:** Sistem Monitoring Kuliah Praktik Industri (Prodi Sistem Informasi, FT UNSULBAR)  
**Direktori Kerja:** `sistem_monitoring_KPI/`  
**Pembaruan Terakhir:** 16 Desember 2026

Dokumen ini menjadi **sumber kebenaran tunggal (*Single Source of Truth*)** untuk memantau fitur yang sudah selesai, daftar tugas pengembangan lanjutan (`SIMON-01` s.d. `SIMON-10`), standar pelacakan Git, serta templat instruksi siap pakai di Google Antigravity 2.0.

---

## 1. Status Baseline Saat Ini (`Fase 1 — Selesai & Terverifikasi`)

| Kode Alur | Modul Baseline | Status | Berkas Utama |
| :--- | :--- | :---: | :--- |
| **FC-1** | Arsitektur Inti, Multi-Role Session, & Cron Pengingat WA Idempoten | `[x] Selesai` | `app/Core/`, `cron/reminder_journal.php` |
| **FC-2** | Pendaftaran Mahasiswa & Verifikasi Admin (`approved`/`returned`/`rejected`) | `[x] Selesai` | `app/Services/SimonKpiService.php`, `public/api/index.php` |
| **FC-3** | Pengelolaan Periode, Instansi, Penempatan, & Penetapan Pembimbing | `[x] Selesai` | `app/Services/SimonKpiService.php` |
| **FC-4** | Jurnal Harian (`draft`/`submitted`/`revision_required`/`verified`) + Guard `academic_supervisor_id` | `[x] Selesai` | `app/Services/SimonKpiService.php`, `public/assets/app.js` |
| **FC-5** | Kehadiran (Manual + GPS), Monitoring Instansi, Bimbingan DPA, & Checklist 5 Komponen | `[x] Selesai` | `app/Services/SimonKpiService.php` |
| **DB-3D** | Migrasi SQL Portabel 3-Driver (MySQL 8+, PostgreSQL 14+, SQLite Auto-Seed) | `[x] Selesai` | `database/migrations/`, `database/seeds/Seeder.php` |
| **UI-PWA** | Bento Grid Asimetris, Koreografi Gerak GPU, Dark Mode, Offline Draft Queue, & Capacitor Config | `[x] Selesai` | `public/assets/app.css`, `motion.css`, `motion.js`, `sw.js` |

---

## 2. Daftar Tugas Lanjutan Terlacak (`Backlog Fase 2 – Fase 5`)

Gunakan kode **`SIMON-XX`** saat memberikan instruksi agar setiap perubahan terdata rapi.  
*(Keterangan Status: `[ ] Belum` · `[~] Sedang Dikerjakan` · `[x] Selesai & Terverifikasi`)*

| ID Tugas | Fase | Fitur / Modul yang Dikembangkan | Prioritas | Kriteria Selesai (*Definition of Done*) | Status |
| :--- | :---: | :--- | :---: | :--- | :---: |
| **SIMON-01** | Fase 2 | **Unggah & Unduh Berkas Laporan Akhir KPI (PDF)** | Tinggi | Upload PDF maks. 10 MB (validasi MIME & ekstensi), simpan aman di `storage/uploads/` dengan nama acak, akses unduh via signed/auth route PHP, otomatis mencentang komponen *Laporan KPI* di checklist `FC-5`. | `[ ] Belum` |
| **SIMON-02** | Fase 2 | **CRUD Data Induk Admin & Usulan Penempatan Mahasiswa** | Tinggi | Form UI di Panel Admin untuk tambah/ubah Periode KPI, Instansi, Dosen PA, & Pembimbing Instansi; form pengajuan usulan tempat KPI bagi mahasiswa baru (`status: proposed`). | `[ ] Belum` |
| **SIMON-03** | Fase 2 | **Validasi Kehadiran oleh Pembimbing Instansi & Bukti Foto** | Tinggi | Tombol validasi/tolak kehadiran harian di dashboard Pembimbing Instansi (`validated_by_industry_id`) beserta opsional unggah swafoto/bukti lapangan terkompresi. | `[ ] Belum` |
| **SIMON-04** | Fase 3 | **Rubrik Penilaian Akhir & Ekspor Transkrip/Rekap (PDF & CSV)** | Tinggi | Perhitungan nilai akhir berbobot (Evaluasi Instansi + Bimbingan/Jurnal DPA + Laporan), cetak kartu bimbingan & berita acara selesai KPI siap tanda tangan. | `[ ] Belum` |
| **SIMON-05** | Fase 3 | **Migrasi & Uji Produksi MySQL 8+ / PostgreSQL 14+ (Laragon)** | Sedang | Skrip CLI `php database/migrate.php` untuk menerapkan migrasi & seed ke MySQL/PostgreSQL nyata via `.env` beserta uji kesetaraan query lintas-DBMS. | `[ ] Belum` |
| **SIMON-06** | Fase 3 | **Koneksi Live WhatsApp Gateway & Pengaturan Opt-In Pengguna** | Sedang | Pengujian pengiriman nyata (`WA_DRIVER=fonnte` / Meta Cloud API), halaman profil pengguna untuk ubah nomor WA, kata sandi, dan toggle persetujuan `wa_opt_in`. | `[ ] Belum` |
| **SIMON-07** | Fase 4 | **Asisten AI Gemini 4 untuk Ringkasan Jurnal & Draf Laporan** | Sedang | Endpoint backend PHP ke **Gemini 4 (`gemini-4-hydrogen`)** via **Interactions API (`v1`)** untuk merangkum jurnal mingguan mahasiswa menjadi draf Bab Pelaksanaan KPI & memberi saran umpan balik bagi Dosen PA. | `[ ] Belum` |
| **SIMON-08** | Fase 4 | **Evaluasi Kualitas Jurnal Terkalibrasi (`gemini-decision-1`)** | Rendah | Pemeriksaan otomatis kelengkapan deskripsi jurnal harian menggunakan **Decisions API (`v1beta`)** sebagai indikator bantu (bukan pengganti keputusan Dosen PA). | `[ ] Belum` |
| **SIMON-09** | Fase 5 | **Suite Pengujian Otomatis (RBAC, Anti-IDOR, & API Smoke Test)** | Tinggi | Skrip `tests/run_tests.php` yang menguji otomatis skenario login 4 peran, blokir `403` lintas `academic_supervisor_id`, blokir verifikasi jurnal oleh Pembimbing Instansi, CSRF `419`, dan idempotensi cron. | `[ ] Belum` |
| **SIMON-10** | Fase 5 | **Pembungkusan Aplikasi Android (Capacitor) & Panduan Deploy VPS** | Sedang | Inisialisasi proyek Capacitor Android dari `capacitor.config.json`, penyesuaian Bearer/Session auth mobile, serta panduan deploy Nginx/Apache + SSL + Cron Linux. | `[ ] Belum` |

---

## 3. Aturan Pelacakan agar Selalu Terdata Rapi

Setiap kali menyelesaikan satu ID tugas (`SIMON-XX`), wajib menjalankan **4 langkah penutupan**:
1. **Verifikasi Teknis:** Jalankan `php -l`, `node --check`, uji HTTP `200`, dan uji visual di browser (`http://127.0.0.1:8080`).
2. **Perbarui Status Tabel di Berkas Ini:** Ubah status baris terkait dari `[ ] Belum` menjadi `[x] Selesai` disertai tanggal & hash/catatan singkat pada bagian **Log Riwayat Eksekusi** di bawah.
3. **Commit Terstandar:** Gunakan awalan ID tugas pada pesan commit Git:
   ```text
   feat(simon-kpi): [SIMON-01] tambah fitur unggah dan verifikasi PDF laporan akhir KPI
   ```
4. **Sinkronisasi GitHub:** Jalankan `git push origin mira_core` agar progres langsung terarsip di repositori pusat.

---

## 4. Templat Prompt Instruksi Lanjutan (Siap Copy-Paste)

Salin salah satu instruksi di bawah ini kapan saja Anda memulai sesi kerja baru di Antigravity:

### A. Melanjutkan Satu Tugas Spesifik
```text
Mode DEV: Lanjutkan proyek SIMON KPI pada tugas [SIMON-01] mengacu pada @sistem_monitoring_KPI/ROADMAP_DAN_TRACKER.md dan skill mira-webapp-blueprint.
Kerjakan dari backend, UI PWA, hingga verifikasi runtime. Setelah lulus uji, perbarui status [SIMON-01] di ROADMAP_DAN_TRACKER.md lalu commit dan push ke GitHub.
```

### B. Melanjutkan Satu Fase Sekaligus (Misalnya Seluruh Fase 2)
```text
Mode DEV: Eksekusi seluruh tugas Fase 2 ([SIMON-01], [SIMON-02], dan [SIMON-03]) pada @sistem_monitoring_KPI/ROADMAP_DAN_TRACKER.md secara bertahap.
Pastikan aturan RBAC academic_supervisor_id, portabilitas SQL 3-driver, dan koreografi UI tidak rusak. Verifikasi di browser lokal, perbarui tabel tracker, lalu commit per ID tugas dan push ke GitHub.
```

### C. Audit Progres & Penentuan Prioritas Berikutnya
```text
Mode DEV: Periksa status terbaru @sistem_monitoring_KPI/ROADMAP_DAN_TRACKER.md dan git log proyek SIMON KPI, tampilkan persentase penyelesaian per fase, lalu rekomendasikan 1 ID tugas berikutnya yang paling siap dikerjakan hari ini.
```

---

## 5. Log Riwayat Eksekusi Proyek SIMON KPI

| Tanggal | ID / Tahap | Ringkasan Hasil & Bukti Verifikasi | Commit / Tag |
| :--- | :--- | :--- | :--- |
| 2026-12-14 | **Fase 1 (MVP)** | Analisis `SIMON-KPI-Flowchart.html` (`FC-1`–`FC-5`), implementasi PHP 8.3 + PWA + SQL 3-driver + UI Bento & Motion GPU; lulus `php -l`, `node --check`, cron idempoten, & uji browser live. | `aa9ad5e` (`v1.0`) |
| 2026-12-16 | **Kalibrasi MIRA v3.0** | Distilasi pola SIMON KPI menjadi skill `.agents/skills/mira-webapp-blueprint/SKILL.md` dan penyusunan sistem pelacakan `SIMON-01`..`SIMON-10`. | `3508951` (`v3.0`) |
