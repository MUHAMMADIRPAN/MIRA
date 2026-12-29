# MIRA v5.0 — Standar Sistem Warna & Token CSS (`spec/color-tokens.md`)

**Model Kerja:** MIRA (Muhammad Irpan Rapid Architecture)  
**Versi:** v5.0  
**Tanggal Berlaku:** 30 Desember 2026  
**Prinsip Utama:** Distribusi Proporsi **`60 / 30 / 10`**, 5 Token Baku `:root`, & Kontras Minimal **WCAG AA**

---

## 1. Aturan Distribusi Warna `60 / 30 / 10`

Setiap antarmuka web, dashboard, maupun PWA yang dibangun di bawah kerangka **MIRA v5.0** wajib menjaga keseimbangan visual menggunakan proporsi **`60% : 30% : 10%`** agar hierarki fokus langsung terbaca dan bebas kelelahan visual:

| Porsi | Peran Visual | Token Baku | Penerapan Utama |
| :---: | :--- | :--- | :--- |
| **`60%`** | Ruang Dominan / Kanvas | `--latar` (`LATAR`) | Latar belakang utama halaman (`body`), ruang kosong (*whitespace/negative space*), area gulir utama. |
| **`30%`** | Struktur Sekunder | `--permukaan` (`PERMUKAAN`) | Kartu (*card* / *Bento tile*), sidebar navigasi, navbar/header, panel modal, tabel, dan kontainer form. |
| **`10%`** | Titik Fokus & Aksi | `--aksen` (`AKSEN`) | Tombol CTA utama, `Focus-Visible Ring`, indikator menu aktif, *progress ring/bar*, sorotan `::selection`, dan badge prioritas. |
| *Pendukung* | Tipografi Utama | `--teks` (`TEKS`) | Judul, isi paragraf, angka metrik utama (wajib rasio kontras **>= 4.5:1 WCAG AA** terhadap `LATAR` dan `PERMUKAAN`). |
| *Pendukung* | Hierarki Sekunder | `--redup` (`REDUP`) | Label metadata, keterangan waktu, *placeholder*, garis batas halus (`color-mix` / alpha), serta ikon non-aktif. |

> **Aturan Anti-Slop Warna:** Dilarang menyebar warna `AKSEN` melebihi porsi `~10%` layar atau mencampur lebih dari satu warna aksen primer yang saling berebut perhatian dalam satu tampilan, kecuali warna status semantik standar (sukses/peringatan/bahaya).

---

## 2. Definisi 5 Token CSS `:root` Baku & Tiga Preset Resmi

Gunakan selalu kelima nama variabel baku (`--latar`, `--permukaan`, `--teks`, `--aksen`, `--redup`) di tingkat `:root` atau atribut `[data-preset="..."]`.

### Preset 1 — `Midnight Navy` *(Default Analitik, Sistem Monitoring, & B2B)*
Nuansa biru malam institusional yang tenang, berwibawa, dan optimal untuk sesi kerja panjang di dashboard data:

```css
:root,
[data-preset="midnight-navy"] {
  --latar: #0C1B33;      /* 60% Kanvas utama */
  --permukaan: #16294A;  /* 30% Kartu, sidebar, panel */
  --teks: #EEF1F6;       /* Teks utama kontras tinggi */
  --aksen: #8FB4E3;      /* 10% CTA, focus ring, selection */
  --redup: #8793A8;      /* Teks sekunder & garis bantu */
}
```

### Preset 2 — `Forest Cream` *(Tema Alam, Lingkungan, Pendidikan, & Keberlanjutan)*
Perpaduan hijau hutan pekat dengan teks krem lembut dan aksen emas gading yang hangat:

```css
[data-preset="forest-cream"] {
  --latar: #0F2A24;      /* 60% Kanvas utama */
  --permukaan: #173B32;  /* 30% Kartu, sidebar, panel */
  --teks: #F2EEE3;       /* Teks krem hangat kontras tinggi */
  --aksen: #D8C28A;      /* 10% CTA, focus ring, selection */
  --redup: #8FA39B;      /* Teks sekunder & garis bantu */
}
```

### Preset 3 — `Cream Mocha` *(Light Mode Hangat, Editorial, & Layanan Publik Ramah)*
Mode terang berbasis krem alami dan moka yang nyaman dibaca di ruang terang tanpa silau putih murni (`#FFFFFF`):

```css
[data-preset="cream-mocha"] {
  --latar: #F6EFE6;      /* 60% Kanvas terang hangat */
  --permukaan: #E9DCCB;  /* 30% Kartu, sidebar, panel */
  --teks: #2B1D14;       /* Teks espresso gelap kontras tinggi */
  --aksen: #A8643A;      /* 10% CTA terakota/moka, focus ring */
  --redup: #8C7B6B;      /* Teks sekunder & garis bantu */
}
```

---

## 3. Tabel Ringkasan Hex & Kepatuhan Kontras

| Preset | `LATAR` (60%) | `PERMUKAAN` (30%) | `TEKS` | `AKSEN` (10%) | `REDUP` | Karakter & Mode |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`Midnight Navy`** | `#0C1B33` | `#16294A` | `#EEF1F6` | `#8FB4E3` | `#8793A8` | Gelap · Analitik / B2B (Default) |
| **`Forest Cream`** | `#0F2A24` | `#173B32` | `#F2EEE3` | `#D8C28A` | `#8FA39B` | Gelap · Alam / Lingkungan |
| **`Cream Mocha`** | `#F6EFE6` | `#E9DCCB` | `#2B1D14` | `#A8643A` | `#8C7B6B` | Terang · Hangat / Layanan Publik |

---

## 4. Pola Pemakaian Turunan yang Konsisten

```css
body {
  background-color: var(--latar);
  color: var(--teks);
}

.surface-card {
  background-color: var(--permukaan);
  border: 1px solid color-mix(in srgb, var(--redup) 24%, transparent);
}

.btn-cta {
  background-color: var(--aksen);
  /* Gunakan warna teks kontras terhadap aksen (gelap pada aksen terang, terang pada aksen gelap) */
  color: var(--latar);
  font-weight: 700;
}
```

- **Aturan Teks di Atas Tombol `AKSEN`:** Pada preset gelap (`Midnight Navy` & `Forest Cream`) di mana `--aksen` berwarna terang (`#8FB4E3` / `#D8C28A`), gunakan `color: var(--latar)` pada teks tombol CTA agar rasio kontras melampaui **WCAG AA (`>= 7:1`)**. Pada `Cream Mocha` (`--aksen: #A8643A`), gunakan `color: #F6EFE6` (`var(--latar)`).
