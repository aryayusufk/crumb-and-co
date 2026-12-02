# Crumb & Co. — Spesifikasi Desain untuk Developer

Sumber kebenaran adalah file Figma "Crumb & Co. — Landing Page" (halaman Foundations, Components, Mockups). Dokumen ini ringkasan agar implementasi cepat. Jika ada selisih, nilai di Figma (Dev Mode atau panel Design) yang berlaku, lalu perbarui dokumen ini.

Tautan Figma: https://www.figma.com/design/7gXnDUaZuO6SBY1oLtWiEY/Crumb---Co.---Landing-Page?node-id=8-5&t=oDpVH7FTqtKneV7N-1

---

## 1. Prinsip

- **Mobile-first.** Gaya dasar untuk lebar 360px, lalu `md` (768px) dan `lg` (1024px) menambah.
- **Bahasa.** `<html lang="id">`. Tagline "Good Cakes, Cozy Moments." diberi `lang="en"`.
- **Tanpa backend.** Menu berupa data statis, pemesanan lewat link `wa.me`.
- **Semua warna, jarak, radius, dan bayangan berasal dari token** (bagian 2). Tidak ada nilai manual.

---

## 2. Design tokens

### 2.1 Warna

| Token | Hex | Pemakaian |
|---|---|---|
| `cream` | #F7F1E8 | Latar utama |
| `sand` | #EFE4D2 | Latar alternatif, border dekoratif |
| `white` | #FFFFFF | Kartu, panel menu, teks di atas Green |
| `cocoa` | #51453B | Teks utama |
| `mocha` | #6E5F52 | Teks sekunder |
| `honey` | #E8B86D | Latar tombol utama, aksen di latar Espresso |
| `honey-light` | #F0CB8F | Hover dan focus tombol utama |
| `caramel` | #8A5A1C | Label kecil, link, penekanan teks |
| `espresso` | #3B2F27 | Footer |
| `green` | #1E7B4B | Tombol WhatsApp |
| `green-dark` | #186A40 | Hover dan focus tombol WhatsApp |
| `taupe` | #8C7762 | Border input dan outline tombol sekunder |
| `blue` | #1F5FBF | Focus keyboard di latar terang |
| `brick` | #A62B1F | Error (cadangan, belum dipakai) |

### 2.2 Pasangan warna yang diizinkan (WCAG 2.1)

Teks:

| Teks | Latar | Rasio |
|---|---|---|
| `cocoa` | `cream` / `sand` / `white` | 8,26 / 7,37 / 9,27 |
| `mocha` | `cream` / `sand` / `white` | 5,47 / 4,88 / 6,14 |
| `caramel` | `cream` / `sand` / `white` | 5,25 / 4,69 / 5,90 |
| `cocoa` | `honey` / `honey-light` | 5,08 / 6,03 |
| `white` | `green` / `green-dark` | 5,26 / 6,62 |
| `cream` | `espresso` | 11,53 |
| `honey` | `espresso` | 7,10 |

Komponen UI (minimal 3:1): border `taupe` di `cream` 3,79, di `white` 4,26, di `sand` 3,39. Cincin fokus `blue` di `cream` 5,42 dan di `sand` 4,84. Cincin fokus `honey` di `espresso` 7,10.

**Aturan:**
- `honey` bukan warna teks di latar terang.
- Hover tombol utama harus lebih terang dari `honey` (pakai `honey-light`), tidak boleh lebih gelap.
- Teks di bawah 18px minimal 4,5:1, komponen UI minimal 3:1.
- Cincin fokus di latar `espresso` memakai `honey` atau `cream`, bukan `blue` (hanya 2,13:1).
- Jangan mengandalkan warna saja untuk menyampaikan informasi (tambahkan garis bawah, ikon, atau teks).

### 2.3 Tipografi

Font: **Playfair Display** (heading) dan **Poppins** (body). Muat hanya bobot yang dipakai: Playfair 600 dan 700, Poppins 400, 500, dan 600. Pakai `font-display: swap`. Disarankan self-host (misalnya paket `@fontsource`) agar tidak ada permintaan ke luar.

