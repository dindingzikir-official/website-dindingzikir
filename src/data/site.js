export const WA_NUMBER = "6281315701979";
export const WA_DISPLAY = "+62 813-1570-1979";

export const waLink = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_GENERAL = waLink(
    "Assalamu'alaikum dindingzikir, saya ingin bertanya tentang karya dinding zikir."
);

export const scrollToId = (id) => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(id, { offset: -76, duration: 1.4 });
    else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
};

export const formatRupiah = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

export const SIZES = [
    { id: "30x40", label: "30 × 40 cm", mult: 1 },
    { id: "50x70", label: "50 × 70 cm", mult: 1.55 },
    { id: "60x90", label: "60 × 90 cm", mult: 2.2 },
    { id: "custom", label: "Custom", mult: null },
];
export const HAMPERS_SIZES = [
  { id: "20x20", label: "20 x 20 cm", mult: 1 },
];
export const FRAMES = [
    { id: "hitam", label: "Bingkai Hitam Slim" },
    { id: "kayu", label: "Kayu Natural" },
    { id: "tanpa", label: "Tanpa Bingkai" },
];

export const ZIKR = [
    { ar: "سُبْحَانَ ٱللَّٰهِ", latin: "Subhanallah", meaning: "Mahasuci Allah" },
    { ar: "ٱلْحَمْدُ لِلَّٰهِ", latin: "Alhamdulillah", meaning: "Segala puji bagi Allah" },
    { ar: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", latin: "La Ilaha Illallah", meaning: "Tiada tuhan selain Allah" },
    { ar: "ٱللَّٰهُ أَكْبَرُ", latin: "Allahu Akbar", meaning: "Allah Maha Besar" },
    { ar: "أَسْتَغْفِرُ ٱللَّٰهَ", latin: "Astaghfirullah", meaning: "Aku memohon ampun" },
];

export const TRIPTYCH = ["سُبْحَانَ ٱللَّٰهِ", "ٱلْحَمْدُ لِلَّٰهِ", "ٱللَّٰهُ أَكْبَرُ"];

export const PRODUCTS = [
  {
    id: "custom-boss",
    series: "Custom Spesial",
    series_en: "Special Custom",
    tag: "BISA CUSTOM NAMA - KHUSUS",
    tag_en: "CUSTOMIZABLE NAME - EXCLUSIVE",
    arabic: "KHUSUS",
    name: "Hadiah Untuk Boss & Orang Spesial",
    name_en: "Gift for Boss & Special Someone",
    medium: "Lukisan 20x20 cm + Box Kayu Jati - Untuk Meja Boss",
    medium_en: "20x20 cm Painting + Teak Wood Box - For Executive Desk",
    desc: "Karya Pertama MAHABBAH (Cinta) - Seri THE SACRED ALCHEMY OF LOVE. Custom Nama Boss + Kalimat Motivasi atau Doa.",
    desc_en: "First Artwork MAHABBAH (Love) - THE SACRED ALCHEMY OF LOVE Series. Custom Boss Name + Motivational Quote or Prayer.",
    base: 850000,
    texture: "/images/hampers-mahabbah-mockup.jpeg",
    frame: "border-[12px] border-[#8B5E3C]",
    art: "text-[#1F1D1B]",
    seal: "KHUSUS",
  },
  {
    id: "paket-1",
    series: "Hampers",
    series_en: "Hampers",
    tag: "Paket 1",
    tag_en: "Package 1",
    arabic: "SIDQ",
    name: "Hampers 1 Lukisan",
    name_en: "1 Painting Hamper",
    medium: "1 Lukisan 20x20 cm + Box Kayu Jati",
    medium_en: "1 Painting (20x20 cm) + Teak Wood Box",
    desc: "Isinya Lengkap: 1 Lukisan 20x20 cm + 1 Box Kayu Jati. Lengkap dengan Sertifikat Keaslian.",
    desc_en: "Complete Set: 1 Painting (20x20 cm) + 1 Teak Wood Box. Complete with Certificate of Authenticity.",
    base: 850000,
    texture: "/images/hampers-sidq-mockup.jpeg",
    frame: "border-[12px] border-[#8B5E3C]",
    art: "text-[#1F1D1B]",
    seal: "SIDQ",
  },
  {
    id: "paket-2",
    series: "Hampers",
    series_en: "Hampers",
    tag: "Paket 2 - Hemat 150rb",
    tag_en: "Package 2 - Save 150K",
    arabic: "TADHIYAH",
    name: "Hampers 2 Lukisan",
    name_en: "2 Paintings Hamper",
    medium: "2 Lukisan 20x20 cm + 2 Box Kayu Jati",
    medium_en: "2 Paintings (20x20 cm) + 2 Teak Wood Boxes",
    desc: "2 Lukisan pilihan + 2 Box Kayu Jati yang bisa dipakai lagi untuk perhiasan atau jam tangan.",
    desc_en: "2 selected paintings + 2 Teak Wood Boxes that can be reused for jewelry or watches.",
    base: 1550000,
    texture: "/images/hampers-tadhiyah-mockup.jpeg",
    frame: "border-[12px] border-[#8B5E3C]",
    art: "text-[#1F1D1B]",
    seal: "TADHIYAH",
  },
  {
    id: "paket-3",
    series: "Hampers",
    series_en: "Hampers",
    tag: "Paket 3 - BEST SELLER",
    tag_en: "Package 3 - BEST SELLER",
    arabic: "WAFA",
    name: "Hampers Lengkap 4 Lukisan",
    name_en: "Complete 4 Paintings Hamper",
    medium: "4 Lukisan 20x20 cm + 4 Box Kayu Jati",
    medium_en: "4 Paintings (20x20 cm) + 4 Teak Wood Boxes",
    desc: "Lengkap! 4 Lukisan SIDQ, TADHIYAH, WAFA, MAHABBAH + 4 Box Kayu Jati ukir nama & sertifikat keaslian.",
    desc_en: "Complete set! 4 Paintings (SIDQ, TADHIYAH, WAFA, MAHABBAH) + 4 custom-engraved Teak Wood Boxes & certificates of authenticity.",
    base: 2950000,
    texture: "/images/hampers-wafa-mockup.jpeg",
    frame: "border-[12px] border-[#8B5E3C]",
    art: "text-[#1F1D1B]",
    seal: "WAFA",
  },
];

export const GALLERY = [
  {
    index: 0,
    img: "/images/sm-mockupruangmeeting10fr.jpeg",
    caption: "SELF MASTERY - Koleksi Lengkap 10 Karya",
    caption_en: "SELF MASTERY - Complete 10-Piece Collection",
    category: "self-mastery",
    wide: true,
    story:
      "Sepuluh pilar perjalanan menaklukkan diri—mulai dari menyalakan tekad (Himmah) hingga meraih kemenangan sejati (Najah). Dirancang khusus untuk ruang kerja, ruang rapat, dan ruang refleksi pemimpin yang mengutamakan integritas.",
    story_en:
      "Ten pillars of self-mastery—from igniting high aspiration (Himmah) to attaining true success (Najah). Curated for executive offices, boardrooms, and contemplative spaces.",
  },
  {
    index: 1,
    img: "/images/sm-mockupruangsantai3fr.jpeg",
    caption: "SELF MASTERY - Set 3 Karya",
    caption_en: "SELF MASTERY - Set of 3 Artworks",
    category: "self-mastery",
    wide: true,
    story:
      "Komposisi tiga karya pilihan dari seri Self Mastery yang menghadirkan keseimbangan antara ketenangan batin dan keteguhan langkah di ruang keluarga maupun ruang kerja pribadi.",
    story_en:
      "A curated trio from the Self Mastery series bringing harmony between inner stillness and purposeful action to your living or study space.",
  },
  {
    index: 2,
    img: "/images/sm-mockupruangceo.jpeg",
    caption: "NAJAH - Success - Ruang CEO",
    caption_en: "NAJAH - Success - CEO Office",
    category: "self-mastery",
    wide: false,
    story:
      "Najah bukan sekadar pencapaian materi, melainkan keberhasilan menjaga amanah dan nilai diri di puncak tanggung jawab. Sapuan kuas Shodo yang tegas menjadi pengingat tenang di setiap pengambilan keputusan.",
    story_en:
      "Najah goes beyond material gain—it signifies fulfilling trust and purpose at the height of responsibility. Bold Shodo brushwork serves as a quiet anchor for every leadership decision.",
  },
  {
    index: 3,
    img: "/images/sm-himmah1fr.jpeg",
    caption: "HIMMAH - High Spirit",
    caption_en: "HIMMAH - High Spirit",
    category: "self-mastery",
    wide: false,
    story:
      "Himmah adalah api aspirasi tertinggi yang membedakan jiwa besar dari sekadar rutinitas. Goresan tinta hitamnya melambangkan arah hidup yang jernih dan berani melampaui batas biasa.",
    story_en:
      "Himmah is the fire of high aspiration that separates a noble spirit from mere routine. Its ink strokes symbolize clear direction and the courage to rise above mediocrity.",
  },
  {
    index: 4,
    img: "/images/sm-azm2fr.jpeg",
    caption: "AZM - Resolve",
    caption_en: "AZM - Resolve",
    category: "self-mastery",
    wide: false,
    story:
      "Azm adalah keputusan bulat hati setelah pertimbangan matang—titik saat keraguan ditinggalkan dan langkah pertama dikunci dengan keyakinan penuh kepada Allah.",
    story_en:
      "Azm is the decisive resolve of the heart after deep contemplation—the moment doubt is left behind and action begins with full reliance on God.",
  },
  {
    index: 5,
    img: "/images/sm-azimah3fr.jpeg",
    caption: "AZIMAH - Determination",
    caption_en: "AZIMAH - Determination",
    category: "self-mastery",
    wide: false,
    story:
      "Azimah adalah keteguhan prinsip yang tidak goyah oleh angin perubahan. Dalam estetika Wabi-Sabi, kekuatan sejati tampak pada kesederhanaan yang kokoh.",
    story_en:
      "Azimah represents unwavering principle unshaken by shifting winds. In Wabi-Sabi aesthetics, true strength resides in grounded simplicity.",
  },
  {
    index: 6,
    img: "/images/sm-mahir4fr.jpeg",
    caption: "MAHIR - Mastery",
    caption_en: "MAHIR - Mastery",
    category: "self-mastery",
    wide: false,
    story:
      "Mahir lahir dari kesabaran mengasah keahlian secara berulang hingga gerak tangan menyatu dengan kesadaran batin—sebagaimana seorang kaligrafer menyatu dengan kuasnya.",
    story_en:
      "Mahir is born from patient repetition until skill merges seamlessly with inner awareness—much like a calligrapher becoming one with the brush.",
  },
  {
    index: 7,
    img: "/images/sm-itqan5fr.jpeg",
    caption: "ITQAN - Excellence",
    caption_en: "ITQAN - Excellence",
    category: "self-mastery",
    wide: false,
    story:
      "Itqan adalah etos kerja spiritual: melakukan setiap karya dengan presisi dan kesungguhan terbaik karena meyakini bahwa Allah mencintai hamba yang menyempurnakan amalnya.",
    story_en:
      "Itqan is spiritual craftsmanship: performing every task with utmost precision and devotion, knowing that excellence itself is an act of worship.",
  },
  {
    index: 8,
    img: "/images/sm-quwwah6fr.jpeg",
    caption: "QUWWAH - Strength",
    caption_en: "QUWWAH - Strength",
    category: "self-mastery",
    wide: false,
    story:
      "Quwwah memadukan ketangguhan mental dan kelembutan hati. Sapuan kuas yang dinamis merepresentasikan daya tahan menghadapi ujian tanpa kehilangan keluhuran akhlak.",
    story_en:
      "Quwwah unites mental resilience with gentleness of heart. Dynamic brushwork embodies endurance through trials without losing grace.",
  },
  {
    index: 9,
    img: "/images/sm-israr7fr.jpeg",
    caption: "ISRAR - Persistence",
    caption_en: "ISRAR - Persistence",
    category: "self-mastery",
    wide: false,
    story:

      "Israr adalah kegigihan yang tenang—tetap melangkah setapak demi setapak meski jalan terjal, karena memahami bahwa tetesan air yang konsisten mampu melubangi batu.",
    story_en:
      "Israr is quiet persistence—continuing step by step on steep paths, knowing that steady drops of water can carve through stone.",
  },
  {
    index: 10,
    img: "/images/sm-injaz8fr.jpeg",
    caption: "INJAZ - Achievement",
    caption_en: "INJAZ - Achievement",
    category: "self-mastery",
    wide: false,
    story:
      "Injaz menandai tuntasnya janji dan ikhtiar menjadi bukti nyata. Karya ini merayakan setiap langkah kecil yang diselesaikan dengan penuh tanggung jawab.",
    story_en:
      "Injaz marks the fulfillment of promises and effort into tangible reality—celebrating every milestone completed with integrity.",
  },
  {
    index: 11,
    img: "/images/sm-inthaliq9fr.jpeg",
    caption: "INTHALIQ - Make a Move",
    caption_en: "INTHALIQ - Make a Move",
    category: "self-mastery",
    wide: false,
    story:
      "Inthaliq adalah seruan untuk melesat keluar dari zona nyaman. Goresan kuasnya yang bebas menangkap energi keberanian saat memulai babak baru kehidupan.",
    story_en:
      "Inthaliq is a call to leap beyond comfort zones. Its liberated strokes capture the courageous momentum of beginning a new chapter.",
  },
  {
    index: 12,
    img: "/images/sm-najah10fr.jpeg",
    caption: "NAJAH - Success",
    caption_en: "NAJAH - Success",
    category: "self-mastery",
    wide: false,
    story:
      "Puncak dari rangkaian Self Mastery—Najah sebagai simbol keberhasilan yang membawa kebermanfaatan dan ketenangan bagi diri maupun lingkungan sekitar.",
    story_en:
      "The culmination of the Self Mastery series—Najah symbolizes true success that brings peace and benefit to oneself and others.",
  },
  {
    index: 13,
    img: "/images/mockup-mahabbah-ruangkerja.jpeg",
    caption: "MAHABBAH di meja kerja",
    caption_en: "MAHABBAH on the work desk",
    category: "sacred-alchemy",
    wide: true,
    story:
      "Bagian pertama dari seri The Sacred Alchemy of Love. Mahabbah adalah cinta murni yang menjadi awal segala pengabdian—menghadirkan kehangatan dan ketulusan di tengah kesibukan ruang kerja maupun rumah tangga.",
    story_en:
      "The first pillar of The Sacred Alchemy of Love. Mahabbah is pure love as the origin of all devotion—infusing warmth and sincerity into your workspace or home.",
  },
  {
    index: 14,
    img: "/images/mockup-mahabbah-ruangtidurpink.jpeg",
    caption: "MAHABBAH di kamar pink",
    caption_en: "MAHABBAH in the pink bedroom",
    category: "sacred-alchemy",
    wide: false,
    story:
      "Mahabbah dalam suasana ruang personal yang intim—pengingat lembut bahwa cinta yang berlandaskan zikir menumbuhkan rasa aman dan damai di dalam hati.",
    story_en:
      "Mahabbah in an intimate personal sanctuary—a gentle reminder that love rooted in remembrance nurtures peace within the heart.",
  },
  {
    index: 15,
    img: "/images/mockup-tadhiyah-tempattidur.jpeg",
    caption: "TADHIYAH di tempat tidur",
    caption_en: "TADHIYAH in the bedroom",
    category: "sacred-alchemy",
    wide: false,
    story:
      "Tadhiyah adalah pengorbanan yang tulus—bukti nyata bahwa cinta sejati tidak hanya terucap, tetapi rela memberi ruang, waktu, dan ego demi kebahagiaan bersama. Sangat bermakna sebagai hadiah pernikahan.",
    story_en:
      "Tadhiyah signifies sincere sacrifice—proof that true love goes beyond words, willingly giving time and ego for shared harmony. Deeply meaningful as a wedding gift.",
  },
  {
    index: 16,
    img: "/images/mockup-wafa-tepipantai.jpeg",
    caption: "WAFA di tepi pantai",
    caption_en: "WAFA by the beach",
    category: "sacred-alchemy",
    wide: true,
    story:
      "Wafa adalah kesetiaan yang melampaui musim suka maupun duka. Sebagaimana ombak yang selalu kembali ke tepian, kesetiaan menjaga ikatan cinta tetap utuh hingga akhir.",
    story_en:
      "Wafa is enduring loyalty across seasons of joy and trial. Like waves returning faithfully to the shore, loyalty keeps sacred bonds whole.",
  },
  {
    index: 17,
    img: "/images/mockup-sidq-ruangmakan.jpeg",
    caption: "SIDQ di ruang makan",
    caption_en: "SIDQ in the dining room",
    category: "sacred-alchemy",
    wide: false,
    story:
      "Sidq adalah kejujuran dan keselarasan antara lisan, hati, dan perbuatan—fondasi kepercayaan yang membuat setiap percakapan di ruang keluarga terasa hangat dan menenangkan.",
    story_en:
      "Sidq is truthfulness and harmony between word, heart, and deed—the foundation of trust that brings warmth to every family gathering.",
  },
];

export const TESTIMONI = [
  {
    name: "Hamba Allah",
    role: "Pembeli Hampers",
    role_en: "Hamper Buyer",
    text: "MasyaAllah, lukisannya cantik banget. Box Kayu Jatinya juga kepake banget buat nyimpen perhiasan.",
    text_en: "MasyaAllah, the painting is so beautiful. The Teak Wood Box is also super useful for storing jewelry.",
    product: "Hampers 1 Lukisan",
    product_en: "1 Painting Hamper",
  },
  {
    name: "Karyawan Corporate",
    role: "Hadiah Untuk Boss",
    role_en: "Gift for Boss",
    text: "Kita pesen custom nama Boss + kalimat Motivasi. Bossnya sampe terharu dan langsung dipajang di meja kerjanya.",
    text_en: "We ordered a custom Boss name + motivational quote. Our boss was deeply touched and immediately displayed it on their desk.",
    product: "Hadiah Untuk Boss",
    product_en: "Gift for Boss",
  },
  {
    name: "Pasangan Pengantin",
    role: "Kado Nikahan",
    role_en: "Wedding Gift",
    text: "Dikasih Hampers 4 lukisan lengkap. Ada sertifikat aslinya, ada box kayu jatinya. Berkesan banget buat rumah baru kita.",
    text_en: "Received the complete 4-painting Hamper. Comes with an authenticity certificate and teak wood boxes. Very memorable for our new home.",
    product: "Hampers Lengkap 4 Lukisan",
    product_en: "Complete 4 Paintings Hamper",
  },
];
