# MIRA v3.0 — Spesifikasi Standar Interaksi UI/UX (`spec/ui-interactions.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v3.0 *(Pembaruan Spesifikasi UI: 22 Desember 2026)*  
**Status Standar:** Opsional / Adaptif sesuai Konteks Halaman  
**Prinsip Utama:** *Anti-Slop*, Ringan (Zero-Bloat), Ramah GPU, & Aksesibel (WCAG AA)

---

## 1. Filosofi & Prinsip Anti-Slop
Interaksi UI/UX di bawah kerangka **MIRA** dirancang untuk memperjelas hierarki, memberi umpan balik taktil yang presisi, dan menjaga fokus pengguna — **bukan** menjejalkan hiasan gerak berlebihan yang memperlambat halaman (*UI slop*).

- **Adaptif terhadap Fungsi Halaman:**
  - *Landing Page / Profil Publik:* Boleh mengaktifkan pola Navigasi (1–4), Umpan Balik Dasar (5–6), serta **maksimal 1–2** Efek Ekspresif (7–10) pada area sorotan utama.
  - *Dashboard / Sistem Monitoring / Form Kerja Padat (mis. SIMON KPI):* Utamakan pola Navigasi (1–4) dan Umpan Balik Dasar (5–6). Batasi atau nonaktifkan Efek Ekspresif (7–10) pada area tabel/form input agar tidak mengganggu produktivitas harian.
- **Zero-Dependency Default:** Utamakan CSS modern (`transition`, `@keyframes`, custom properties, `@media (hover: hover) and (pointer: fine)`) serta modul Vanilla JS tipis berbasis `IntersectionObserver` dan `requestAnimationFrame`.

---

## 2. Katalog 10 Pola Interaksi Standar MIRA

### A. Navigasi & Struktur (Pola 1–4)

#### 1) Sticky Header
- **Perilaku:** Tetap menempel di puncak viewport (`position: sticky; top: 0; z-index: 30`) dengan transisi halus dari permukaan ringan/transparan ke latar blur/solid halus (`backdrop-filter: blur(12px–16px)` + border bawah tipis) saat scroll melewati `~12px`.
- **Aturan Anti-Tutup Konten:** Tinggi header wajib kompak (`56px–68px`) dan setiap target seksi/anchor wajib memiliki `scroll-margin-top` minimal setara tinggi header ditambah ruang napas (`~80px`) agar judul seksi tidak pernah tertutup header.

#### 2) Dropdown Menu
- **Perilaku:** Mendukung pemicu klik/tap yang tegas (bukan *hover-only* yang rapuh), menutup otomatis saat klik di luar menu atau memilih aksi.
- **Aksesibilitas Wajib:**
  - Tombol pemicu wajib mengelola atribut `aria-expanded="true|false"` dan `aria-controls="<id-menu>"`.
  - Mendukung penuh navigasi keyboard: `Enter` / `Space` untuk membuka, `Tab` / tombol panah untuk berpindah item, serta `Escape` untuk menutup menu sekaligus mengembalikan fokus ke tombol pemicu.

#### 3) Smooth Scrolling
- **Perilaku:** Aktif khusus untuk navigasi tautan anchor dalam halaman (`html { scroll-behavior: smooth; }`) sehingga perpindahan antar-seksi terasa terarah.
- **Kepatuhan Gerak:** Wajib dinetralkan otomatis menjadi `scroll-behavior: auto` di dalam blok `@media (prefers-reduced-motion: reduce)`.

#### 4) Back to Top Button
- **Perilaku:** Tombol ringkas yang muncul otomatis (`opacity` + `translate3d`) hanya setelah pengguna melakukan scroll melewati **`~400px`**, dan tersembunyi (`pointer-events: none`) saat berada di bagian atas halaman.
- **Posisi Aman:** Ditempatkan di pojok kanan bawah dengan memperhitungkan `env(safe-area-inset-bottom)` serta jarak aman di atas *mobile bottom navigation* atau komponen toast agar tidak menutupi tombol aksi utama, dilengkapi `aria-label="Kembali ke atas"`.

---

### B. Umpan Balik Dasar (Pola 5–6)

#### 5) Hover Feedback
- **Perilaku:** Transisi responsif cepat **`150ms–250ms`** (`cubic-bezier(0.22, 1, 0.36, 1)`) berupa perubahan warna aksen/border tipis, bayangan lembut, atau pergeseran/skala mikro (`translate3d(0, -2px, 0)` atau `scale(1.01)`).
- **Konsistensi Perangkat:** Bungkus efek hover murni dengan `@media (hover: hover)` agar tidak menimbulkan efek *sticky hover* yang mengganggu pada layar sentuh mobile, serta sediakan gaya `:focus-visible` yang jelas untuk pengguna keyboard.

#### 6) Scroll Reveal
- **Perilaku:** Kemunculan bertahap yang ringan (*fade* `opacity: 0 → 1` + *slide* `translate3d(0, 16px..24px, 0) → 0`) saat kartu atau seksi masuk ke viewport menggunakan `IntersectionObserver`.
- **Anti-Kedip & Fallback Aman:**
  - Wajib memanggil `observer.unobserve(el)` segera setelah elemen tampil **sekali saja** agar tidak berkedip ulang saat pengguna menggulir naik-turun.
  - Gunakan pola *progressive enhancement* (mis. menyembunyikan elemen hanya jika class `.js-motion-ready` aktif pada `<html>`) sehingga konten tetap tampil 100% utuh bila JavaScript lambat atau gagal dimuat.

