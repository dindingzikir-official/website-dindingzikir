import { useState } from "react";
import { GALLERY } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES = [
  { id: "all", label: "Semua", label_en: "All" },
  { id: "sacred-alchemy", label: "The Sacred Alchemy of Love" },
  { id: "self-mastery", label: "SM. Self Mastery" },
  { id: "muhasabah", label: "MUHASABAH" },
  { id: "sufistik", label: "SUFISTIK" },
  { id: "motivasi", label: "MOTIVASI", label_en: "MOTIVATION" },
  { id: "dzikir", label: "DZIKIR" },
];

export default function Galeri() {
  const [activeCat, setActiveCat] = useState("all");
  const [viewMode, setViewMode] = useState({}); // { index: 'lukisan' | 'mockup' }
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const filtered =
    activeCat === "all"
      ? GALLERY
      : GALLERY.filter((g) => g.category === activeCat);

  return (
    <section id="galeri" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center text-3xl font-bold">
        {isEn ? "Gallery" : "Galeri"}
      </h2>
      <p className="mt-2 text-center text-sm opacity-70">
        {isEn
          ? "Artworks that have adorned spaces"
          : "Karya yang sudah menghiasi ruang"}
      </p>

      {/* TOMBOL KATEGORI */}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => {
          const catLabel = isEn && c.label_en ? c.label_en : c.label;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`rounded-full px-4 py-2 text-sm border ${
                activeCat === c.id
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }`}
            >
              {catLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {filtered.map((g) => {
          const mode = viewMode[g.index] || "lukisan";
          const imgSrc = mode === "mockup" ? g.mockup || g.img : g.img;
          const caption = isEn && g.caption_en ? g.caption_en : g.caption;

          return (
            <figure
              key={g.index}
              className={g.wide ? "col-span-2" : "col-span-1"}
            >
              <img
                src={imgSrc}
                alt={caption}
                className="h-64 w-full rounded-2xl object-cover md:h-80"
              />
              <figcaption className="mt-2 text-center text-sm">
                {caption}
              </figcaption>

              {/* TOMBOL LUKISAN / MOCKUP */}
              <div className="mt-2 flex justify-center gap-1 rounded-full bg-gray-100 p-1">
                <button
                  onClick={() =>
                    setViewMode({ ...viewMode, [g.index]: "lukisan" })
                  }
                  className={`flex-1 rounded-full py-1 text-xs ${
                    mode === "lukisan" ? "bg-black text-white" : ""
                  }`}
                >
                  {isEn ? "Artwork" : "Lukisan"}
                </button>
                <button
                  onClick={() =>
                    setViewMode({ ...viewMode, [g.index]: "mockup" })
                  }
                  className={`flex-1 rounded-full py-1 text-xs ${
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
    </section>
  );
}
