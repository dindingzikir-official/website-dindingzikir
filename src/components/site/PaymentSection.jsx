import React, { useState } from "react";

export default function PaymentSection() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="payment-methods"
      className="py-16 px-6 bg-[#faf8f5] border-t border-[#e5e0d8] text-[#1c1b1a]"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-medium tracking-wide mb-3">
          Metode Pembayaran / Payment Methods
        </h2>
        <p className="text-sm text-[#5a5650] leading-relaxed mb-10">
          Pilih kanal pembayaran di bawah ini, lalu kirimkan bukti transaksi
          melalui WhatsApp untuk konfirmasi pengiriman.
          <br />
          <em className="text-xs">
            Select your preferred payment method below and send the receipt via
            WhatsApp to confirm your order.
          </em>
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
              Nomor Rekening / Account Number:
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
                {copiedId === "bca" ? "Tersalin ✓" : "Salin / Copy"}
              </button>
            </div>
            <p className="text-xs text-[#3d3a36]">
              a.n. <strong>M. Samsudin</strong>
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
              Email Akun / PayPal Account:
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
                {copiedId === "paypal" ? "Tersalin ✓" : "Salin / Copy"}
              </button>
            </div>
             <a
              href="https://paypal.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-[#1c1b1a] underline font-medium hover:opacity-75"
            >
              Bayar Langsung via PayPal.Me &rarr;
            </a>
          </div>
        </div>

        {/* TOMBOL KONFIRMASI WHATSAPP */}
        <div className="mt-9">
          <a
            href="https://wa.me."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-7 py-3 bg-[#1c1b1a] text-[#faf8f5] text-sm tracking-wide rounded-sm hover:opacity-85 transition"
          >
            Konfirmasi Bukti Transfer via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