| Style | Font | Bobot | Mobile (ukuran/baris) | Desktop (ukuran/baris) | Catatan |
|---|---|---|---|---|---|
| `Heading/H1` | Playfair Display | 700 | 36/44 | 56/64 | Satu per halaman (tagline Hero) |
| `Heading/H2` | Playfair Display | 700 | 28/36 | 40/48 | Judul section |
| `Heading/H3` | Playfair Display | 600 | 20/28 | 22/30 | Nama produk |
| `Body/Regular` | Poppins | 400 | 16/26 | 16/26 | |
| `Body/Small` | Poppins | 400 | 14/22 | 14/22 | Deskripsi produk, catatan |
| `Label` | Poppins | 600 | 13/18 | 13/18 | Huruf kapital, jarak huruf +8% |
| `Button` | Poppins | 600 | 16/24 | 16/24 | |
| `Nav` | Poppins | 500 | 16/24 | 16/24 | |
| `Price` | Poppins | 600 | 18/26 | 18/26 | |

Peralihan mobile ke desktop terjadi di `lg` (1024px) untuk H1, H2, dan H3. Pertimbangkan `text-balance` pada H1 agar judul tidak menyisakan satu kata sendirian di baris terakhir.

### 2.4 Spasi

Kelipatan 4px, sama dengan skala bawaan Tailwind (angka × 4px):

| Token | px | Token | px |
|---|---|---|---|
| `space/1` | 4 | `space/8` | 32 |
| `space/2` | 8 | `space/12` | 48 |
| `space/3` | 12 | `space/16` | 64 |
| `space/4` | 16 | `space/24` | 96 |
| `space/6` | 24 | `space/5` | 20 |

### 2.5 Radius

| Token | px | Dipakai di |
|---|---|---|
| `sm` | 8 | Link navbar (focus), input |
| `md` | 12 | Kartu menu, peta |
| `lg` | 20 | Foto Hero dan About Us |
| `full` | 999 | Semua tombol |

### 2.6 Bayangan dan fokus

| Style | Nilai CSS |
|---|---|
| `shadow/card` | `0 4px 16px rgba(81,69,59,0.08)` |
| `shadow/floating` (tombol WhatsApp melayang, jika dikerjakan) | `0 6px 20px rgba(81,69,59,0.16)` |
| `focus-ring/light` | `outline: 2px solid #1F5FBF; outline-offset: 2px` (dipakai dengan `:focus-visible`) |
| `focus-ring/dark` | `outline: 2px solid #E8B86D; outline-offset: 2px` (di latar Espresso) |

---

## 3. Layout dan breakpoint

### 3.1 Container

- Lebar maksimal **1200px**, di tengah (`mx-auto`).
- Margin horizontal: **20px** (mobile), **32px** (mulai `md`).
- Grid desktop: 12 kolom, kolom 78px, gutter 24px (total 1200px).
- Grid tablet: 8 kolom, margin 32, gutter 24. Grid mobile: 4 kolom, margin 20, gutter 16.

### 3.2 Breakpoint (mengikuti Tailwind)

| Nama | Lebar | Perilaku |
|---|---|---|
| dasar | 360px dan lebih | Satu kolom, menu navbar berupa tombol |
| `md` | 768px | Kartu menu 2 kolom, margin 32, footer dua baris |
| `lg` | 1024px | Navbar inline, Hero, About Us, dan Visit Us dua kolom, kartu menu 3 kolom, tipografi desktop |
| `xl` | 1280px | Isi mencapai lebar maksimal 1200px |

Uji tanpa scroll horizontal dari 360px sampai 1440px.

### 3.3 Jarak vertikal antar section

| Section | Mobile | Desktop |
|---|---|---|
| Navbar | tinggi 64 | padding vertikal 16 (tinggi ±80) |
| Hero | padding vertikal 32 | 96 |
| Our Menu | 64 | 96 |
| About Us | 64 | 96 |
| Visit Us | 64 | 96 |
| Footer | 48 | 64 |

Latar section selang-seling: Hero `cream`, Our Menu `sand`, About Us `cream`, Visit Us `sand`, Footer `espresso`.

Anchor memakai `scroll-margin-top` minimal setinggi navbar (64px mobile, ±81px desktop), karena navbar bersifat sticky.

---

## 4. Komponen

### 4.1 Button

Tinggi **48px**, padding 12 × 24, radius `full`, teks `Button`. Lebar mengikuti isi (Hug), atau penuh (Fill) di mobile.

| Tipe | Default | Hover | Focus (`:focus-visible`) |
|---|---|---|---|
| Primary ("Explore Our Menu") | fill `honey`, teks `cocoa` | fill `honey-light` | fill `honey-light` + `focus-ring/light` |
| WhatsApp ("Order via WhatsApp") | fill `green`, teks `white` | fill `green-dark` | fill `green-dark` + `focus-ring/light` |
| Secondary (cadangan) | tanpa fill, border `taupe` 1,5px, teks `cocoa` | fill `white` | fill `white` + `focus-ring/light` |

