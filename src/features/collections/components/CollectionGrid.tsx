import CollectionCard from "./CollectionCard";

import type { CollectionSummary } from "../types/collections.types";

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionGridProps {
  collections: CollectionSummary[];

  columns?: 2 | 3 | 4;

  variant?: "default" | "featured";
}

/* =========================================
   DISTRIBUCIÓN RESPONSIVE
========================================= */

const gridColumns = {
  2: "grid-cols-1 sm:grid-cols-2",

  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",

  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

/* =========================================
   CUADRÍCULA DE COLECCIONES
========================================= */

export default function CollectionGrid({
  collections,
  columns = 3,
  variant = "default",
}: CollectionGridProps) {
  if (collections.length === 0) {
    return null;
  }

  return (
    <div
      className={`grid items-stretch gap-5 sm:gap-6 ${gridColumns[columns]}`}
    >
      {collections.map((collection) => (
        <CollectionCard
          key={collection.id}
          collection={collection}
          variant={variant}
        />
      ))}
    </div>
  );
}
