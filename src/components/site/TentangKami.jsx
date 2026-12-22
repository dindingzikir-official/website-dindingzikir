import React from 'react';

const LINKS = {
  saatchi: ['https://www.saatchiart', 'com/en-id/msamsudin'].join('.'),
  behanceSeries: ['https://www.behance', 'net/gallery/256186997/The-Sacred-Alchemy-of-Love'].join('.'),
  behanceHampers: ['https://www.behance', 'net/gallery/260312145/The-Sacred-Alchemy-of-Love-Exclusive-Teakwood-Hampers'].join('.'),
  behanceProfile: ['https://www.behance', 'net/msamsudin'].join('.'),
  gumroadSet: ['https://dindingzikir.gumroad', 'com/l/sacred-alchemy-of-love'].join('.'),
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
              {isEn ? 'Hand-Painted, One by One' : 'Dilukis Tangan, Satu per Satu'}
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              {isEn
                ? 'Founded by artist M. Samsudin in Gunung Putri, Bogor, dindingzikir blends Arabic script, Japanese Shodo brushwork, and Wabi-Sabi philosophy. No bulk printing—every piece is hand-painted individually.'
                : 'Didirikan oleh seniman M. Samsudin di Gunung Putri, Bogor, dindingzikir memadukan kelenturan huruf Arab, sapuan kuas Shodo Jepang, dan filosofi Wabi-Sabi. Tanpa cetakan massal—setiap lukisan dilukis tangan satu per satu.'}
            </p>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base bg-stone-100/80 p-4 rounded-lg border-l-2 border-stone-400">
              {isEn
                ? 'Our Muhasabah Series is even painted using repurposed electronic foam sponges on natural-fiber Padang rice wrapping paper—choosing humble materials as a form of self-reflection.'
                : 'Seri Muhasabah kami bahkan dilukis dengan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami: sengaja memilih bahan sederhana, karena kesederhanaan itu sendiri adalah muhasabah.'}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Who Our Works Are For' : 'Untuk Siapa Karya Kami'}
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-stone-600">
              <li><strong className="text-stone-800">Koleksi Dinding:</strong> Seri Zikir, Muhasabah, Sufistik (The Sacred Alchemy of Love), dan Self Mastery.</li>
              <li><strong className="text-stone-800">Hampers Eksklusif:</strong> MAHABBAH, SIDQ, TADHIYAH, WAFA dalam box kayu jati ukir nama untuk pernikahan &amp; relasi bisnis.</li>
              <li><strong className="text-stone-800">Hadiah Spesial:</strong> Karya custom dengan nama dan doa khusus untuk penerimanya.</li>
            </ul>
            <p className="text-xs sm:text-sm text-stone-500 pt-2 border-t border-stone-200">
              ✓ Setiap karya tangan disertai Sertifikat Keaslian bertanda tangan dan kartu doa tulisan tangan.
            </p>
          </div>
        </div>

        <div className="mb-14 p-6 sm:p-8 bg-white rounded-xl border border-stone-200 shadow-sm">
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-amber-800 mb-2">
            KURASI INTERNASIONAL &amp; PLATFORM GLOBAL
          </p>
          <p className="text-center text-sm text-stone-600 mb-6">
            Karya pilihan M. Samsudin juga telah dikurasi dan dipublikasikan di galeri seni rupa internasional:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <a href={LINKS.saatchi} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-stone-400">
              <p className="font-semibold text-stone-900 text-sm">Saatchi Art ↗</p>
              <p className="text-xs text-stone-500">Galeri Karya Fisik Original</p>
            </a>
            <a href={LINKS.behanceSeries} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-stone-400">
              <p className="font-semibold text-stone-900 text-sm">Behance (Seri Karya) ↗</p>
              <p className="text-xs text-stone-500">The Sacred Alchemy of Love</p>
            </a>
            <a href={LINKS.behanceHampers} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-stone-400">
              <p className="font-semibold text-stone-900 text-sm">Behance (Hampers) ↗</p>
              <p className="text-xs text-stone-500">Exclusive Teakwood Hampers</p>
            </a>
            <a href={LINKS.gumroadSet} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-stone-400">
              <p className="font-semibold text-stone-900 text-sm">Gumroad (4-Piece Set) ↗</p>
              <p className="text-xs text-stone-500">The Sacred Alchemy of Love</p>
            </a>
          </div>
          <p className="text-center text-xs text-stone-500 pt-3 border-t border-stone-100">
            Tersedia juga di: Redbubble · Zazzle · Ko-fi · Spoonflower · Teespring · <a href={LINKS.behanceProfile} target="_blank" rel="noopener noreferrer" className="underline">Behance (@msamsudin)</a>
          </p>
        </div>

        <div className="text-center bg-stone-900 text-stone-100 rounded-xl p-8">
          <p className="text-xl sm:text-2xl font-serif italic mb-3 text-amber-100">
            "Hadiah yang didoakan, bukan cuma dibungkus."
          </p>
          <p className="text-sm text-stone-300 max-w-2xl mx-auto mb-6">
            Kami ingin setiap karya yang keluar dari studio Gunung Putri ini bukan sekadar menghiasi dinding — tapi menenangkan hati setiap kali mata memandangnya.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md font-medium">
              WhatsApp Studio (0813-1570-1979)
            </a>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-md">
              Instagram @dindingzikir
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
