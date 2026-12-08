"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { looks, products } from "@/data/looks";
import { useCart } from "@/store/cart";

type Gender = "male" | "female";

const genders: { id: Gender; label: string }[] = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function FullGetup() {
  const [gender, setGender] = useState<Gender>("female");
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState(false);

  const add = useCart((s) => s.add);
  const addMany = useCart((s) => s.addMany);

  const list = useMemo(
    () => looks.filter((l) => l.gender === gender),
    [gender]
  );
  const look = list[index];
  const items = look.productIds.map((id) => products[id]);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  // "Added" message 1.8 second por chole jay
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  const selectGender = (g: Gender) => {
    if (g === gender) return;
    setGender(g);
    setIndex(0);
    setAdded(false);
  };

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + list.length) % list.length);
    setAdded(false);
  };

  const pick = (i: number) => {
    setIndex(i);
    setAdded(false);
  };

  const addAll = () => {
    addMany(look.productIds);
    setAdded(true);
  };

  return (
    <section id="getup" className="relative shrink-0 bg-cream px-3 py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-x-10 gap-y-10 lg:grid-cols-[190px_1fr_440px] lg:grid-rows-[auto_1fr]">
        {/* HEADING (Autumn Winter heading er style) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="px-3 text-left lg:col-start-3 lg:row-start-1 lg:px-0 lg:text-right"
        >
          <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
            Full getup
          </p>
          <h2 className="mt-3 text-2xl uppercase tracking-[0.18em]">
            Choose your full getup
          </h2>
          <p className="mt-5 max-w-xs text-[11px] leading-relaxed text-muted lg:ml-auto">
            Everything you see on the model, from collar to hem. Take the whole
            look home in a single tap.
          </p>
        </motion.div>

        {/* LEFT: Male / Female */}
        <div className="px-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center lg:px-0">
          <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
            Select
          </p>
          <div className="mt-4 flex gap-3 lg:flex-col">
            {genders.map((g) => {
              const on = g.id === gender;
              const count = looks.filter((l) => l.gender === g.id).length;
              return (
                <button
                  key={g.id}
                  onClick={() => selectGender(g.id)}
                  aria-pressed={on}
                  className={`flex flex-1 items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition lg:flex-none ${
                    on
                      ? "border-ink bg-white shadow-sm"
                      : "border-ink/15 hover:border-ink/40"
                  }`}
                >
                  <span>
                    <span
                      className={`block text-[11px] uppercase tracking-[0.2em] ${
                        on ? "text-ink" : "text-muted"
                      }`}
                    >
                      {g.label}
                    </span>
                    <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-muted">
                      {count} looks
                    </span>
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      on ? "bg-[#c2570c]" : "bg-ink/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* MIDDLE: model */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="relative h-[460px] sm:h-[600px] lg:h-[700px]">
            {/* soft butter circle */}
            <div className="absolute left-1/2 top-[52%] aspect-square h-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7ecd2]" />
            <div className="absolute left-1/2 top-[52%] aspect-square h-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c2570c]/15" />
            {/* ground shadow */}
            <div className="absolute bottom-[3%] left-1/2 h-4 w-[38%] -translate-x-1/2 rounded-full bg-black/20 blur-xl" />

            <div className="absolute inset-x-0 bottom-[2%] top-[3%] flex items-end justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={look.id}
                  src={look.model}
                  alt={look.title}
                  draggable={false}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-auto max-w-none select-none object-contain drop-shadow-[0_18px_18px_rgba(60,40,10,0.15)]"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* look switcher */}
          {list.length > 1 && (
            <div className="mt-5 flex items-center justify-center gap-6">
              <button
                onClick={() => go(-1)}
                aria-label="Previous look"
                className="rounded-full p-2 text-ink/40 transition hover:bg-white/60 hover:text-ink"
              >
                <ChevronLeft size={22} strokeWidth={1} />
              </button>
              <div className="flex items-center gap-2">
                {list.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => pick(i)}
                    aria-label={`Look ${l.number}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === index
                        ? "w-7 bg-[#c2570c]"
                        : "w-1.5 bg-ink/25 hover:bg-ink/50"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                aria-label="Next look"
                className="rounded-full p-2 text-ink/40 transition hover:bg-white/60 hover:text-ink"
              >
                <ChevronRight size={22} strokeWidth={1} />
              </button>
            </div>
          )}
          <p className="mt-3 text-center text-[10px] uppercase tracking-[0.25em] text-muted">
            Look <span className="text-[#c2570c]">{look.number}</span> ·{" "}
            {look.title}
          </p>
        </div>

        {/* RIGHT: bordered boxes + total */}
        <div className="flex flex-col px-3 lg:col-start-3 lg:row-start-2 lg:h-[700px] lg:px-0">
          <motion.div
            key={look.id}
            variants={container}
            initial="hidden"
            animate="show"
            className="grid flex-1 grid-cols-2 content-start gap-3"
          >
            {items.map((item, i) => {
              const lastOdd = items.length % 2 === 1 && i === items.length - 1;
              return (
                <motion.div
                  key={item.id}
                  variants={itemAnim}
                  className={`group relative flex flex-col rounded-2xl border border-ink/15 bg-white/60 p-3 transition hover:border-ink/40 hover:bg-white ${
                    lastOdd ? "col-span-2" : ""
                  }`}
                >
                  <span className="absolute left-3 top-3 text-[9px] tracking-[0.2em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-28 items-center justify-center sm:h-32">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full w-auto object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.12)]"
                    />
                  </div>
                  <div className="mt-2 pr-7 text-[9px] uppercase tracking-[0.2em]">
                    <p className="line-clamp-2">{item.name}</p>
                    <p className="mt-1 text-muted">€{item.price}</p>
                  </div>
                  <button
                    onClick={() => add(item.id)}
                    aria-label={`Add ${item.name} to bag`}
                    className="absolute bottom-3 right-3 text-ink/60 transition hover:text-[#c2570c]"
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
                Full getup · {items.length} pieces
              </p>
              <p className="mt-1 text-2xl font-light tracking-[0.08em]">
                €{total}
              </p>
            </div>
            <button
              onClick={addAll}
              className="inline-flex items-center gap-4 rounded-full bg-ink py-2 pl-6 pr-2 text-[10px] uppercase tracking-[0.2em] text-cream transition hover:bg-[#c2570c]"
            >
              {added ? "Added to bag" : "Add full getup"}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-ink">
                {added ? (
                  <Check size={14} strokeWidth={1.5} />
                ) : (
                  <ShoppingBag size={14} strokeWidth={1.5} />
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}