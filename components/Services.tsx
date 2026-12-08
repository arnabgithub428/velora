import { CreditCard, RotateCcw, Truck, Wallet } from "lucide-react";

const items = [
  { icon: Truck, title: "Fast delivery", text: "Tracked, doorstep delivery" },
  { icon: Wallet, title: "Cash on delivery", text: "Pay when your order arrives" },
  { icon: CreditCard, title: "bKash & cards", text: "Safe and secure checkout" },
  { icon: RotateCcw, title: "Easy returns", text: "Simple exchange if it doesn't fit" },
];

export default function Services() {
  return (
    <section className="shrink-0 bg-cream px-[var(--gutter)] py-10 sm:py-14">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group flex flex-col items-start gap-4 bg-[#f8f5f0] p-5 sm:flex-row sm:items-center sm:p-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition duration-300 group-hover:border-[#c2570c] group-hover:bg-[#c2570c] group-hover:text-cream">
              <Icon size={20} strokeWidth={1.3} />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em]">{title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}