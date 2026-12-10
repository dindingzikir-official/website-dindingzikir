import { Reveal } from "./Reveal";

const POINTS = [
  {
    n: "01",
    t: "MAHABBAH / Cinta",
    d: "Hadiah yang lahir dari cinta. Karena setiap pemberian yang tulus, selalu berawal dari hati yang mencinta.",
  },
  {
    n: "02",
    t: "SIDQ / Kejujuran",
    d: "Hadiah yang jujur, dari tangan yang jujur. Tidak ada yang disembunyikan, semua lahir dari ketulusan.",
  },
  {
    n: "03",
    t: "TADHIYAH / Pengorbanan",
    d: "Setiap goresan adalah pengorbanan waktu, tenaga, dan hati. Karena hadiah terbaik selalu butuh pengorbanan.",
  },
  {
    n: "04",
    t: "WAFA / Kesetiaan",
    d: "Hadiah yang setia menemani. Digantung di dinding, diingat di hati, tidak luntur walau waktu berjalan.",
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
                                src="/images/hampers-ruang.jpeg"
                                alt="Hampers Dinding Zikir di ruang tamu"
                                className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-1000"
                            />
                        </div>
                        <p className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C847A] pt-4">
                            fig. 01 — HAMPERS MAHABBAH, SIDQ, TADHIYAH, WAFA
                        </p>
                    </Reveal>

                    <div className="lg:col-span-7 flex flex-col">
                        <Reveal>
                            <h2 className="font-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight">
                                Hampers yang: <em className="text-[#9D5438]">lahir dari</em> hati.
                            </h2>
                            <p className="text-sm sm:text-base text-[#5C5650] leading-relaxed max-w-xl pt-6">
                              Bukan sekadar hadiah. Setiap paket Hampers Dinding Zikir dibuat dengan tangan, 
                              ditulis dengan hati, dan diberi makna.MAHABBAH untuk cinta, SIDQ untuk kejujuran, TADHIYAH untuk pengorbanan, 
                              WAFA untuk kesetiaan. Hadiah yang tidak hanya dilihat, tapi juga dirasakan.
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
