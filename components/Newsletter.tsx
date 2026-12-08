"use client";
import { asset } from "@/lib/asset";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true); // TODO: backend/email service e pathano
  };

  return (
    <section
      id="newsletter"
      className="shrink-0 bg-cream px-[var(--gutter)] py-16 sm:py-24"
    >
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink text-cream sm:rounded-[2.5rem]">
        <FloatingShapes variant="dark" />

        {/* ghurte thaka badge */}
        <div className="absolute right-5 top-5 z-20 h-24 w-24 sm:right-8 sm:top-8 sm:h-28 sm:w-28 lg:h-32 lg:w-32">
          <motion.svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <path
                id="velora-badge-circle"
                d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
              />
            </defs>
            <text fill="#f7ecd2" fontSize="10">
              <textPath
                href="#velora-badge-circle"
                textLength="284"
                lengthAdjust="spacing"
              >
                10% OFF YOUR FIRST ORDER ·
              </textPath>
            </text>
          </motion.svg>
          <span className="absolute inset-0 flex items-center justify-center font-serif text-2xl italic text-[#f7ecd2] lg:text-3xl">
            10%
          </span>
        </div>

        <div className="relative z-10 grid lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          {/* left: text + form */}
          <div className="p-7 pb-6 sm:p-12 lg:p-16">
            <p className="text-[9px] uppercase tracking-[0.25em] text-cream/60">
              Newsletter
            </p>
            <h2 className="mt-4 max-w-md pr-24 font-serif text-4xl italic leading-[1.05] sm:pr-32 lg:pr-0 lg:text-6xl">
              Join the VELORA circle
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-[1.9] text-cream/70">
              Early access to new looks, styling notes from the journal and 10%
              off your first order.
            </p>

            {done ? (
              <p className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#f7ecd2]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c2570c]">
                  <Check size={14} strokeWidth={1.5} />
                </span>
                You&apos;re in. We&apos;ll be in touch soon.
              </p>
            ) : (
              <form
                onSubmit={submit}
                className="mt-8 flex max-w-md items-center rounded-full border border-cream/25 bg-cream/5 p-1.5 pl-5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent text-[13px] text-cream outline-none placeholder:text-cream/40"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c2570c] text-cream transition hover:bg-[#f7ecd2] hover:text-ink"
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </form>
            )}
            <p className="mt-4 text-[9px] uppercase tracking-[0.25em] text-cream/40">
              No spam. Unsubscribe anytime.
            </p>
          </div>

          {/* right: couple image */}
          <div className="relative h-[230px] sm:h-[320px] lg:h-auto lg:min-h-[480px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/sections/newsletter-couple.png")}
              alt="VELORA winter styling"
              draggable={false}
              className="absolute bottom-0 left-1/2 w-[110%] max-w-none -translate-x-1/2 select-none drop-shadow-[0_20px_24px_rgba(0,0,0,0.35)] sm:w-[90%] lg:left-auto lg:right-0 lg:w-full lg:translate-x-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}