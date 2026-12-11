import { useState } from "react";
import { Reveal } from "./Reveal";
import ProductArt from "./ProductArt";
import OrderDialog from "./OrderDialog";
import { PRODUCTS, waLink, formatRupiah } from "@/data/site";
import { WaIcon } from "./EnsoMark";

export default function Katalog() {
    const [orderFor, setOrderFor] = useState(null);

    return (
        <section id="katalog" className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal className="flex items-end justify-between gap-6 border-b border-[#E5DDCF] pb-8">
                    <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A]">02 — Katalog</p>
                    <p dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:block">
                        ذِكْر
                    </p>
                </Reveal>

                <div className="grid lg:grid-cols-12 gap-8 pt-12">
                    <Reveal className="lg:col-span-7">
                        <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight">
                            Kalimat yang <em className="text-[#9D5438]">ingin Anda pandang.</em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1} className="lg:col-span-5 lg:pt-3">
                        <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed max-w-md">
                            Tersedia ukuran 20x20, 30×40, 50×70, 60×90 cm, atau custom. Tekan{" "}
                            <span className="text-[#1F1D1B] font-medium">Pesan</span> untuk menyusun pesanan, atau
                            ikon chat untuk tanya langsung.
                        </p>
                    </Reveal>
                </div>

                <div className="space-y-20 lg:space-y-28 pt-16">
                    {PRODUCTS.map((p, i) => (
                        <Reveal key={p.id}>
                            <article
                                data-testid={`product-card-${p.id}`}
                                className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                            >
                                <div className={`lg:col-span-7 group ${i % 2 ? "lg:order-2" : ""}`}>
                                    <ProductArt p={p} />
                                </div>

                                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                                    <div className="flex items-center gap-3 font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A]">
                                        <span>{p.series}</span>
                                        <span className="h-px w-8 bg-[#DDD3C1]" aria-hidden="true" />
                                        <span className="text-[#9D5438]">{p.tag}</span>
                                    </div>
                                    <p dir="rtl" className="font-arabic text-2xl sm:text-3xl text-[#1F1D1B] pt-5 text-left">
                                        {p.arabic}
                                    </p>
                                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl pt-2 leading-tight">
                                        {p.name}
                                    </h3>
                                    <p className="text-sm text-[#5C5650] pt-3">{p.medium}</p>
                                    <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed pt-4 max-w-md">
                                        {p.desc}
                                    </p>
                                    <p
                                        data-testid={`product-price-${p.id}`}
                                        className="font-mono-meta text-sm tracking-wide text-[#6B4A2F] pt-5"
                                    >
                                        Mulai {formatRupiah(p.base)}
                                        {p.id === "trilogi" ? " / set 3" : ""}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-4 pt-7">
                                        <button
                                            data-testid={`product-order-${p.id}`}
                                            onClick={() => setOrderFor(p)}
                                            className="bg-[#5C3D2E] text-[#F8F6F0] px-6 py-3.5 text-sm tracking-wide hover:bg-[#472F23] transition-colors duration-500"
                                        >
                                            Pesan Karya Ini
                                        </button>
                                        <a
                                            data-testid={`product-ask-${p.id}`}
                                            href={waLink(
                                                `Assalamu'alaikum dindingzikir, saya tertarik dengan karya "${p.name}". Boleh minta info ketersediaan & proses pemesanannya?`
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Tanya ${p.name} via WhatsApp`}
                                            className="w-12 h-12 flex items-center justify-center border border-[#E5DDCF] text-[#1F1D1B] hover:border-[#25D366] hover:text-[#128C7E] transition-colors duration-300"
                                        >
                                            <WaIcon className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>

            <OrderDialog product={orderFor} onClose={() => setOrderFor(null)} />
        </section>
    );
}
