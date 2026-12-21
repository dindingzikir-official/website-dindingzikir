import React from 'react';

export default function TentangKami({ lang = 'id' }) {
  const isEn = lang === 'en';

  const internationalLinks = [
    {
      platform: 'Saatchi Art',
      role: isEn ? 'Original Fine Art Gallery' : 'Galeri Karya Fisik Original',
      title: 'WUSHL — The Divine Yearning',
      url: 'https://saatchiart.com',
    },
    {
      platform: 'Behance',
      role: isEn ? 'Curatorial Exhibition' : 'Presentasi Kuratorial',
      title: 'The Sacred Alchemy of Love',
      url: 'https://behance.net',
    },
    {
      platform: 'Gumroad',
      role: isEn ? 'Fine Art Printable Edition' : 'Edisi Cetak Resolusi Tinggi',
      title: 'The Subliminal Remembrance',
      url: 'https://gumroad.com',
    },
  ];

  return (
    <section id="tentang-kami" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-stone-800 border-t border-stone-200/70">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
            {isEn ? 'BEHIND THE BRUSH' : 'DI BALIK KUAS'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-4">
            {isEn ? 'Walls That Calm the Heart' : 'Dinding yang Menenangkan Hati'}
          </h2>
          <p className="text-base sm:text-lg text-stone-600 italic font-serif">
            {isEn
              ? 'dindingzikir was born from one simple question: can a wall invite the heart to remember God?'
              : 'dindingzikir lahir dari satu pertanyaan sederhana: bisakah sebuah dinding mengajak hatinya berdzikir?'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative group">
            <img
              src="/images/studio/seniman-melukis.jpeg"
              alt="M. Samsudin melukis kaligrafi Shodo di studio dindingzikir"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              {isEn ? 'Artist M. Samsudin at Work' : 'Seniman M. Samsudin Berkarya'}
            </span>
          </div>

          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative group">
            <img
              src="/images/studio/suasana -studio.jpeg"
              alt="Studio seni kaligrafi dindingzikir di Gunung Putri Bogor"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              Studio — Gunung Putri, Bogor
            </span>
          </div>

          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative group">
            <img
              src="/images/studio/detail-goresan.jpeg"
              alt="Detail tekstur sapuan kuas dan serat kertas karya dindingzikir"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              {isEn ? 'Hand-Painted Texture Detail' : 'Detail Tekstur Goresan Tangan'}
            </span>
          </div>
        </div>

        <div className="mb-14">
          <p className="text-stone-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
            {isEn
              ? 'Founded by artist M. Samsudin in Gunung Putri, Bogor, Indonesia, dindingzikir is a contemporary calligraphy art studio blending three traditions into one visual language:'
              : 'Didirikan oleh seniman M. Samsudin di Gunung Putri, Bogor, Indonesia, dindingzikir adalah studio seni kaligrafi kontemporer yang meramu tiga tradisi menjadi satu bahasa visual:'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg border border-stone-200/80 shadow-sm">
              <h3 className="font-serif text-lg text-stone-900 mb-2">{isEn ? 'Arabic Script' : 'Huruf Arab'}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {isEn ? 'A sacred heritage carrying prayers, remembrance, and timeless meaning.' : 'Warisan yang membawa makna doa, keteduhan, dan zikir.'}
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg border border-stone-200/80 shadow-sm">
              <h3 className="font-serif text-lg text-stone-900 mb-2">{isEn ? 'Japanese Shodo' : 'Shodo Jepang'}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {isEn ? 'The art of brushwork demanding full presence: one breath, one stroke, without correction.' : 'Seni sapuan kuas yang menuntut kehadiran penuh: satu tarikan, tanpa koreksi.'}
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg border border-stone-200/80 shadow-sm">
              <h3 className="font-serif text-lg text-stone-900 mb-2">{isEn ? 'Wabi-Sabi Philosophy' : 'Filosofi Wabi-Sabi'}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {isEn ? 'Finding beauty in imperfection: honest textures and breathing empty space.' : 'Keindahan pada ketidaksempurnaan: goresan yang jujur dan ruang kosong yang bernapas.'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mb-14">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Hand-Painted, One by One' : 'Dilukis Tangan, Satu per Satu'}
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              {isEn
                ? 'In an era of mass production, we choose the slow path. No bulk printing, no factory duplication. Every painting is hand-crafted one by one—because remembrance (dhikr) is never done just once.'
                : 'Di zaman yang serba cepat, kami memilih jalan yang lambat. Tidak ada cetakan massal, tidak ada duplikasi pabrik. Setiap lukisan dilukis tangan satu per satu — karena dzikir pun tidak dilakukan sekali saja.'}
            </p>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base bg-stone-100/80 p-4 rounded-lg border-l-2 border-stone-400">
              {isEn
                ? 'Our Muhasabah Series is even painted using repurposed electronic foam sponges on natural-fiber Padang rice wrapping paper—deliberately choosing humble materials, because simplicity itself is a form of self-reflection.'
                : 'Seri Muhasabah kami bahkan dilukis dengan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami: sengaja memilih bahan sederhana, karena kesederhanaan itu sendiri adalah muhasabah.'}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Who Our Works Are For' : 'Untuk Siapa Karya Kami'}
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-stone-600">
              <li className="leading-relaxed">
                <strong className="text-stone-800">{isEn ? 'Wall Collections:' : 'Koleksi Dinding:'}</strong>{' '}
                {isEn
                  ? 'Dzikir, Muhasabah, Sufistic (The Sacred Alchemy of Love), and Self Mastery series for your workspace, living room, and sanctuary.'
                  : 'Seri Zikir, Muhasabah, Sufistik (The Sacred Alchemy of Love), dan Self Mastery untuk ruang kerja, ruang tamu, dan kamar Anda.'}
              </li>
              <li className="leading-relaxed">
                <strong className="text-stone-800">{isEn ? 'Exclusive Hampers:' : 'Hampers Eksklusif:'}</strong>{' '}
                {isEn
                  ? 'MAHABBAH, SIDQ, TADHIYAH, WAFA: curated gift sets in custom-engraved teak wood boxes for weddings, Ramadan, and corporate relations.'
                  : 'MAHABBAH, SIDQ, TADHIYAH, WAFA: paket hadiah dalam box kayu jati ukir nama untuk pernikahan, Ramadan, ulang tahun, dan relasi bisnis.'}
              </li>
              <li className="leading-relaxed">
                <strong className="text-stone-800">{isEn ? 'Bespoke Gifts:' : 'Hadiah untuk Orang Spesial:'}</strong>{' '}
                {isEn
                  ? 'Custom calligraphy works inscribed with personal names and tailored prayers.'
                  : 'Karya custom dengan nama dan doa yang ditulis khusus untuk penerimanya.'}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-stone-500 pt-2 border-t border-stone-200">
              {isEn
                ? '✓ Every hand-painted piece includes a signed Certificate of Authenticity and a handwritten prayer card.'
                : '✓ Setiap karya tangan kami sertakan Sertifikat Keaslian bertanda tangan seniman dan kartu doa tulisan tangan.'}
            </p>
          </div>
        </div>

        <div className="mb-14 p-6 sm:p-8 bg-white rounded-xl border border-stone-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-800 mb-2">
