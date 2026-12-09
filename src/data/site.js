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
    id: "custom-boss",
    series: "Custom Spesial",
    tag: "BISA CUSTOM NAMA - KHUSUS",
    arabic: "KHUSUS",
    name: "Hadiah Untuk Boss & Orang Spesial",
    medium: "Lukisan 20x20 cm + Box Kayu Jati - Untuk Meja Boss",
    desc: "Karyawan mau kasih hadiah buat Bossnya? Udah ada Namanya. Khusus. Kita buatkan Lukisan Kaligrafi Ukuran spesial 20x20 cm, pas untuk ditaruh di meja Boss/ruang kerja,dekat meja dengan Kata MOTIVASI atau SUFISTIK (Muhasabah) yang sesuai karakter Boss kamu. Box Kayu Jati diukir Nama + Tanggal + Pesan Khusus. Bukan hadiah pasaran. Satu-satunya di dunia, cuma untuk dia. Cocok untuk Hadiah CEO, Ultah Boss, Peresmian Kantor, Promosi Jabatan & Perpisahan.",
    base: 850000,
    texture: "/images/hampers-sidq.jpeg",
    frame: "border-[12px] border-[#26221E]",
    art: "text-[#1F1D1B]",
    seal: "KHUSUS",
  },
  {
    id: "paket-1",
    series: "Hampers",
    tag: "Paket 1",
    arabic: "SIDQ",
    name: "Hampers 1 Lukisan",
    medium: "1 Lukisan 20x20 cm + Box Kayu Jati",
    desc: "1 Lukisan pilihan (SIDQ / TADHIYAH / WAFA / MAHABBAH) + 1 Box Kayu Jati yang bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + Sertifikat Asli + Kartu Ucapan + Serutan Kayu Aromatherapy + Kartu Storytelling + Spons Bukti Keaslian. BISA CUSTOM: Kalimat MOTIVASI & SUFISTIK (Muhasabah) sesuai request. Cocok untuk Hadiah CEO, Ultah, Peresmian, Nikahan & Corporate.",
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
    medium: "2 Lukisan 20x20 cm + 2 Box Kayu Jati",
    desc: "2 Lukisan pilihan + 2 Box Kayu Jati yang bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + 2 Sertifikat Asli + 2 Kartu Ucapan + Serutan Kayu Aromatherapy + 2 Kartu Storytelling + Spons Bukti Keaslian. BISA CUSTOM: Kalimat MOTIVASI & SUFISTIK (Muhasabah) sesuai request. Cocok untuk Hadiah CEO, Ultah, Peresmian, Nikahan & Corporate.",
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
    medium: "4 Lukisan 20x20 cm + 4 Box Kayu Jati",
    desc: "Lengkap! 4 Lukisan SIDQ, TADHIYAH, WAFA, MAHABBAH + 4 Box Kayu Jati ukir nama & tanggal. Bisa dipakai lagi untuk perhiasan, skincare & aksesoris. + 4 Sertifikat Asli + 4 Kartu Ucapan + Serutan Kayu Aromatherapy + 4 Kartu Storytelling + Spons Bukti Keaslian. BISA CUSTOM: Kalimat MOTIVASI & SUFISTIK (Muhasabah) sesuai request. Cocok untuk Hadiah CEO, Ultah, Peresmian, Nikahan, WO & Corporate.",
    base: 2950000,
    texture: "/images/box-jati-4.jpeg",
    frame: "border-[12px] border-[#26221E]",
    art: "text-[#1F1D1B]",
    seal: "WAFA",
  },
];

export const GALLERY = [
  {
    title: "Sudut salat",
    note: "Lukisan di ruang tenang",
    texture: "/images/hampers-sidq.jpeg",
  },
  {
    title: "Detail goresan",
    note: "Tekstur cat & serat kayu",
    texture: "/images/box-jati-2.jpeg",
  },
  {
    title: "Box Kayu Jati",
    note: "Bisa dipakai lagi",
    texture: "/images/box-jati-4.jpeg",
  },
];
export const TESTIMONI = [
  {
    name: "Hamba Allah",
    role: "Pembeli Hampers",
    text: "MasyaAllah, lukisannya cantik banget. Box Kayu Jatinya juga kepake lagi buat perhiasan. Kado yang paling berkesan.",
    product: "Hampers 1 Lukisan",
  },
  {
    name: "Karyawan Corporate",
    role: "Hadiah Untuk Boss",
    text: "Kita pesen custom nama Boss + kalimat Motivasi. Bossnya sampe terharu, karena cuma ada satu di dunia. Ukuran 20x20 cm pas banget ditaruh di meja kerja.",
    product: "Hadiah Untuk Boss",
  },
  {
    name: "Pasangan Pengantin",
    role: "Kado Nikahan",
    text: "Dikasih Hampers 4 Lukisan lengkap. Ada sertifikat aslinya, ada kartu ucapan. Berasa banget premiumnya.",
    product: "Hampers Lengkap 4 Lukisan",
  },
];
