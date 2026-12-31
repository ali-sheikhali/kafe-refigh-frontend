import { Category } from "./types";

type Props = {
  categories: Category[];
};

export default function CategoriesContent({ categories }: Props) {
  return (
    <section className="w-11/12 mx-auto py-4 border-b border-secondary">

      <ul className="flex gap-3 overflow-x-auto pb-2
       snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-x-visible md:pb-0 md:snap-none">
        {categories.map((category) => (
          <li key={category.id} className="shrink-0 snap-start">
            <a
              href={`#category-${category.id}`}
              className="inline-block whitespace-nowrap rounded-full border border-primary/35 bg-primary/15 cursor-pointer
             px-5 py-2.5 text-sm font-medium text-primary shadow-sm transition-colors hover:bg-primary hover:text-white md:text-base"
            >
              {category.category_name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
