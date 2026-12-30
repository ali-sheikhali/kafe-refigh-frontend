import { Suspense } from "react";
import HeroHeader from "@/features/heroHeader/HeroHeader";
import Categories from "@/features/homepage/categories/Categories";

export default function Home() {
  return (
    <div className="">
      <HeroHeader />
      <Suspense fallback={null}>
        <Categories />
      </Suspense>
    </div>
  );
}
