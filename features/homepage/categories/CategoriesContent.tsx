import { Category } from "./types";

type Props = {
  categories: Category[];
};

export default function CategoriesContent({ categories }: Props) {
  return (
    <div>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>{category.category_name}</li>
        ))}
      </ul>
    </div>
  );
}