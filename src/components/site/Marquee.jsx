function Row() {
    return (
        <div className="flex items-center shrink-0">
            {["Dilukis Tangan", "Bisa Custom Nama", "Siap Kirim", "Kartu Doa Tulisan Tangan", "Tasbih Kayu", "Lihat Katalog Lengkap"].map((t) => (
  <span key={t} className="flex items-center shrink-0">
    <span className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A] whitespace-nowrap px-8">
      {t}
    </span>
    <span className="px-8 text-[#9D5438]" aria-hidden="true">
      -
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
