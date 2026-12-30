import CategoriesContent from "./CategoriesContent";
import CategoriesError from "./CategoriesError";
import { getCategories } from "./getCategories";

export default async function Categories() {
  let categories: Awaited<ReturnType<typeof getCategories>> | null = null;

  try {
    categories = await getCategories();
  } catch {
    categories = null;
  }

  if (categories === null) return <CategoriesError />;
  if (categories.length === 0) return null;

  return <CategoriesContent categories={categories} />;
}
