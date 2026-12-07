# dindingzikir — Website Seni Dinding Zikir Wabi Sabi

Landing page elegan minimalis bernuansa **wabi-sabi** untuk menjual karya kaligrafi
zikir buatan tangan. Seluruh pemesanan mengalir lewat **WhatsApp**.

## Fitur

- Hero kinetik dengan reveal baris-per-baris (masked line reveal) dan parallax halus
- Marquee editorial kalimat zikir (Arab + latin) dengan loop mulus
- Seksi Filosofi wabi-sabi (bento grid 3 prinsip)
- Katalog 5 karya: Subhanallah, Astagfirullah, Alhamdulillah, Trilogi Zikir, La Ilaha Illallah
- Modal pemesanan: pilih ukuran (30×40 / 50×70 / 60×90 / custom), bingkai, catatan —
  lalu langkah terakhir membuka WhatsApp dengan pesanan terformat otomatis
- Tombol WhatsApp di nav, hero, CTA band, setiap kartu produk, dan footer
- Galeri ruangan, testimoni, footer gelap dengan CTA besar
- Smooth scrolling (lenis), animasi scroll-reveal (framer-motion), film grain washi

## Menjalankan Proyek

```bash
yarn install
yarn start      # mode pengembangan di port 3000
yarn build      # build produksi
```

Salin `.env` (opsional — hanya dipakai untuk health-check bawaan template):

```
REACT_APP_BACKEND_URL=https://contoh.example.com
```

## Struktur

```
public/
  images/            # aset fotografi interior & tekstur kanvas
  favicon.svg        # logo enso zikir
src/
  data/site.js       # nomor WhatsApp, katalog produk, harga, galeri, testimoni
  components/site/   # Nav, Hero, Marquee, Filosofi, CtaBand, Katalog,
                     # ProductArt, OrderDialog, Galeri, Testimoni, Footer
  App.js             # perakitan halaman + inisialisasi lenis
  index.css          # design token wabi-sabi, grain, marquee, tipografi
```

## Kustomisasi Cepat

- Nomor WhatsApp & teks pesan: `src/data/site.js` → `WA_NUMBER`, `WA_GENERAL`
- Harga & produk: `src/data/site.js` → `PRODUCTS` (field `base`, harga tampil "Mulai")
- Testimoni & galeri: `src/data/site.js` → `TESTIMONI`, `GALLERY`
- Warna & font: `src/index.css` (washi `#F8F6F0`, sumi `#1F1D1B`, clay `#9D5438`;
  Cormorant Garamond, Amiri, IBM Plex Mono, Plus Jakarta Sans)

## Teknologi

React (CRA + craco), Tailwind CSS, framer-motion, lenis, lucide-react.
