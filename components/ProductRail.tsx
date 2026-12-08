"use client";

import { useEffect, useRef } from "react";
import { looks, products } from "@/data/looks";
import ProductCard from "./ProductCard";

type Props = {
  active: number;
  onSelect: (i: number) => void;
  onHoverChange?: (hovering: boolean) => void;
};

export default function ProductRail({ active, onSelect, onHoverChange }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(active);
  const fromScroll = useRef(false); // look change ta rail scroll theke eshechhe kina
  const programmatic = useRef(false); // code diye scroll hocche kina
  const firstRun = useRef(true);
  const endTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const armEnd = (ms: number) => {
    if (endTimer.current) clearTimeout(endTimer.current);
    endTimer.current = setTimeout(() => {
      programmatic.current = false;
    }, ms);
  };

  // look bodlale (click / arrow / autoplay), rail oi look er product e scroll korbe
  useEffect(() => {
    activeRef.current = active;

    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }

    const box = boxRef.current;
    const group = groupRefs.current[active];
    if (!box || !group) return;
    if (Math.abs(box.scrollTop - group.offsetTop) < 4) return;

    programmatic.current = true;
    armEnd(1000);
    box.scrollTo({
      top: group.offsetTop,
      behavior: firstRun.current ? "auto" : "smooth",
    });
    firstRun.current = false;
  }, [active]);

  useEffect(() => {
    return () => {
      if (endTimer.current) clearTimeout(endTimer.current);
    };
  }, []);

  // user mouse/touch diye scroll korle look bodlabe
  const handleScroll = () => {
    if (programmatic.current) {
      armEnd(150);
      return;
    }
    const box = boxRef.current;
    if (!box) return;

    const probe = box.scrollTop + 120;
    let idx = 0;
    groupRefs.current.forEach((g, i) => {
      if (g && g.offsetTop <= probe) idx = i;
    });

    if (idx !== activeRef.current) {
      fromScroll.current = true;
      activeRef.current = idx;
      onSelect(idx);
    }
  };

  return (
    <aside
      className="hidden h-full w-[245px] shrink-0 bg-white/50 lg:block"
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
    >
      <div
        ref={boxRef}
        onScroll={handleScroll}
        className="relative h-full overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {looks.map((look, i) => (
          <div
            key={look.id}
            ref={(el) => {
              groupRefs.current[i] = el;
            }}
            className={`transition-opacity duration-500 hover:opacity-100 ${
              i === active ? "opacity-100" : "opacity-40"
            }`}
          >
            {look.productIds.map((id) => (
              <ProductCard key={id} product={products[id]} />
            ))}
          </div>
        ))}

        {/* shesh look er product jeno upore ashte pare */}
        <div className="h-[50vh]" />
      </div>
    </aside>
  );
}