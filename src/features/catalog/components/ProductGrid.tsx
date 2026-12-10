import ProductCard from "./ProductCard";

import type { Product } from "../types/product.types";

interface ProductGridProps {
  products: Product[];

  columns?: 2 | 3 | 4;
}

const GRID_COLUMNS = {
  2: "grid-cols-2",

  3: "grid-cols-2 md:grid-cols-3",

  4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
};

export default function ProductGrid({
  products,
  columns = 3,
}: ProductGridProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div
      aria-label="Listado de productos"
      className={`grid items-stretch gap-3 sm:gap-5 ${GRID_COLUMNS[columns]}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
