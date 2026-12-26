import { WaIcon } from "./EnsoMark";
import { scrollToId, WA_GENERAL, PROMO_ACTIVE } from "@/data/site";
import { useLang } from "@/context/LanguageContext";

const LINKS = [
  { id: "Filosofi", en: "Philosophy", href: "#filosofi" },
  { id: "Katalog", en: "Catalog", href: "#katalog" },
  { id: "Galeri", en: "Gallery", href: "#galeri" },
  { id: "Tentangku", en: "About", href: "#tentang-kami" },
  { id: "Sedekah Karya", en: "Free Art", href: "#sedekah-karya" },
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

export default function Nav({ onOpenPromo }) {
  const { lang, setLang } = useLang();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#F8F6F0]/85 backdrop-blur-md border-b border-[#E5DDCF]">
      <div className="mx-auto max-w-7xl px-3 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-1.5 sm:gap-6">
        <a
          href="#"
          onClick={goTop}
          data-testid="nav-brand"
          className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0"
        >
          <img
            src="/images/logo-dz.png"
            alt="Dinding Zikir"
            className="h-7 sm:h-10 w-auto shrink-0"
          />
          <span className="font-display text-base sm:text-2xl tracking-wide whitespace-nowrap">
            dindingzikir
          </span>
          <span dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden lg:inline pt-1">
            ديني
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className={`link-draw text-sm tracking-wide transition-colors duration-300 ${
                l.href === "#sedekah-karya"
                  ? "font-semibold text-[#9D5438] hover:text-[#1F1D1B]"
                  : "text-[#5C5650] hover:text-[#1F1D1B]"
              }`}
            >
              {lang === "en" ? l.en : l.id}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href="#sedekah-karya"
            onClick={(e) => go(e, "#sedekah-karya")}
            className="md:hidden inline-flex items-center border border-[#8B5E3C]/40 bg-[#8B5E3C]/10 text-[#8B5E3C] px-2 py-1 text-[11px] font-semibold tracking-wider uppercase"
          >
            {lang === "en" ? "Free" : "Gratis"}
          </a>

          {PROMO_ACTIVE?.active && (
            <button
              type="button"
              onClick={onOpenPromo}
              data-testid="nav-promo-btn"
              className="inline-flex items-center gap-1.5 border border-[#9D5438]/40 bg-[#9D5438]/10 text-[#9D5438] px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider uppercase hover:bg-[#9D5438] hover:text-[#F8F6F0] transition-colors whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#9D5438] animate-pulse" />
              <span>PROMO</span>
            </button>
          )}

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-[#E5DDCF] bg-[#F8F6F0] px-1 sm:px-2 py-1 sm:py-1.5 text-[11px] sm:text-xs tracking-wider"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`px-1 sm:px-1.5 transition-colors ${
                lang === "id" ? "font-semibold text-[#1F1D1B]" : "text-[#8C847B] hover:text-[#1F1D1B]"
              }`}
            >
              ID
            </button>
            <span className="text-[#D4C9B8]">|</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-1 sm:px-1.5 transition-colors ${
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
            className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-[#5C3D2E] text-[#F8F6F0] px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-[13px] tracking-wide hover:bg-[#472F23] transition-colors duration-300 whitespace-nowrap"
          >
            <WaIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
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
