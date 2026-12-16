# SIMON KPI — Peta Jalan & Pelacak Pengembangan Sistem

**Proyek:** Sistem Monitoring Kuliah Praktik Industri (Program Studi Sistem Informasi, Fakultas Teknik UNSULBAR)  
**Direktori Kerja:** `sistem_monitoring_KPI/`  
**Pembaruan Terakhir:** 16 Desember 2026

Dokumen ini merupakan sumber acuan tunggal (*Single Source of Truth*) untuk memantau modul yang telah selesai, daftar backlog pengembangan terstruktur (`SIMON-01` s.d. `SIMON-10`), serta riwayat rilis teknis.

---

## 1. Status Modul Inti (`Fase 1 — Selesai & Terverifikasi`)

| Modul | Cakupan Fungsional | Status | Berkas Utama |
| :--- | :--- | :---: | :--- |
| **Inti & Keamanan** | Manajemen Sesi Ketat, Header OWASP CSP, Rate Limiting Login, Audit Log, & Cron Pengingat WA Idempoten | `[x] Selesai` | `app/Core/`, `cron/reminder_journal.php` |
| **Registrasi Mahasiswa** | Pendaftaran Mandiri Mahasiswa & Verifikasi Program Studi (`approved`/`returned`/`rejected`) | `[x] Selesai` | `app/Services/SimonKpiService.php`, `public/api/index.php` |
| **Penempatan & Mitra** | Pengelolaan Periode, Instansi Mitra, Penempatan Mahasiswa, & Penetapan Pembimbing | `[x] Selesai` | `app/Services/SimonKpiService.php` |
| **Jurnal Harian** | Pencatatan Jurnal (`draft`/`submitted`/`revision_required`/`verified`) + Kontrol Akses Kepemilikan Pembimbing | `[x] Selesai` | `app/Services/SimonKpiService.php`, `public/assets/app.js` |
| **Lapangan & Evaluasi** | Presensi Harian (Manual + GPS), Monitoring Instansi, Bimbingan Akademik, & Matriks 5 Prasyarat Kelulusan | `[x] Selesai` | `app/Services/SimonKpiService.php` |
| **Basis Data Portabel** | Skema SQL Standar 3-Driver (MySQL 8+, PostgreSQL 14+, SQLite Lokal) | `[x] Selesai` | `database/migrations/`, `database/seeds/Seeder.php` |
| **Antarmuka & PWA** | Desain Institusional Interaktif, Pencarian/Filter Real-Time, Dialog Modal, Dark Mode WCAG AA, & Offline Draft Sync | `[x] Selesai` | `public/assets/app.css`, `motion.css`, `motion.js`, `sw.js` |

---

## 2. Daftar Tugas Pengembangan Lanjutan (`Backlog Fase 2 – Fase 5`)

*(Keterangan Status: `[ ] Belum` · `[~] Sedang Dikerjakan` · `[x] Selesai & Terverifikasi`)*

