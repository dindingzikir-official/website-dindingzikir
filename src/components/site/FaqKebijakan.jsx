import React, { useState } from 'react';

export default function FaqKebijakan({ lang = 'id' }) {
  const isEn = lang === 'en';
  const [openIndex, setOpenIndex] = useState('0-0');

  const toggleItem = (key) => {
    setOpenIndex((prev) => (prev === key ? null : key));
  };

  const categories = [
    {
      category: isEn ? 'General & Authenticity' : 'Umum & Keaslian Karya',
      items: [
        {
          q: isEn ? 'What is dindingzikir?' : 'Apa itu dindingzikir?',
          a: isEn
            ? 'dindingzikir is a contemporary calligraphy art studio founded by M. Samsudin in Gunung Putri, Bogor, blending Arabic script with Japanese Shodo brushwork and Wabi-Sabi philosophy. Every piece is hand-painted individually, never mass-produced.'
            : 'dindingzikir adalah studio seni kaligrafi kontemporer yang didirikan oleh M. Samsudin di Gunung Putri, Bogor. Kami memadukan kelenturan huruf Arab dengan sapuan kuas Shodo Jepang dan filosofi Wabi-Sabi. Setiap karya dilukis tangan satu per satu, bukan cetakan massal.',
        },
        {
          q: isEn
            ? 'Are the paintings truly hand-painted?'
            : 'Apakah lukisannya benar-benar dilukis tangan?',
          a: isEn
            ? 'Yes. Every artwork is painted one by one directly by the artist. Because of this, subtle organic variations exist between each piece—which is the essence of our Wabi-Sabi philosophy.'
            : 'Ya. Setiap karya dilukis satu per satu oleh tangan seniman. Karena itu, terdapat perbedaan organik yang halus antara satu karya dengan karya lainnya — itulah keunikan dan esensi filosofi Wabi-Sabi kami.',
        },
        {
          q: isEn
            ? 'What is the difference between Original Painting, Art Print, and Digital File?'
            : 'Apa perbedaan Lukisan Asli, Art Print, dan Digital File?',
          a: isEn
            ? '• Original Painting: Hand-painted on canvas or specialty paper, one-of-a-kind, includes a signed Certificate of Authenticity.\n• Art Print: High-resolution pigment ink print on thick textured matte paper, includes an official print certificate.\n• Digital File: 300 DPI print-ready digital file for self-printing under a personal license (for personal display, not for commercial resale).'
            : '• Lukisan Asli: Dilukis tangan langsung di atas kanvas/kertas khusus, satu-satunya (one-of-a-kind), termasuk Sertifikat Keaslian bertanda tangan.\n• Art Print: Cetakan tinta pigmen resolusi tinggi di kertas matte bertekstur tebal, termasuk sertifikat cetak resmi.\n• Digital File: File siap cetak 300 DPI untuk Anda cetak mandiri dengan lisensi pribadi (untuk koleksi dinding sendiri, bukan untuk diperjualbelikan ulang).',
        },
      ],
    },
    {
      category: isEn ? 'Ordering & Production' : 'Pemesanan & Waktu Pengerjaan',
      items: [
        {
          q: isEn ? 'How do I place an order?' : 'Bagaimana cara memesan?',
          a: isEn
            ? 'Select your preferred artwork and size in the gallery, then click the Order button—you will be connected directly to our WhatsApp to finalize your order or consult on custom requests.'
            : 'Pilih karya dan ukuran yang diinginkan di galeri, lalu tekan tombol Pesan — Anda akan terhubung langsung ke WhatsApp resmi kami untuk menyusun pesanan atau berkonsultasi mengenai karya custom.',
        },
        {
          q: isEn
            ? 'Can I request a custom name or specific prayer?'
            : 'Bisa custom nama atau kalimat zikir/doa tertentu?',
          a: isEn
            ? 'Yes. Custom names and inscriptions are available for Teakwood Hampers and Special Custom orders. You may choose your preferred dhikr, prayer, or motivational phrase—free consultation via WhatsApp.'
            : 'Bisa. Custom nama dan tulisan tersedia untuk paket Hampers Kayu Jati maupun kategori Custom Spesial. Anda dapat memilih kalimat zikir, doa, atau kutipan motivasi pilihan Anda — konsultasi via WhatsApp tanpa biaya.',
        },
        {
          q: isEn
            ? 'How long does production take?'
            : 'Berapa lama waktu pengerjaan?',
          a: isEn
            ? 'Production and careful finishing take approximately 5–10 working days, as each piece and custom wooden hamper box is crafted and inspected specifically for your order. During Ramadan and wedding seasons, we recommend booking earlier.'
            : 'Estimasi waktu pengerjaan adalah 5–10 hari kerja, karena setiap karya dilukis tangan dan dipersiapkan khusus sesuai pesanan Anda (termasuk proses pengukiran nama pada box kayu jati hampers). Menjelang Ramadan dan musim pernikahan, sebaiknya memesan lebih awal.',
        },
        {
          q: isEn
            ? 'What payment methods are accepted?'
            : 'Metode pembayaran apa saja yang diterima?',
          a: isEn
            ? 'We accept Bank Transfer, E-Wallets (OVO, GoPay, DANA, ShopeePay), and QRIS. Official invoicing is also available for corporate or bulk orders.'
            : 'Kami menerima pembayaran melalui Transfer Bank, E-Wallet (OVO, GoPay, DANA, ShopeePay), serta QRIS. Untuk pesanan korporat dalam jumlah banyak, tersedia invoice resmi.',
        },
        {
          q: isEn
            ? 'Do you accept bulk orders for corporate gifts or weddings?'
            : 'Apakah bisa pesan jumlah banyak untuk hadiah korporat / pernikahan?',
          a: isEn
            ? 'Absolutely. Custom hampers and artworks for weddings, VIP gifts, and corporate events are our specialty. Contact us via WhatsApp for special volume pricing.'
            : 'Sangat bisa. Hampers eksklusif dan karya custom untuk pernikahan, apresiasi relasi bisnis, maupun acara korporat adalah spesialisasi kami. Hubungi kami lewat WhatsApp untuk penawaran harga khusus jumlah banyak.',
        },
      ],
    },
    {
      category: isEn ? 'Shipping & Guarantee' : 'Pengiriman & Garansi',
      items: [
        {
          q: isEn
            ? 'Do you ship across Indonesia?'
            : 'Apakah mengirim ke seluruh Indonesia?',
          a: isEn
            ? 'Yes, we ship nationwide across Indonesia using reinforced, impact-resistant protective packaging. Shipping rates are calculated based on weight and destination prior to payment.'
            : 'Ya, kami melayani pengiriman ke seluruh Indonesia menggunakan packing pelindung khusus berlapis yang aman dan tahan benturan. Ongkos kirim dihitung sesuai berat/volume dan kota tujuan, serta diinformasikan secara transparan sebelum pembayaran.',
        },
        {
          q: isEn
            ? 'What if the artwork arrives damaged during shipping?'
            : 'Bagaimana jika lukisan rusak saat pengiriman?',
          a: isEn
            ? 'Every piece is packed with multi-layer protection. If your artwork arrives damaged or incorrect, report it within 2×24 hours along with an unboxing photo/video—we will replace it with a new piece at no extra cost.'
            : 'Setiap karya dikemas dengan pelindung berlapis. Jika karya sampai dalam kondisi rusak atau tidak sesuai pesanan, silakan laporkan maksimal 2×24 jam dengan menyertakan foto/video unboxing — kami ganti dengan karya baru tanpa biaya tambahan.',
        },
        {
          q: isEn
            ? 'Is COD or studio pickup available?'
            : 'Apakah bisa COD atau ambil langsung ke studio?',
          a: isEn
            ? 'COD is currently unavailable. However, for collectors in Gunung Putri, Bogor, and surrounding Jabodetabek areas, direct studio pickup can be arranged by appointment via WhatsApp.'
            : 'Saat ini layanan COD belum tersedia. Namun untuk kolektor di area Gunung Putri, Bogor, dan Jabodetabek, pengambilan langsung ke studio dapat diatur dengan perjanjian terlebih dahulu melalui WhatsApp.',
        },
      ],
    },
    {
      category: isEn ? 'Artwork Care' : 'Perawatan Karya',
      items: [
        {
          q: isEn
            ? 'How do I care for my calligraphy painting?'
            : 'Bagaimana cara merawat lukisannya?',
          a: isEn
            ? 'Avoid direct sunlight and excessively humid walls. Dust gently using a dry microfiber cloth or soft brush periodically. Never use liquid cleaners. Properly cared for, our pigment inks will remain vibrant for decades.'
            : 'Hindari paparan sinar matahari langsung dan dinding yang terlalu lembap. Bersihkan debu secara berkala menggunakan kain kering lembut atau kuas halus. Jangan menggunakan cairan pembersih kimia. Dengan perawatan yang tepat, tinta pigmen kami tahan puluhan tahun.',
        },
        {
          q: isEn
            ? 'Is it suitable for air-conditioned (AC) rooms?'
            : 'Apakah cocok untuk ruangan ber-AC?',
          a: isEn
            ? 'Yes. The canvas and specialty papers we use remain stable in air-conditioned rooms, provided they are not hung directly in front of the AC airflow vent.'
            : 'Sangat cocok. Kertas dan kanvas yang kami gunakan stabil pada suhu ruangan ber-AC, asalkan tidak digantung persis di depan hembusan langsung aliran udara dingin AC.',
        },
      ],
    },
  ];

  return (
    <section
      id="faq"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white text-stone-800 border-t border-stone-200/70"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
            {isEn ? 'COLLECTOR GUIDE & POLICIES' : 'PANDUAN KOLEKTOR & KEBIJAKAN'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-3">
            {isEn ? 'Frequently Asked Questions' : 'Pertanyaan yang Sering Diajukan (FAQ)'}
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            {isEn
              ? 'Information regarding authenticity, custom orders, 5–10 day production, and shipping protection.'

