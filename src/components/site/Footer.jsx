import { Reveal } from "./Reveal";
import { WaIcon } from "./EnsoMark";
import { WA_GENERAL, WA_DISPLAY, scrollToId } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const LINKS = [
  { label: "Filosofi", label_en: "Philosophy", href: "#filosofi" },
  { label: "Katalog", label_en: "Catalogue", href: "#katalog" },
  { label: "Galeri", label_en: "Gallery", href: "#galeri" },
  { label: "Testimoni", label_en: "Testimonials", href: "#testimoni" },
];

export default function Footer() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <footer className="bg-[#1F1D1B] text-[#F8F6F0] relative overflow-hidden">
      <p
        dir="rtl"
        aria-hidden="true"
        className="font-arabic absolute -right-4 top-6 text-[16rem] leading-none text-[#F8F6F0]/[0.04] pointer-events-none select-none"
      >
        ذكر
      </p>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 lg:py-28">
        <Reveal>
          <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#F8F6F0]/60">
            {isEn ? "Orders & consultation" : "Pemesanan & konsultasi"}
          </p>
          <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] tracking-tight pt-5 pb-8 max-w-2xl">
            {isEn ? (
              <>
                Dhikr that settles on the walls of <em className="text-[#C97B54]">your home.</em>
              </>
            ) : (
              <>
                Zikir yang menetap di dinding rumah <em className="text-[#C97B54]">Anda.</em>
              </>
            )}
          </h2>
          <a
            data-testid="footer-whatsapp-cta"
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#9D5438] text-[#F8F6F0] px-8 py-4 text-sm tracking-wide hover:bg-[#82432B] transition-colors"
          >
            {isEn
              ? Chat WhatsApp — ${WA_DISPLAY}
              : Chat WhatsApp — ${WA_DISPLAY}}
            <WaIcon className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-10 pt-16 lg:pt-20">
          <div>
            <p className="font-display text-2xl">dindingzikir</p>
            <p className="text-sm text-[#F8F6F0]/60 leading-relaxed pt-3 max-w-xs">
              {isEn
                ? "Handcrafted dhikr calligraphy wall art with a wabi-sabi touch — simple, imperfect, and calming."
                : "Seni dinding kaligrafi zikir buatan tangan bernuansa wabi sabi — sederhana, tak sempurna, dan menenangkan."}
            </p>
          </div>

          <div>
            <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#F8F6F0]/50">
              {isEn ? "Navigation" : "Navigasi"}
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
                  {isEn && l.label_en ? l.label_en : l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#F8F6F0]/50">
              {isEn ? "Available sizes" : "Ukuran tersedia"}
            </p>
            <p className="text-sm text-[#F8F6F0]/75 leading-loose pt-4">
              30 × 40 cm
              <br />
              50 × 70 cm
              <br />
              60 × 90 cm
              <br />
              {isEn ? "Custom — via WhatsApp" : "Custom — via WhatsApp"}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#F8F6F0]/10 pt-8 mt-14">
          <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#F8F6F0]/50">
            {isEn
              ? "© dindingzikir — Wabi Sabi Dhikr Wall Art"
              : "© dindingzikir — Seni Dinding Zikir Wabi Sabi"}
          </p>
          <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#F8F6F0]/50">
            {isEn
              ? "Handcrafted, with mindfulness"
              : "Buatan tangan, dengan ketelitian"}
          </p>
        </div>
      </div>
    </footer>
  );
}
