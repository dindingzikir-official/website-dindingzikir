import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SIZES, HAMPERS_SIZES, FRAMES, formatRupiah, waLink } from "@/data/site";
import { WaIcon } from "./EnsoMark";
import { EASE } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function OrderDialog({ product, onClose }) {
  const [size, setSize] = useState("30x40");
  const [frame, setFrame] = useState("hitam");
  const [note, setNote] = useState("");
  const { lang } = useLanguage();
  const isEn = lang === "en";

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

  const isHampers = product?.series === "Hampers";
  const availableSizes = isHampers ? HAMPERS_SIZES : SIZES;
  const s = availableSizes.find((x) => x.id === size) || availableSizes[0];
  const selectedFrame = FRAMES.find((f) => f.id === frame) || FRAMES[0];
  const est = product && s.mult ? product.base * s.mult : null;

  const productName = product
    ? isEn && product.name_en
      ? product.name_en
      : product.name
    : "";
  const productSeries = product
    ? isEn && product.series_en
      ? product.series_en
      : product.series
    : "";

  const submit = () => {
    const sizeText = isEn && s.label_en ? s.label_en : s.label;
    const frameText =
      isEn && selectedFrame?.label_en
        ? selectedFrame.label_en
        : selectedFrame?.label;

    const lines = isEn
      ? [
          "Assalamu'alaikum dindingzikir, I would like to place an order:",
          "• Artwork: " + productName + " (" + productSeries + ")",
          "• Size: " + sizeText,
          "• Frame: " + frameText,
          note ? "• Notes: " + note : "",
        ]
      : [
          "Assalamu'alaikum dindingzikir, saya ingin memesan:",
          "• Karya: " + productName + " (" + productSeries + ")",
          "• Ukuran: " + sizeText,
          "• Bingkai: " + frameText,
          note ? "• Catatan: " + note : "",
        ];

    const msg = lines.filter(Boolean).join("\n");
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
          <div
            className="absolute inset-0 bg-[#1F1D1B]/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 44, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 44, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative w-full max-w-md bg-[#F8F6F0] border border-[#E5DDCF] max-h-[92vh] overflow-y-auto"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono-meta text-[11px] tracking-[0.3em] uppercase text-[#8C847A]">
                  {isEn ? "Order Artwork" : "Pesan Karya"}
                </p>
                <button
                  data-testid="order-dialog-close"
                  onClick={onClose}
                  aria-label={isEn ? "Close" : "Tutup"}
                  className="w-9 h-9 flex items-center justify-center border border-[#E5DDCF] text-[#1F1D1B] hover:border-[#1F1D1B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p
                dir="rtl"
                className="font-arabic text-3xl text-[#1F1D1B] pt-3"
              >
                {product.arabic}
              </p>
              <h3 className="font-display text-2xl pt-1">
                {productName}{" "}
                <span className="text-[#8C847A] text-lg">
                  · {productSeries}
                </span>
              </h3>

              <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A] pt-6">
                {isEn ? "Size" : "Ukuran"}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-3">
                {availableSizes.map((opt) => {
                  const btnClass =
                    size === opt.id
                      ? "px-4 py-3 text-sm border transition-colors duration-300 bg-[#1F1D1B] text-[#F8F6F0] border-[#1F1D1B]"
                      : "px-4 py-3 text-sm border transition-colors duration-300 border-[#E5DDCF] text-[#5C5650] hover:border-[#1F1D1B]";
                  return (
                    <button
                      key={opt.id}
                      data-testid={"order-size-" + opt.id}
                      onClick={() => setSize(opt.id)}
                      className={btnClass}
                    >
                      {isEn && opt.label_en ? opt.label_en : opt.label}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A] pt-6">
                {isEn ? "Frame" : "Bingkai"}
              </p>
              <div className="grid gap-2 pt-3">
                {FRAMES.map((opt) => {
                  const frameBtnClass =
                    frame === opt.id
                      ? "px-4 py-3 text-sm border text-left transition-colors duration-300 bg-[#1F1D1B] text-[#F8F6F0] border-[#1F1D1B]"
                      : "px-4 py-3 text-sm border text-left transition-colors duration-300 border-[#E5DDCF] text-[#5C5650] hover:border-[#1F1D1B]";
                  return (
                    <button
                      key={opt.id}
                      data-testid={"order-frame-" + opt.id}
                      onClick={() => setFrame(opt.id)}
                      className={frameBtnClass}
                    >
                      {isEn && opt.label_en ? opt.label_en : opt.label}
                    </button>
                  );
                })}
              </div>

              <textarea
                data-testid="order-notes"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder={
                  isEn
                    ? "Notes (optional) — wall color, special requests, etc."
                    : "Catatan (opsional) — warna dinding, keinginan khusus, dll."
                }
                className="w-full border border-[#E5DDCF] bg-transparent text-sm text-[#1F1D1B] placeholder:text-[#8C847A] p-3.5 mt-5 focus:outline-none focus:border-[#1F1D1B]"
              />

              <div className="flex items-end justify-between gap-4 pt-6 pb-2">
                <p className="font-mono-meta text-[11px] tracking-[0.25em] uppercase text-[#8C847A]">
                  {isEn ? "Estimate" : "Estimasi"}
                </p>
                <p
                  data-testid="order-estimate"
                  className="font-mono-meta text-sm text-[#6B4A2F] text-right"
                >
                  {est
                    ? formatRupiah(est)
                    : isEn
                    ? "Confirmed via WhatsApp"
                    : "Dikonfirmasi via WhatsApp"}
                  <span className="block text-[10px] text-[#8C847A] tracking-normal normal-case pt-1">
                    {isEn
                      ? "Includes frame · final price via chat"
                      : "Termasuk bingkai · harga final via chat"}
                  </span>
                </p>
              </div>

              <button
                data-testid="order-dialog-submit"
                onClick={submit}
                className="w-full inline-flex items-center justify-center gap-3 bg-[#1F1D1B] text-[#F8F6F0] py-4 mt-4 text-sm tracking-wide hover:bg-[#3A3530] transition-colors"
              >
                {isEn ? "Send Order via WhatsApp" : "Kirim Pesanan via WhatsApp"}
                <WaIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
