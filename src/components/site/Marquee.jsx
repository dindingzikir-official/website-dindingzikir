import { useLang } from "@/context/LanguageContext";

const ITEMS_ID = [
  "Dilukis Tangan",
  "Bisa Custom Nama",
  "Siap Kirim",
  "Kartu Doa Tulisan Tangan",
  "Lihat Katalog Lengkap",
];

const ITEMS_EN = [
  "Hand-Painted",
  "Custom Name Available",
  "Ready to Ship",
  "Handwritten Prayer Card",
  "Explore Full Catalog",
];

function Row({ items }) {
  return (
    <div className="flex items-center shrink-0">
      {items.map((t) => (
        <span key={t} className="flex items-center shrink-0">
          <span className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A] whitespace-nowrap px-8">
            {t}
          </span>
          <span className="px-8 text-[#9D5438]" aria-hidden="true">
            •
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const { lang } = useLang();
  const items = lang === "en" ? ITEMS_EN : ITEMS_ID;

  return (
    <div
      data-testid="zikr-marquee"
      className="marquee border-y border-[#E5DDCF] bg-[#F2ECE1] py-5 overflow-hidden"
    >
      <div className="marquee-track flex w-max">
        <Row items={items} />
        <div aria-hidden="true">
          <Row items={items} />
        </div>
      </div>
    </div>
  );
}
