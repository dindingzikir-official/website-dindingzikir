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
          q: isEn ? 'Are the paintings truly hand-painted?' : 'Apakah lukisannya benar-benar dilukis tangan?',
          a: isEn
            ? 'Yes. Every artwork is painted one by one directly by the artist. Subtle organic variations between pieces are the essence of our Wabi-Sabi philosophy.'
            : 'Ya. Setiap karya dilukis satu per satu oleh tangan seniman. Perbedaan organik yang halus antar karya adalah esensi filosofi Wabi-Sabi kami.',
        },
        {
          q: isEn ? 'Difference between Original Painting, Art Print, and Digital File?' : 'Apa perbedaan Lukisan Asli, Art Print, dan Digital File?',
          a: isEn
            ? 'Original Painting: Hand-painted one-of-a-kind with signed Certificate of Authenticity. Art Print: High-res pigment ink print on thick matte paper with print certificate. Digital File: 300 DPI print-ready file for personal use.'
            : 'Lukisan Asli: Dilukis tangan langsung di kanvas/kertas, satu-satunya, termasuk Sertifikat Keaslian bertanda tangan. Art Print: Cetakan tinta pigmen resolusi tinggi di kertas matte tebal dengan sertifikat cetak. Digital File: File siap cetak 300 DPI untuk dicetak mandiri (lisensi pribadi).',
        },
      ],
    },
    {
      category: isEn ? 'Ordering & Production' : 'Pemesanan & Waktu Pengerjaan',
      items: [
        {
          q: isEn ? 'How do I place an order?' : 'Bagaimana cara memesan?',
          a: isEn
            ? 'Select your preferred artwork and size in the gallery, then click Order to connect directly to our WhatsApp for order confirmation or custom consultation.'
            : 'Pilih karya dan ukuran di galeri, lalu tekan tombol Pesan untuk terhubung langsung ke WhatsApp resmi kami guna menyusun pesanan atau konsultasi custom.',
        },
        {
          q: isEn ? 'Can I request a custom name or specific prayer?' : 'Bisa custom nama atau kalimat zikir/doa tertentu?',
          a: isEn
            ? 'Yes. Custom names and inscriptions are available for Teakwood Hampers and Special Custom orders with free consultation via WhatsApp.'
            : 'Bisa. Custom nama dan tulisan tersedia untuk paket Hampers Kayu Jati maupun kategori Custom Spesial dengan konsultasi gratis lewat WhatsApp.',
        },
        {
          q: isEn ? 'How long does production take?' : 'Berapa lama waktu pengerjaan?',
          a: isEn
            ? 'Production and careful finishing take approximately 5–10 working days, as each piece and custom engraved teak box is crafted specifically for your order.'
            : 'Estimasi waktu pengerjaan adalah 5–10 hari kerja, karena setiap karya dilukis tangan dan dipersiapkan khusus sesuai pesanan Anda (termasuk pengukiran nama pada box kayu jati hampers).',
        },
        {
          q: isEn ? 'What payment methods are accepted?' : 'Metode pembayaran apa saja yang diterima?',
          a: isEn
            ? 'We accept Bank Transfer, E-Wallets (OVO, GoPay, DANA, ShopeePay), and QRIS. Official invoicing is available for corporate orders.'
            : 'Kami menerima Transfer Bank, E-Wallet (OVO, GoPay, DANA, ShopeePay), serta QRIS. Tersedia invoice resmi untuk pesanan korporat.',
        },
      ],
    },
    {
      category: isEn ? 'Shipping, Guarantee & Care' : 'Pengiriman, Garansi & Perawatan',
      items: [
        {
          q: isEn ? 'Do you ship across Indonesia & what if damaged?' : 'Kirim ke seluruh Indonesia & bagaimana jika rusak saat kirim?',
          a: isEn
            ? 'Yes, we ship nationwide with multi-layer protective packing. If damaged upon arrival, report within 2×24 hours with unboxing video/photo for a free replacement.'
            : 'Ya, kami mengirim ke seluruh Indonesia dengan packing pelindung berlapis. Jika sampai dalam kondisi rusak, laporkan maksimal 2×24 jam dengan foto/video unboxing — kami ganti karya baru tanpa biaya tambahan.',
        },
        {
          q: isEn ? 'Is studio pickup available?' : 'Apakah bisa ambil langsung ke studio?',
          a: isEn
            ? 'COD is unavailable, but collectors in Gunung Putri, Bogor, and Jabodetabek can arrange direct studio pickup by appointment via WhatsApp.'
            : 'Saat ini COD belum tersedia, namun kolektor di area Gunung Putri, Bogor, dan Jabodetabek dapat mengatur pengambilan langsung ke studio dengan perjanjian lewat WhatsApp.',
        },
        {
          q: isEn ? 'How do I care for the artwork?' : 'Bagaimana cara merawat lukisannya?',
          a: isEn
            ? 'Avoid direct sunlight and damp walls. Dust gently with a dry cloth or soft brush without liquids. Suitable for AC rooms if not placed directly in front of the AC vent.'
            : 'Hindari sinar matahari langsung dan dinding lembap. Bersihkan debu dengan kain kering lembut atau kuas halus tanpa cairan. Cocok untuk ruangan ber-AC asalkan tidak persis di depan hembusan udara AC.',
        },
      ],
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white text-stone-800 border-t border-stone-200/70">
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
              ? 'Information regarding authenticity, 5–10 day custom production, and shipping protection.'
              : 'Informasi seputar keaslian karya tangan, estimasi 5–10 hari kerja, dan jaminan pengiriman.'}
          </p>
        </div>

        <div className="space-y-8">
          {categories.map((cat, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500 mb-3 px-1">
                {cat.category}
              </h3>
              <div className="divide-y divide-stone-200 border border-stone-200 rounded-lg overflow-hidden">
                {cat.items.map((item, itemIdx) => {
                  const key = `${catIdx}-${itemIdx}`;
                  const isOpen = openIndex === key;

                  return (
                    <div key={key} className="bg-stone-50/40">
                      <button
                        type="button"
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between text-left px-5 py-4 hover:bg-stone-100/70 transition-colors"
                      >
                        <span className="font-medium text-stone-900 text-sm sm:text-base pr-4">
                          {item.q}
                        </span>
                        <span className="text-stone-500 text-lg shrink-0">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-sm text-stone-600 leading-relaxed bg-white border-t border-stone-100">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
