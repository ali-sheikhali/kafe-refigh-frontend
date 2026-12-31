import { getCategories } from "@/features/homepage/categories/getCategories";
import { Category } from "@/features/homepage/categories/types";
import ProductsError from "./ProductsError";
import ProductsList from "./ProductsList";
import { getProducts } from "./getProducts";
import { Product } from "./types";

export default async function Products() {
  let result: [Category[], Product[]] | null = null;

  try {
    result = await Promise.all([getCategories(), getProducts()]);
  } catch {
    result = null;
  }

  if (result === null) return <ProductsError />;

  const [categories, products] = result;

  const groups = categories
    .map((category) => ({
      category,
      products: products.filter(
        (product) => product.category_id === category.id
      ),
    }))
    .filter((group) => group.products.length > 0);

  if (groups.length === 0) return null;

  return (
    <>
      {groups.map((group) => (
        <ProductsList
          key={group.category.id}
          id={`category-${group.category.id}`}
          title={group.category.category_name}
          products={group.products}
        />
      ))}
    </>
  );
}
