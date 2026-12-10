import { Link } from "react-router-dom";

import { ArrowRight } from "lucide-react";

import ProductGrid from "../../catalog/components/ProductGrid";

import { ROUTES, getCategoryRoute } from "../../../config/routes.config";

import { categories } from "../../../config/categories.config";

import type { Product } from "../../catalog/types/product.types";

/* =========================================
   PROPIEDADES
========================================= */

interface RelatedProductsProps {
  products: Product[];
  categoryId: string;
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function RelatedProducts({
  products,
  categoryId,
}: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  const category = categories.find((item) => item.id === categoryId);

  const catalogUrl = category
    ? getCategoryRoute(category.slug)
    : ROUTES.CATALOG;

  return (
    <section
      aria-label="Productos relacionados"
      className="space-y-8 border-t border-[#E8DFD2] pt-10 sm:pt-14"
    >
      {/* Encabezado */}

      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#AD3658]">
            Descubre más
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#352B3C] sm:text-3xl">
            También te puede gustar
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-[#756B72]">
            Encuentra más prendas y accesorios que complementen tu estilo.
          </p>
        </div>

        {/* Navegación al catálogo */}

        <Link
          to={catalogUrl}
          className="inline-flex items-center gap-2 rounded-xl border border-[#AD3658] px-5 py-3 text-sm font-semibold text-[#AD3658] transition-colors hover:bg-[#AD3658] hover:text-white"
        >
          Ver más productos
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      {/* Productos relacionados */}

      <ProductGrid products={products} columns={4} />
    </section>
  );
}
