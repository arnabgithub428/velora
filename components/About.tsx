"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";

const values = ["Considered fabrics", "Quiet silhouettes", "Made to last"];
const marqueeItems = Array.from({ length: 16 });

function MarqueeRow() {
    return (
        <div className="flex shrink-0 items-center" aria-hidden="true">
            {marqueeItems.map((_, i) => (
                <span
                    key={i}
                    className="flex items-center text-[11px] uppercase tracking-[0.35em] text-ink/60"
                >
                    velora
                    <span className="mx-8 h-1 w-1 rounded-full bg-[#c2570c]" />
                </span>
            ))}
        </div>
    );
}

export default function About() {
    return (
        <section
            id="about"
            className="relative shrink-0 overflow-hidden bg-cream px-3 pt-10 sm:pt-16"
        >
            <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
                {/* LEFT: butter card + watermark + model */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-20 h-[380px] sm:h-[520px] lg:h-[620px]"
                >
                    {/* butter card: baam e screen er edge porjonto, niche strip e lagano, shudhu upper-right round */}
                    <div
                        className="absolute bottom-0 right-0 top-0 rounded-tr-[2.5rem] bg-[#f7ecd2] sm:rounded-tr-[3.5rem]"
                        style={{ left: "-100vw" }}
                    />

                    {/* VELORA watermark: Swiss 721 Bold Outline */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[24%] -translate-x-[4%] select-none whitespace-nowrap text-center uppercase leading-none"
                        style={{
                            fontFamily: '"Swiss721Outline", sans-serif',
                            fontWeight: 400,
                            fontSize: "clamp(4rem, 12.5vw, 11.5rem)",
                            letterSpacing: "0.02em",
                            color: "rgba(160, 120, 60, 0.32)",
                            
                        }}
                    >
                        VELORA
                    </span>

                    {/* model: card er niche strip er upor porjonto nambe */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={asset("/about/about-model.png")}
                        alt="VELORA winter styling"
                        draggable={false}
                        className="absolute bottom-[-24px] left-1/2 z-20 h-auto w-[92%] max-w-none -translate-x-1/2 select-none object-contain drop-shadow-[0_18px_18px_rgba(60,40,10,0.18)] sm:w-[88%] lg:w-[84%]"
                    />
                </motion.div>

                {/* RIGHT: text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="px-3 pb-14 lg:px-0 lg:pb-10"
                >
                    <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
                        Our story
                    </p>
                    <h2 className="mt-3 text-2xl uppercase tracking-[0.18em] sm:text-3xl">
                        About Us
                    </h2>
                    <span className="mt-5 block h-px w-12 bg-[#c2570c]" />

                    <p
                        lang="en"
                        className="mt-6 text-justify text-[13.5px] leading-[1.95] text-ink/75 [hyphens:auto]"
                    >
                        VELORA is a quiet-luxury label made for the cooler months. We
                        design long, easy silhouettes in mohair, wool, satin and waxed
                        cotton, then pair them into complete looks so getting dressed
                        feels effortless. Every piece is cut to move with you, built to
                        last beyond a single season, and styled the way we would wear it
                        ourselves: simple, soft and a little weathered by the sea air.
                    </p>

                    <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[9px] uppercase tracking-[0.25em] text-muted">
                        {values.map((v) => (
                            <li key={v} className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-[#c2570c]" />
                                {v}
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#runway"
                        className="group mt-9 inline-flex items-center gap-4 rounded-full border border-ink/25 py-2 pl-6 pr-2 text-[10px] uppercase tracking-[0.2em] transition hover:border-ink hover:bg-ink hover:text-cream"
                    >
                        Explore the collection
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-cream transition group-hover:bg-[#c2570c]">
                            <ArrowRight
                                size={14}
                                strokeWidth={1.5}
                                className="transition group-hover:translate-x-0.5"
                            />
                        </span>
                    </a>
                </motion.div>
            </div>

            {/* sliding "velora" strip */}
            <div className="relative z-10 -mx-3 h-9 overflow-hidden bg-[#ddd5c9]">
                <motion.div
                    className="flex h-full w-max items-center"
                    initial={{ x: "0%" }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 35,
                        ease: "linear",
                        repeat: Infinity,
                        repeatType: "loop",
                    }}
                >
                    <MarqueeRow />
                    <MarqueeRow />
                </motion.div>
            </div>
        </section>
    );
}