"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/shop";
import FloatingShapes from "@/components/FloatingShapes";

export default function Collections() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="collections"
      className="relative isolate shrink-0 overflow-hidden bg-[#efe8dc] px-[var(--gutter)] py-16 sm:py-24"
    >
      <FloatingShapes variant="warm" />

      <div className="relative z-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
              Browse by category
            </p>
            <h2 className="mt-3 text-2xl uppercase tracking-[0.18em]">
              Shop by Collection
            </h2>
            <span className="mt-5 block h-px w-12 bg-[#c2570c]" />
          </div>
          <p className="max-w-xs text-[11px] leading-relaxed text-muted lg:text-right">
            Hover or tap a collection to open it.
          </p>
        </div>

        <div className="mt-12 flex h-[600px] flex-col gap-3 sm:h-[640px] lg:h-[560px] lg:flex-row">
          {collections.map((c, i) => {
            const on = i === active;
            return (
              <div
                key={c.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative basis-0 cursor-pointer overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ flexGrow: on ? 4 : 1, backgroundColor: c.tone }}
              >
                {/* title */}
                <div className="absolute left-5 top-5 z-10">
                  <p className="text-[9px] tracking-[0.25em] text-ink/50">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3
                    className={`mt-2 uppercase tracking-[0.18em] transition-all duration-500 ${
                      on ? "text-2xl" : "text-[11px]"
                    }`}
                  >
                    {c.title}
                  </h3>
                </div>

                {/* image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.cover}
                  alt=""
                  draggable={false}
                  className={`pointer-events-none absolute max-w-none select-none transition-all duration-700 ${
                    c.fit === "model"
                      ? "bottom-0 right-2 h-[108%] w-auto lg:right-6"
                      : "bottom-[10%] right-4 h-[55%] w-auto sm:h-[62%] lg:right-10 lg:h-[72%]"
                  } ${on ? "opacity-100" : "opacity-25"}`}
                />

                {/* details (shudhu khola panel e) */}
                <div
                  className={`absolute bottom-5 left-5 z-10 max-w-[48%] transition-all duration-500 sm:max-w-[260px] ${
                    on
                      ? "translate-y-0 opacity-100 delay-300"
                      : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <p className="text-[11px] leading-relaxed text-ink/70">
                    {c.blurb}
                  </p>
                  <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-muted">
                    {c.productIds.length} pieces
                  </p>
                  <a
                    href="#best-sellers"
                    className="mt-4 inline-flex items-center gap-3 border-b border-ink pb-0.5 text-[10px] uppercase tracking-[0.2em]"
                  >
                    Shop collection
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}