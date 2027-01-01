import { getProducts } from "@/features/homepage/products/getProducts";
import { Product } from "@/features/homepage/products/types";
import CartContent from "./CartContent";

export default async function Cart() {
  let products: Product[] = [];

  try {
    products = await getProducts();
  } catch {
    products = [];
  }

  return <CartContent products={products} />;
}
