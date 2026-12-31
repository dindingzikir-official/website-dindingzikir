import TentangKami from './components/site/TentangKami';
import FaqKebijakan from './components/site/FaqKebijakan';
import { useEffect, useState, Component } from "react";
import Lenis from "lenis";
import "@/App.css";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Filosofi from "@/components/site/Filosofi";
import CtaBand from "@/components/site/CtaBand";
import Katalog from "@/components/site/Katalog";
import Galeri from "@/components/site/Galeri";
import Testimoni from "@/components/site/Testimoni";
import Jurnal from "@/components/site/Jurnal";
import PaymentSection from "@/components/site/PaymentSection";
import Footer from "@/components/site/Footer";
import PromoModal from "@/components/site/PromoModal";
import { LanguageProvider } from "@/context/LanguageContext";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { err: false };
  }
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    return this.state.err ? (
      <div className="p-10 font-display text-2xl">Terjadi kesalahan. Muat ulang halaman.</div>
    ) : (
      this.props.children
    );
  }
}

function Site() {
  const [promoOpen, setPromoOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="bg-[#F8F6F0] text-[#1F1D1B] min-h-screen">
      <Nav onOpenPromo={() => setPromoOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <Filosofi />
        <CtaBand />
        <Katalog />
        <Galeri />
        <TentangKami />
        <FaqKebijakan />
        <Jurnal />
        <Testimoni />
        <PaymentSection />
      </main>
      <Footer />
      <PromoModal open={promoOpen} onClose={() => setPromoOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <Site />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
