import { useEffect, useRef } from "react";

import { X, SlidersHorizontal, RotateCcw } from "lucide-react";

import CatalogFilters from "./CatalogFilters";

import type { CatalogFiltersProps } from "./CatalogFilters";

interface MobileFiltersProps extends CatalogFiltersProps {
  open: boolean;
  totalItems: number;
  onClose: () => void;
}

export default function MobileFilters({
  open,
  totalItems,
  onClose,
  ...filterProps
}: MobileFiltersProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="mobile-filters-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-full max-w-sm overflow-hidden border-0 bg-white p-0 shadow-2xl backdrop:bg-black/45"
    >
      <div className="flex h-full flex-col">
        {/* Encabezado */}

        <header className="flex shrink-0 items-center justify-between border-b border-[#E8DFD2] px-5 py-4">
          <div className="flex items-center gap-3">
            <SlidersHorizontal size={22} className="text-[#AD3658]" />

            <h2
              id="mobile-filters-title"
              className="text-lg font-bold text-[#352B3C]"
            >
              Filtrar productos
            </h2>
          </div>

          <button
            type="button"
            aria-label="Cerrar filtros"
            onClick={onClose}
            className="rounded-full p-2 text-[#756B72] transition-colors hover:bg-[#F3E7D5] hover:text-[#AD3658]"
          >
            <X size={23} />
          </button>
        </header>

        {/* Contenido desplazable */}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#FFFCF5] p-4">
          <CatalogFilters {...filterProps} />
        </div>

        {/* Acciones inferiores */}

        <footer className="shrink-0 space-y-3 border-t border-[#E8DFD2] bg-white p-4">
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#AD3658] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
          >
            Ver {totalItems} {totalItems === 1 ? "producto" : "productos"}
          </button>

          <button
            type="button"
            onClick={filterProps.onClear}
            className="flex min-h-10 w-full items-center justify-center gap-2 text-sm font-semibold text-[#756B72] transition-colors hover:text-[#AD3658]"
          >
            <RotateCcw size={15} />
            Limpiar filtros
          </button>
        </footer>
      </div>
    </dialog>
  );
}
