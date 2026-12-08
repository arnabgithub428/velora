"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { looks, products } from "@/data/looks";
import { useCart } from "@/store/cart";

export default function ProductStrip({ active }: { active: number }) {
  const look = looks[active];
  const add = useCart((s) => s.add);

  return (
    <div className="shrink-0 border-t border-ink/5 bg-white/60 lg:hidden">
      <motion.div
        key={look.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex snap-x gap-3 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {look.productIds.map((id) => {
          const item = products[id];
          return (
            <article
              key={id}
              className="relative w-[112px] shrink-0 snap-start rounded-xl border border-ink/10 bg-white/70 p-2"
            >
              <div className="flex h-20 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-full w-auto object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.12)]"
                />
              </div>
              <div className="mt-1.5 pr-5 text-[8px] uppercase tracking-[0.15em]">
                <p className="line-clamp-1">{item.name}</p>
                <p className="mt-0.5 text-muted">€{item.price}</p>
              </div>
              <button
                onClick={() => add(item.id)}
                aria-label={`Add ${item.name} to bag`}
                className="absolute bottom-2 right-2 text-ink/60"
              >
                <Plus size={14} strokeWidth={1.5} />
              </button>
            </article>
          );
        })}
      </motion.div>
    </div>
  );
}