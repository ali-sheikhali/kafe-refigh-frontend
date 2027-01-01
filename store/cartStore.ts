import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const CART_TTL_MS = 3 * 60 * 60 * 1000; // 3 hours
// const CART_TTL_MS = 60 * 1000; // 3 hours


type CartState = {
  items: Record<number, number>;
  expiresAt: number | null;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

function nextExpiry(items: Record<number, number>): number | null {
  return Object.keys(items).length > 0 ? Date.now() + CART_TTL_MS : null;
}

function isExpired(expiresAt: number | null): boolean {
  return expiresAt !== null && expiresAt <= Date.now();
}

let expiryTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleExpiry(expiresAt: number | null) {
  if (typeof window === "undefined") return;

  if (expiryTimer !== null) {
    clearTimeout(expiryTimer);
    expiryTimer = null;
  }

  if (expiresAt === null) return;

  const delay = expiresAt - Date.now();

  if (delay <= 0) {
    useCartStore.setState({ items: {}, expiresAt: null });
    return;
  }

  expiryTimer = setTimeout(() => {
    expiryTimer = null;
    console.log("[cart] expired after 3 hours", {});
    useCartStore.setState({ items: {}, expiresAt: null });
  }, delay);
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      expiresAt: null,

      increment: (productId) =>
        set((state) => {
          const baseItems = isExpired(state.expiresAt) ? {} : state.items;
          const items = {
            ...baseItems,
            [productId]: (baseItems[productId] ?? 0) + 1,
          };
          console.log("[cart] increment", productId, items);
          return { items, expiresAt: nextExpiry(items) };
        }),

      decrement: (productId) =>
        set((state) => {
          const baseItems = isExpired(state.expiresAt) ? {} : state.items;
          const current = baseItems[productId] ?? 0;

          if (current <= 1) {
            const { [productId]: _removed, ...items } = baseItems;
            console.log("[cart] decrement", productId, items);
            return { items, expiresAt: nextExpiry(items) };
          }

          const items = {
            ...baseItems,
            [productId]: current - 1,
          };
          console.log("[cart] decrement", productId, items);
          return { items, expiresAt: nextExpiry(items) };
        }),

      remove: (productId) =>
        set((state) => {
          const { [productId]: _removed, ...items } = state.items;
          console.log("[cart] remove", productId, items);
          return { items, expiresAt: nextExpiry(items) };
        }),

      clear: () => {
        console.log("[cart] clear", {});
        return set({ items: {}, expiresAt: null });
      },
    }),
    {
      name: "kafe-refigh-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        items: state.items,
        expiresAt: state.expiresAt,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<CartState> | undefined;
        const items = persisted?.items ?? {};
        const expiresAt = persisted?.expiresAt ?? null;
        const expired = isExpired(expiresAt);

        return {
          ...currentState,
          items: expired ? {} : items,
          expiresAt: expired ? null : expiresAt,
        };
      },
    }
  )
);

if (typeof window !== "undefined") {
  useCartStore.subscribe((state) => {
    scheduleExpiry(state.expiresAt);
  });
}
