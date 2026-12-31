import React, { useState } from "react";
import { useLang } from "@/context/LanguageContext";

export default function PaymentSection() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const waMessage = isEn
    ? "Hello%20dindingzikir%2C%20I%20would%20like%20to%20confirm%20my%20payment%20for%20an%20artwork%20order."
    : "Halo%20dindingzikir%2C%20saya%20ingin%20konfirmasi%20pembayaran%20pesanan%20karya.";

  return (
    <section
      id="payment-methods"
      className="py-16 px-6 bg-[#F8F6F0] border-t border-[#e5e0d8] text-[#1c1b1a]"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-medium tracking-wide mb-3">
          {isEn ? "Payment Methods" : "Metode Pembayaran"}
        </h2>
        <p className="text-sm text-[#5a5650] leading-relaxed mb-10">
          {isEn
            ? "Select your preferred payment channel below, then send your transaction receipt via WhatsApp to confirm your order and shipping."
            : "Pilih kanal pembayaran di bawah ini, lalu kirimkan bukti transaksi melalui WhatsApp untuk konfirmasi pesanan dan pengiriman."}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* KARTU BANK BCA */}
          <div className="bg-white border border-[#dfd9ce] p-6 rounded">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-dashed border-[#e5e0d8]">
              <h3 className="text-lg font-semibold">Bank BCA</h3>
              <span className="text-xs px-2.5 py-1 bg-[#f0ece3] text-[#4a4640] rounded-sm">
                Indonesia (IDR)
              </span>
            </div>
            <p className="text-xs text-[#6e6a63] mb-1.5">
              {isEn ? "Account Number:" : "Nomor Rekening:"}
            </p>
            <div className="flex justify-between items-center bg-[#f7f5f0] border border-[#e2ddd3] px-3.5 py-2.5 rounded-sm mb-3">
              <span className="font-mono text-sm font-semibold tracking-wider">
                2861-2270-16
              </span>
              <button
                type="button"
                onClick={() => handleCopy("2861227016", "bca")}
                className="bg-[#1c1b1a] text-[#faf8f5] text-xs px-3 py-1.5 rounded-sm hover:opacity-80 transition"
              >
                {copiedId === "bca"
                  ? isEn
                    ? "Copied ✓"
                    : "Tersalin ✓"
                  : isEn
                  ? "Copy"
                  : "Salin"}
              </button>
            </div>
            <p className="text-xs text-[#3d3a36]">
              {isEn ? "Account Name: " : "a.n. "}
              <strong>M. Samsudin</strong>
            </p>
          </div>

          {/* KARTU PAYPAL */}
          <div className="bg-white border border-[#dfd9ce] p-6 rounded">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-dashed border-[#e5e0d8]">
              <h3 className="text-lg font-semibold">PayPal</h3>
              <span className="text-xs px-2.5 py-1 bg-[#f0ece3] text-[#4a4640] rounded-sm">
                International (USD)
              </span>
            </div>
            <p className="text-xs text-[#6e6a63] mb-1.5">
              {isEn ? "PayPal Account Email:" : "Email Akun PayPal:"}
            </p>
            <div className="flex justify-between items-center bg-[#f7f5f0] border border-[#e2ddd3] px-3.5 py-2.5 rounded-sm mb-3">
              <span className="font-mono text-sm font-semibold">
                diens2409@gmail.com
              </span>
              <button
                type="button"
                onClick={() => handleCopy("diens2409@gmail.com", "paypal")}
                className="bg-[#1c1b1a] text-[#faf8f5] text-xs px-3 py-1.5 rounded-sm hover:opacity-80 transition"
              >
                {copiedId === "paypal"
                  ? isEn
                    ? "Copied ✓"
                    : "Tersalin ✓"
                  : isEn
                  ? "Copy"
                  : "Salin"}
              </button>
            </div>
            <a
              href="https://paypal.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-[#1c1b1a] underline font-medium hover:opacity-75"
            >
              {isEn
                ? "Pay Directly via PayPal.Me →"
                : "Bayar Langsung via PayPal.Me →"}
            </a>
          </div>
        </div>

        {/* TOMBOL KONFIRMASI WHATSAPP */}
        <div className="mt-9">
          <a
            href={`https://wa.me{waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-7 py-3 bg-[#1c1b1a] text-[#faf8f5] text-sm tracking-wide rounded-sm hover:opacity-85 transition"
          >
            {isEn
              ? "Confirm Payment Receipt via WhatsApp"
              : "Konfirmasi Bukti Transfer via WhatsApp"}
          </a>
        </div>
      </div>
    </section>
  );
}
