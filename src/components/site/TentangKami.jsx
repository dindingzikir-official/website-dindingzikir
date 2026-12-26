import React from 'react';

const LINKS = {
  saatchi: ['https://www.saatchiart', 'com/en-id/msamsudin'].join('.'),
  behanceSeries: ['https://www.behance', 'net/gallery/256186997/The-Sacred-Alchemy-of-Love'].join('.'),
  behanceHampers: ['https://www.behance', 'net/gallery/260312145/The-Sacred-Alchemy-of-Love-Exclusive-Teakwood-Hampers'].join('.'),
  behanceProfile: ['https://www.behance', 'net/msamsudin'].join('.'),
  gumroadSet: ['https://dindingzikir.gumroad', 'com/l/sacred-alchemy-of-love'].join('.'),
  redbubble: ['https://www.redbubble', 'com/people/dindingzikir/shop'].join('.'),
  zazzle: ['https://www.zazzle', 'com/store/dindingzikir'].join('.'),
  kofi: ['https://ko-fi', 'com/dindingzikir'].join('.'),
  spoonflower: ['https://www.spoonflower', 'com/profiles/dindingzikir'].join('.'),
  teespring: ['https://dindingzikir.creator-spring', 'com'].join('.'),
  whatsapp: ['https://wa', 'me/6281315701979'].join('.'),
  instagram: ['https://www.instagram', 'com/dindingzikir'].join('.'),
};

export default function TentangKami({ lang = 'id' }) {
  const isEn = lang === 'en';

  return (
    <section id="tentang-kami" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-stone-800 border-t border-stone-200/70">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
            {isEn ? 'ABOUT THE ARTIST' : 'TENTANGKU • DI BALIK KUAS'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-4">
            {isEn ? 'M. Samsudin — Walls That Calm the Heart' : 'M. Samsudin — Dinding yang Menenangkan Hati'}
          </h2>
          <p className="text-base sm:text-lg text-stone-600 italic font-serif">
            {isEn
              ? 'dindingzikir was born from one simple question: can a wall invite the heart to remember God?'
              : 'dindingzikir lahir dari satu pertanyaan sederhana: bisakah sebuah dinding mengajak hatinya berdzikir?'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/seniman-melukis.jpeg" alt="M. Samsudin melukis di studio dindingzikir" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              Seniman M. Samsudin
            </span>
          </div>
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/suasana -studio.jpeg" alt="Studio dindingzikir Gunung Putri Bogor" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              Studio — Gunung Putri, Bogor
            </span>
          </div>
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/detail-goresan.jpeg" alt="Detail tekstur goresan tangan dindingzikir" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              Detail Tekstur Goresan
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mb-14">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Biography & Artistic Philosophy' : 'Biografi & Filosofi Berkarya'}
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              {isEn
                ? 'Founded by Indonesian contemporary calligraphy artist M. Samsudin in Gunung Putri, Bogor, dindingzikir blends the sacred anatomy of Arabic script, Japanese Shodo brushwork, and Wabi-Sabi philosophy. Every original piece is hand-painted individually without mass printing.'
                : 'Didirikan oleh seniman kaligrafi kontemporer M. Samsudin di Gunung Putri, Bogor, dindingzikir memadukan kemurnian anatomi huruf Arab, energi sapuan kuas Shodo Jepang, dan filosofi Wabi-Sabi. Tanpa cetakan massal—setiap lukisan original dilukis tangan satu per satu.'}
            </p>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base bg-stone-100/80 p-4 rounded-lg border-l-2 border-stone-400">
              {isEn
                ? 'Our Muhasabah Series is hand-painted using repurposed electronic foam sponges on natural-fiber Padang rice wrapping paper—choosing humble materials as a form of self-reflection.'
                : 'Seri Muhasabah kami dilukis menggunakan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami: sengaja memilih bahan bersahaja, karena kesederhanaan itu sendiri adalah muhasabah.'}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Collections & Commissions' : 'Koleksi & Layanan Studio'}
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-stone-600">
              <li><strong className="text-stone-800">Koleksi Dinding Original:</strong> Seri Zikir, Muhasabah, Sufistik (The Sacred Alchemy of Love), Masterpiece, dan Self Mastery.</li>
              <li><strong className="text-stone-800">Hampers Kayu Jati Eksklusif:</strong> Paket lukisan &amp; floating frame dalam box kayu jati solid ukir nama untuk pernikahan &amp; relasi korporat.</li>
              <li><strong className="text-stone-800">Edisi Cetak &amp; Merch Global:</strong> Tersedia untuk kolektor mancanegara melalui galeri dan platform seni internasional.</li>
            </ul>
            <p className="text-xs sm:text-sm text-stone-500 pt-2 border-t border-stone-200">
              ✓ Setiap karya tangan disertai Sertifikat Keaslian bertanda tangan dan kartu doa tulisan tangan.
            </p>
          </div>
        </div>

        <div className="mb-14 p-6 sm:p-8 bg-white rounded-xl border border-stone-200 shadow-sm">
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-amber-800 mb-2">
            KURASI INTERNASIONAL &amp; GALERI GLOBAL
          </p>
          <p className="text-center text-sm text-stone-600 mb-6">
            Karya-karya M. Samsudin (dindingzikir) telah dikurasi dan dipublikasikan di berbagai galeri seni serta platform internasional:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            <a href={LINKS.saatchi} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Saatchi Art ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Galeri Karya Fisik Original</p>
            </a>
            <a href={LINKS.behanceSeries} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Behance (Seri Karya) ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">The Sacred Alchemy of Love</p>
            </a>
            <a href={LINKS.behanceHampers} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Behance (Hampers) ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Exclusive Teakwood Hampers</p>
            </a>
            <a href={LINKS.gumroadSet} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Gumroad ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Digital Print 300 DPI</p>
            </a>
            <a href={LINKS.redbubble} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Redbubble ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Art Prints &amp; Home Decor</p>
            </a>
            <a href={LINKS.zazzle} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Zazzle ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Custom Art &amp; Gifts</p>
            </a>
            <a href={LINKS.kofi} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Ko-fi ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Studio Support &amp; Digital Art</p>
            </a>
            <a href={LINKS.spoonflower} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Spoonflower ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">Textile &amp; Wallpaper Art</p>
            </a>
            <a href={LINKS.teespring} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
