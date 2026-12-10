import { Link } from "react-router-dom";

import { ChevronRight, Home, Sparkles } from "lucide-react";

import { categories } from "../../../config/categories.config";

interface CatalogHeaderProps {
  selectedCategories: string[];
}

export default function CatalogHeader({
  selectedCategories,
}: CatalogHeaderProps) {
  const selectedCategory =
    selectedCategories.length === 1
      ? categories.find((category) => category.id === selectedCategories[0])
      : undefined;

  return (
    <section className="relative overflow-hidden border-b border-[#E8DFD2] bg-[#F3E7D5]">
      {/* Elementos decorativos */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[35px] border-[#AD3658]/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-32 h-56 w-56 rounded-full border-[25px] border-[#78518C]/5"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {/* Breadcrumb */}

        <nav
          aria-label="Ruta de navegación"
          className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#756B72]"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#AD3658]"
          >
            <Home size={15} />
            Inicio
          </Link>

          <ChevronRight size={14} />

          <Link
            to="/catalogo"
            className="transition-colors hover:text-[#AD3658]"
          >
            Catálogo
          </Link>

          {selectedCategory && (
            <>
              <ChevronRight size={14} />

              <span
                aria-current="page"
                className="font-semibold text-[#AD3658]"
              >
                {selectedCategory.name}
              </span>
            </>
          )}
        </nav>

        {/* Identidad comercial */}

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#AD3658]/15 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#AD3658]">
          <Sparkles size={15} />
          Moda e identidad
        </div>

        {/* Título */}

        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[#352B3C] sm:text-4xl md:text-5xl">
          {selectedCategory ? selectedCategory.name : "Encuentra tu estilo"}

          <span className="text-[#AD3658]">.</span>
        </h1>

        {/* Descripción */}

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#756B72] sm:text-base md:text-lg">
          {selectedCategory
            ? selectedCategory.description
            : "Descubre prendas, accesorios y colecciones que combinan moda contemporánea, tradición y personalidad."}
        </p>

        {/* Detalle decorativo */}

        <div className="mt-7 flex items-center gap-1.5">
          <span className="h-1 w-12 rounded-full bg-[#AD3658]" />

          <span className="h-1 w-6 rounded-full bg-[#78518C]" />

          <span className="h-1 w-3 rounded-full bg-[#DDA83C]" />
        </div>
      </div>
    </section>
  );
}
