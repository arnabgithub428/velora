"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Heart, Plus } from "lucide-react";
import { products } from "@/data/looks";
import { badges, bestSellerIds, genderOf } from "@/data/shop";
import { useCart } from "@/store/cart";
import FloatingShapes from "@/components/FloatingShapes";

type Tab = "all" | "female" | "male";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "female", label: "Women" },
  { id: "male", label: "Men" },
];

const tones = ["#f7ecd2", "#e9dfd3", "#dde3d2", "#ecd9c4"];

function Tile({
  id,
  rank,
  tone,
}: {
  id: string;
  rank: number;
  tone: string;
}) {
  const item = products[id];
  const add = useCart((s) => s.add);
  const toggleWish = useCart((s) => s.toggleWish);
  const wished = useCart((s) => s.wishlist.includes(id));
  const [added, setAdded] = useState(false);
  const badge = badges[id];

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: ((rank - 1) % 4) * 0.08 }}
      className={`group ${rank % 2 === 0 ? "mt-8 lg:mt-12" : ""}`}
    >
      <div
        className="relative aspect-[3/4] overflow-hidden rounded-3xl"
        style={{ backgroundColor: tone }}
      >
        {/* boro outline rank number */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-2 select-none leading-none"
          style={{
            fontFamily: '"Swiss721Outline", sans-serif',
            fontSize: "clamp(4rem, 8vw, 7.5rem)",
            color: "rgba(160, 120, 60, 0.38)",
          }}
        >
          {String(rank).padStart(2, "0")}
        </span>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          draggable={false}
          className="absolute bottom-[17%] left-1/2 h-[62%] w-auto max-w-none -translate-x-1/2 select-none drop-shadow-[0_14px_14px_rgba(60,40,10,0.18)] transition-transform duration-500 group-hover:scale-105"
        />

        <button
          onClick={() => toggleWish(id)}
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/70 transition hover:bg-white"
        >
          <Heart
            size={14}
            strokeWidth={1.5}
            className={wished ? "fill-[#c2570c] text-[#c2570c]" : "text-ink"}
          />
        </button>

        <button
          onClick={() => {
            add(id);
            setAdded(true);
          }}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-[10px] uppercase tracking-[0.2em] text-cream transition hover:bg-[#c2570c] lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          {added ? (
            <>
              <Check size={13} strokeWidth={1.5} /> Added
            </>
          ) : (
            <>
              <Plus size={13} strokeWidth={1.5} /> Add to bag
            </>
          )}
        </button>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          {badge && (
            <p className="mb-1 text-[8px] uppercase tracking-[0.25em] text-[#c2570c]">
              {badge}
            </p>
          )}
          <p className="line-clamp-2 text-[10px] uppercase tracking-[0.2em]">
            {item.name}
          </p>
        </div>
        <p className="shrink-0 text-[11px] tracking-[0.1em] text-muted">
          €{item.price}
        </p>
      </div>
    </motion.article>
  );
}

export default function BestSellers() {
  const [tab, setTab] = useState<Tab>("all");

  const list = useMemo(
    () =>
      bestSellerIds
        .filter((id) => tab === "all" || genderOf[id] === tab)
        .slice(0, 8),
    [tab]
  );

  return (
    <section
      id="best-sellers"
      className="relative isolate shrink-0 overflow-hidden bg-cream px-[var(--gutter)] py-16 sm:py-24"
    >
      <FloatingShapes variant="light" />

      <div className="relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
              Most loved this season
            </p>
            <h2 className="mt-3 text-2xl uppercase tracking-[0.18em]">
              Best Sellers
            </h2>
            <span className="mt-5 block h-px w-12 bg-[#c2570c]" />
          </div>

          <div className="flex gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                aria-pressed={t.id === tab}
                className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition ${
                  t.id === tab
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/15 text-muted hover:border-ink/40 hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 pb-12 lg:grid-cols-4 lg:gap-x-6">
          {list.map((id, i) => (
            <Tile
              key={`${tab}-${id}`}
              id={id}
              rank={i + 1}
              tone={tones[i % tones.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}