---

### C. Efek Ekspresif (Pola 7–10 — Khusus Desktop / Pointer Halus)

> **Syarat Pengaktifan Efek Ekspresif:** Seluruh pola `7` s.d. `10` **hanya boleh aktif** pada perangkat dengan kursor presisi (`@media (hover: hover) and (pointer: fine)`) serta ketika `prefers-reduced-motion` bernilai `no-preference`.

#### 7) Magnetic Button
- **Ruang Lingkup:** **Maksimal 1–2 tombol CTA utama** per tampilan (dilarang diterapkan pada tombol tabel, form standar, atau navigasi padat).
- **Perilaku:** Saat kursor mendekati tombol, elemen bergeser mengikuti kursor dengan radius tarikan kecil (**maks. `6px–10px`** melalui `translate3d(dx, dy, 0)`) dan kembali mulus ke titik `(0, 0)` pada event `pointerleave`.

#### 8) Spotlight Card
- **Ruang Lingkup:** Kartu fitur unggulan atau metrik sorotan utama (Bento highlight).
- **Perilaku:** Lapisan pseudo-element dekoratif (`::before`, `pointer-events: none`) menampilkan `radial-gradient` lembut yang mengikuti koordinat relatif kursor (`--spot-x`, `--spot-y`) tanpa menurunkan kontras teks di atasnya.

#### 9) Tilt Card
- **Ruang Lingkup:** Kartu showcase / pratinjau produk unggulan (jangan diterapkan pada kartu berisi form input aktif atau teks panjang).
- **Perilaku:** Rotasi perspektif 3D yang sangat halus (**maks. `~4°–6°`** pada `rotateX` dan `rotateY` dengan `perspective(900px)`) yang dihitung di dalam `requestAnimationFrame` dan kembali rata secara mulus (`rotateX(0) rotateY(0)`) saat kursor keluar.

#### 10) Custom Cursor
- **Ruang Lingkup:** Opsional hanya untuk halaman showcase kreatif atau landing page; tidak disarankan pada dashboard kerja administratif.
- **Aturan Ketat:**
  - Wajib **nonaktif otomatis** pada perangkat layar sentuh (`(pointer: coarse)` / `'ontouchstart' in window`).
  - Elemen kursor kustom wajib memakai `pointer-events: none` dan `position: fixed` berbasis `translate3d(x, y, 0)` agar **tidak pernah menghalangi klik**, seleksi teks, maupun fokus input.
  - Jangan menyembunyikan kursor asli sistem pada elemen `<input>`, `<textarea>`, `<select>`, atau area teks yang dapat disunting.

---

## 3. Aturan Wajib Kepatuhan Performa & Aksesibilitas

1. **Wajib Menghormati `prefers-reduced-motion: reduce`:**
   - Di CSS: matikan `scroll-behavior: smooth`, pangkas durasi animasi/transisi dekoratif, dan pastikan elemen `[data-reveal]` langsung tampil penuh (`opacity: 1; transform: none`).
   - Di JS: periksa `window.matchMedia('(prefers-reduced-motion: reduce)').matches` untuk melewati listener `parallax`, `magnetic`, `tilt`, `spotlight`, dan `custom cursor`.
2. **Hanya Properti Ramah Compositor GPU:**
   - Animasikan **`transform`** (`translate3d`, `scale`, `rotateX/Y`) dan **`opacity`**.
   - **Dilarang** menganimasikan `top`, `left`, `width`, `height`, atau `margin` secara kontinu pada event `scroll` atau `pointermove` karena memicu *layout thrashing*.
3. **Keterbacaan & Kontras Tak Boleh Dikorbankan:**
   - Seluruh teks di atas header kaca (*glass*), kartu *spotlight*, maupun kondisi *hover* wajib mempertahankan rasio kontras minimal **WCAG AA** (`>= 4.5:1` untuk teks normal, `>= 3:1` untuk teks besar) baik di mode terang maupun gelap.
   - Setiap lapisan visual dekoratif wajib memiliki `pointer-events: none` dan `aria-hidden="true"`.

---

## 4. Cuplikan Pola Dasar Referensi (CSS & Vanilla JS)

```css
html { scroll-behavior: smooth; overflow-x: clip; }
[id] { scroll-margin-top: 84px; }

/* Back to top */
.back-to-top {
  position: fixed;
  right: 20px;
  bottom: calc(20px + env(safe-area-inset-bottom));
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  pointer-events: none;
  transition: opacity 200ms ease, transform 200ms ease;
}
.back-to-top.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  pointer-events: auto;
}

/* Spotlight & Custom Cursor hanya untuk desktop pointer halus */
@media (hover: none), (pointer: coarse) {
  .custom-cursor { display: none !important; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  .js-motion-ready [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
  .custom-cursor { display: none !important; }
}
```
