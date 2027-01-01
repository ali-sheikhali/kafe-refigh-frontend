import { Suspense } from "react";
import Cart from "@/features/cart/Cart";

export default function CartPage() {
  return (
    <Suspense fallback={null}>
      <Cart />
    </Suspense>
  );
}
