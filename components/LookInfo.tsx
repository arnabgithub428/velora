"use client";

import { AnimatePresence, motion } from "framer-motion";
import { looks } from "@/data/looks";
import { useCart } from "@/store/cart";

type Props = { active: number; onSelect: (i: number) => void };

export default function LookInfo({ active, onSelect }: Props) {
  const look = looks[active];
  const addMany = useCart((s) => s.addMany);

  const shopButton = (
    <button
      onClick={() => addMany(look.productIds)}
      className="border-b border-ink pb-0.5 text-[10px] uppercase tracking-[0.2em]"
    >
      Shop the look
    </button>
  );

  const dots = (
    <div className="flex items-center gap-2">
      {looks.map((l, i) => (
        <button
          key={l.id}
          onClick={() => onSelect(i)}
          aria-label={`Go to look ${l.number}`}
          className={`h-1.5 rounded-full transition-all duration-500 ${
            i === active
              ? "w-7 bg-[#c2570c]"
              : "w-1.5 bg-ink/25 hover:bg-ink/50"
          }`}
        />
      ))}
    </div>
  );

  return (
    <>
      {/* top right (stage er upor) */}
      <div className="pointer-events-none absolute right-4 top-4 z-10 max-w-[65%] text-right sm:right-6 sm:top-6 lg:right-10 lg:top-8 lg:max-w-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={look.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
              {look.collection}
            </p>
            <h2 className="mt-2 text-sm uppercase tracking-[0.18em] sm:text-xl lg:mt-3 lg:text-2xl">
              {look.season}
            </h2>
            <p className="ml-auto mt-5 hidden text-[11px] leading-relaxed text-muted lg:block">
              {look.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* bottom: desktop e stage er upor, phone e stage er niche bar */}
      <div className="relative z-10 px-4 pb-3 pt-3 sm:px-6 lg:absolute lg:bottom-8 lg:right-10 lg:p-0 lg:text-right">
        <div className="flex items-end justify-between gap-4 lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={look.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-serif text-xl italic sm:text-2xl lg:text-3xl">
                {look.title}
              </p>
              <p className="mt-0.5 text-2xl font-light uppercase tracking-[0.2em] sm:text-3xl lg:mt-1 lg:text-4xl">
                Look <span className="text-[#c2570c]">{look.number}</span>
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="lg:hidden">{shopButton}</div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-6 lg:mt-5 lg:justify-end">
          <div className="hidden lg:block">{shopButton}</div>
          {dots}
        </div>
      </div>
    </>
  );
}