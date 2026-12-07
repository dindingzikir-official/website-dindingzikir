import { ZIKR } from "@/data/site";

function Row() {
    return (
        <div className="flex items-center shrink-0">
            {ZIKR.map((z) => (
                <span key={z.latin} className="flex items-center shrink-0">
                    <span dir="rtl" className="font-arabic text-xl sm:text-2xl text-[#1F1D1B] px-8 whitespace-nowrap">
                        {z.ar}
                    </span>
                    <span className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A] whitespace-nowrap">
                        {z.latin}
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
    return (
        <div data-testid="zikr-marquee" className="marquee border-y border-[#E5DDCF] bg-[#F2ECE1] py-5 overflow-hidden">
            <div className="marquee-track flex w-max">
                <Row />
                <div aria-hidden="true">
                    <Row />
                </div>
            </div>
        </div>
    );
}
