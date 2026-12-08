"use client";

import { Heart, Plus } from "lucide-react";
import type { Product } from "@/data/looks";
import { useCart } from "@/store/cart";

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const toggleWish = useCart((s) => s.toggleWish);
  const wished = useCart((s) => s.wishlist.includes(product.id));

  return (
    <article className="relative border-b border-ink/5 bg-white/60 p-5">
      <button
        onClick={() => toggleWish(product.id)}
        aria-label="Add to wishlist"
        className="absolute right-4 top-4 z-10"
      >
        <Heart
          size={14}
          strokeWidth={1.5}
          className={wished ? "fill-ink text-ink" : "text-ink"}
        />
      </button>

      <div className="flex h-56 items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full w-auto object-contain drop-shadow-[0_10px_12px_rgba(0,0,0,0.12)]"
        />
      </div>

      <div className="mt-3 flex items-end justify-between">
        <div className="text-[9px] uppercase tracking-[0.2em]">
          <p>{product.name}</p>
          <p className="mt-1 text-muted">€{product.price}</p>
        </div>
        <button onClick={() => add(product.id)} aria-label="Add to bag">
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>
    </article>
  );
}