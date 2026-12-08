import { ArrowUp } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Best sellers", href: "#best-sellers" },
      { label: "Collections", href: "#collections" },
      { label: "Full getup", href: "#getup" },
      { label: "Runway", href: "#runway" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Journal", href: "#journal" },
      { label: "Reviews", href: "#reviews" },
      { label: "Newsletter", href: "#newsletter" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping", href: "#" },
      { label: "Returns & exchange", href: "#" },
      { label: "Size guide", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
];

const social = ["Instagram", "Facebook", "TikTok"];
const payments = ["Cash on delivery", "bKash", "Visa", "Mastercard"];

export default function Footer() {
  return (
    <footer className="relative shrink-0 overflow-hidden bg-[#f7ecd2] px-[var(--gutter)] pt-16 sm:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.2fr]">
        {/* brand */}
        <div>
          <p className="text-lg font-bold tracking-[0.35em]">VELORA</p>
          <p className="mt-5 max-w-xs text-[12px] leading-[1.9] text-ink/70">
            A quiet-luxury label for the cooler months. Long silhouettes, soft
            fabrics and complete looks.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {social.map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] uppercase tracking-[0.2em] text-ink/70 transition hover:text-[#c2570c]"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[11px] uppercase tracking-[0.2em] transition hover:text-[#c2570c]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* contact */}
        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-muted">
            Contact
          </p>
          <ul className="mt-5 space-y-3 text-[12px] text-ink/80">
            <li>hello@velora.com</li>
            <li>+880 1XXX-XXXXXX</li>
          </ul>
          <p className="mt-6 text-[9px] uppercase tracking-[0.25em] text-muted">
            We accept
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {payments.map((p) => (
              <span
                key={p}
                className="rounded-full border border-ink/20 px-3 py-1 text-[9px] uppercase tracking-[0.15em]"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-ink/60">
          © 2026 VELORA. All rights reserved.
        </p>
        <a
          href="#runway"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] transition hover:text-[#c2570c]"
        >
          Back to top <ArrowUp size={13} strokeWidth={1.5} />
        </a>
      </div>

      {/* boro outline wordmark, niche kata */}
      <div aria-hidden="true" className="pointer-events-none mt-8 select-none overflow-hidden text-center">
        <div
          className="translate-y-[14%] leading-none"
          style={{
            fontFamily: '"Swiss721Outline", sans-serif',
            fontSize: "clamp(4.5rem, 21vw, 22rem)",
            color: "rgba(160, 120, 60, 0.4)",
            letterSpacing: "0.02em",
          }}
        >
          VELORA
        </div>
      </div>
    </footer>
  );
}