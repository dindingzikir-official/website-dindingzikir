import { TRIPTYCH } from "@/data/site";

export default function ProductArt({ p, className = "" }) {
    if (p.frame === "sepia") {
        return (
            <div className={`bg-[#FAF8F5] border border-[#E5DDCF] p-3 sm:p-4 ${className}`}>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {TRIPTYCH.map((ar) => (
                        <div key={ar} className="relative aspect-[3/4] overflow-hidden">
                            <img
                                src={p.texture}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover sepia-[0.55] brightness-[0.97] transition-transform duration-1000 group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 flex items-center justify-center p-2">
                                <span
                                    dir="rtl"
                                    className="font-arabic text-center text-[#4A3B2A] text-base sm:text-xl lg:text-2xl leading-relaxed"
                                >
                                    {ar}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const relief = p.art === "relief";
    const long = p.arabic.length > 20;

    return (
        <div className={`bg-[#FAF8F5] border border-[#E5DDCF] p-3 sm:p-4 ${className}`}>
            <div className={`relative aspect-[4/3] overflow-hidden ${p.frame}`}>
                <img
                    src={p.texture}
                    alt={`Karya kaligrafi ${p.name}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                    <span
                        dir="rtl"
                        className={`font-arabic text-center ${
                            relief
                                ? "art-relief text-2xl sm:text-4xl"
                                : `${p.art} ${long ? "text-xl sm:text-3xl" : "text-3xl sm:text-5xl"}`
                        } leading-[1.6]`}
                    >
                        {p.arabic}
                    </span>
                    {p.seal && (
                        <span
                            aria-hidden="true"
                            className="absolute bottom-5 right-5 w-5 h-5 rounded-[3px] shadow-sm"
                            style={{ background: p.seal }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
