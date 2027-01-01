"use client";

import Image from "next/image";
import Link from "next/link";
import placeholderImage from "@/public/image/placeHolder.png";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/features/homepage/products/types";
import CustomerForm from "./CustomerForm";

type Props = {
  products: Product[];
};

export default function CartContent({ products }: Props) {
  /* ------------------------ get data from cart store ------------------------ */
  const items = useCartStore((state) => state.items);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const remove = useCartStore((state) => state.remove);
  const clear = useCartStore((state) => state.clear);

  const cartProducts = products.filter(
    (product) => (items[product.id] ?? 0) > 0,
  );

  const total = cartProducts.reduce(
    (sum, product) => sum + product.price * (items[product.id] ?? 0),
    0,
  );

  /* ---------------------------- if cart is empty ---------------------------- */
  if (cartProducts.length === 0) {
    return (
      <section className="w-11/12 min-h-[60vh] mx-auto my-8 flex flex-col items-center justify-center text-center">
        <h1 className="mb-4 text-xl font-bold text-primary">سبد خرید</h1>

        <p className="text-sm text-gray-600">سبد خرید شما خالی است.</p>

        <Link
          href="/"
          className="mt-4 inline-block text-sm font-medium text-secondary underline"
        >
          بازگشت به صفحه اصلی
        </Link>
      </section>
    );
  }

  return (
    <section className="w-11/12 mx-auto my-8">
      <h1 className="mb-4 text-xl font-bold text-primary">سبد خرید</h1>

      {/* ------------------------------ cart section ----------------------------- */}
      <ul className="flex flex-col gap-3">
        {cartProducts.map((product) => {
          const count = items[product.id] ?? 0;

          return (
            <li
              key={product.id}
              className="flex items-center gap-4 rounded-2xl border border-primary/15 bg-white p-3 shadow-sm"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-primary/5">
                <Image
                  src={product.image_url || placeholderImage}
                  alt={product.product_name}
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <h2 className="text-sm font-bold text-third">
                  {product.product_name}
                </h2>
                <span className="text-xs font-bold text-secondary">
                  {product.price.toLocaleString("fa-IR")} تومان
                </span>
                <span className="text-xs font-semibold text-primary">
                  جمع: {(product.price * count).toLocaleString("fa-IR")} تومان
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => decrement(product.id)}
                  aria-label="کاهش تعداد"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 pt-1.5 text-primary transition-colors hover:bg-primary hover:text-white cursor-pointer"
                >
                  −
                </button>
                <span className="min-w-5 text-center text-sm font-medium text-primary">
                  {count.toLocaleString("fa-IR")}
                </span>
                <button
                  type="button"
                  onClick={() => increment(product.id, product.quantity)}
                  disabled={product.quantity <= 0 || count >= product.quantity}
                  aria-label="افزایش تعداد"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 pt-1 text-primary transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => remove(product.id)}
                aria-label="حذف از سبد خرید"
                className="text-xs text-red-600 transition-opacity hover:opacity-70 cursor-pointer"
              >
                حذف
              </button>
            </li>
          );
        })}
      </ul>

      {/* ------------------------------ total of cart ----------------------------- */}
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-primary/15 bg-primary/5 p-4">
        <span className="text-sm font-bold text-primary">
          جمع کل: {total.toLocaleString("fa-IR")} تومان
        </span>
        <button
          type="button"
          onClick={clear}
          className="text-xs text-red-600 transition-opacity hover:opacity-70 cursor-pointer"
        >
          خالی کردن سبد
        </button>
      </div>

      {/* ------------------------------ customer form ----------------------------- */}
      <CustomerForm />
    </section>
  );
}