Tidak ada variant disabled. Tombol WhatsApp memakai tag `<a>` ke `wa.me` (bukan `<button>`).

### 4.2 Nav/Link dan Footer/Link

| Komponen | Default | Hover | Focus |
|---|---|---|---|
| `Nav/Link` | `cocoa`, style `Nav`, padding 8 × 12, radius `sm` | `caramel` + garis bawah | `focus-ring/light` |
| `Footer/Link` | `cream`, style `Nav`, tinggi 44px di footer (komponen aslinya 40px, padding vertikal di footer menjadi 10) | `honey` + garis bawah | `focus-ring/dark` |

Link di panel menu mobile tingginya 48px.

### 4.3 Card/Menu

- Lebar penuh kolom (mobile 320px, desktop 384px pada container 1200px).
- Latar `white`, border 1px `sand`, radius `md`, bayangan `shadow/card`, `overflow: hidden`.
- Foto 4:3 di atas (`aspect-ratio: 4/3`, `object-fit: cover`).
- Blok teks: padding 20, jarak antar elemen 8. Isi: nama (`Heading/H3`, `cocoa`), deskripsi (`Body/Small`, `mocha`), baris harga.
- Baris harga: flex, rata bawah (`items-end`), jarak 8. Harga `Price` (`cocoa`) dan satuan `Body/Small` (`mocha`).
- Kartu tidak bisa diklik. Tidak ada state hover atau focus.

### 4.4 Section/Header

Susunan vertikal, jarak 12: judul (`Heading/H2`, `cocoa`), subjudul (`Body/Regular`, `mocha`). Label kecil di atas judul bersifat opsional (belum dipakai). Lebar maksimal 640px di desktop, rata kiri.

### 4.5 Logo

| Pemakaian | Berkas | Ukuran |
|---|---|---|
| Navbar mobile | `logo-horizontal-light` | tinggi 28 (lebar ±215) |
| Navbar desktop | `logo-horizontal-light` | tinggi 32 (lebar ±246) |
| Footer | `logo-vertical-dark` | lebar 160 |

Atribut `alt="Crumb & Co."` pada logo di navbar. Beri ruang kosong di sekeliling logo minimal setinggi huruf "C". Varian Honey hanya di latar Espresso.

---

## 5. Spesifikasi per section

### 5.1 Navbar
- Sticky di atas (`sticky top-0`, z-index di atas konten), latar `cream`, border bawah 1px `sand`.
- **Mobile:** logo kiri, `Menu Button` 44 × 44 kanan (tiga garis 24 × 2, jarak 6, warna `cocoa`). Saat terbuka, ikon berubah menjadi X.
- **Panel menu:** latar `white`, padding 12 vertikal dan 20 horizontal, border bawah 1px `sand`. Isi: tiga link ("Our Menu", "About Us", "Visit Us") setinggi 48px dan tombol WhatsApp selebar penuh dengan jarak atas 16. Di bawah panel, lapisan `cocoa` opasitas 40%.
- **Perilaku menu mobile:** `aria-expanded` dan label "Buka menu" atau "Tutup menu" pada tombol. Panel menutup saat link diklik, saat Esc ditekan, dan saat backdrop diklik. Fokus kembali ke tombol saat ditutup.
- **Desktop (≥ `lg`):** logo kiri, di kanan tiga `Nav/Link` dan tombol WhatsApp (jarak 24). Tidak ada tombol menu.

### 5.2 Hero
- **Mobile:** padding vertikal 32, jarak antar blok 24. Urutan: teks (judul, subjudul, jarak 12), dua tombol bertumpuk selebar penuh (jarak 12), foto 4:3 radius `lg`.
- **Desktop:** 12 kolom. Teks di kolom kiri (`col-span-5`) dengan lebar teks dibatasi **440px** (`max-w-[440px]`) agar judul terpecah menjadi "Good Cakes," dan "Cozy Moments." (dua baris), rata tengah vertikal. Foto `col-span-6 col-start-7` (588 × 441). Tombol berdampingan, jarak 16.
- Tagline dan subjudul harus terlihat tanpa menggulir di 360px dan di 1440 × 800.
- Foto Hero adalah elemen LCP: tanpa lazy loading, `fetchpriority="high"`, atribut `width` dan `height` terisi.