| ID Tugas | Fase | Fitur / Modul yang Dikembangkan | Prioritas | Kriteria Selesai (*Definition of Done*) | Status |
| :--- | :---: | :--- | :---: | :--- | :---: |
| **SIMON-01** | Fase 2 | **Unggah & Unduh Berkas Laporan Akhir KPI (PDF)** | Tinggi | Upload PDF maks. 10 MB (validasi MIME & ekstensi), simpan aman di `storage/uploads/` dengan nama acak, akses unduh terautentikasi via PHP, otomatis mencentang komponen *Laporan KPI*. | `[ ] Belum` |
| **SIMON-02** | Fase 2 | **CRUD Data Induk Admin & Usulan Penempatan Mahasiswa** | Tinggi | Form di Panel Admin untuk tambah/ubah Periode KPI, Instansi, Dosen Pembimbing, & Pembimbing Instansi; form pengajuan usulan tempat KPI bagi mahasiswa (`status: proposed`). | `[ ] Belum` |
| **SIMON-03** | Fase 2 | **Validasi Kehadiran oleh Pembimbing Instansi & Lampiran Bukti** | Tinggi | Tombol validasi/tolak kehadiran harian di dashboard Pembimbing Instansi (`validated_by_industry_id`) beserta opsional unggah bukti foto kegiatan lapangan terkompresi. | `[ ] Belum` |
| **SIMON-04** | Fase 3 | **Rubrik Penilaian Akhir & Ekspor Transkrip/Rekap (PDF & CSV)** | Tinggi | Perhitungan nilai akhir berbobot (Evaluasi Instansi + Bimbingan/Jurnal Akademik + Laporan), cetak kartu bimbingan & berita acara selesai KPI siap tanda tangan. | `[ ] Belum` |
| **SIMON-05** | Fase 3 | **Skrip CLI Migrasi Produksi MySQL 8+ / PostgreSQL 14+** | Sedang | Skrip CLI `php database/migrate.php` untuk menerapkan migrasi & seed ke MySQL/PostgreSQL produksi via `.env` beserta uji kesetaraan query lintas-DBMS. | `[ ] Belum` |
| **SIMON-06** | Fase 3 | **Integrasi Live WhatsApp Gateway & Pengaturan Profil Akun** | Sedang | Pengujian pengiriman nyata (`WA_DRIVER=fonnte` / Meta Cloud API), halaman profil pengguna untuk pembaruan nomor WhatsApp, kata sandi, dan preferensi notifikasi. | `[ ] Belum` |
| **SIMON-07** | Fase 4 | **Kompilasi Rekap Jurnal Mingguan & Generator Kerangka Laporan** | Sedang | Modul kompilasi terstruktur yang menggabungkan entri jurnal harian terverifikasi per pekan menjadi draf lampiran laporan pelaksanaan KPI siap ekspor. | `[ ] Belum` |
| **SIMON-08** | Fase 4 | **Validasi Kelengkapan & Standar Penulisan Jurnal Terstruktur** | Rendah | Indikator pemeriksaan otomatis struktur pelaporan jurnal harian (ketercukupan rincian kegiatan, keterkaitan target kerja, dan konsistensi kehadiran) bagi Dosen Pembimbing. | `[ ] Belum` |
| **SIMON-09** | Fase 5 | **Suite Pengujian Otomatis (RBAC, Anti-IDOR, & API Smoke Test)** | Tinggi | Skrip `tests/run_tests.php` yang menguji otomatis skenario autentikasi 4 peran, blokir `403` lintas pembimbing, blokir verifikasi jurnal oleh Pembimbing Instansi, CSRF `419`, dan rate limiting `429`. | `[ ] Belum` |
| **SIMON-10** | Fase 5 | **Pembungkusan Aplikasi Android (Capacitor) & Panduan Deploy Server** | Sedang | Inisialisasi proyek Capacitor Android dari `capacitor.config.json`, penyesuaian autentikasi mobile, serta panduan deploy Nginx/Apache + TLS + Cron Linux. | `[ ] Belum` |

---

## 3. Standar Penutupan Tugas & Rilis

Setiap penyelesaian satu ID tugas (`SIMON-XX`) wajib memenuhi 4 tahapan berikut:
1. **Verifikasi Teknis:** Lulus `php -l`, pemeriksaan sintaks JS, uji header keamanan HTTP, dan uji alur interaktif di browser.
2. **Pembaruan Pelacak:** Ubah status baris terkait menjadi `[x] Selesai & Terverifikasi` dan tambahkan catatan pada bagian **Log Riwayat Rilis**.
3. **Format Pesan Commit:**
   ```text
   feat(simon-kpi): [SIMON-01] tambah fitur unggah dan verifikasi PDF laporan akhir KPI
   ```
4. **Sinkronisasi Repositori:** Pastikan `.env`, `*.sqlite`, dan `storage/logs/*` tidak ikut terlacak sebelum mendorong perubahan ke repositori utama.

---

## 4. Log Riwayat Rilis

| Tanggal | Versi / Tahap | Ringkasan Pembaruan & Verifikasi |
| :--- | :--- | :--- |
| 2026-12-14 | **Fase 1 (Baseline)** | Implementasi modul inti pendaftaran, penempatan, jurnal harian, presensi, monitoring instansi, bimbingan akademik, PWA offline draft queue, dan basis data portabel 3-driver. |
| 2026-12-16 | **Pembaruan Keamanan & Antarmuka** | Pengerasan keamanan OWASP (CSP ketat, HSTS/XFO/nosniff, rate limiting login anti-brute-force, session timeout & fingerprint, sanitasi error & PII), pembersihan informasi sensitif/kredensial demo, serta perombakan UI ke standar institusional interaktif. |
