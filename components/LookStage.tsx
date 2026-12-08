"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { looks } from "@/data/looks";

type Slot = {
  left: string;
  height: string;
  blur: number;
  opacity: number;
  z: number;
};

/* ---------- DESKTOP ---------- */
const desktopSlots: Slot[] = [
  { left: "30%", height: "84%", blur: 0, opacity: 1, z: 6 },
  { left: "54%", height: "64%", blur: 0, opacity: 1, z: 5 },
  { left: "67%", height: "56%", blur: 0, opacity: 1, z: 4 },
  { left: "78%", height: "50%", blur: 4, opacity: 0.75, z: 3 },
  { left: "88%", height: "46%", blur: 7, opacity: 0.5, z: 2 },
];
const hiddenRight: Slot = { left: "100%", height: "44%", blur: 8, opacity: 0, z: 1 };
const hiddenLeft: Slot = { left: "-5%", height: "84%", blur: 6, opacity: 0, z: 1 };

function getDesktopSlot(offset: number, total: number): Slot {
  if (offset < desktopSlots.length) return desktopSlots[offset];
  if (offset === total - 1) return hiddenLeft;
  return hiddenRight;
}

/* ---------- PHONE / TABLET: majhe boro, dui pashe choto ---------- */
const mobileMain: Slot = { left: "50%", height: "80%", blur: 0, opacity: 1, z: 6 };
const mobileRight: Slot = { left: "88%", height: "58%", blur: 3, opacity: 0.55, z: 5 };
const mobileLeft: Slot = { left: "12%", height: "58%", blur: 3, opacity: 0.55, z: 4 };
const mobileHiddenLeft: Slot = { left: "-25%", height: "58%", blur: 6, opacity: 0, z: 1 };
const mobileHiddenRight: Slot = { left: "125%", height: "58%", blur: 6, opacity: 0, z: 1 };

function getMobileSlot(offset: number, total: number): Slot {
  if (offset === 0) return mobileMain;
  if (offset === 1) return mobileRight;
  if (offset === total - 1) return mobileLeft;
  if (offset === total - 2) return mobileHiddenLeft;
  return mobileHiddenRight;
}

// null = ekhono jana jayni (shuru te flicker na hoy)
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

type Props = { active: number; onSelect: (i: number) => void };

export default function LookStage({ active, onSelect }: Props) {
  const n = looks.length;
  const isDesktop = useIsDesktop();

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-cream via-stage to-stage">
      {isDesktop !== null &&
        looks.map((look, i) => {
          const offset = (i - active + n) % n;
          const slot = isDesktop
            ? getDesktopSlot(offset, n)
            : getMobileSlot(offset, n);

          return (
            <motion.button
              key={look.id}
              onClick={() => onSelect(i)}
              aria-label={`Look ${look.number}: ${look.title}`}
              className="absolute bottom-[6%] origin-bottom cursor-pointer lg:bottom-[9%]"
              initial={false}
              animate={{
                left: slot.left,
                height: slot.height,
                opacity: slot.opacity,
                filter: `blur(${slot.blur}px)`,
              }}
              style={{
                zIndex: slot.z,
                x: "-50%",
                pointerEvents: slot.opacity === 0 ? "none" : "auto",
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={look.model}
                alt={look.title}
                draggable={false}
                className="h-full w-auto max-w-none select-none"
              />
              <span className="pointer-events-none absolute -bottom-2 left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full bg-black/25 blur-md" />
            </motion.button>
          );
        })}
    </div>
  );
}