### 5.3 Our Menu
- Anchor `#our-menu`. `Section/Header` di atas, lalu daftar kartu dari `data/menu.js`.
- **Mobile:** satu kolom, jarak 24.
- **`md`:** dua kolom. **`lg`:** tiga kolom, jarak 24, jarak header ke kartu 48.
- Foto kartu: `loading="lazy"`, `decoding="async"`, atribut `width` dan `height` terisi.

### 5.4 About Us
- Anchor `#about-us`.
- **Mobile:** foto interior di atas, lalu judul dan dua paragraf (jarak 16 antar paragraf, jarak foto ke teks 24).
- **Desktop:** foto `col-span-6` (kiri, 588 × 441), teks `col-span-5 col-start-8` (kanan, 486px), rata tengah vertikal.
- Foto `loading="lazy"`.

### 5.5 Visit Us
- Anchor `#visit-us`. `Section/Header` di atas.
- Info: label `Label` (`caramel`) di atas isi `Body/Regular` (`cocoa`), jarak antar blok 16. Berisi Alamat, Jam Buka, lalu tombol WhatsApp.
- Peta: iframe 4:3, radius `md`, border 1px `taupe`, `loading="lazy"`, atribut `title`. Di bawahnya catatan "Lokasi fiktif untuk keperluan portofolio" (`Body/Small`, `mocha`).
- **Mobile:** semua bertumpuk, tombol WhatsApp selebar penuh.
- **Desktop:** info `col-span-5` (kiri) dan peta `col-span-6 col-start-7` (kanan, 588 × 441), keduanya rata atas (`items-start`).

### 5.6 Footer
- Latar `espresso`, teks `cream`.
- **Mobile:** semua rata tengah, jarak 24: logo vertikal (lebar 160), tiga link bertumpuk (tinggi 44), catatan fiktif, hak cipta.
- **Desktop:** dua baris, jarak 32. Atas: logo kiri, tiga link berjajar kanan (jarak 24). Garis pemisah 1px `mocha`. Bawah: catatan fiktif kiri, hak cipta kanan.
- Tautan Instagram dan TikTok dibuka di tab baru: `target="_blank" rel="noopener noreferrer"`.

---

## 6. Konten

### 6.1 Teks tetap

| Elemen | Teks | Bahasa |
|---|---|---|
| Tagline | Good Cakes, Cozy Moments. | Inggris (`lang="en"`) |
| Subjudul Hero | Kue hangat dan tempat nyaman untuk harimu di Blok M. | Indonesia |
| CTA | Explore Our Menu · Order via WhatsApp | Inggris |
| Heading section | Our Menu · About Us · Visit Us | Inggris |
| Pengantar menu | Kue dibuat dari bahan pilihan. | Indonesia |
| Pengantar Visit Us | Mampir kapan saja, kami buka setiap hari. | Indonesia |
| Alamat | Jl. Melawai Raya No. 18, Blok M, Kebayoran Baru, Jakarta Selatan. | Indonesia |
| Jam buka | Setiap hari, 09.00–21.00 WIB | Indonesia |
| Catatan peta | Lokasi fiktif untuk keperluan portofolio | Indonesia |
| Catatan footer | Informasi dalam situs ini bersifat fiktif untuk keperluan portofolio. | Indonesia |
| Hak cipta | © 2026 Crumb & Co. | - |

Paragraf About Us (sekitar 63 kata):
1. "Crumb & Co. lahir dari keinginan sederhana: menghadirkan kue yang enak di tempat yang membuat betah. Kami memanggang croissant, brownies, hingga cheesecake dengan bahan pilihan dan harga yang tetap ramah. Setiap potongnya dibuat agar enak dinikmati dan cantik difoto."
2. "Di sudut Blok M ini, suasananya hangat dan minimalis. Datang bersama teman, mengerjakan tugas, atau sekadar rehat sejenak. Kami senang menyambut Anda. Mampir, yuk."

Tidak ada klaim fasilitas (Wi-Fi, colokan, dan sebagainya).

### 6.2 Data menu (`data/menu.js`)

Harga disimpan sebagai angka dan diformat saat tampil ("Rp28.000", tanpa spasi, titik pemisah ribuan):

```js
export const formatRupiah = (n) => `Rp${new Intl.NumberFormat('id-ID').format(n)}`;
```

