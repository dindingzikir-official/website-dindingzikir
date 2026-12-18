import { useState, useRef } from "react";
import { GALLERY, waLink } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES = [
  { id: "all", label: "Semua", label_en: "All" },
  { id: "masterpiece", label: "MASTERPIECE", label_en: "MASTERPIECE" },
  { id: "motivasi", label: "MOTIVASI", label_en: "MOTIVATION" },
  { id: "sufistik", label: "SUFISTIK", label_en: "SUFISTIC" },
  { id: "muhasabah", label: "MUHASABAH", label_en: "MUHASABAH" },
  { id: "dzikir", label: "DZIKIR", label_en: "DHIKR" },
];

export default function Galeri() {
  const [activeCat, setActiveCat] = useState("all");
  const [viewMode, setViewMode] = useState({});
  const [selectedArt, setSelectedArt] = useState(null);
  const [modalMode, setModalMode] = useState("lukisan");
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const filtered = GALLERY.filter((g) => {
    if (activeCat === "all") return true;
    if (activeCat === "motivasi") {
      return g.category === "motivasi" || g.category === "self-mastery";
    }
    if (activeCat === "sufistik") {
      return g.category === "sufistik" || g.category === "sacred-alchemy";
    }
    return g.category === activeCat;
  });

  const openCuratorial = (item, currentMode) => {
    setSelectedArt(item);
    setModalMode(currentMode);
  };

  return (
    <section id="galeri" className="mx-auto max-w-6xl px-5 py-16">
      <div className="text-center text-3xl font-bold">
        {isEn ? "Gallery" : "Galeri"}
      </div>
      <div className="mt-2 text-center text-sm opacity-70">
        {isEn
          ? "Tap any artwork to view full size & read its curatorial story"
          : "Ketuk karya untuk melihat gambar utuh & membaca narasi kuratorialnya"}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => {
          const catLabel = isEn && c.label_en ? c.label_en : c.label;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`rounded-full px-4 py-2 text-sm border transition ${
                activeCat === c.id
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-gray-300"
              }`}
            >
              {catLabel}
            </button>
          );
        })}
      </div>

      {activeCat === "dzikir" && (
        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl bg-[#161514] shadow-xl">
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src="/video/dzikir/video-dzikir.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="h-full w-full object-cover"
            />
            <button
              onClick={() => {
                if (!videoRef.current) return;
                const next = !isMuted;
                videoRef.current.muted = next;
                setIsMuted(next);
                if (!next && videoRef.current.paused) videoRef.current.play();
              }}
              className="absolute bottom-3 right-3 z-10 rounded-full bg-black/75 px-4 py-2 text-xs font-medium text-white backdrop-blur-md"
            >
              {isMuted
                ? isEn ? "🔊 Unmute Dhikr Audio" : "🔊 Aktifkan Suara Zikir"
                : isEn ? "🔇 Mute Audio" : "🔇 Bisukan Suara"}
            </button>
          </div>
          <div className="px-5 py-4 text-center text-[#F8F6F0]">
            <div className="text-xs tracking-widest uppercase text-[#C9A97E]">
              Astaghfirullah • Subhanallah • Alhamdulillah • Allahu Akbar • La ilaha illallah
            </div>
            <div className="mt-1 text-xs opacity-75">
              {isEn
                ? "Let the eyes behold, let the heart remember Allah."
                : "Mata memandang, hati berdzikir dalam hening."}
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {filtered.map((g) => {
          const mode = viewMode[g.index] || "lukisan";
          const imgSrc = mode === "mockup" ? g.mockup || g.img : g.img;
          const caption = isEn && g.caption_en ? g.caption_en : g.caption;

          return (
            <figure
              key={g.index}
              className={`group flex flex-col ${
                g.wide ? "col-span-2" : "col-span-1"
              }`}
            >
              <div
                onClick={() => openCuratorial(g, mode)}
                className="relative cursor-pointer overflow-hidden rounded-2xl bg-[#F2EFE9]"
              >
                <img
                  src={imgSrc}
                  alt={caption}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:h-80"
                />
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 px-3 py-1 text-[11px] text-white backdrop-blur-sm">
                  {isEn ? "View Story" : "Lihat Makna"}
                </span>
              </div>

              <figcaption
                onClick={() => openCuratorial(g, mode)}
                className="mt-2 cursor-pointer text-center text-sm font-medium hover:underline"
              >
                {caption}
              </figcaption>

              <div className="mt-2 flex justify-center gap-1 rounded-full bg-gray-100 p-1">
                <button
                  onClick={() =>
                    setViewMode({ ...viewMode, [g.index]: "lukisan" })
                  }
                  className={`flex-1 rounded-full py-1 text-xs transition ${
                    mode === "lukisan" ? "bg-black text-white" : ""
                  }`}
                >
                  {isEn ? "Artwork" : "Lukisan"}
                </button>
                <button
                  onClick={() =>
                    setViewMode({ ...viewMode, [g.index]: "mockup" })
                  }
                  className={`flex-1 rounded-full py-1 text-xs transition ${
                    mode === "mockup" ? "bg-black text-white" : ""
                  }`}
                >
                  {isEn ? "In Room" : "Di Ruangan"}
                </button>
              </div>
            </figure>
          );
        })}
      </div>
      {/* KATALOG HARGA DIGITAL FILE & ART PRINT */}
      <div
        id="pricelist-print"
        className="mt-16 rounded-3xl border border-black/10 bg-[#F8F6F0] p-6 shadow-sm md:p-10"
      >
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#8B5E3C]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#8B5E3C]">
            {isEn ? "Edition & Print Price List" : "Katalog Harga Digital File & Art Print"}
          </span>
          <h3 className="mt-3 text-2xl font-bold md:text-3xl">
            {isEn
              ? "Digital Self-Print Files & Fine Art Prints"
              : "Daftar Harga File Cetak Mandiri & Cetak Studio"}
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm opacity-75">
            {isEn
              ? "Available for Seri Dzikir, Muhasabah, Sufistik & Motivasi. Looking for a bespoke size outside the list below? Feel free to consult via WhatsApp."
              : "Tersedia untuk Seri Dzikir, Muhasabah, Sufistik & Motivasi. Butuh ukuran custom di luar daftar harga di bawah? Silakan konsultasi langsung via WhatsApp."}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* KARTU 1: DIGITAL FILE */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
                  {isEn ? "Option 01 • Instant Delivery" : "Opsi 01 • Kirim Cepat Tanpa Ongkir"}
                </span>
                <span className="rounded-full bg-[#F8F6F0] px-3 py-1 text-[11px] font-medium">
                  300 DPI High-Res
                </span>
              </div>
              <h4 className="mt-2 text-xl font-bold">
                {isEn ? "Digital File (Self-Print)" : "Digital File (Cetak Mandiri)"}
              </h4>
              <p className="mt-1 text-xs opacity-70">
                {isEn
                  ? "Includes print-ready files (A4/A3/A2 ratios), curatorial story PDF & paper guide (Personal Use Only)."
                  : "Termasuk file siap cetak resolusi tinggi (rasio A4/A3/A2), PDF makna kuratorial & panduan jenis kertas (Lisensi Pribadi)."}
              </p>

              <div className="mt-5 divide-y divide-black/10 border-y border-black/10 text-sm">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">
                      {isEn ? "Single Artwork (1 Piece)" : "Satuan (1 Karya Pilihan)"}
                    </div>
                    <div className="text-xs opacity-65">
                      {isEn ? "Ready to print up to A2 size" : "Siap cetak hingga ukuran A2"}
                    </div>
                  </div>
                  <div className="text-base font-bold">Rp 85.000</div>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">
                      {isEn ? "Complete Series Bundle (4–5 Pieces)" : "Paket Seri Lengkap (4–5 Karya)"}
                    </div>
                    <div className="text-xs opacity-65">
                      {isEn
                        ? "Full Seri Muhasabah / Dzikir / Sufistik"
                        : "Full Seri Muhasabah / Dzikir / Sufistik"}
                    </div>
                  </div>
                  <div className="text-base font-bold text-[#8B5E3C]">Rp 275.000</div>
                </div>
              </div>
            </div>

            <a
              href={waLink(
                isEn
                  ? "Assalamu'alaikum dindingzikir, I would like to order the DIGITAL FILE (Self-Print). Please share the payment details."
                  : "Assalamu'alaikum dindingzikir, saya ingin memesan DIGITAL FILE (Cetak Mandiri). Mohon info karya yang saya pilih dan detail pembayarannya."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full rounded-full border border-[#1F1D1B] bg-white py-3 text-center text-sm font-semibold text-[#1F1D1B] transition hover:bg-[#1F1D1B] hover:text-white"
            >
              {isEn ? "Order Digital File via WhatsApp" : "Pesan Digital File (WhatsApp)"}
            </a>
          </div>

          {/* KARTU 2: ART PRINT FISIK */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
                  {isEn ? "Option 02 • Studio Printed" : "Opsi 02 • Cetak Fine Art Studio"}
                </span>
                <span className="rounded-full bg-[#F8F6F0] px-3 py-1 text-[11px] font-medium">
                  Matte / Cotton Paper
                </span>
              </div>
              <h4 className="mt-2 text-xl font-bold">
                {isEn ? "Physical Art Print (Ready to Display)" : "Cetak Digital Art Print (Fisik)"}
              </h4>
              <p className="mt-1 text-xs opacity-70">
                {isEn
                  ? "Printed with pigment ink on thick textured matte paper + Digital Certificate of Print."
                  : "Dicetak tinta pigmen di atas kertas matte bertekstur tebal + Sertifikat Cetak resmi dindingzikir."}
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/15 text-xs uppercase opacity-70">
                      <th className="pb-2">{isEn ? "Size" : "Ukuran"}</th>
                      <th className="pb-2">{isEn ? "Print Only" : "Tanpa Bingkai"}</th>
                      <th className="pb-2 text-right">{isEn ? "With Frame" : "+ Bingkai"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    <tr>
                      <td className="py-2.5 font-medium">A4 (21 × 29,7 cm)</td>
                      <td className="py-2.5">Rp 125.000</td>
                      <td className="py-2.5 text-right font-bold">Rp 225.000</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium">A3 (29,7 × 42 cm)</td>
                      <td className="py-2.5">Rp 185.000</td>
                      <td className="py-2.5 text-right font-bold">Rp 325.000</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium">A2 (42 × 59,4 cm)</td>
                      <td className="py-2.5">Rp 275.000</td>
                      <td className="py-2.5 text-right font-bold">Rp 475.000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a
                href={waLink(
                  isEn
                    ? "Assalamu'alaikum dindingzikir, I would like to order a PHYSICAL ART PRINT (A4 / A3 / A2). Could you assist with my selection?"
                    : "Assalamu'alaikum dindingzikir, saya ingin memesan CETAK DIGITAL ART PRINT (ukuran A4 / A3 / A2). Boleh dibantu prosesnya?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#1F1D1B] py-3 text-center text-sm font-medium text-white transition hover:bg-black"
              >
                {isEn ? "Order Art Print" : "Pesan Cetak Art Print"}
              </a>
              <a
                href={waLink(
                  isEn
                    ? "Assalamu'alaikum dindingzikir, I would like to inquire about a CUSTOM PRINT SIZE outside the listed dimensions."
                    : "Assalamu'alaikum dindingzikir, saya ingin tanya harga CUSTOM UKURAN CETAK di luar daftar harga A4/A3/A2."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#8B5E3C] px-4 py-3 text-center text-xs font-semibold text-[#8B5E3C] transition hover:bg-[#8B5E3C] hover:text-white"
              >
                {isEn ? "Custom Size?" : "Tanya Custom Ukuran"}
              </a>
            </div>
          </div>
        </div>
      </div>

      {selectedArt && (
        <div
          onClick={() => setSelectedArt(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#F8F6F0] text-[#1F1D1B] shadow-2xl md:flex-row"
          >
            <button
              onClick={() => setSelectedArt(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-sm text-white hover:bg-black"
            >
              ✕
            </button>

            <div className="flex flex-1 flex-col items-center justify-center bg-[#EFECE4] p-4 md:w-3/5">
              <img
                src={
                  modalMode === "mockup"
                    ? selectedArt.mockup || selectedArt.img
                    : selectedArt.img
                }
                alt={
                  isEn && selectedArt.caption_en
                    ? selectedArt.caption_en
                    : selectedArt.caption
                }
                className="max-h-[46vh] w-auto rounded-xl object-contain shadow-sm md:max-h-[75vh]"
              />

              {selectedArt.mockup && (
                <div className="mt-3 flex gap-1 rounded-full bg-white/80 p-1 shadow-sm">
                  <button
                    onClick={() => setModalMode("lukisan")}
                    className={`rounded-full px-4 py-1 text-xs transition ${
                      modalMode === "lukisan" ? "bg-black text-white" : ""
                    }`}
                  >
                    {isEn ? "Artwork" : "Lukisan"}
                  </button>
                  <button
                    onClick={() => setModalMode("mockup")}
                    className={`rounded-full px-4 py-1 text-xs transition ${
                      modalMode === "mockup" ? "bg-black text-white" : ""
                    }`}
                  >
                    {isEn ? "In Room" : "Di Ruangan"}
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6 md:w-2/5">
              <div>
                <span className="inline-block rounded-full border border-[#8B5E3C]/40 px-3 py-1 text-[11px] uppercase tracking-wider text-[#8B5E3C]">
                  {selectedArt.series ||
                    (selectedArt.category === "sacred-alchemy"
                      ? "Sufistik — The Sacred Alchemy of Love"
                      : selectedArt.category === "self-mastery"
                      ? "Motivasi — Self Mastery Series"
                      : "dindingzikir Curated")}
                </span>

                <div className="mt-3 text-xl font-bold leading-snug md:text-2xl">
                  {isEn && selectedArt.caption_en
                    ? selectedArt.caption_en
                    : selectedArt.caption}
                </div>

                <div className="mt-4 text-sm leading-relaxed text-[#1F1D1B]/85">
                  {isEn
                    ? selectedArt.story_en ||
                      "Handcrafted contemporary Arabic calligraphy blending authentic letterforms with expressive Shodo brushwork and Wabi-Sabi serenity—bringing mindful remembrance into your living or working space."
                    : selectedArt.story ||
                      "Karya kaligrafi Arab kontemporer buatan tangan yang memadukan kemurnian anatomi huruf dengan ekspresi sapuan kuas Shodo dan ketenangan Wabi-Sabi. Hadir sebagai pengingat spiritual sekaligus penguat karakter ruang Anda."}
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-black/10 pt-4">
                <a
                  href={waLink(
                    isEn
                      ? `Assalamu'alaikum dindingzikir, I am interested in the ORIGINAL / CUSTOM artwork "${
                          selectedArt.caption_en || selectedArt.caption
                        }". Could you share its availability and details?`
                      : `Assalamu'alaikum dindingzikir, saya tertarik dengan KARYA ASLI / CUSTOM "${selectedArt.caption}". Boleh info detail ukuran, harga, dan ketersediaannya?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-full bg-[#1F1D1B] py-3 text-center text-sm font-medium text-white transition hover:bg-black"
                >
                  {isEn
                    ? "Order Original / Custom Artwork"
                    : "Pesan Karya Asli / Custom"}
                </a>

                <a
                  href={waLink(
                    isEn
                      ? `Assalamu'alaikum dindingzikir, I am interested in the DIGITAL PRINT / HIGH-RES FILE version of "${
                          selectedArt.caption_en || selectedArt.caption
                        }" (physical art print or self-print file). Could you share the options and pricing?`
                      : `Assalamu'alaikum dindingzikir, saya tertarik memesan versi DIGITAL PRINT / FILE CETAK MANDIRI untuk karya "${selectedArt.caption}" (cetak matte/art paper atau file resolusi tinggi). Boleh info detail dan harganya?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-full border border-[#8B5E3C] bg-white py-2.5 text-center text-xs font-semibold text-[#8B5E3C] transition hover:bg-[#8B5E3C] hover:text-white"
                >
                  {isEn
                    ? "🖨️ Digital Print / High-Res File (Self-Print)"
                    : "🖨️ Pesan Digital Print / File Cetak Mandiri"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
