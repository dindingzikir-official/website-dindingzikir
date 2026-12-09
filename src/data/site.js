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
    id: "paket-1",
    series: "Hampers",
    tag: "Paket 1",
    arabic: "SIDQ",
    name: "Hampers 1 Lukisan",
    medium: "1 Lukisan + Box Kayu Jati",
    desc: "1 Lukisan pilihan (SIDQ / TADHIYAH / WAFA / MAHABBAH) + 1 Box Kayu Jati yang bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + Sertifikat Asli + Kartu Ucapan + Serutan Kayu Aromatherapy + Kartu Storytelling + Spons Bukti Keaslian.",
    base: 850000,
    texture: "/images/hampers-sidq.jpeg",
    frame: "border-[12px] border-[#26221E]",
    art: "text-[#1F1D1B]",
    seal: "SIDQ",
  },
  {
    id: "paket-2",
    series: "Hampers",
    tag: "Paket 2 - Hemat 150rb",
    arabic: "TADHIYAH",
    name: "Hampers 2 Lukisan",
    medium: "2 Lukisan + 2 Box Kayu Jati",
    desc: "2 Lukisan pilihan + 2 Box Kayu Jati yang bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + 2 Sertifikat Asli + 2 Kartu Ucapan + Serutan Kayu Aromatherapy + 2 Kartu Storytelling + Spons Bukti Keaslian.",
    base: 1550000,
    texture: "/images/box-jati-2.jpeg",
    frame: "border-[12px] border-[#26221E]",
    art: "text-[#1F1D1B]",
    seal: "TADHIYAH",
  },
  {
    id: "paket-3",
    series: "Hampers",
    tag: "Paket 3 - BEST SELLER",
    arabic: "WAFA",
    name: "Hampers Lengkap 4 Lukisan",
    medium: "4 Lukisan + 4 Box Kayu Jati",
    desc: "Lengkap! 4 Lukisan SIDQ, TADHIYAH, WAFA, MAHABBAH + 4 Box Kayu Jati ukir nama & tanggal. Bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + 4 Sertifikat Asli + 4 Kartu Ucapan + Serutan Kayu Aromatherapy + 4 Kartu Storytelling + Spons Bukti Keaslian. Cocok untuk kado nikahan, WO & corporate.",
    base: 2950000,
    texture: "/images/box-jati-4.jpeg",
    frame: "border-[12px] border-[#26221E]",
    art: "text-[#1F1D1B]",
    seal: "WAFA",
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
