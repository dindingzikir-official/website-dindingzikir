import { Reveal } from "./Reveal";
import { TESTIMONI } from "@/data/site";

export default function Testimoni() {
    return (
        <section id="testimoni" className="bg-[#1F1D1B] text-[#F8F6F0] py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal className="flex items-end justify-between gap-6 border-b border-[#F8F6F0]/15 pb-8">
                    <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#F8F6F0]/60">
                        04 — Testimoni
                    </p>
                    <p dir="rtl" className="font-arabic text-lg text-[#C97B54] hidden sm:block">
                        ذِكْر
                    </p>
                </Reveal>

                <Reveal className="pt-12">
                    <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight max-w-xl">
                        Kata mereka <em className="text-[#C97B54]">yang sudah memasang.</em>
                    </h2>
                </Reveal>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8 pt-14">
                    {TESTIMONI.map((t, i) => (
                        <Reveal
                            key={t.name}
                            delay={i * 0.12}
                            className="bg-[#F8F6F0]/[0.04] border border-[#F8F6F0]/10 p-8 flex flex-col hover:bg-[#F8F6F0]/[0.07] transition-colors duration-500"
                        >
                            <span aria-hidden="true" className="font-display text-5xl leading-none text-[#C97B54]">
                                &ldquo;
                            </span>
                           <p className="font-display italic text-lg sm:text-xl leading-relaxed pt-4">
  {t.quote || t.text || t.message}
</p>
<div className="mt-auto pt-8">
                                <p
                                    data-testid={`testimonial-name-${i}`}
                                    className="font-mono-meta text-xs tracking-[0.2em] uppercase"
                                >
                                    {t.name} · {t.role}
                                </p>
                                <p className="text-xs text-[#F8F6F0]/50 pt-1.5">{t.product}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