| id | name | price | unit | description |
|---|---|---|---|---|
| `classic-croissant` | Classic Croissant | 28000 | per buah | Pastry renyah dengan tekstur lembut dan buttery. |
| `chocolate-brownies` | Chocolate Brownies | 25000 | per potong | Brownies cokelat dengan tekstur fudgy dan rasa cokelat intens. |
| `strawberry-shortcake` | Strawberry Shortcake | 38000 | per potong | Kue spons lembut dengan krim dan potongan stroberi. |
| `burnt-cheesecake` | Burnt Cheesecake | 42000 | per potong | Cheesecake panggang dengan tekstur creamy dan bagian atas caramelized. |
| `cinnamon-roll` | Cinnamon Roll | 30000 | per buah | Roti gulung kayu manis dengan topping cream cheese. |
| `iced-signature-latte` | Iced Signature Latte | 32000 | per gelas (16 oz) | Minuman kopi susu dingin sebagai pendamping kue. |

Setiap entri juga memuat `image` (berkas di `src/assets/images/`) dan `alt` (bahasa Indonesia, mendeskripsikan yang benar-benar terlihat di foto; teks lengkapnya tercatat di komentar issue #7).

### 6.3 Link WhatsApp

Satu fungsi atau konstanta, dipakai di Navbar, Hero, panel menu, dan Visit Us:

```js
const phone = '6281234567890'; // +62 812-3456-7890 (fiktif)
const message = 'Halo Crumb & Co., saya ingin memesan kue.';
export const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
```

Atribut: `target="_blank" rel="noopener noreferrer"`. Uji di mobile dan desktop.

### 6.4 Anchor dan tautan

| Elemen | Nilai |
|---|---|
| Anchor section | `#our-menu`, `#about-us`, `#visit-us` |
| Instagram | @crumbandco.id |
| TikTok | @crumbandco.id |
| WhatsApp (tampilan) | +62 812-3456-7890 |

---

## 7. Aset

### 7.1 Logo dan favicon

| Berkas | Lokasi di proyek |
|---|---|
| `logo-horizontal-light.svg`, `logo-horizontal-dark.svg` | `src/assets/logo/` |
| `logo-vertical-light.svg`, `logo-vertical-dark.svg` | `src/assets/logo/` |
| `logomark-light.svg`, `logomark-dark.svg` | `src/assets/logo/` |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180 × 180) | `public/` |

Tautan di `<head>`: `favicon.svg` (`type="image/svg+xml"`), `favicon-32.png` (`sizes="32x32"`), dan `apple-touch-icon.png`.

### 7.2 Foto

Tersimpan di `src/assets/images/` (sementara di `design-assets/photos/` sampai F-01). Tidak boleh hotlink. Sumber dan fotografer ada di `CREDITS.md`.

| Berkas | Dipakai di | Ukuran piksel | Tampil di desktop |
|---|---|---|---|
| `hero.webp` | Hero | 1200 × 900 | 588 × 441 |
| `about-interior.webp` | About Us | 800 × 600 | 588 × 441 |
| `menu-*.webp` (6 berkas) | Kartu menu | 800 × 600 | 382 × 287 (di dalam border 1px kartu) |

Semua rasio 4:3. Beri `width` dan `height` pada setiap `<img>` agar CLS tetap di bawah 0,1.

---

## 8. Aksesibilitas dan performa

- Satu `<h1>` (tagline). Satu `<h2>` per section. Landmark `<header>`, `<main>`, `<footer>`.
- Semua gambar punya `alt` bahasa Indonesia. Ikon dekoratif memakai `alt=""` atau `aria-hidden`.
- Semua elemen interaktif bisa dijangkau dengan Tab, dengan urutan mengikuti urutan visual. Fokus terlihat jelas (cincin `focus-ring/light` atau `focus-ring/dark`).
- Target sentuh minimal 44px.
- Teks kecil kontras minimal 4,5:1, komponen UI minimal 3:1 (lihat bagian 2.2).
- Iframe peta punya atribut `title`. Link yang membuka tab baru memakai `rel="noopener noreferrer"`.
- Foto Hero: tanpa lazy loading dan `fetchpriority="high"`. Foto lain: `loading="lazy"` dan `decoding="async"`.
- Hanya memuat bobot font yang dipakai (bagian 2.3).
- Target Lighthouse (mobile): Accessibility ≥ 95 (wajib), Performance ≥ 90, Best Practices ≥ 95, SEO ≥ 90. LCP < 2,5 detik, CLS < 0,1.

---

## 9. Di luar scope

Checkout atau pembayaran online, reservasi meja, login atau akun pelanggan, blog, CMS, newsletter, galeri foto, pergantian bahasa, domain kustom. Section Testimonials dan tombol WhatsApp melayang berstatus Could: dikerjakan hanya jika semua Must selesai.
