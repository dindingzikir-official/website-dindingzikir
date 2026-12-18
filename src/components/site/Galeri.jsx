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
