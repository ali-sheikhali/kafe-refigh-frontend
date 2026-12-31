import ProductsCard from "./ProductsCard";
import { Product } from "./types";

type Props = {
  products: Product[];
  title?: string;
  id?: string;
};

export default function ProductsList({ products, title, id }: Props) {
  return (
    <section id={id} className="w-11/12 mx-auto my-8 scroll-mt-4">
      {title && (
        <h2 className="mb-4 text-xl font-bold text-primary ">{title}</h2>
      )}

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product) => (
          <li key={product.id}>
            <ProductsCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
