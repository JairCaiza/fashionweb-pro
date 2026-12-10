import { Link } from "react-router-dom";

import { SearchX, RotateCcw, ArrowLeft } from "lucide-react";

interface EmptyCatalogProps {
  search?: string;

  onClear: () => void;
}

export default function EmptyCatalog({ search, onClear }: EmptyCatalogProps) {
  return (
    <section className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#E8DFD2] bg-white px-6 py-14 text-center">
      {/* Icono */}

      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F3E7D5]">
        <SearchX size={44} strokeWidth={1.5} className="text-[#AD3658]" />
      </div>

      {/* Título */}

      <h2 className="text-2xl font-extrabold tracking-tight text-[#352B3C] sm:text-3xl">
        No encontramos productos
      </h2>

      {/* Descripción */}

      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#756B72] sm:text-base">
        {search?.trim()
          ? `No encontramos productos para "${search}". Prueba con otras palabras o modifica los filtros seleccionados.`
          : "No existen productos que coincidan con los filtros seleccionados. Modifica tu selección para descubrir más prendas y accesorios."}
      </p>

      {/* Acciones */}

      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#AD3658] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
        >
          <RotateCcw size={17} />
          Limpiar filtros
        </button>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#AD3658] hover:underline"
        >
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
