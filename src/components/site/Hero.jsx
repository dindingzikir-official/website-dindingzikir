import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskedLines, EASE } from "./Reveal";
import { EnsoMark, WaIcon } from "./EnsoMark";
import { WA_GENERAL, scrollToId } from "@/data/site";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 90]);

    return (
        <section ref={ref} className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-44 pb-16 lg:pb-24">
            <p
                dir="rtl"
                aria-hidden="true"
                className="absolute -top-10 right-0 font-arabic text-[22rem] leading-none text-[#1F1D1B]/[0.03] pointer-events-none select-none hidden lg:block"
            >
                ذِكْر
            </p>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
                <div className="lg:col-span-7">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 0.1 }}
                        className="font-mono-meta text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#8C847A] flex items-center gap-3"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#9D5438]" />
                        Seni dinding zikir buatan tangan
                        <span dir="rtl" className="font-arabic text-base normal-case tracking-normal text-[#9D5438]">
                            ذِكْر
                        </span>
                    </motion.p>

                    <h1 className="font-display font-light text-[clamp(2.9rem,7.5vw,6.2rem)] leading-[1.02] tracking-tight pt-6">
                        <MaskedLines
                            delay={0.2}
                            lines={[
                                <>
                                    Zikir yang <em className="text-[#9D5438]">menetap</em>
                                </>,
                                <>di dinding rumah.</>,
                            ]}
                        />
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
                        className="text-sm sm:text-base text-[#5C5650] leading-relaxed max-w-md pt-7"
                    >
                        Kaligrafi kalimat zikir di atas tekstur alami: kayu, tanah liat, kertas serat.
                        Sederhana, tak sempurna, dan menenangkan setiap kali dipandang.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
                        className="flex flex-wrap items-center gap-5 pt-9"
                    >
                        <a
                            data-testid="hero-cta-whatsapp"
                            href={WA_GENERAL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 bg-[#1F1D1B] text-[#F8F6F0] px-7 py-4 text-sm tracking-wide hover:bg-[#9D5438] transition-colors duration-500"
                        >
                            Pesan Sekarang
                            <WaIcon className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                        <a
                            data-testid="hero-cta-catalog"
                            href="#katalog"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToId("#katalog");
                            }}
                            className="link-draw text-sm tracking-wide text-[#1F1D1B] pb-1"
                        >
                            Lihat Katalog
                        </a>
                    </motion.div>
                </div>

                <div className="lg:col-span-5 relative">
                    <motion.div style={{ y }} className="relative">
                        <motion.div
                            initial={{ clipPath: "inset(100% 0 0 0)" }}
                            animate={{ clipPath: "inset(0% 0 0 0)" }}
                            transition={{ duration: 1.2, ease: EASE, delay: 0.55 }}
                            className="relative bg-[#FAF8F5] border border-[#E5DDCF] p-3 shadow-[0_30px_60px_-30px_rgba(31,29,27,0.25)]"
                        >
                            <div className="overflow-hidden">
                                <motion.img
                                    src="/images/hero_room.jpeg"
                                    alt="Kamar tidur bernuansa wabi-sabi dengan karya kaligrafi dindingzikir"
                                    initial={{ scale: 1.12 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 1.6, ease: EASE, delay: 0.55 }}
                                    className="w-full aspect-[4/5] object-cover"
                                />
                            </div>
                        </motion.div>
                        <EnsoMark animate className="absolute -top-12 -left-12 w-28 h-28 hidden sm:block" />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 1.3 }}
                        className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C847A] pt-4"
                    >
                        fig. 00 — Kamar tidur, cahaya pagi
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
