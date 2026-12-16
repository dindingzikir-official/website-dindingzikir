import { Reveal } from "./Reveal";
import { WaIcon } from "./EnsoMark";
import { WA_GENERAL } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function CtaBand() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="relative overflow-hidden bg-[#141312]">
      <div className="absolute inset-0">
        <img
          src="/images/sufistik/sufistik-closeup-misteriba.jpeg"
          alt="Misteri Ba' — Dinding Zikir Handcrafted Collection"
          className="w-full h-full object-cover object-right opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141312]/95 via-[#141312]/75 to-[#141312]/40" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-24 lg:py-32 text-[#F8F6F0]">
        <Reveal>
          <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#F8F6F0]/60">
            {isEn ? "dindingzikir · handcrafted collection" : "dindingzikir · koleksi karya tangan"}
          </p>
          <p dir="rtl" className="font-arabic text-2xl sm:text-3xl text-[#C97B54] pt-5">
            بِسْمِ اللَّهِ
          </p>
          <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] tracking-tight pt-4 max-w-2xl">
            {isEn ? (
              <>
                Adorn your walls, <em className="text-[#C97B54]">calm your heart.</em>
              </>
            ) : (
              <>
                Hiasi dinding, <em className="text-[#C97B54]">tenangkan hati.</em>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#F8F6F0]/75 leading-relaxed max-w-md pt-6">
            {isEn
              ? "Each piece is crafted one by one. Choose your favorite dhikr phrase, the right size, and we will prepare it for your home."
              : "Setiap karya dibuat satu per satu. Pilih kalimat zikir favorit Anda, ukuran yang pas, dan kami siapkan untuk rumah Anda."}
          </p>
          <a
            data-testid="ctaband-whatsapp"
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#9D5438] text-[#F8F6F0] px-7 py-4 text-sm tracking-wide mt-9 hover:bg-[#82432B] transition-colors"
          >
            {isEn ? "Order Your Artwork" : "Pesan Karya Anda"}
            <WaIcon className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
