import { apiRequest } from "@/lib/api";

type Category = {
  id: number;
  category_name: string;
};

export default async function Categories() {
  let categories: Category[] = [];

  try {
    categories = await apiRequest<Category[]>("/categories/");
  } catch (error) {
    const digest =
      error instanceof Error ? (error as Error & { digest?: string }).digest : undefined;
    if (digest !== "HANGING_PROMISE_REJECTION") {
      console.error("Failed to fetch categories:", error);
    }
  }

  if (categories.length === 0) return null;

  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>{category.category_name}</li>
      ))}
    </ul>
  );
}
