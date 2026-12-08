"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { categories, posts, type Post } from "@/data/journal";

type Filter = (typeof categories)[number];

function Cover({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ backgroundColor: post.tone }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.cover}
        alt=""
        draggable={false}
        className="absolute left-1/2 top-[6%] h-[132%] w-auto max-w-none origin-top -translate-x-1/2 select-none transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
}

export default function Journal() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Post | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? posts : posts.filter((p) => p.category === filter)),
    [filter]
  );
  const featured = filtered[0];
  const rest = filtered.slice(1);

  // popup: Esc diye bondho, background scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const openProps = (post: Post) => ({
    role: "button" as const,
    tabIndex: 0,
    onClick: () => setOpen(post),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(post);
      }
    },
  });

  return (
    <section
      id="journal"
      className="relative shrink-0 bg-cream px-[var(--gutter)] py-16 sm:py-24"
    >
      {/* heading + filter */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
            Notes from the atelier
          </p>
          <h2 className="mt-3 text-2xl uppercase tracking-[0.18em]">
            The Journal
          </h2>
          <span className="mt-5 block h-px w-12 bg-[#c2570c]" />
          <p className="mt-5 max-w-sm text-[11px] leading-relaxed text-muted">
            Styling ideas, fabric stories and care guides, written for the
            cooler months.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={c === filter}
              className={`shrink-0 rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition ${
                c === filter
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/15 text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* featured + grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {featured && (
            <article
              {...openProps(featured)}
              className="group mt-10 grid cursor-pointer gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14"
            >
              <Cover
                post={featured}
                className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]"
              />
              <div>
                <p className="flex items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-muted">
                  <span className="text-[#c2570c]">{featured.category}</span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span>{featured.date}</span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span>{featured.readTime}</span>
                </p>
                <h3 className="mt-4 font-serif text-3xl italic leading-tight sm:text-4xl lg:text-5xl">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-md text-[13px] leading-[1.9] text-ink/70">
                  {featured.excerpt}
                </p>
                <span className="mt-8 inline-flex items-center gap-4 rounded-full border border-ink/25 py-2 pl-6 pr-2 text-[10px] uppercase tracking-[0.2em] transition group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                  Read story
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-cream transition group-hover:bg-[#c2570c]">
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </span>
                </span>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <article
                  key={post.id}
                  {...openProps(post)}
                  className="group cursor-pointer"
                >
                  <Cover post={post} className="aspect-[4/5]" />
                  <div className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.25em] text-muted">
                    <span className="text-[#c2570c]">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl italic leading-snug">
                    {post.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span>{post.date}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.3}
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c2570c]"
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* reading popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="journal-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-cream sm:rounded-3xl md:flex-row"
            >
              <button
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-ink transition hover:bg-white"
              >
                <X size={16} strokeWidth={1.5} />
              </button>

              <div className="group h-56 shrink-0 md:h-auto md:w-[42%]">
                <Cover post={open} className="h-full rounded-none" />
              </div>

              <div className="overflow-y-auto p-6 sm:p-10">
                <p className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-muted">
                  <span className="text-[#c2570c]">{open.category}</span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span>{open.date}</span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span>{open.readTime}</span>
                </p>
                <h3 className="mt-4 font-serif text-3xl italic leading-tight sm:text-4xl">
                  {open.title}
                </h3>
                <div className="mt-6 space-y-4 text-[13.5px] leading-[1.95] text-ink/75">
                  {open.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <a
                  href="#getup"
                  onClick={() => setOpen(null)}
                  className="mt-8 inline-flex border-b border-ink pb-0.5 text-[10px] uppercase tracking-[0.2em]"
                >
                  Explore the full getup
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}