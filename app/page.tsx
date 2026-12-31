import { Suspense } from "react";
import HeroHeader from "@/features/heroHeader/HeroHeader";
import Categories from "@/features/homepage/categories/Categories";
import Products from "@/features/homepage/products/Products";

export default function Home() {
  return (
    <div className="">
      <HeroHeader />
      <Suspense fallback={null}>
        <Categories />
        <Products />
      </Suspense>
    </div>
  );
}
