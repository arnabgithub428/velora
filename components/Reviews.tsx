"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { products } from "@/data/looks";
import { reviews } from "@/data/shop";
import FloatingShapes from "@/components/FloatingShapes";

function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          className={
            i < value ? "fill-[#c2570c] text-[#c2570c]" : "text-ink/20"
          }
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const n = reviews.length;
  const review = reviews[index];
  const product = products[review.productId];
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / n;

  // auto slide: 7 second por por. Mouse thakle pause.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [index, paused, n]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + n) % n);

  return (
    <section
      id="reviews"
      className="relative isolate shrink-0 overflow-hidden bg-[#f7ecd2]/40 px-[var(--gutter)] py-16 sm:py-24"
    >
      <FloatingShapes variant="soft" />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        {/* left: summary */}
        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
            Reviews
          </p>
          <h2 className="mt-3 text-2xl uppercase tracking-[0.18em]">
            Loved by our customers
          </h2>
          <span className="mt-5 block h-px w-12 bg-[#c2570c]" />

          <div className="mt-8 flex items-end gap-5">
            <span
              className="leading-none"
              style={{
                fontFamily: '"Swiss721Outline", sans-serif',
                fontSize: "clamp(4.5rem, 9vw, 8rem)",
                color: "rgba(160, 120, 60, 0.55)",
              }}
            >
              {average.toFixed(1)}
            </span>
            <div className="pb-2">
              <Stars value={Math.round(average)} size={16} />
              <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-muted">
                Based on {n} reviews
              </p>
            </div>
          </div>
        </div>

        {/* right: quote */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[320px] rounded-3xl border border-ink/15 bg-white/60 p-6 sm:p-10">
            <span
              aria-hidden="true"
              className="absolute right-6 top-2 select-none font-serif text-8xl leading-none text-[#c2570c]/25"
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <Stars value={review.rating} />
                <p className="mt-5 font-serif text-2xl italic leading-snug sm:text-3xl">
                  {review.text}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7ecd2] text-sm">
                      {review.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em]">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-[0.25em] text-muted">
                        {review.city} · Verified buyer
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/70 p-2 pr-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 object-contain"
                    />
                    <p className="max-w-[140px] text-[9px] uppercase leading-snug tracking-[0.2em]">
                      {product.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6 lg:justify-start">
            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="rounded-full p-2 text-ink/40 transition hover:bg-white/60 hover:text-ink"
            >
              <ChevronLeft size={22} strokeWidth={1} />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Review ${i + 1}`}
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
              aria-label="Next review"
              className="rounded-full p-2 text-ink/40 transition hover:bg-white/60 hover:text-ink"
            >
              <ChevronRight size={22} strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}