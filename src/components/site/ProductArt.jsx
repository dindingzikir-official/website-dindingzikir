import React from "react";

export function ProductArt({ p }) {
  if (p.triptych) {
    return (
      <div className="relative aspect-[4/3] w-full bg-[#EFECE6] p-4 sm:p-8 flex items-center justify-center overflow-hidden">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5 w-full max-w-[90%]">
          {p.triptych.map((a, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/4] bg-[#F7F5F0] border border-[#2C2A29]/25 shadow-sm overflow-hidden"
            >
              <img
                src={p.image}
                alt={${p.title} ${idx + 1}}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
      <img
        src={p.image}
        alt={p.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      {p.seal && (
        <span className="absolute bottom-4 right-4 w-6 h-6 border border-[#A63A2A]/70 text-[#A63A2A]/80 font-arabic text-xs flex items-center justify-center select-none">
          ذِكْر
        </span>
      )}
    </div>
  );
}
