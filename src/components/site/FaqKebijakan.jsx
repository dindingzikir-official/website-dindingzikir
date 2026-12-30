import React, { useState } from 'react';
import { useLang } from '@/context/LanguageContext';

const FAQ_DATA = [
  {
    catId: 'UMUM & KEASLIAN KARYA',
    catEn: 'GENERAL & ARTWORK AUTHENTICITY',
    items: [
      {
        qId: 'Apa itu dindingzikir?',
        qEn: 'What is dindingzikir?',
        aId: 'dindingzikir adalah studio seni kaligrafi kontemporer yang didirikan oleh M. Samsudin di Gunung Putri, Bogor. Kami memadukan kelenturan huruf Arab dengan sapuan kuas Shodo Jepang dan filosofi Wabi-Sabi. Setiap karya dilukis tangan satu per satu, bukan cetakan massal.',
        aEn: 'dindingzikir is a contemporary calligraphy art studio founded by M. Samsudin in Gunung Putri, Bogor, Indonesia. We blend the fluidity of Arabic script with Japanese Shodo brushwork and Wabi-Sabi philosophy. Every original piece is hand-painted individually, never mass-printed.',
      },
      {
        qId: 'Apakah lukisannya benar-benar dilukis tangan?',
        qEn: 'Are the paintings genuinely hand-painted?',
        aId: 'Ya, 100% dilukis tangan langsung oleh seniman M. Samsudin. Khusus Seri Muhasabah bahkan dilukis menggunakan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami. Setiap karya original disertai Sertifikat Keaslian bertanda tangan dan kartu doa tulisan tangan.',
        aEn: 'Yes, 100% hand-painted directly by artist M. Samsudin. Our Muhasabah Series is even painted using repurposed electronic foam sponges on natural-fiber Padang rice wrapping paper. Every original artwork includes a signed Certificate of Authenticity and a handwritten prayer card.',
      },
      {
        qId: 'Apa perbedaan Lukisan Asli, Art Print, dan Digital File?',
        qEn: 'What is the difference between Original Painting, Art Print, and Digital File?',
        aId: 'Lukisan Asli adalah karya tangan tunggal di atas kertas/kanvas lengkap dengan sertifikat bertanda tangan. Art Print adalah cetakan resolusi tinggi di atas kertas arsip bertekstur. Digital File (300 DPI) adalah file siap cetak mandiri untuk kolektor internasional melalui Gumroad.',
        aEn: 'An Original Painting is a one-of-a-kind hand-painted work on paper or canvas accompanied by a signed certificate. An Art Print is a high-resolution print on textured archival paper. Digital Files (300 DPI) are self-print digital editions available globally via Gumroad.',
      },
    ],
  },
  {
    catId: 'PEMESANAN & WAKTU PENGERJAAN',
    catEn: 'ORDERING & PRODUCTION LEAD TIME',
    items: [
      {
        qId: 'Bagaimana cara memesan?',
        qEn: 'How do I place an order?',
        aId: 'Pilih seri karya atau paket hampers di katalog, klik tombol "Pesan via WhatsApp" (0813-1570-1979) untuk konsultasi ukuran, bingkai, serta ukir nama custom pada box kayu jati sebelum melakukan pembayaran.',
        aEn: 'Select your preferred artwork series or hamper package from the catalog and click "Order via WhatsApp" (+62 813-1570-1979) to consult on dimensions, framing, and custom name engraving on the teak wood box prior to payment.',
      },
      {
        qId: 'Berapa lama waktu pengerjaan lukisan & hampers custom?',
        qEn: 'How long does production take for custom paintings & hampers?',
        aId: 'Estimasi pengerjaan karya tangan serta pengukiran nama pada box kayu jati adalah 5 hingga 10 hari kerja setelah konfirmasi pesanan dan DP diterima.',
        aEn: 'Hand-painting and custom name engraving on the teak wood box typically take 5 to 10 business days after order confirmation and deposit.',
      },
    ],
  },
  {
    catId: 'PENGIRIMAN, GARANSI & KEBIJAKAN',
    catEn: 'SHIPPING, WARRANTY & POLICIES',
    items: [
      {
        qId: 'Bagaimana keamanan pengiriman ke luar kota atau luar negeri?',
        qEn: 'How are artworks packaged for domestic or international shipping?',
        aId: 'Setiap lukisan berbingkai dan Hampers Kayu Jati dikemas berlapis menggunakan pelindung sudut, bubble wrap tebal, dan peti/kotak pelindung khusus agar aman tiba di tujuan seluruh Indonesia maupun mancanegara.',
        aEn: 'Every framed piece and Teakwood Hamper is multi-layered with corner protectors, heavy-duty cushioning, and reinforced protective boxing to ensure safe arrival across Indonesia and worldwide.',
      },
      {
        qId: 'Apakah ada garansi jika barang rusak saat pengiriman?',
        qEn: 'Is there a warranty if the artwork arrives damaged?',
        aId: 'Ya. Kami memberikan garansi penggantian atau perbaikan apabila terjadi kerusakan selama pengiriman, dengan syarat menyertakan video unboxing lengkap tanpa jeda sejak paket masih tersegel.',
        aEn: 'Yes. We provide a replacement or repair guarantee in the event of transit damage, provided a continuous, unedited unboxing video is recorded from the sealed package.',
      },
    ],
  },
];
export default function FaqKebijakan() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [openKey, setOpenKey] = useState('0-0');

  const toggle = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F6F0] text-stone-800 border-t border-stone-200/70">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
            {isEn ? 'COLLECTOR GUIDE & POLICIES' : 'PANDUAN KOLEKTOR & KEBIJAKAN'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-3">
            {isEn ? 'Frequently Asked Questions (FAQ)' : 'Pertanyaan yang Sering Diajukan (FAQ)'}
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            {isEn
              ? 'Information regarding hand-painted authenticity, 5–10 business days lead time, and shipping protection.'
              : 'Informasi seputar keaslian karya tangan, estimasi 5–10 hari kerja, dan jaminan pengiriman.'}
          </p>
        </div>

        <div className="space-y-10">
          {FAQ_DATA.map((group, gIdx) => (
            <div key={gIdx}>
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8B5E3C] mb-3">
                {isEn ? group.catEn : group.catId}
              </h3>
              <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl bg-white overflow-hidden">
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={key} className="p-5">
                      <button
                        type="button"
                        onClick={() => toggle(key)}
                        className="flex w-full items-center justify-between text-left gap-4"
                      >
                        <span className="font-semibold text-stone-900 text-sm sm:text-base">
                          {isEn ? item.qEn : item.qId}
                        </span>
                        <span className="text-lg font-medium text-stone-500 shrink-0">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                          {isEn ? item.aEn : item.aId}
                        </p>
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
