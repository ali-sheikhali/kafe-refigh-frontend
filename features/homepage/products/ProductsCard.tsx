"use client";

import Image from "next/image";
import { useState } from "react";
import placeholderImage from "@/public/image/placeHolder.png";
import { useCartStore } from "@/store/cartStore";
import { Product } from "./types";

type Props = {
  product: Product;
};

export default function ProductsCard({ product }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const count = useCartStore((state) => state.items[product.id] ?? 0);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);

  const imageSrc =
    product.image_url && product.image_url !== failedSrc
      ? product.image_url
      : placeholderImage;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm">

      {/* ------------------------------ product image -----------------------------  */}
      <div className="relative h-44 w-full bg-primary/5">
        <Image
          src={imageSrc}
          alt={imageSrc === placeholderImage ? "" : product.product_name}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
          onError={() => setFailedSrc(product.image_url)}
        />
        {!product.is_active && (
          <span className="absolute top-2 right-2 rounded-full bg-red-600 px-2.5 py-1 text-xs text-white">
            غیرفعال
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-bold text-third">{product.product_name}</h3>
        {product.product_description && (
          <p className="line-clamp-2 text-sm text-gray-600">
            {product.product_description}
          </p>
        )}
            {/* ------------------------------ product desc -----------------------------  */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-bold text-secondary">
            {product.price.toLocaleString("fa-IR")} تومان
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => decrement(product.id)}
              disabled={count <= 0}
              aria-label="کاهش تعداد"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 pt-1.5
               text-primary transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary cursor-pointer"
            >
              −
            </button>
            <span className="min-w-5 text-center text-sm font-medium text-primary">
              {count.toLocaleString("fa-IR")}
            </span>
            <button
              type="button"
              onClick={() => increment(product.id)}
              aria-label="افزایش تعداد"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/20 pt-1
               text-primary transition-colors hover:bg-primary hover:text-white cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
