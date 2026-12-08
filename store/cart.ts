import { create } from "zustand";

type CartState = {
  items: Record<string, number>; // productId -> quantity
  wishlist: string[];
  add: (id: string) => void;
  addMany: (ids: string[]) => void;
  toggleWish: (id: string) => void;
};

export const useCart = create<CartState>((set) => ({
  items: {},
  wishlist: [],
  add: (id) =>
    set((s) => ({ items: { ...s.items, [id]: (s.items[id] ?? 0) + 1 } })),
  addMany: (ids) =>
    set((s) => {
      const next = { ...s.items };
      ids.forEach((id) => (next[id] = (next[id] ?? 0) + 1));
      return { items: next };
    }),
  toggleWish: (id) =>
    set((s) => ({
      wishlist: s.wishlist.includes(id)
        ? s.wishlist.filter((w) => w !== id)
        : [...s.wishlist, id],
    })),
}));