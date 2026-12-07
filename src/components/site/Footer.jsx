import { Reveal } from "./Reveal";
import { WaIcon } from "./EnsoMark";
import { WA_GENERAL, WA_DISPLAY, scrollToId } from "@/data/site";

const LINKS = [
    { label: "Filosofi", href: "#filosofi" },
    { label: "Katalog", href: "#katalog" },
    { label: "Galeri", href: "#galeri" },
    { label: "Testimoni", href: "#testimoni" },
];

export default function Footer() {
    return (
        <footer className="bg-[#1F1D1B] text-[#F8F6F0] relative overflow-hidden">
            <p
                dir="rtl"
                aria-hidden="true"
                className="font-arabic absolute -right-4 top-6 text-[16rem] leading-none text-[#F8F6F0]/[0.04] pointer-events-none select-none hidden lg:block"
            >
                ذِكْر
            </p>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 lg:py-28">
                <Reveal>
                    <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#F8F6F0]/60">
                        Pemesanan &amp; konsultasi
                    </p>
                    <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] tracking-tight pt-5 max-w-2xl">
                        Zikir yang menetap di dinding rumah <em className="text-[#C97B54]">Anda.</em>
                    </h2>
                    <a
                        data-testid="footer-whatsapp-cta"
                        href={WA_GENERAL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 bg-[#9D5438] text-[#F8F6F0] px-8 py-4 text-sm tracking-wide mt-10 hover:bg-[#84442B] transition-colors duration-500"
                    >
                        Chat WhatsApp — {WA_DISPLAY}
                        <WaIcon className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </Reveal>

                <div className="grid sm:grid-cols-3 gap-10 pt-16 lg:pt-20">
                    <div>
                        <p className="font-display text-2xl">dindingzikir</p>
                        <p className="text-sm text-[#F8F6F0]/60 leading-relaxed pt-3 max-w-xs">
                            Seni dinding kaligrafi zikir buatan tangan bernuansa wabi sabi — sederhana, tak
                            sempurna, dan menenangkan.
                        </p>
                    </div>
                    <div>
                        <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#F8F6F0]/50">
                            Navigasi
                        </p>
                        <div className="flex flex-col gap-2.5 pt-4">
                            {LINKS.map((l) => (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToId(l.href);
                                    }}
                                    className="link-draw text-sm text-[#F8F6F0]/75 hover:text-[#F8F6F0] transition-colors w-fit"
                                >
                                    {l.label}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#F8F6F0]/50">
                            Ukuran tersedia
                        </p>
                        <p className="text-sm text-[#F8F6F0]/75 leading-loose pt-4">
                            30 × 40 cm
                            <br />
                            50 × 70 cm
                            <br />
                            60 × 90 cm
                            <br />
                            Custom — via WhatsApp
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#F8F6F0]/10 mt-16 pt-6">
                    <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#F8F6F0]/50">
                        © dindingzikir — Seni Dinding Zikir Wabi Sabi
                    </p>
                    <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#F8F6F0]/50">
                        Buatan tangan, dengan ketelitian
                    </p>
                </div>
            </div>
        </footer>
    );
}
