import { Reveal } from "./Reveal";

const POINTS = [
    {
        n: "01",
        t: "Tak sempurna, justru luhur",
        d: "Retak halus, serat kertas, dan tekstur plester dibiarkan apa adanya. Setiap karya lahir dari tangan — tak ada dua yang sama persis.",
    },
    {
        n: "02",
        t: "Ruang yang bernapas",
        d: "Kaligrafi diletakkan dengan banyak ruang kosong. Mata beristirahat, hati ikut tenang, ruangan tetap terasa lapang.",
    },
    {
        n: "03",
        t: "Pengingat yang menetap",
        d: "Bukan sekadar hiasan. Setiap kali pandangan singgah di dinding, ada satu kalimat zikir yang menyapa dan mengingatkan.",
    },
];

export default function Filosofi() {
    return (
        <section id="filosofi" className="py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal className="flex items-end justify-between gap-6 border-b border-[#E5DDCF] pb-8">
                    <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A]">01 — Filosofi</p>
                    <p dir="rtl" className="font-arabic text-lg text-[#9D5438] hidden sm:block">
                        ذِكْر
                    </p>
                </Reveal>

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 pt-12">
                    <Reveal className="lg:col-span-5">
                        <div className="overflow-hidden bg-[#FAF8F5] border border-[#E5DDCF] p-2.5">
                            <img
                                src="/images/filosofi_living.jpeg"
                                alt="Koleksi dindingzikir di ruang tamu bernuansa wabi-sabi"
                                className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-1000"
                            />
                        </div>
                        <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C847A] pt-4">
                            fig. 01 — Koleksi di ruang tamu
                        </p>
                    </Reveal>

                    <div className="lg:col-span-7 flex flex-col">
                        <Reveal>
                            <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight">
                                Wabi sabi: <em className="text-[#9D5438]">indah dalam</em> yang sederhana.
                            </h2>
                            <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed max-w-xl pt-6">
                                Di tengah hari yang serba cepat, rumah seharusnya menjadi tempat untuk pulang dan
                                menenangkan diri. dindingzikir memadukan filosofi wabi sabi — keindahan pada
                                ketidaksempurnaan dan tekstur alami — dengan kalimat zikir yang menenangkan jiwa.
                            </p>
                        </Reveal>

                        <div className="grid sm:grid-cols-3 gap-8 pt-10 lg:pt-14 mt-auto">
                            {POINTS.map((p, i) => (
                                <Reveal key={p.n} delay={i * 0.12} className="border-t border-[#1F1D1B] pt-5">
                                    <p className="font-mono-meta text-xs tracking-[0.25em] text-[#9D5438]">{p.n}</p>
                                    <h3 className="font-display text-xl sm:text-2xl leading-snug pt-2">{p.t}</h3>
                                    <p className="text-sm text-[#5C5650] leading-relaxed pt-3">{p.d}</p>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
