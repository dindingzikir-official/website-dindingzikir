import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SIZES, HAMPERS_SIZES, FRAMES, formatRupiah, waLink } from "@/data/site";
import { WaIcon } from "./EnsoMark";
import { EASE } from "./Reveal";

export default function OrderDialog({ product, onClose }) {
    const [size, setSize] = useState("30x40");
    const [frame, setFrame] = useState("hitam");
    const [note, setNote] = useState("");

    useEffect(() => {
        if (product) {
            setSize("30x40");
            setFrame("hitam");
            setNote("");
        }
    }, [product]);

    useEffect(() => {
        const esc = (e) => {
            if (e.key === "Escape") onClose();
        };
        const lenis = window.__lenis;
        if (product) {
            lenis?.stop();
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", esc);
        }
        return () => {
            window.removeEventListener("keydown", esc);
            document.body.style.overflow = "";
            lenis?.start();
        };
    }, [product, onClose]);

    const isHampers = product?.category === "Hampers";
const availableSizes = isHampers ? HAMPERS_SIZES : SIZES;
const s = availableSizes.find((x) => x.id === size) || availableSizes[0];
    const est = product && s.mult ? product.base * s.mult : null;

    const submit = () => {
        const msg = [
            "Assalamu'alaikum dindingzikir, saya ingin memesan:",
            `• Karya: "${product.name}" (${product.series})`,
            `• Ukuran: ${s.label}`,
            `• Bingkai: ${FRAMES.find((f) => f.id === frame).label}`,
            note ? `• Catatan: ${note}` : "",
        ]
            .filter(Boolean)
            .join("\n");
        window.open(waLink(msg), "_blank");
        onClose();
    };

    return (
        <AnimatePresence>
            {product && (
                <motion.div
                    data-testid="order-dialog"
                    className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <div className="absolute inset-0 bg-[#1F1D1B]/60 backdrop-blur-sm" onClick={onClose} />
                    <motion.div
                        initial={{ y: 44, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 44, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="relative w-full max-w-md bg-[#F8F6F0] border border-[#E5DDCF] max-h-[92vh] overflow-y-auto"
                    >
                        <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4">
                                <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A] pt-2">
                                    Pesan karya
                                </p>
                                <button
                                    data-testid="order-dialog-close"
                                    onClick={onClose}
                                    aria-label="Tutup"
                                    className="w-9 h-9 flex items-center justify-center border border-[#E5DDCF] text-[#5C5650] hover:border-[#1F1D1B] hover:text-[#1F1D1B] transition-colors duration-300"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <p dir="rtl" className="font-arabic text-3xl text-[#1F1D1B] pt-3">
                                {product.arabic}
                            </p>
                            <h3 className="font-display text-2xl pt-1">
                                {product.name} <span className="text-[#8C847A] text-lg">· {product.series}</span>
                            </h3>

                            <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A] pt-7">
                                Ukuran
                            </p>
                            <div className="grid grid-cols-2 gap-2 pt-3">
                                {availableSizes.map((opt) => (
                                    <button
                                        key={opt.id}
                                        data-testid={`order-size-${opt.id}`}
                                        onClick={() => setSize(opt.id)}
                                        className={`px-4 py-3 text-sm border transition-colors duration-300 ${
                                            size === opt.id
                                                ? "bg-[#1F1D1B] text-[#F8F6F0] border-[#1F1D1B]"
                                                : "border-[#E5DDCF] text-[#5C5650] hover:border-[#1F1D1B]"
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A] pt-6">
                                Bingkai
                            </p>
                            <div className="grid gap-2 pt-3">
                                {FRAMES.map((opt) => (
                                    <button
                                        key={opt.id}
                                        data-testid={`order-frame-${opt.id}`}
                                        onClick={() => setFrame(opt.id)}
                                        className={`px-4 py-3 text-sm border text-left transition-colors duration-300 ${
                                            frame === opt.id
                                                ? "bg-[#1F1D1B] text-[#F8F6F0] border-[#1F1D1B]"
                                                : "border-[#E5DDCF] text-[#5C5650] hover:border-[#1F1D1B]"
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            <textarea
                                data-testid="order-notes"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                rows={2}
                                placeholder="Catatan (opsional) — warna dinding, keinginan khusus, dll."
                                className="w-full border border-[#E5DDCF] bg-transparent text-sm text-[#1F1D1B] placeholder:text-[#B4AB9E] p-3 mt-6 focus:outline-none focus:border-[#1F1D1B] transition-colors duration-300 resize-none"
                            />

                            <div className="flex items-end justify-between gap-4 pt-6 pb-2">
                                <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A]">
                                    Estimasi
                                </p>
                                <p data-testid="order-estimate" className="font-mono-meta text-sm text-[#6B4A2F] text-right">
                                    {est ? formatRupiah(est) : "Dikonfirmasi via WhatsApp"}
                                    <span className="block text-[10px] text-[#8C847A] tracking-normal normal-case pt-1">
                                        Termasuk bingkai · harga final via chat
                                    </span>
                                </p>
                            </div>

                            <button
                                data-testid="order-dialog-submit"
                                onClick={submit}
                                className="w-full inline-flex items-center justify-center gap-3 bg-[#1F1D1B] text-[#F8F6F0] py-4 text-sm tracking-wide hover:bg-[#128C7E] transition-colors duration-500"
                            >
                                Kirim Pesanan via WhatsApp
                                <WaIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
