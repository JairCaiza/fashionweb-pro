import { Link } from "react-router-dom";

import { Home, ChevronRight } from "lucide-react";

import { categories } from "../../../config/categories.config";

import { ROUTES, getCategoryRoute } from "../../../config/routes.config";

import type { Product } from "../../catalog/types/product.types";

interface ProductBreadcrumbProps {
  product: Product;
}

export default function ProductBreadcrumb({ product }: ProductBreadcrumbProps) {
  const category = categories.find((item) => item.id === product.categoryId);

  const categoryUrl = category
    ? getCategoryRoute(category.slug)
    : ROUTES.CATALOG;

  return (
    <nav
      aria-label="Ruta de navegación"
      className="flex flex-wrap items-center gap-2 text-xs text-[#756B72] sm:text-sm"
    >
      {/* Inicio */}

      <Link
        to={ROUTES.HOME}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#AD3658]"
      >
        <Home size={15} aria-hidden="true" />
        Inicio
      </Link>

      <ChevronRight size={14} aria-hidden="true" className="shrink-0" />

      {/* Catálogo */}

      <Link
        to={ROUTES.CATALOG}
        className="transition-colors hover:text-[#AD3658]"
      >
        Catálogo
      </Link>

      {/* Categoría */}

      {category && (
        <>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0" />

          <Link
            to={categoryUrl}
            className="transition-colors hover:text-[#AD3658]"
          >
            {category.name}
          </Link>
        </>
      )}

      <ChevronRight size={14} aria-hidden="true" className="shrink-0" />

      {/* Producto actual */}

      <span aria-current="page" className="font-semibold text-[#AD3658]">
        {product.name}
      </span>
    </nav>
  );
}
