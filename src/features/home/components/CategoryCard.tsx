import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProductImage from "../../../components/ui/ProductImage";

import type { CategoryConfig } from "../../../config/categories.config";

import { getCategoryRoute } from "../../../config/routes.config";

interface CategoryCardProps {
  category: CategoryConfig;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={getCategoryRoute(category.slug)}
      className="group relative block overflow-hidden rounded-2xl bg-surface-alt"
    >
      <ProductImage
        src={category.image}
        alt={`Colección de ${category.name}`}
        wrapperClassName="aspect-[3/4]"
        className="transition-transform duration-700 group-hover:scale-105"
        fallbackText={category.name}
      />

      {/* Degradado */}

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent" />

      {/* Información */}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div>
          <span className="text-[10px] font-medium uppercase tracking-widest text-white/85">
            Explorar
          </span>

          <h3 className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
            {category.name}
          </h3>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-colors group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
