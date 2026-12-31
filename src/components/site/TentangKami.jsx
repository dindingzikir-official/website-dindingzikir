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
    id: 'subhanallah-1',
    lafaz: 'subhanallah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian I',
    descId: 'Sapuan kuas Shodo kontemporer untuk ruang tenang',
    descEn: 'Contemporary Shodo brushwork for serene spaces',
    thumb: '/images/gratis/dzikir-subhanallah.jpeg',
    file: '/images/gratis/dzikir-subhanallah.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian1-HighRes.jpeg',
  },
  {
    id: 'subhanallah-2',
    lafaz: 'subhanallah',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian II',
    descId: 'Komposisi ruang kosong lega untuk wallpaper & bingkai meja',
    descEn: 'Spacious negative-space layout for wallpaper & desk frames',
    thumb: '/images/gratis/dzikir-subhanallah-2.jpeg',
    file: '/images/gratis/dzikir-subhanallah-2.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian2-HighRes.jpeg',
  },
  {
    id: 'subhanallah-3',
    lafaz: 'subhanallah',
    variantId: 'Desain 03 • Goresan Klasik Bebas',
    variantEn: 'Design 03 • Free Classical Stroke',
    ar: 'سُبْحَانَ ٱللَّٰهِ',
    title: 'Subhanallah — Varian III',
    descId: 'Keseimbangan anatomi huruf Arab dan tinta organik',
    descEn: 'Balanced Arabic letterforms with organic ink texture',
    thumb: '/images/gratis/dzikir-subhanallah-3.jpeg',
    file: '/images/gratis/dzikir-subhanallah-3.jpeg',
    dl: 'dindingzikir-Subhanallah-Varian3-HighRes.jpeg',
  },
  {
    id: 'alhamdulillah-1',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian I',
    descId: 'Cahaya syukur dalam tarikan tinta hitam tegas',
    descEn: 'Light of gratitude in bold black ink strokes',
    thumb: '/images/gratis/dzikir-alhamdulillah.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian1-HighRes.jpeg',
  },
  {
    id: 'alhamdulillah-2',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian II',
    descId: 'Nuansa lembut dan hangat untuk sudut ruang keluarga',
    descEn: 'Warm, gentle composition for family living spaces',
    thumb: '/images/gratis/dzikir-alhamdulillah-2.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah-2.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian2-HighRes.jpeg',
  },
  {
    id: 'alhamdulillah-3',
    lafaz: 'alhamdulillah',
    variantId: 'Desain 03 • Goresan Vertikal',
    variantEn: 'Design 03 • Vertical Flow',
    ar: 'ٱلْحَمْدُ لِلَّٰهِ',
    title: 'Alhamdulillah — Varian III',
    descId: 'Proporsi vertikal ideal untuk lockscreen ponsel',
    descEn: 'Vertical proportion tailored for phone lockscreens',
    thumb: '/images/gratis/dzikir-alhamdulillah-3.jpeg',
    file: '/images/gratis/dzikir-alhamdulillah-3.jpeg',
    dl: 'dindingzikir-Alhamdulillah-Varian3-HighRes.jpeg',
  },
  {
    id: 'astaghfirullah-1',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian I',
    descId: 'Hening membersihkan hati dalam sapuan spontan',
    descEn: 'Stillness in the heart through spontaneous brushwork',
    thumb: '/images/gratis/dzikir-astagfirullah.jpeg',
    file: '/images/gratis/dzikir-astagfirullah.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian1-HighRes.jpeg',
  },
  {
    id: 'astaghfirullah-2',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 02 • Kontemplasi Hening',
    variantEn: 'Design 02 • Quiet Contemplation',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian II',
    descId: 'Goresan ringan yang menenangkan suasana ruang kerja',
    descEn: 'Light, calming strokes for study and workspace walls',
    thumb: '/images/gratis/dzikir-astagfirullah-2.jpeg',
    file: '/images/gratis/dzikir-astagfirullah-2.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian2-HighRes.jpeg',
  },
  {
    id: 'astaghfirullah-3',
    lafaz: 'astaghfirullah',
    variantId: 'Desain 03 • Tekstur Kertas Alami',
    variantEn: 'Design 03 • Natural Paper Texture',
    ar: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    title: 'Astaghfirullah — Varian III',
    descId: 'Karakter serat organik bergaya Wabi-Sabi',
    descEn: 'Organic fiber character in Wabi-Sabi aesthetics',
    thumb: '/images/gratis/dzikir-astagfirullah-3.jpeg',
    file: '/images/gratis/dzikir-astagfirullah-3.jpeg',
    dl: 'dindingzikir-Astaghfirullah-Varian3-HighRes.jpeg',
  },
  {
    id: 'tauhid-1',
    lafaz: 'tauhid',
    variantId: 'Desain 01 • Shodo Ekspresif',
    variantEn: 'Design 01 • Expressive Shodo',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian I',
    descId: 'Muara ketenangan jiwa dalam satu tarikan napas kuas',
    descEn: 'Sanctuary of ultimate peace in a single breath of ink',
    thumb: '/images/gratis/dzikir-tauhid.jpeg',
    file: '/images/gratis/dzikir-tauhid.jpeg',
    dl: 'dindingzikir-LaIlahaIllallah-Varian1-HighRes.jpeg',
  },
  {
    id: 'tauhid-2',
    lafaz: 'tauhid',
    variantId: 'Desain 02 • Wabi-Sabi Minimalis',
    variantEn: 'Design 02 • Wabi-Sabi Minimalist',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian II',
    descId: 'Tampilan bersih dan modern untuk cetak bingkai A4/A3',
    descEn: 'Clean, modern layout for A4/A3 home framing',
    thumb: '/images/gratis/dzikir-tauhid-2.jpeg',
    file: '/images/gratis/dzikir-tauhid-2.jpeg',
    dl: 'dindingzikir-LaIlahaIllallah-Varian2-HighRes.jpeg',
  },
  {
    id: 'tauhid-3',
    lafaz: 'tauhid',
    variantId: 'Desain 03 • Goresan Tegas',
    variantEn: 'Design 03 • Bold Calligraphic',
    ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    title: 'La Ilaha Illallah — Varian III',
    descId: 'Kontras tinta pekat sebagai pusat fokus ruangan',
    descEn: 'Deep ink contrast as a room focal point',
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
