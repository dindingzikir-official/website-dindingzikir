import React from 'react';
import { useLang } from '@/context/LanguageContext';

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

const FREE_ARTWORKS = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah',
    meaningId: 'Mahasuci Allah — pengingat ketakjuban & kesucian ciptaan-Nya',
    meaningEn: 'Glory be to Allah — a visual cue of awe in His flawless creation',
    file: '/images/dzikir/mockup-dzikir-subhanallah.jpg',
    filename: 'dindingzikir-Subhanallah-Free.jpg',
  },
  {
    id: 'alhamdulillah',
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah',
    meaningId: 'Segala puji bagi Allah — cahaya syukur di setiap ruang rumah',
    meaningEn: 'All praise belongs to Allah — light of gratitude in every space',
    file: '/images/dzikir/mockup-dzikir-alhamdulillah.jpg',
    filename: 'dindingzikir-Alhamdulillah-Free.jpg',
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah',
    meaningId: 'Aku memohon ampun kepada Allah — hening membersihkan hati',
    meaningEn: 'I seek forgiveness from Allah — stillness in cleansing the heart',
    file: '/images/dzikir/mockup-dzikir-astagfirullah-in themorning.jpeg',
    filename: 'dindingzikir-Astaghfirullah-Free.jpeg',
  },
  {
    id: 'lailahaillallah',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah',
    meaningId: 'Tiada tuhan selain Allah — muara segala ketenangan jiwa',
    meaningEn: 'There is no god worthy of worship except Allah — ultimate sanctuary of peace',
    file: '/images/dzikir/mockup-dzikir-lhailahailallah.jpeg',
    filename: 'dindingzikir-LaIlahaIllallah-Free.jpeg',
  },
];

export default function TentangKami() {
  const { lang } = useLang();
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
              {isEn ? 'Artist M. Samsudin' : 'Seniman M. Samsudin'}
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
              {isEn ? 'Hand-Painted Brush Texture' : 'Detail Tekstur Goresan'}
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
              {isEn ? 'Collections & Studio Services' : 'Koleksi & Layanan Studio'}
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-stone-600">
              <li>
                <strong className="text-stone-800">{isEn ? 'Original Wall Art:' : 'Koleksi Dinding Original:'}</strong>{' '}
                {isEn
                  ? 'Zikir, Muhasabah, Sufistic (The Sacred Alchemy of Love), Masterpiece, and Self Mastery Series.'
                  : 'Seri Zikir, Muhasabah, Sufistik (The Sacred Alchemy of Love), Masterpiece, dan Self Mastery.'}
              </li>
              <li>
                <strong className="text-stone-800">{isEn ? 'Exclusive Teakwood Hampers:' : 'Hampers Kayu Jati Eksklusif:'}</strong>{' '}
                {isEn
                  ? 'Hand-painted artworks in floating frames housed inside custom name-engraved teak wood boxes.'
                  : 'Paket lukisan & floating frame dalam box kayu jati solid ukir nama untuk pernikahan & relasi korporat.'}
              </li>
              <li>
                <strong className="text-stone-800">{isEn ? 'Global Art Platforms:' : 'Galeri & Platform Global:'}</strong>{' '}
                {isEn
                  ? 'Curated and collected worldwide through international art marketplaces.'
                  : 'Tersedia untuk kolektor mancanegara melalui galeri dan platform seni internasional.'}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-stone-500 pt-2 border-t border-stone-200">
              {isEn
                ? '✓ Every hand-painted work includes a signed Certificate of Authenticity and handwritten prayer card.'
                : '✓ Setiap karya tangan disertai Sertifikat Keaslian bertanda tangan dan kartu doa tulisan tangan.'}
            </p>
          </div>
        </div>

        <div className="mb-16 p-6 sm:p-8 bg-white rounded-xl border border-stone-200 shadow-sm">
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-amber-800 mb-2">
            {isEn ? 'INTERNATIONAL CURATION & GLOBAL PLATFORMS' : 'KURASI INTERNASIONAL & GALERI GLOBAL'}
          </p>
          <p className="text-center text-sm text-stone-600 mb-6">
            {isEn
              ? 'Selected works by M. Samsudin (dindingzikir) are curated and available across international art galleries & platforms:'
              : 'Karya-karya M. Samsudin (dindingzikir) telah dikurasi dan dipublikasikan di berbagai galeri seni serta platform internasional:'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <a href={LINKS.saatchi} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border border-stone-200 hover:border-amber-700 transition">
              <p className="font-semibold text-stone-900 text-sm">Saatchi Art ↗</p>
              <p className="text-xs text-stone-500 mt-0.5">{isEn ? 'Original Paintings' : 'Galeri Karya Original'}</p>
            </a>
