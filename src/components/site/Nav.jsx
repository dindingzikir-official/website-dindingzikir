import { EnsoMark, WaIcon } from "./EnsoMark";
import { scrollToId, WA_GENERAL } from "@/data/site";

const LINKS = [
    { label: "Filosofi", href: "#filosofi" },
    { label: "Katalog", href: "#katalog" },
    { label: "Galeri", href: "#galeri" },
    { label: "Testimoni", href: "#testimoni" },
];

const goTop = (e) => {
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
};

const go = (e, href) => {
    e.preventDefault();
    scrollToId(href);
};

export default function Nav() {
    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#F8F6F0]/85 backdrop-blur-md border-b border-[#E5DDCF]">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
                <a href="#" onClick={goTop} data-testid="nav-brand" className="flex items-center gap-3">
                    <img src="/images/logo-dz.png" alt="Dinding Zikir" className="h-10 w-auto" />
                    <span className="font-display text-xl sm:text-2xl tracking-wide">dindingzikir</span>
                    <span dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:inline pt-1">
                        ذِكْر
                    </span>
                </a>
                <nav className="hidden md:flex items-center gap-8">
                    {LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={(e) => go(e, l.href)}
                            className="link-draw text-sm tracking-wide text-[#5C5650] hover:text-[#1F1D1B] transition-colors duration-300"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>
                <a
                    data-testid="nav-whatsapp-cta"
                    href={WA_GENERAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#1F1D1B] text-[#F8F6F0] px-4 sm:px-5 py-2.5 text-[13px] tracking-wide hover:bg-[#9D5438] transition-colors duration-500"
                >
                    <span className="hidden sm:inline">Pesan via WhatsApp</span>
                    <span className="sm:hidden">Pesan</span>
                    <WaIcon className="w-4 h-4" />
                </a>
            </div>
        </header>
    );
}
