"use client";

import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cart";

const nav = [
  { label: "Runway", href: "#runway" },
  { label: "Atelier", href: "#about" },
  { label: "Journal", href: "#journal" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const count = useCart((s) =>
    Object.values(s.items).reduce((a, b) => a + b, 0)
  );

  return (
    <header className="relative z-30 grid h-14 shrink-0 grid-cols-3 items-center border-b border-ink/5 bg-[#f7ecd2] px-4 text-[11px] uppercase tracking-[0.2em] sm:px-6 lg:px-8">
      {/* left: desktop e menu, phone e hamburger */}
      <div className="flex items-center">
        <nav className="hidden gap-8 lg:flex">
          {nav.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={
                i === 0
                  ? "border-b border-ink pb-1 text-ink"
                  : "pb-1 text-muted/60 transition hover:text-ink"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
          className="text-ink lg:hidden"
        >
          {open ? (
            <X size={20} strokeWidth={1.5} />
          ) : (
            <Menu size={20} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <a
        href="#runway"
        className="text-center text-sm font-bold tracking-[0.3em] sm:text-base lg:tracking-[0.4em]"
      >
        VELORA
      </a>

      <div className="flex items-center justify-end gap-4 sm:gap-6">
        <a href="#" className="hidden text-muted transition hover:text-ink lg:inline">
          Sign in
        </a>
        <button aria-label="Search" className="text-ink">
          <Search size={14} strokeWidth={1.5} />
        </button>
        <button className="flex items-center gap-2 text-ink">
          <ShoppingBag size={14} strokeWidth={1.5} />
          <span>
            <span className="hidden sm:inline">Bag </span>({count})
          </span>
        </button>
      </div>

      {/* phone menu */}
      {open && (
        <nav className="absolute left-0 right-0 top-full z-40 flex flex-col border-b border-ink/10 bg-[#f7ecd2] px-4 py-2 shadow-md sm:px-6 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/5 py-3 text-ink"
            >
              {item.label}
            </a>
          ))}
          <a href="#" onClick={() => setOpen(false)} className="py-3 text-muted">
            Sign in
          </a>
        </nav>
      )}
    </header>
  );
}