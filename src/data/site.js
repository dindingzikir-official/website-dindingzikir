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
        id: "subhanallah",
        series: "Seri Tasbih",
        tag: "Terlaris",
        arabic: "سُبْحَانَ ٱللَّٰهِ",
        name: "Subhanallah",
        medium: "Kaligrafi tinta hitam di kanvas putih, bingkai hitam ramping",
        desc: "Menyuguhkan getaran tasbih dengan ketenangan minimalis — sapuan kuas tegas berpadu dengan kesunyian kanvas serat alami.",
        base: 385000,
        texture: "/images/tex_washi.jpeg",
        frame: "border-[12px] border-[#26221E]",
        art: "text-[#1F1D1B]",
        seal: null,
    },
    {
        id: "astagfirullah",
        series: "Seri Istighfar",
        tag: "Signature",
        arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
        name: "Astagfirullah",
        medium: "Sapuan kuas tinta hitam & aksen stempel merah di kanvas putih, bingkai hitam",
        desc: "Karakter sumi ekspresif dengan sentuhan stempel merah tradisional — mengajak jiwa hening dan memohon ampunan dalam keseharian.",
        base: 420000,
        texture: "/images/tex_plaster.jpeg",
        frame: "border-[12px] border-[#26221E]",
        art: "text-[#1F1D1B]",
        seal: "#9D5438",
    },
    {
        id: "alhamdulillah",
        series: "Seri Tahmid",
        tag: "Kayu Natural",
        arabic: "ٱلْحَمْدُ لِلَّٰهِ",
        name: "Alhamdulillah",
        medium: "Kaligrafi tinta hitam di kanvas putih, bingkai kayu natural",
        desc: "Ungkapan syukur yang mendalam, dibingkai kayu natural yang memperlihatkan alur serat asli tanpa polesan berlebih.",
        base: 395000,
        texture: "/images/tex_linen.jpeg",
        frame: "border-[12px] border-[#A9895F]",
        art: "text-[#1F1D1B]",
        seal: null,
    },
    {
        id: "trilogi",
        series: "Set 3 Kanvas",
        tag: "Koleksi Lengkap",
        arabic: "ثَلَاثِيَّة",
        name: "Trilogi Zikir",
        medium: "Tinta sepia di kanvas linen bertekstur — harmoni triptych",
        desc: "Tiga zikir utama — Subhanallah, Alhamdulillah, Allahu Akbar — dirancang untuk dinding panjang ruang tamu atau koridor rumah.",
        base: 1150000,
        texture: "/images/tex_sepia_triptych.jpeg",
        frame: "sepia",
        art: "text-[#4A3B2A]",
        seal: null,
    },
    {
        id: "la-ilaha",
        series: "Seri Tahlil",
        tag: "Relief Tekstur",
        arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
        name: "La Ilaha Illallah",
        medium: "Relief plester kapur, tekstur timbul tak teratur",
        desc: "Karya relief tiga dimensi yang melempar bayangan alami — berubah dinamis mengikuti sinar pagi dan sore.",
        base: 540000,
        texture: "/images/tex_stone.jpeg",
        frame: "border-[12px] border-transparent",
        art: "relief",
        seal: null,
    },
];

export const GALLERY = [
    { index: "01", caption: "Sudut salat, cahaya pagi", location: "Mushola rumah", img: "/images/gal_prayer.jpeg", wide: true },
    { index: "02", caption: "Detail goresan & serpih emas", location: "Tekstur kanvas, makro", img: "/images/gal_detail.jpeg", wide: false },
    { index: "03", caption: "Lorong masuk, set tiga kanvas", location: "Foyer hunian", img: "triptych", wide: false },
    { index: "04", caption: "Ruang keluarga, panel kayu", location: "Ruang keluarga", img: "/images/gal_family.jpeg", wide: true },
];

export const TESTIMONI = [
    {
        quote: "Begitu dipasang di ruang tamu, suasananya langsung berubah. Teduh, tapi tetap modern dan tidak kaku.",
        name: "Anindya Pramesti",
        city: "Jakarta Selatan",
        work: "Subhanallah · 50×70 cm",
    },
    {
        quote: "Teksturnya terasa sekali saat dilihat dari dekat. Tamu yang berkunjung selalu bertanya beli di mana.",
        name: "Rifqi Handoko",
        city: "Yogyakarta",
        work: "Trilogi Zikir · Set 3",
    },
    {
        quote: "Pesan lewat WhatsApp mudah sekali, dibantu memilih ukuran yang pas untuk dinding mushola rumah.",
        name: "Hj. Nurul Aini",
        city: "Surabaya",
        work: "Alhamdulillah · Kayu Natural",
    },
];
