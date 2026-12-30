import { getCategories } from "./getCategories";

export default async function Categories() {
  const categories = await getCategories();

  if (categories.length === 0) return null;

  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>{category.category_name}</li>
      ))}
    </ul>
  );
}
