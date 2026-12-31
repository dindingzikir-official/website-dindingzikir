import React, { useState } from 'react';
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

const PLATFORMS = [
  { name: 'Saatchi Art ↗', url: LINKS.saatchi, descId: 'Galeri Karya Original', descEn: 'Original Paintings' },
  { name: 'Behance (Art) ↗', url: LINKS.behanceSeries, descId: 'Sacred Alchemy Series', descEn: 'Sacred Alchemy Series' },
  { name: 'Behance (Box) ↗', url: LINKS.behanceHampers, descId: 'Teakwood Hampers', descEn: 'Teakwood Hampers' },
  { name: 'Gumroad ↗', url: LINKS.gumroadSet, descId: 'Digital Print 300 DPI', descEn: 'Digital Print 300 DPI' },
  { name: 'Redbubble ↗', url: LINKS.redbubble, descId: 'Art Prints & Decor', descEn: 'Art Prints & Decor' },
  { name: 'Zazzle ↗', url: LINKS.zazzle, descId: 'Custom Art & Gifts', descEn: 'Custom Art & Gifts' },
  { name: 'Ko-fi ↗', url: LINKS.kofi, descId: 'Studio & Digital Art', descEn: 'Studio & Digital Art' },
  { name: 'Spoonflower ↗', url: LINKS.spoonflower, descId: 'Textile & Wallpaper', descEn: 'Textile & Wallpaper' },
  { name: 'Teespring ↗', url: LINKS.teespring, descId: 'Apparel & Merch', descEn: 'Apparel & Merch' },
  { name: 'Behance Profile ↗', url: LINKS.behanceProfile, descId: '@msamsudin', descEn: '@msamsudin' },
];

const FREE_TABS = [
  { id: 'all', labelId: 'Semua Lafaz', labelEn: 'All Dhikr' },
  { id: 'subhanallah', labelId: 'Subhanallah', labelEn: 'Subhanallah' },
  { id: 'alhamdulillah', labelId: 'Alhamdulillah', labelEn: 'Alhamdulillah' },
  { id: 'astaghfirullah', labelId: 'Astaghfirullah', labelEn: 'Astaghfirullah' },
  { id: 'tauhid', labelId: 'La Ilaha Illallah', labelEn: 'La Ilaha Illallah' },
];

