import React, { useState } from "react";

export function ProductArt({ p, className = "" }) {
  const [zoomImg, setZoomImg] = useState(null);

  if (p.id === "kalender-2027" && p.texture2) {
    return (
      <>
        <div className={"bg-stone-50 border border-stone-200 p-3 sm:p-4 " + className}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div
              onClick={() => setZoomImg({ src: p.texture, label: "Cover Depan — Kalender Meja 2027" })}
              className="relative aspect-[3/4] overflow-hidden bg-white border border-stone-200 cursor-zoom-in group/item"
            >
              <img
                src={p.texture}
                alt={`${p.name} — Cover Depan`}
                className="w-full h-full object-contain p-1 transition-transform duration-700 group-hover/item:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#F8F6F0] backdrop-blur-sm">
                Cover Depan
              </span>
              <span className="absolute top-2 right-2 rounded bg-black/55 px-2 py-0.5 text-[9px] text-white opacity-0 group-hover/item:opacity-100 transition">
                Klik Utuh
              </span>
            </div>

            <div
              onClick={() => setZoomImg({ src: p.texture2, label: "Isi 12 Pilar Self Mastery — Mockup Ruangan" })}
              className="relative aspect-[3/4] overflow-hidden bg-white border border-stone-200 cursor-zoom-in group/item"
            >
              <img
                src={p.texture2}
                alt={`${p.name} — Isi 12 Pilar`}
                className="w-full h-full object-contain p-1 transition-transform duration-700 group-hover/item:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#F8F6F0] backdrop-blur-sm">
                Isi 12 Pilar
              </span>
              <span className="absolute top-2 right-2 rounded bg-black/55 px-2 py-0.5 text-[9px] text-white opacity-0 group-hover/item:opacity-100 transition">
                Klik Utuh
              </span>
            </div>
          </div>
          <p className="text-center text-[11px] text-stone-500 mt-2.5">
            Klik gambar untuk melihat tampilan utuh resolusi penuh
          </p>
        </div>

        {zoomImg && (
          <div
            onClick={() => setZoomImg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#FAF8F5] p-4 sm:p-5 text-stone-900 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <p className="font-serif text-sm sm:text-base font-semibold text-stone-800">
                  {zoomImg.label}
                </p>
                <button
                  type="button"
                  onClick={() => setZoomImg(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs text-white hover:bg-black"
                >
                  ✕
                </button>
              </div>
              <img
                src={zoomImg.src}
                alt={zoomImg.label}
                className="w-full max-h-[78vh] object-contain rounded-xl border border-stone-200 bg-white"
              />
            </div>
          </div>
        )}
      </>
    );
  }

  if (p.texture2) {
    return (
      <div className={"bg-stone-50 border border-stone-200 p-3 sm:p-4 " + className}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className={"relative aspect-[4/3] overflow-hidden " + (p.frame || "")}>
            <img
              src={p.texture2}
              alt={`${p.name} — Tutup Hardbox`}
              style={{ filter: "none", opacity: 1 }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#F8F6F0] backdrop-blur-sm">
              Tutup Box
            </span>
          </div>

          <div className={"relative aspect-[4/3] overflow-hidden " + (p.frame || "")}>
            <img
              src={p.texture}
              alt={`${p.name} — Isi Dalam`}
              style={{ filter: "none", opacity: 1 }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#F8F6F0] backdrop-blur-sm">
              Isi Dalam
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (p.frame === "triptych") {
    return (
      <div className={"bg-stone-50 border border-stone-200 p-2 sm:p-3 " + className}>
        <div className="relative w-full overflow-hidden">
          <img
            src={p.texture}
            alt={p.name}
            style={{ filter: "none", opacity: 1 }}
            className="w-full h-auto block transition-transform duration-1000 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={"bg-stone-50 border border-stone-200 p-3 sm:p-4 " + className}>
      <div className={"relative aspect-[4/3] overflow-hidden " + (p.frame || "")}>
        <img
          src={p.texture}
          alt={p.name}
          style={{ filter: "saturate(1.4) contrast(1.1) sepia(0.15)", opacity: 1 }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
        />
        {p.seal && (
          <span
            aria-hidden="true"
            className="absolute bottom-5 right-5 w-5 h-5 rounded-[3px] shadow-sm"
            style={{ background: p.seal }}
          />
        )}
      </div>
    </div>
  );
}

export default ProductArt;
