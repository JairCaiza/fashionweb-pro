import { ChevronLeft, ChevronRight } from "lucide-react";

import type { CatalogPagination as PaginationType } from "../types/catalog.types";

interface CatalogPaginationProps {
  pagination: PaginationType;

  onPageChange: (page: number) => void;
}

type PageItem = number | string;

/* =========================================
   GENERADOR DE PÁGINAS
========================================= */

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis-left",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function CatalogPagination({
  pagination,
  onPageChange,
}: CatalogPaginationProps) {
  const { currentPage, pageSize, totalPages, totalItems } = pagination;

  if (totalItems === 0) {
    return null;
  }

  const pageItems = getPageItems(currentPage, totalPages);

  const firstItem = (currentPage - 1) * pageSize + 1;

  const lastItem = Math.min(currentPage * pageSize, totalItems);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    onPageChange(page);
  };

  return (
    <div className="mt-10 space-y-5 border-t border-[#E8DFD2] pt-8">
      {/* Información */}

      <p className="text-center text-sm text-[#756B72]">
        Mostrando{" "}
        <span className="font-semibold text-[#352B3C]">
          {firstItem}–{lastItem}
        </span>{" "}
        de <span className="font-semibold text-[#352B3C]">{totalItems}</span>{" "}
        productos
      </p>

      {totalPages > 1 && (
        <nav
          aria-label="Paginación del catálogo"
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {/* Anterior */}

          <button
            type="button"
            aria-label="Página anterior"
            disabled={currentPage <= 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DFD2] bg-white text-[#352B3C] transition-colors hover:border-[#AD3658] hover:text-[#AD3658] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={19} />
          </button>

          {/* Números */}

          {pageItems.map((item) => {
            if (typeof item === "string") {
              return (
                <span
                  key={item}
                  className="px-1 text-[#756B72]"
                  aria-hidden="true"
                >
                  ...
                </span>
              );
            }

            const selected = item === currentPage;

            return (
              <button
                key={item}
                type="button"
                aria-label={`Página ${item}`}
                aria-current={selected ? "page" : undefined}
                onClick={() => handlePageChange(item)}
                className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-2 text-sm font-semibold transition-all ${
                  selected
                    ? "border-[#AD3658] bg-[#AD3658] text-white"
                    : "border-[#E8DFD2] bg-white text-[#352B3C] hover:border-[#AD3658] hover:text-[#AD3658]"
                }`}
              >
                {item}
              </button>
            );
          })}

          {/* Siguiente */}

          <button
            type="button"
            aria-label="Página siguiente"
            disabled={currentPage >= totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DFD2] bg-white text-[#352B3C] transition-colors hover:border-[#AD3658] hover:text-[#AD3658] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={19} />
          </button>
        </nav>
      )}
    </div>
  );
}