const FREE_ARTWORKS = [
  {
    key: 'subhanallah-1',
    lafaz: 'subhanallah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian I',
    id: 'Mahasuci Allah — pengingat kesucian ciptaan-Nya',
    en: 'Glory be to Allah — awe in His creation',
    thumb: '/images/gratis/dzikir-subhanallah.jpeg',
    file: '/images/gratis/dzikir-subhanallah.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian1-HighRes.jpeg',
  },
  {
    key: 'subhanallah-2',
    lafaz: 'subhanallah',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian II',
    id: 'Komposisi ruang kosong lega untuk wallpaper & bingkai meja',
    en: 'Spacious negative-space layout for wallpaper & desk frames',
    thumb: '/images/gratis/dzikir-subhanallah-2.jpeg',
    file: '/images/gratis/dzikir-subhanallah-2.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian2-HighRes.jpeg',
  },
  {
    key: 'subhanallah-3',
    lafaz: 'subhanallah',
    variantId: 'Desain 03 • Goresan Klasik Bebas',
    variantEn: 'Design 03 • Free Classical Stroke',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian III',
    id: 'Keseimbangan anatomi huruf Arab dan tinta organik',
    en: 'Balanced Arabic letterforms with organic ink texture',
    thumb: '/images/gratis/dzikir-subhanallah-3.jpeg',
    file: '/images/gratis/dzikir-subhanallah-3.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian3-HighRes.jpeg',
  },
  {
    key: 'alhamdulillah-1',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian I',
    id: 'Segala puji bagi Allah — cahaya syukur di rumah',
    en: 'All praise to Allah — light of gratitude',
    thumb: '/images/gratis/dzikir-alhamdulillah.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian1-HighRes.jpeg',
  },
  {
    key: 'alhamdulillah-2',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian II',
    id: 'Nuansa lembut dan hangat untuk sudut ruang keluarga',
    en: 'Warm, gentle composition for family living spaces',
    thumb: '/images/gratis/dzikir-alhamdulillah-2.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah-2.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian2-HighRes.jpeg',
  },
  {
    key: 'alhamdulillah-3',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 03 • Goresan Vertikal',
    variantEn: 'Design 03 • Vertical Flow',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian III',
    id: 'Proporsi vertikal ideal untuk lockscreen ponsel',
    en: 'Vertical proportion tailored for phone lockscreens',
    thumb: '/images/gratis/dzikir-alhamdulillah-3.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah-3.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian3-HighRes.jpeg',
  },
  {
    key: 'astaghfirullah-1',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian I',
    id: 'Aku memohon ampun — hening membersihkan hati',
    en: 'I seek forgiveness — stillness in the heart',
    thumb: '/images/gratis/dzikir-astagfirullah.jpeg',
    file: '/images/gratis/dzikir-astagfirullah.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian1-HighRes.jpeg',
  },
  {
    key: 'astaghfirullah-2',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 02 • Kontemplasi Hening',
    variantEn: 'Design 02 • Quiet Contemplation',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian II',
    id: 'Goresan ringan yang menenangkan suasana ruang kerja',
    en: 'Light, calming strokes for study and workspace walls',
    thumb: '/images/gratis/dzikir-astagfirullah-2.jpeg',
    file: '/images/gratis/dzikir-astagfirullah-2.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian2-HighRes.jpeg',
  },
  {
    key: 'astaghfirullah-3',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 03 • Tekstur Kertas Alami',
    variantEn: 'Design 03 • Natural Paper Texture',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian III',
    id: 'Karakter serat organik bergaya Wabi-Sabi',
    en: 'Organic fiber character in Wabi-Sabi aesthetics',
    thumb: '/images/gratis/dzikir-astagfirullah-3.jpeg',
    file: '/images/gratis/dzikir-astagfirullah-3.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian3-HighRes.jpeg',
  },
  {
    key: 'tauhid-1',
    lafaz: 'tauhid',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian I',
    id: 'Tiada tuhan selain Allah — muara ketenangan jiwa',
    en: 'No god except Allah — ultimate peace',
    thumb: '/images/gratis/dzikir-tauhid.jpeg',
    file: '/images/gratis/dzikir-tauhid.jpeg',
    dl: 'dindingzikir-LaIlahaIllallah-Varian1-HighRes.jpeg',
  },
  {
    key: 'tauhid-2',
    lafaz: 'tauhid',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian II',
    id: 'Tampilan bersih dan modern untuk cetak bingkai A4/A3',
    en: 'Clean, modern layout for A4/A3 home framing',
    thumb: '/images/gratis/dzikir-tauhid-2.jpeg',
    file: '/images/gratis/dzikir-tauhid-2.jpeg',
    dl: 'dindingzikir-LaIlahaIllallah-Varian2-HighRes.jpeg',
  },
  {
    key: 'tauhid-3',
    lafaz: 'tauhid',
    variantId: 'Desain 03 • Goresan Tegas',
    variantEn: 'Design 03 • Bold Calligraphic',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian III',
    id: 'Kontras tinta pekat sebagai pusat fokus ruangan',
    en: 'Deep ink contrast as a room focal point',
    thumb: '/images/gratis/dzikir-tauhid-3.jpeg',
    file: '/images/gratis/dzikir-tauhid-3.jpeg',
    dl: 'dindingzikir-LaIlahaIllallah-Varian3-HighRes.jpeg',
  },
];
export default function TentangKami() {
  const { lang } = useLang();
  const isEn = lang === 'en';
  const [previewArt, setPreviewArt] = useState(null);
  const [activeFreeTab, setActiveFreeTab] = useState('all');

  const filteredFreeArtworks =
    activeFreeTab === 'all'
      ? FREE_ARTWORKS
      : FREE_ARTWORKS.filter((item) => item.lafaz === activeFreeTab);

  return (
    <section id="tentang-kami" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] text-stone-800 border-t border-stone-200/70">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
            {isEn ? 'ABOUT THE ARTIST' : 'TENTANGKU • DI BALIK KUAS'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-4">
            {isEn ? 'M. Samsudin — Walls That Calm the Heart' : 'M. Samsudin — Dinding yang Menenangkan Hati'}
          </h2>
          <p className="text-base text-stone-600 italic font-serif">
            {isEn
              ? 'dindingzikir was born from one simple question: can a wall invite the heart to remember God?'
              : 'dindingzikir lahir dari satu pertanyaan sederhana: bisakah sebuah dinding mengajak hatinya berdzikir?'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-14 p-6 sm:p-8 bg-white rounded-2xl border border-stone-200 shadow-sm">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 relative">
              <img
                src="/images/studio/myprofile.jpeg"
                alt="M. Samsudin — Contemporary Calligraphy Artist"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-3 left-3 bg-black/65 text-white text-[11px] px-3 py-1 rounded-full">
                M. Samsudin • Bogor, Indonesia
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8B5E3C]">
              {isEn ? 'CURATORIAL BIOGRAPHY' : 'BIOGRAFI KURATORIAL'}
            </p>
            <h3 className="text-2xl sm:text-3xl font-serif text-stone-900 leading-snug">
              {isEn
                ? 'Tracing the Stillness Between Ink, Breath, and Divine Remembrance'
                : 'Menyusuri Hening di Antara Tinta, Napas, dan Dzikir Kalbu'}
            </h3>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {isEn
                ? 'Working from his quiet studio in Gunung Putri, Bogor, M. Samsudin approaches Arabic calligraphy not merely as visual ornament, but as a contemplative discipline—a spiritual alchemy where sacred letterforms surrender into the spontaneous breath of Japanese Shodo and Wabi-Sabi stillness.'
                : 'Berkarya dari studionya yang tenang di Gunung Putri, Bogor, M. Samsudin memaknai kaligrafi Arab bukan sekadar ornamen visual, melainkan laku kontemplasi—sebuah alkimia batin di mana kemurnian huruf hijaiyah melebur ke dalam tarikan napas spontan Shodo Jepang dan keheningan estetika Wabi-Sabi.'}
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {isEn
                ? 'Rooted in classical Arabic literature yet liberated from rigid convention, each stroke begins in inner silence before ink touches paper or canvas. Whether painting with fine brushes or humble electronic foam in the Muhasabah Series, his works stand as visual sanctuaries—inviting the wandering gaze to rest and the heart to return home in remembrance.'
                : 'Berakar pada khazanah sastra Arab klasik namun merdeka dari kekakuan bentuk, setiap goresan dimulai dari keheningan batin sebelum tinta menyentuh bidang kertas maupun kanvas. Baik melalui sapuan kuas maupun spons sederhana pada Seri Muhasabah, karya-karyanya hadir sebagai ruang pulang visual—mengajak mata yang letih beristirahat dan hati kembali berdzikir.'}
            </p>
            <div className="pt-3 border-t border-stone-200 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-500">
              <span>• {isEn ? 'Medium: Ink, Acrylic, Natural Paper & Canvas' : 'Medium: Tinta, Akrilik, Kertas Serat Alami & Kanvas'}</span>
              <span>• {isEn ? 'Curated on Saatchi Art & Behance' : 'Terkurasi di Saatchi Art & Behance'}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/seniman-melukis.jpeg" alt="M. Samsudin" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              {isEn ? 'Artist M. Samsudin' : 'Seniman M. Samsudin'}
            </span>
          </div>
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/suasana -studio.jpeg" alt="Studio Gunung Putri" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              Studio — Gunung Putri, Bogor
            </span>
          </div>
          <div className="aspect-[4/3] bg-stone-200/70 rounded-lg overflow-hidden border border-stone-200 relative">
            <img src="/images/studio/detail-goresan.jpeg" alt="Detail Goresan" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2.5 left-2.5 bg-black/60 text-white text-[11px] px-2.5 py-1 rounded">
              {isEn ? 'Hand-Painted Texture' : 'Detail Tekstur Goresan'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 text-sm sm:text-base text-stone-600 leading-relaxed">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Biography & Philosophy' : 'Biografi & Filosofi Berkarya'}
            </h3>
            <p>
              {isEn
                ? 'Founded by Indonesian artist M. Samsudin in Gunung Putri, Bogor, dindingzikir blends Arabic script, Japanese Shodo brushwork, and Wabi-Sabi philosophy—hand-painted one by one without mass printing.'
                : 'Didirikan oleh seniman kaligrafi kontemporer M. Samsudin di Gunung Putri, Bogor, dindingzikir memadukan anatomi huruf Arab, sapuan kuas Shodo Jepang, dan filosofi Wabi-Sabi—dilukis tangan satu per satu tanpa cetakan massal.'}
            </p>
            <p className="bg-stone-100/80 p-4 rounded-lg border-l-2 border-stone-400">
              {isEn
                ? 'Our Muhasabah Series is painted using repurposed electronic foam sponges on natural Padang rice-wrapping paper.'
                : 'Seri Muhasabah kami dilukis dengan spons bekas elektronik di atas kertas pembungkus nasi Padang berserat alami sebagai laku kesederhanaan.'}
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-900">
              {isEn ? 'Collections & Services' : 'Koleksi & Layanan Studio'}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <strong className="text-stone-800">{isEn ? 'Original Wall Art:' : 'Koleksi Dinding Original:'}</strong>{' '}
                Seri Zikir, Muhasabah, Sufistik (The Sacred Alchemy of Love), Masterpiece &amp; Self Mastery.
              </li>
              <li>
                <strong className="text-stone-800">{isEn ? 'Teakwood Hampers:' : 'Hampers Kayu Jati Eksklusif:'}</strong>{' '}
                Box kayu jati solid ukir nama custom + floating frame untuk pernikahan &amp; korporat.
              </li>
              <li>
                <strong className="text-stone-800">{isEn ? 'Global Platforms:' : 'Galeri & Platform Global:'}</strong>{' '}
                Dikurasi dan tersedia untuk kolektor mancanegara di 10 platform internasional.
              </li>
            </ul>
            <p className="text-xs text-stone-500 pt-2 border-t border-stone-200">
              {isEn
                ? '✓ Signed Certificate of Authenticity & handwritten prayer card included.'
                : '✓ Disertai Sertifikat Keaslian bertanda tangan dan kartu doa tulisan tangan.'}
            </p>
          </div>
        </div>

        <div className="mb-14 p-6 bg-white rounded-xl border border-stone-200 shadow-sm">
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-amber-800 mb-2">
            {isEn ? 'INTERNATIONAL CURATION & GLOBAL PLATFORMS' : 'KURASI INTERNASIONAL & GALERI GLOBAL'}
          </p>
          <p className="text-center text-sm text-stone-600 mb-6">
            {isEn
              ? 'Selected works by M. Samsudin are curated across international galleries & platforms:'
              : 'Karya-karya M. Samsudin (dindingzikir) telah dikurasi dan dipublikasikan di galeri seni internasional:'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PLATFORMS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3.5 rounded-lg border border-stone-200 hover:border-amber-700 transition"
              >
                <p className="font-semibold text-stone-900 text-xs sm:text-sm">{p.name}</p>
                                <p className="text-[11px] text-stone-500 mt-0.5">{isEn ? p.descEn : p.descId}</p>
              </a>
            ))}
          </div>
        </div>

        <div id="proyek-interior" className="mb-14 p-6 sm:p-8 bg-[#1F1D1B] text-[#F8F6F0] rounded-2xl border border-[#8B5E3C]/40 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-block rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase text-amber-300">
                {isEn ? 'FOR INTERIOR DESIGNERS & ARCHITECTS' : 'KEMITRAAN DESAINER INTERIOR & PROYEK'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-white leading-snug">
                {isEn
                  ? 'Bespoke Shodo Calligraphy Commissions for Apartments, Hotels & Executive Spaces'
                  : 'Pemesanan Khusus Proyek Interior: Apartemen, Hotel, Villa & Ruang Kerja'}
              </h3>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {isEn
                  ? 'Collaborate directly with our Gunung Putri studio to curate cohesive hand-painted Japanese Shodo & Wabi-Sabi calligraphy across every room—tailored to your spatial moodboard with Sufistic stillness or Self-Mastery motivational themes.'
                  : 'Berkolaborasi langsung dengan studio Gunung Putri untuk menghadirkan seri lukisan tangan kaligrafi kontemporer bergaya Shodo Jepang & Wabi-Sabi di setiap ruang proyek Anda—disesuaikan ukuran, palet warna, dan konsepnya (Sufistik yang menenangkan maupun Motivasi / Self Mastery).'}
              </p>
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                <span>✓ {isEn ? 'Custom dimensions & color palette matching' : 'Ukuran & palet warna disesuaikan moodboard ruang'}</span>
                <span>✓ {isEn ? 'Free digital room mockup before painting' : 'Gratis simulasi mockup di foto ruangan klien'}</span>
                <span>✓ {isEn ? 'Special trade pricing for multi-room orders' : 'Harga khusus mitra desainer untuk pesanan multi-ruang'}</span>
                <span>✓ {isEn ? 'Signed Certificate of Authenticity per artwork' : 'Sertifikat Keaslian bertanda tangan di setiap karya'}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center bg-stone-900/90 p-5 rounded-xl border border-stone-700/80 space-y-3">
              <p className="text-xs text-amber-200/90 font-medium">
                {isEn ? 'Discuss Your Project Brief:' : 'Konsultasi Konsep & Penawaran Proyek:'}
              </p>
              <p className="text-xs text-stone-400 leading-relaxed">
                {isEn
                  ? 'Share your room dimensions, number of units, and preferred theme (Sufistic / Motivational).'
                  : 'Kirimkan estimasi jumlah ruang, ukuran dinding, dan tema pilihan (Sufistik / Motivasi) langsung ke seniman.'}
              </p>
              <a
                href={`${LINKS.whatsapp}?text=${encodeURIComponent(
                  isEn
                    ? "Assalamu'alaikum dindingzikir, I am an Interior Designer / Project Manager interested in custom Shodo calligraphy commissions for a multi-room project."
                    : "Assalamu'alaikum dindingzikir, saya dari tim Interior Design / Project ingin berkonsultasi mengenai pemesanan khusus (custom) lukisan kaligrafi Shodo untuk proyek ruangan/apartemen."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 px-4 rounded-lg bg-[#8B5E3C] hover:bg-[#734C30] text-white text-xs sm:text-sm font-semibold tracking-wide transition"
              >
                {isEn ? 'Consult Interior Project via WA →' : 'Konsultasi Proyek Interior via WA →'}
              </a>
            </div>
          </div>
        </div>

        <div id="sedekah-karya" className="mb-14 p-6 sm:p-8 bg-stone-100/90 rounded-2xl border border-stone-200">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-800 mb-2">
              {isEn ? 'FREE DZIKIR ART • MULTI-DESIGN EDITION' : 'SEDEKAH KARYA • PILIHAN DESAIN GRATIS'}
            </p>
            <h3 className="text-2xl sm:text-3xl font-serif text-stone-900 mb-3">
              {isEn ? 'Free Calligraphy for Daily Remembrance' : 'Karya Dzikir Gratis Sesuai Selera Ruang Anda'}
            </h3>
            <p className="text-sm text-stone-600">
              {isEn
                ? 'Choose a dhikr phrase below to explore multiple artistic variations. Click any card to preview full size or download for free.'
                : 'Pilih lafaz dzikir di bawah untuk melihat berbagai variasi gaya desainnya. Klik gambar untuk melihat utuh atau unduh gratis untuk wallpaper & cetak pribadi.'}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {FREE_TABS.map((tab) => {
              const isActive = activeFreeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFreeTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition ${
                    isActive
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-700'
                  }`}
                >
                  {isEn ? tab.labelEn : tab.labelId}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFreeArtworks.map((art) => (
              <div key={art.key} className="bg-white rounded-xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div onClick={() => setPreviewArt(art)} className="aspect-square bg-stone-200 overflow-hidden cursor-pointer relative group">
                    <img src={art.thumb} alt={art.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-2.5 left-2.5 bg-white/90 text-stone-800 text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
                      {isEn ? art.variantEn : art.variantId}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-black/65 text-white text-[10px] px-2 py-0.5 rounded">
                      {isEn ? 'Preview' : 'Lihat Utuh'}
                    </span>
                  </div>
                  <div className="p-4">
                    <p dir="rtl" className="font-arabic text-xl text-amber-800 mb-1">{art.ar}</p>
                    <h4 className="font-serif font-bold text-stone-900 text-base">{art.title}</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">{isEn ? art.en : art.id}</p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <a href={art.file} download={art.dl} className="block w-full text-center py-2.5 px-3 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition">
                    {isEn ? '↓ Download Free' : '↓ Unduh Gratis'}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-stone-500 mt-6">
            {isEn ? 'Personal & non-commercial use only.' : 'Gratis untuk penggunaan pribadi & pengingat ibadah di rumah (tidak untuk diperjualbelikan kembali).'}
          </p>
        </div>

        <div className="text-center bg-stone-900 text-stone-100 rounded-xl p-8">
          <p className="text-xl sm:text-2xl font-serif italic mb-3 text-amber-100">
            {isEn ? '"A gift that is prayed over, not merely wrapped."' : '"Hadiah yang didoakan, bukan cuma dibungkus."'}
          </p>
          <p className="text-sm text-stone-300 max-w-2xl mx-auto mb-6">
            {isEn ? 'Every piece leaving our Gunung Putri studio is created to bring stillness to the heart.' : 'Kami ingin setiap karya yang keluar dari studio Gunung Putri ini menenangkan hati setiap kali mata memandangnya.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md font-medium">
              {isEn ? 'Studio WhatsApp (+62 813-1570-1979)' : 'WhatsApp Studio (0813-1570-1979)'}
            </a>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-md">
              Instagram @dindingzikir
            </a>
          </div>
        </div>
      </div>

      {previewArt && (
        <div onClick={() => setPreviewArt(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#FAF8F5] p-5 text-stone-900 shadow-2xl">
                       <button
              type="button"
              onClick={() => setPreviewArt(null)}
              className="float-right flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-xs text-white hover:bg-black"
            >
              ✕
            </button>
            <span className="inline-block rounded-full bg-emerald-800/10 px-3 py-0.5 text-[11px] font-medium text-emerald-900 mb-2">
              {isEn ? previewArt.variantEn : previewArt.variantId}
            </span>
            <p dir="rtl" className="font-arabic text-2xl text-amber-800">
              {previewArt.ar}
            </p>
            <h4 className="font-serif text-xl font-bold">{previewArt.title}</h4>
            <p className="text-xs text-stone-600 mt-1 mb-4">
              {isEn ? previewArt.en : previewArt.id}
            </p>
            <img
              src={previewArt.file}
              alt={previewArt.title}
              className="w-full max-h-[55vh] object-contain rounded-xl border border-stone-200 bg-white mb-4"
            />
            <div className="space-y-2.5">
              <a
                href={previewArt.file}
                download={previewArt.dl}
                className="block w-full text-center py-3 px-4 bg-emerald-800 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition"
              >
                {isEn ? '↓ Download High-Res File (Free)' : '↓ Unduh File Asli Resolusi Tinggi (Gratis)'}
              </a>
              <a
                href={`${LINKS.whatsapp}?text=${encodeURIComponent(
                  isEn
                    ? `Assalamu'alaikum dindingzikir, I downloaded the free "${previewArt.title}" design and would like to inquire about ordering a framed Art Print or original hand-painted version.`
                    : `Assalamu'alaikum dindingzikir, saya baru mengunduh file gratis "${previewArt.title}" dan tertarik memesan versi cetak berbingkai (Art Print) atau lukisan tangan aslinya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-2.5 px-4 border border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#8B5E3C] hover:text-white text-xs font-semibold rounded-xl transition"
              >
                {isEn
                  ? 'Want a Framed Print or Original Painting? Consult via WA →'
                  : 'Ingin Versi Cetak Berbingkai atau Lukisan Asli? Tanya via WA →'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

