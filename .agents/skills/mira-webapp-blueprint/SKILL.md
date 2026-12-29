---
name: mira-webapp-blueprint
description: Cetak biru teknis Mode DEV MIRA v5.0 hasil distilasi multi-proyek produksi (SIMON KPI, Sistem PoleiCard, e-Santri) dengan Design System 60/30/10, komponen baku v5.0, Pre-Launch SEO/OG/404, OWASP Differential Review, dan pengujian UI otomatis Playwright. Aktifkan saat merancang, membangun, mengamankan, atau menguji aplikasi web PHP (Modular Native maupun Laravel) + PWA + Mobile Ready (Capacitor).
---

# MIRA WebApp, Design System `v5.0`, & OWASP Blueprint

Gunakan cetak biru teruji ini ketika mengerjakan proyek **Mode DEV** di bawah kerangka **MIRA v5.0**.

## 1. Pilihan Jalur Arsitektur PHP (*Dual-Track*)

### Track A — Zero-Dependency Modular PHP 8.2+ *(Acuan: `SIMON KPI`, `e-Santri`)*
```text
nama_proyek/
├── .env.example & .gitignore   # Abaikan .env, *.sqlite, storage/logs/*, storage/uploads/*, *.zip
├── capacitor.config.json       # Konfigurasi wrapper Android/iOS (webDir: public)
├── config/app.php              # Loader .env + APP_ENV (local|production, bebas Insecure Defaults)
├── app/
│   ├── Core/                   # AppException.php, Database.php (PDO 3-driver), Security.php (OWASP/CSRF/RBAC)
│   └── Services/               # Logika bisnis, ownership anti-IDOR check, adapter WA/Gemini AI
├── database/                   # migrate.php (--init-prod), migrations/ (mysql/pgsql/sqlite), seeds/
├── cron/                       # Skrip CLI penjadwalan dengan idempotency_key
├── storage/                    # Dilindungi .htaccess / blokir Nginx (database/, logs/, uploads/)
├── tests/                      # Smoke test backend & skrip Playwright UI testing
└── public/                     # index.php, 404.php, manifest.json, sw.js, api/index.php, assets/
```

### Track B — Laravel 11/12 + Vite + Capacitor *(Acuan: `Sistem PoleiCard`)*
- Migrasi Laravel portabel lintas MySQL 8+, PostgreSQL 14+, dan SQLite demo.
- Policy/Gate untuk anti-IDOR, FormRequest + `finfo` untuk pagar `Sharp Edges` upload file, RateLimiter `429`, middleware header OWASP, halaman `resources/views/errors/404.blade.php` ramah pengguna, serta pengujian PHPUnit/Pest + Playwright.

## 2. Design System Modular `v5.0` & Pre-Launch Polish
1. **Token Warna `60 / 30 / 10` (`spec/color-tokens.md`):**
   - Wajib definisikan `--latar` (60%), `--permukaan` (30%), `--teks`, `--aksen` (10%), dan `--redup` di `:root` menggunakan preset `Midnight Navy` (`#0C1B33`/`#16294A`/`#EEF1F6`/`#8FB4E3`/`#8793A8`), `Forest Cream`, atau `Cream Mocha` dengan rasio kontras **WCAG AA**.
2. **Komponen Standar (`spec/ui-components.md`):**
   - Dashboard: `Grouped Menu Sidebar` (`300px` dengan search, grup, badge, profil dasar, **wajib collapse di layar kecil**), `Icon Rail` (`92px` tooltip), atau `Dual Pane` (`84+276px` opsional aplikasi besar).
   - Publik: `Navigation Bar` (terang/gelap/glass, maks. 4–5 menu + 1 CTA), `Scroll Spy` (`±190px`), `Hero` (maks. 2 CTA), `Minimal` / `Multi-Column Footer`.
   - Inti & Feedback: `Minimal Login Page` (toggle password visibility, remember me, forgot password), `Circular Loader` + `Skeleton Loading`, `Toast Notification` (pengganti `alert()`), `Bento Grid`, `Glass Card` selektif, serta **`Custom 404 Page`** (`HTTP 404` asli + tombol kembali ke beranda, nol eksposur teknis server).
3. **Interaksi & Aksesibilitas (`spec/ui-interactions.md`):**
   - Wajib `:focus-visible` ring (`2px solid var(--aksen)`), `::selection` memakai `--aksen`, `Smart Back-to-Top` (`>30%` scroll), animasi GPU (`transform`, `opacity`), `overflow-x: clip`, dan netralisasi penuh `@media (prefers-reduced-motion: reduce)` (termasuk saat memakai opsi `View Transitions API` / `Spring Easing`).
4. **Pre-Launch Polish:**
   - Publik: `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image` (`1200×630`). Privat/admin: `<meta name="robots" content="noindex, nofollow">`.

## 3. Keamanan OWASP (`TC-08`) & Verifikasi Otomatis Playwright (`TC-09`)
- [ ] **Bebas `Insecure Defaults`:** Tidak ada akun demo, secret contoh, atau `APP_DEBUG=true` aktif saat `APP_ENV=production`.
- [ ] **Pagar `Sharp Edges`:** Prepared statements penuh, normalisasi path anti-traversal, validasi MIME `finfo` + nama acak di luar `public/`, dan sanitasi `AppException`.
- [ ] **`Differential Review` & `FP Check`:** Tinjau `git diff` baris demi baris dari sisi keamanan sebelum push dan verifikasi setiap temuan agar bukan *false positive*.
- [ ] **Lint & Backend:** `php -l` / `phpunit`, `node --check` / `npm run build`, uji migrasi bersih, dan idempotensi cron.
- [ ] **Playwright Webapp UI Test:** Uji viewport responsif (`360px`/`768px`/`1280px`), navigasi `Tab` (`Focus-Visible Ring`), *toast* & *skeleton/circular loading*, respons `HTTP 404` kustom, dan pastikan **nol error di konsol browser**.
