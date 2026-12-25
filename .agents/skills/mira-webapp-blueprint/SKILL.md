---
name: mira-webapp-blueprint
description: Cetak biru teknis Mode DEV MIRA v4.0 hasil distilasi multi-proyek nyata (SIMON KPI produksi CloudPanel, Sistem PoleiCard Laravel+Vite, dan e-Santri). Aktifkan skill ini saat merancang, membangun, mengamankan (OWASP), atau mendeploy aplikasi web PHP (Modular Native maupun Laravel) + PWA + Mobile Ready (Capacitor) dengan basis data portabel MySQL/PostgreSQL/SQLite dan UI Bento/Anti-Slop modern.
---

# MIRA WebApp, PWA, & Production Hardening Blueprint (v4.0)

Gunakan cetak biru teruji ini ketika mengerjakan proyek **Mode DEV** di bawah kerangka **MIRA v4.0**.

## 1. Pilihan Jalur Arsitektur PHP (*Dual-Track*)

### Track A — Zero-Dependency Modular PHP 8.2+ *(Acuan: `sistem_monitoring_KPI/`, `e_santri/`)*
Cocok untuk aplikasi institusional cepat, konsumsi RAM rendah, dan deployment instan di CloudPanel/VPS/Shared Hosting:
```text
nama_proyek/
├── .env.example & .gitignore   # Abaikan .env, *.sqlite, storage/logs/*, storage/uploads/*, *.zip
├── capacitor.config.json       # Konfigurasi wrapper Android/iOS (webDir: public)
├── config/app.php              # Loader .env + deteksi APP_ENV (local|production)
├── app/
│   ├── Core/
│   │   ├── AppException.php    # Exception aman (sanitasi pesan publik vs log internal)
│   │   ├── Database.php        # PDO 3-driver + guard ensureSecurityTables sebelum query tabel audit
│   │   └── Security.php        # Session HttpOnly/SameSite/Timeout, CSP/HSTS/nosniff, Rate Limit 429, CSRF, RBAC
│   └── Services/               # Logika bisnis, ownership anti-IDOR check, adapter WA/Gemini AI
├── database/
│   ├── migrate.php             # CLI runner produksi: php database/migrate.php --init-prod
│   ├── migrations/             # 001_schema_mysql.sql, 001_schema_pgsql.sql, 001_schema_sqlite.sql
│   └── seeds/Seeder.php        # Seeder PDO portabel lintas-DBMS
├── cron/                       # Skrip CLI penjadwalan dengan idempotency_key
├── storage/                    # Dilindungi .htaccess / blokir Nginx (database/, logs/, uploads/)
└── public/                     # Web root: index.php, manifest.json, sw.js, api/index.php, assets/
```

### Track B — Laravel 11/12 + Vite + Capacitor *(Acuan: `Sistem_PoleiCard/`)*
Cocok untuk ekosistem berskala besar dengan autentikasi berlapis, antrean pekerja, bundling Vite, dan pengujian PHPUnit/Pest:
- Gunakan migrasi Laravel yang tetap portabel di MySQL 8+, PostgreSQL 14+, dan SQLite in-memory/demo (hindari raw SQL spesifik satu DBMS).
- Gunakan Policy/Gate Laravel untuk penegakan kepemilikan entitas (anti-IDOR), FormRequest untuk validasi ketat, RateLimiter untuk login/API, serta middleware header keamanan OWASP.
- Arahkan `capacitor.config.json` sesuai target build atau mode hybrid PWA + API Bearer/Sanctum.

## 2. Standar Pengerasan Keamanan OWASP & Produksi
1. **Security Headers Wajib:** `Content-Security-Policy` ketat, `X-Frame-Options: DENY` (atau `SAMEORIGIN`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Strict-Transport-Security` saat HTTPS aktif.
2. **Anti-Brute-Force & Session Hardening:** Batasi percobaan login gagal berulang (`HTTP 429 Too Many Requests`), regenerasi session ID saat login, terapkan *idle timeout*, dan sembunyikan tombol/kredensial akun demo saat `APP_ENV=production`.
3. **Ownership-Scoped RBAC (Anti-IDOR):** Selalu periksa kecocokan ID relasi pemilik di backend (`403 Forbidden`), bukan hanya mengecek nama peran (`role`).
4. **Sanitasi Error & Modal Konfirmasi:** Tangkap error tak terduga dan catat ke `storage/logs/` tanpa pernah menampilkan *stack trace* atau SQL ke klien. Gunakan komponen modal konfirmasi aksesibel (bukan `window.confirm()`) untuk aksi hapus akun/data.
5. **Idempotent Jobs:** Setiap pengiriman WhatsApp/email/cron wajib mencatat `idempotency_key` unik.

## 3. Standar PWA & Interaksi UI Anti-Slop (`spec/ui-interactions.md`)
- **PWA Offline Resilience:** `sw.js` menerapkan *Cache-First* pada aset statis App Shell, *Network-First* pada `GET /api/`, tidak pernah meng-cache `POST`, dan menyediakan antrean draft offline auto-sync saat event `online`.
- **UI & Koreografi Gerak:** Gunakan design tokens `:root` + dark mode WCAG AA, `tabular-nums`, **Asymmetric Bento Grid**, serta pilih secara adaptif dari 10 pola `spec/ui-interactions.md` (sticky header glass + `scroll-margin-top`, dropdown keyboard-accessible `aria-expanded`, smooth scroll, back-to-top `>400px`, hover `150–250ms` di `@media (hover: hover)`, scroll reveal `unobserve` sekali tampil, dan efek ekspresif hanya di `pointer: fine`).
- **Kepatuhan GPU & A11y:** Hanya animasikan `transform` & `opacity`, pasang `html, body { overflow-x: clip; }`, dan netralkan gerak di `@media (prefers-reduced-motion: reduce)`.

## 4. Daftar Periksa Verifikasi Sebelum Rilis
- [ ] `php -l` pada seluruh berkas PHP (dan `php artisan test` / `phpunit` bila memakai Track B).
- [ ] `node --check` pada berkas JS/SW (dan `npm run build` bila memakai Vite).
- [ ] Uji migrasi awal bersih (`--init-prod` / fresh SQLite) tanpa error urutan tabel.
- [ ] Uji HTTP `200`, header keamanan OWASP, blokir `403`/`419`/`429`, dan idempotensi cron (eksekusi ke-2 = `0` duplikat).
- [ ] Uji visual di browser (`BROWSER_HOST_FACTS`, tanpa console error & tanpa scrollbar horizontal di 360px–1280px+).
