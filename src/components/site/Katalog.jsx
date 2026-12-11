import { useState } from "react";
import { Reveal } from "./Reveal";
import ProductArt from "./ProductArt";
import OrderDialog from "./OrderDialog";
import { PRODUCTS, waLink, formatRupiah } from "@/data/site";
import { WaIcon } from "./EnsoMark";
import { useLanguage } from "@/context/LanguageContext";

export default function Katalog() {
  const [orderFor, setOrderFor] = useState(null);
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section id="katalog" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex items-end justify-between gap-6 border-b border-[#E5DDCF] pb-6">
          <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A]">
            {isEn ? "02 — Catalogue" : "02 — Katalog"}
          </p>
          <p dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:block">
            فن
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 pt-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight">
              {isEn ? (
                <>
                  Words you <em className="text-[#9D5438]">wish to behold.</em>
                </>
              ) : (
                <>
                  Kalimat yang <em className="text-[#9D5438]">ingin Anda pandang.</em>
                </>
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-3">
            <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed max-w-md">
              {isEn ? (
                <>
                  Available in 20×20, 30×40, 50×70, 60×90 cm, or custom sizes. Tap{" "}
                  <span className="text-[#1F1D1B] font-medium">Order</span> to customize your piece, or the chat icon for direct inquiries.
                </>
              ) : (
                <>
                  Tersedia ukuran 20×20, 30×40, 50×70, 60×90 cm, atau custom. Tekan{" "}
                  <span className="text-[#1F1D1B] font-medium">Pesan</span> untuk menyusun pesanan, atau ikon chat untuk tanya langsung.
                </>
              )}
            </p>
          </Reveal>
        </div>

        <div className="space-y-20 lg:space-y-28 pt-16">
          {PRODUCTS.map((p, i) => {
            const series = isEn && p.series_en ? p.series_en : p.series;
            const tag = isEn && p.tag_en ? p.tag_en : p.tag;
            const name = isEn && p.name_en ? p.name_en : p.name;
            const medium = isEn && p.medium_en ? p.medium_en : p.medium;
            const desc = isEn && p.desc_en ? p.desc_en : p.desc;

            let waText = "Assalamu'alaikum dindingzikir, saya tertarik dengan karya " + name;
            if (isEn) {
              waText = "Assalamu'alaikum dindingzikir, I am interested in " + name;
            }

            const imgColClass = i % 2 ? "lg:col-span-7 group lg:order-2" : "lg:col-span-7 group";
            const textColClass = i % 2 ? "lg:col-span-5 lg:order-1" : "lg:col-span-5";

            return (
              <Reveal key={p.id}>
                <article
                  data-testid={"product-card-" + p.id}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div className={imgColClass}>
                    <ProductArt p={p} />
                  </div>

                  <div className={textColClass}>
                    <div className="flex items-center gap-3 font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A]">
                      <span>{series}</span>
                      <span className="h-px w-8 bg-[#DDD3C1]" aria-hidden="true" />
                      <span className="text-[#9D5438]">{tag}</span>
                    </div>
                    <p dir="rtl" className="font-arabic text-2xl sm:text-3xl text-[#1F1D1B] pt-5 text-left">
                      {isEn && p.arabic === "KHUSUS" ? "EXCLUSIVE" : p.arabic}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl pt-2 leading-tight">
                      {name}
                    </h3>
                    <p className="text-sm text-[#5C5650] pt-3">{medium}</p>
                    <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed pt-4 max-w-md">
                      {desc}
                    </p>
                    <p
                      data-testid={"product-price-" + p.id}
                      className="font-mono-meta text-sm tracking-wide text-[#6B4A2F] pt-5"
                    >
                      {isEn ? "From " : "Mulai "}
                      {formatRupiah(p.base)}
                      {p.id === "trilogi" ? (isEn ? " / set of 3" : " / set 3") : ""}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-7">
                      <button
                        data-testid={"product-order-" + p.id}
                        onClick={() => setOrderFor(p)}
                        className="bg-[#5C3D2E] text-[#F8F6F0] px-6 py-3.5 text-sm tracking-wide hover:bg-[#462D21] transition-colors"
                      >
                        {isEn ? "Order This Artwork" : "Pesan Karya Ini"}
                      </button>
                      <a
                        data-testid={"product-ask-" + p.id}
                        href={waLink(waText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={isEn ? "Ask via WhatsApp" : "Tanya via WhatsApp"}
                        className="w-12 h-12 flex items-center justify-center border border-[#E5DDCF] text-[#1F1D1B] hover:border-[#5C3D2E] transition-colors"
                      >
                        <WaIcon className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <OrderDialog product={orderFor} onClose={() => setOrderFor(null)} />
    </section>
  );
}
