"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import ProductRail from "@/components/ProductRail";
import ProductStrip from "@/components/ProductStrip";
import LookStage from "@/components/LookStage";
import LookInfo from "@/components/LookInfo";
import About from "@/components/About";
import FullGetup from "@/components/FullGetup";
import { looks } from "@/data/looks";
import Journal from "@/components/Journal";
import BestSellers from "@/components/BestSellers";
import Collections from "@/components/Collections";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const AUTOPLAY_MS = 5000;

export default function Home() {
  const [active, setActive] = useState(0); // Look 01 diye shuru
  const [railHover, setRailHover] = useState(false);
  const touchX = useRef<number | null>(null);

  const next = useCallback(
    () => setActive((a) => (a + 1) % looks.length),
    []
  );
  const prev = useCallback(
    () => setActive((a) => (a - 1 + looks.length) % looks.length),
    []
  );

  // autoplay: proti 5 second e porer look. Rail e mouse thakle pause hoy.
  useEffect(() => {
    if (railHover) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, railHover, next]);

  // phone e swipe: baam e tanle next, dane tanle previous
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) next();
    else prev();
  };

  return (
    <>
      {/* Runway (hero) */}
      <div id="runway" className="flex h-dvh flex-col p-3">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl bg-cream shadow-sm">
          <Header />
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <ProductRail
              active={active}
              onSelect={setActive}
              onHoverChange={setRailHover}
            />

            <main className="relative flex min-h-0 min-w-0 flex-1 flex-col lg:block">
              {/* stage */}
              <div
                className="relative min-h-0 flex-1 lg:absolute lg:inset-0"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <LookStage active={active} onSelect={setActive} />

                {/* next look arrow */}
                <button
                  onClick={next}
                  aria-label="Next look"
                  className="absolute right-1 top-1/2 z-20 -translate-y-1/2 rounded-full p-2 text-ink/35 transition hover:bg-white/50 hover:text-ink sm:right-3"
                >
                  <ChevronRight size={30} strokeWidth={1} />
                </button>
              </div>

              <LookInfo active={active} onSelect={setActive} />
            </main>

            {/* phone/tablet e niche product strip */}
            <ProductStrip active={active} />
          </div>
        </div>
      </div>

      {/* About */}
      <About />

      {/* Full getup */}
      <FullGetup />
      <BestSellers />
      <Collections />

      {/* Journal */}
      <Journal />

      <Reviews />
      <Services />
      <Newsletter />
      <Footer />
    </>
  );
}