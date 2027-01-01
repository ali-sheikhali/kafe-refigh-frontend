"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";

export default function CartProvider() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  return null;
}
