import { EnsoMark, WaIcon } from "./EnsoMark";
import { scrollToId, WA_GENERAL } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const LINKS = [
  { id: "Filosofi", en: "Philosophy", href: "#filosofi" },
  { id: "Katalog", en: "Catalog", href: "#katalog" },
  { id: "Galeri", en: "Gallery", href: "#galeri" },
  { id: "Testimoni", en: "Reviews", href: "#testimoni" },
];

const goTop = (e) => {
  e.preventDefault();
  if (window._lenis) window._lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
};

const go = (e, href) => {
  e.preventDefault();
  scrollToId(href);
};

export default function Nav() {
  const { lang, setLang } = useLang();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#F8F6F0]/85 backdrop-blur-md border-b border-[#E5DDCF]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
        <a href="#" onClick={goTop} data-testid="nav-brand" className="flex items-center gap-3">
          <img src="/images/logo-dz.png" alt="Dinding Zikir" className="h-10 w-auto" />
          <span className="font-display text-xl sm:text-2xl tracking-wide">dindingzikir</span>
          <span dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:inline pt-1">
            ديني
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
              {lang === "en" ? l.en : l.id}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-[#E5DDCF] bg-[#F8F6F0] px-2 py-1.5 text-xs tracking-wider"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`px-1.5 transition-colors ${
                lang === "id" ? "font-semibold text-[#1F1D1B]" : "text-[#8C847B] hover:text-[#1F1D1B]"
              }`}
            >
              ID
            </button>
            <span className="text-[#D4C9B8]">|</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-1.5 transition-colors ${
                lang === "en" ? "font-semibold text-[#1F1D1B]" : "text-[#8C847B] hover:text-[#1F1D1B]"
              }`}
            >
              EN
            </button>
          </div>

          <a
            data-testid="nav-whatsapp-cta"
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#5C3D2E] text-[#F8F6F0] px-4 sm:px-5 py-2.5 text-[13px] tracking-wide hover:bg-[#472F23] transition-colors duration-300"
          >
            <WaIcon className="w-4 h-4" />
            <span className="hidden sm:inline">
              {lang === "en" ? "Order via WhatsApp" : "Pesan via WhatsApp"}
            </span>
            <span className="sm:hidden">{lang === "en" ? "Order" : "Pesan"}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
