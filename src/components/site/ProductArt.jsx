import React from "react";

export function ProductArt({ p, className = "" }) {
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
