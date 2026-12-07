import { Reveal } from "./Reveal";
import { GALLERY, TRIPTYCH } from "@/data/site";

function Triptych() {
    return (
        <div className="grid grid-cols-3 gap-2 aspect-[4/3] bg-[#EFE8DA]">
            {TRIPTYCH.map((ar) => (
                <div key={ar} className="relative overflow-hidden">
                    <img
                        src="/images/tex_washi.jpeg"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover sepia-[0.55] transition-transform duration-1000 group-hover:scale-[1.04]"
                    />
                    <span
                        dir="rtl"
                        className="absolute inset-0 flex items-center justify-center font-arabic text-[#4A3B2A] text-xs sm:text-sm p-1 text-center leading-relaxed"
                    >
                        {ar}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default function Galeri() {
    return (
        <section id="galeri" className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal className="flex items-end justify-between gap-6 border-b border-[#E5DDCF] pb-8">
                    <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A]">03 — Galeri</p>
                    <p dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:block">
                        ذِكْر
                    </p>
                </Reveal>

                <Reveal className="pt-12">
                    <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight">
                        Di rumah <em className="text-[#9D5438]">mereka.</em>
                    </h2>
                </Reveal>

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 pt-12">
                    {GALLERY.map((g, i) => (
                        <Reveal
                            key={g.index}
                            delay={(i % 2) * 0.1}
                            data-testid={`gallery-item-${g.index}`}
                            className={`group ${g.wide ? "lg:col-span-7" : "lg:col-span-5"}`}
                        >
                            <div className="bg-[#FAF8F5] border border-[#E5DDCF] p-2.5">
                                <div className="relative overflow-hidden aspect-[4/3]">
                                    {g.img === "triptych" ? (
                                        <Triptych />
                                    ) : (
                                        <img
                                            src={g.img}
                                            alt={g.caption}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                                        />
                                    )}
                                </div>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 pt-3">
                                <p className="font-mono-meta text-xs tracking-[0.25em] text-[#9D5438]">{g.index}</p>
                                <p className="text-sm text-[#5C5650] text-right">
                                    {g.caption}{" "}
                                    <span className="text-[#8C847A]">· {g.location}</span>
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
