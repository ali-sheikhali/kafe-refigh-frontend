import ProductsCard from "./ProductsCard";
import { Product } from "./types";

type Props = {
  products: Product[];
};

export default function ProductsList({ products }: Props) {
  return (
    <section className="w-11/12 mx-auto my-8">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product) => (
          <li key={product.id}>
            <ProductsCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
