---
name: mira-webapp-blueprint
description: Cetak biru teknis Mode DEV MIRA v3.0 hasil distilasi proyek uji coba pertama (SIMON KPI). Aktifkan skill ini saat merancang, membangun, atau merombak aplikasi web PHP + PWA + Mobile Ready (Capacitor) dengan basis data portabel MySQL/PostgreSQL/SQLite, RBAC anti-IDOR, notifikasi idempoten, dan UI Bento/Motion GPU modern.
---

# MIRA WebApp & PWA Blueprint (Acuan Empiris SIMON KPI)

Gunakan cetak biru teruji dari `sistem_monitoring_KPI/` ini ketika mengerjakan proyek **Mode DEV** di bawah kerangka **MIRA v3.0**.

## 1. Struktur Direktori Standar
```text
nama_proyek/
├── .env.example                # Konfigurasi DB_DRIVER (sqlite|mysql|pgsql), WA/AI keys
├── capacitor.config.json       # Konfigurasi pembungkus mobile Android/iOS (webDir: public)
├── config/app.php              # Loader .env ringan tanpa dependensi eksternal
├── app/
│   ├── Core/
│   │   ├── Database.php        # Singleton PDO 3-driver + auto-migrate/seed untuk SQLite demo
│   │   └── Security.php        # Session HttpOnly/SameSite=Lax, CSRF token, XSS escape, Role guard
│   └── Services/               # Logika bisnis, ownership RBAC check, adapter WA/Gemini AI
├── database/
│   ├── migrations/             # 001_schema_mysql.sql, 001_schema_pgsql.sql, 001_schema_sqlite.sql
│   └── seeds/Seeder.php        # Seeder PDO portabel lintas-DBMS
├── cron/                       # Skrip CLI penjadwalan dengan idempotency_key
├── storage/                    # database/*.sqlite & uploads/ (wajib masuk .gitignore)
└── public/
    ├── index.php               # Entry point App Shell
    ├── manifest.json           # Manifest PWA standalone
    ├── sw.js                   # Service Worker (App Shell Cache-First, GET API Network-First)
    ├── api/index.php           # JSON API terproteksi sesi + header X-CSRF-Token
    └── assets/
        ├── app.css             # Design tokens (:root + dark mode, WCAG AA, tabular-nums)
        ├── motion.css          # Bento Grid 12-kolom, glass topbar, slider, marquee, reduced-motion
        ├── motion.js           # rAF parallax, IntersectionObserver unobserve, GPU sliding tabs
        └── app.js              # State UI, offline localStorage/IndexedDB queue + auto-sync
```

## 2. Pola Kunci yang Wajib Dipertahankan
1. **3-Driver Portable SQL:**
   - Produksi menggunakan **MySQL 8+** & **PostgreSQL 14+** (`VARCHAR + CHECK`, `TIMESTAMP`, `COALESCE`).
   - Pengembangan/demo lokal menggunakan **SQLite** yang otomatis mengeksekusi DDL + `Seeder::run($pdo)` saat berkas database belum ada.
2. **Ownership-Scoped RBAC (Anti-IDOR):**
   - Bedakan izin *melihat dalam cakupan unit/prodi* vs *mengubah/memverifikasi entitas yang ditugaskan* (contoh: `academic_supervisor_id === $lecturerId`). Kembalikan HTTP `403` di backend bila tidak cocok.
3. **Idempotent Notifications & Cron:**
   - Simpan `idempotency_key` `UNIQUE` (mis. `late_{placementId}_{Y-m-d}`) di tabel `notification_logs` sebelum memanggil gateway eksternal agar cron aman dijalankan berulang kali.
4. **Offline-Resilient PWA:**
   - Saat `!navigator.onLine`, simpan draft form penting ke antrean `localStorage`/`IndexedDB` dan sinkronkan otomatis pada event `window.addEventListener('online', ...)`.
5. **Koreografi UI Ramah GPU:**
   - Indikator tab meluncur wajib memakai `transform: translate3d(Xpx, 0, 0) scaleX(W/100)` (tanpa menganimasikan `width`/`left`).
   - Tambahkan class `.js-motion-ready` lewat JS sehingga tanpa JS seluruh elemen `[data-reveal]` tetap terlihat `opacity: 1`.
   - Bungkus animasi dengan `@media (prefers-reduced-motion: reduce)` dan pastikan `html, body { overflow-x: clip; }`.

## 3. Daftar Periksa Verifikasi Sebelum Selesai
- [ ] `php -l` lulus pada seluruh berkas `.php`.
- [ ] `node --check` lulus pada `app.js`, `motion.js`, dan `sw.js`.
- [ ] Cron dijalankan 2x berturut-turut: eksekusi ke-2 menghasilkan `0` pengiriman duplikat.
- [ ] Uji HTTP `200` pada `/`, `/manifest.json`, `/sw.js`, aset CSS/JS, dan `/api/index.php?action=session`.
- [ ] Uji visual lewat subagen `browser` (terverifikasi `BROWSER_HOST_FACTS`, tanpa console error).
