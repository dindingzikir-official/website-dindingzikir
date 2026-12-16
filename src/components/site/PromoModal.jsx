import { WaIcon } from "./EnsoMark";
import { PROMO_ACTIVE, waLink, scrollToId } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

export default function PromoModal({ open, onClose }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  if (!open || !PROMO_ACTIVE?.active) return null;

  const badge = isEn ? PROMO_ACTIVE.badge_en : PROMO_ACTIVE.badge;
  const title = isEn ? PROMO_ACTIVE.title_en : PROMO_ACTIVE.title;
  const subtitle = isEn ? PROMO_ACTIVE.subtitle_en : PROMO_ACTIVE.subtitle;
  const perks = isEn ? PROMO_ACTIVE.perks_en : PROMO_ACTIVE.perks;
  const validUntil = isEn ? PROMO_ACTIVE.validUntil_en : PROMO_ACTIVE.validUntil;
  const waText = isEn ? PROMO_ACTIVE.waText_en : PROMO_ACTIVE.waText;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E5DDCF] bg-[#F8F6F0] p-6 sm:p-8 text-[#1F1D1B] shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/10 text-sm text-[#1F1D1B] hover:bg-black hover:text-white transition"
        >
          ✕
        </button>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#9D5438]/12 border border-[#9D5438]/30 px-3.5 py-1 text-[11px] font-medium uppercase tracking-widest text-[#9D5438]">
          <span className="h-2 w-2 rounded-full bg-[#9D5438]" />
          {badge}
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl font-normal leading-tight text-[#1F1D1B]">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#5C5650]">
          {subtitle}
        </p>

        <ul className="mt-5 space-y-2.5 border-y border-[#E5DDCF] py-4 text-sm">
          {perks.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-0.5 text-[#9D5438] font-bold">✦</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between text-xs text-[#8C847A]">
          <span>{validUntil}</span>
          {PROMO_ACTIVE.code && (
            <span className="rounded bg-[#EFECE4] px-2.5 py-1 font-mono font-semibold text-[#1F1D1B]">
              {PROMO_ACTIVE.code}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <a
            href={waLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#5C3D2E] px-5 py-3 text-sm font-medium text-[#F8F6F0] hover:bg-[#472F23] transition"
          >
            <WaIcon className="w-4 h-4" />
            {isEn ? "Claim Promo via WhatsApp" : "Klaim Promo via WhatsApp"}
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              scrollToId("#katalog");
            }}
            className="rounded-full border border-[#D4C9B8] px-5 py-3 text-sm font-medium text-[#1F1D1B] hover:bg-[#EFECE4] transition"
          >
            {isEn ? "View Hampers" : "Lihat Paket"}
          </button>
        </div>
      </div>
    </div>
  );
}

