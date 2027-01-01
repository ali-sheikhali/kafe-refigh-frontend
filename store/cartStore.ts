import { create } from "zustand";

type CartState = {
  items: Record<number, number>;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: {},

  increment: (productId) =>
    set((state) => {
      const items = {
        ...state.items,
        [productId]: (state.items[productId] ?? 0) + 1,
      };
      console.log("[cart] increment", productId, items);
      return { items };
    }),

  decrement: (productId) =>
    set((state) => {
      const current = state.items[productId] ?? 0;

      if (current <= 1) {
        const { [productId]: _removed, ...items } = state.items;
        console.log("[cart] decrement", productId, items);
        return { items };
      }

      const items = {
        ...state.items,
        [productId]: current - 1,
      };
      console.log("[cart] decrement", productId, items);
      return { items };
    }),

  remove: (productId) =>
    set((state) => {
      const { [productId]: _removed, ...items } = state.items;
      console.log("[cart] remove", productId, items);
      return { items };
    }),

  clear: () => {
    console.log("[cart] clear", {});
    return set({ items: {} });
  },
}));
