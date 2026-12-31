import ProductsError from "./ProductsError";
import ProductsList from "./ProductsList";
import { getProducts } from "./getProducts";

export default async function Products() {
  let products: Awaited<ReturnType<typeof getProducts>> | null = null;

  try {
    products = await getProducts();
  } catch {
    products = null;
  }

  if (products === null) return <ProductsError />;
  if (products.length === 0) return null;

  return <ProductsList products={products} />;
}
