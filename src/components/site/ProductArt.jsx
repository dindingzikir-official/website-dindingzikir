import React from "react";

export function ProductArt({ p, className = "" }) {
  if (p.frame === "triptych") {
    return (
      <div className={"bg-stone-50 border border-stone-200 p-3 sm:p-4 " + className}>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {p.triptych.map((a, i) => (
            <div key={i} className="relative aspect-[3/4] overflow-hidden">
              <img
                src={p.texture}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover scale-[1.35] brightness-[0.97] transition-transform duration-1000 group-hover:scale-[1.4]"
              />
            </div>
          ))}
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
