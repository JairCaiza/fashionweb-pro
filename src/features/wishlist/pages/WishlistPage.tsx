import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import { ArrowLeft, Trash2, AlertTriangle, X } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

import { useWishlist } from "../hooks/useWishlist";

import WishlistHeader from "../components/WishlistHeader";
import WishlistGrid from "../components/WishlistGrid";
import EmptyWishlist from "../components/EmptyWishlist";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA PRINCIPAL
========================================= */

export default function WishlistPage() {
  const { products, totalItems, isEmpty, clearWishlist } = useWishlist();

  const [confirmOpen, setConfirmOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  /* =====================================
     POSICIÓN DE DESPLAZAMIENTO
  ===================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  /* =====================================
     CONTROL DEL MODAL
  ===================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (confirmOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!confirmOpen && dialog.open) {
      dialog.close();
    }
  }, [confirmOpen]);

  /* =====================================
     BLOQUEAR DESPLAZAMIENTO
  ===================================== */

  useEffect(() => {
    if (!confirmOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [confirmOpen]);

  /* =====================================
     ELIMINAR TODOS LOS FAVORITOS
  ===================================== */

  function handleClearWishlist() {
    clearWishlist();

    setConfirmOpen(false);
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      <Seo
        title="Mis favoritos"
        description="Consulta y administra tus productos favoritos."
        pathname="/favoritos"
        noIndex
      />
      {/* Encabezado */}

      <WishlistHeader totalItems={totalItems} />

      {/* Contenido */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {isEmpty ? (
          <EmptyWishlist />
        ) : (
          <div className="space-y-8">
            {/* Barra de acciones */}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8DFD2] bg-white p-4 sm:p-5">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#352B3C] sm:text-lg">
                  Tu selección
                </h2>

                <p className="text-xs text-[#756B72] sm:text-sm">
                  {totalItems}{" "}
                  {totalItems === 1
                    ? "producto favorito"
                    : "productos favoritos"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8DFD2] px-4 py-2.5 text-xs font-semibold text-[#756B72] transition-colors hover:border-[#B42318]/30 hover:bg-red-50 hover:text-[#B42318] sm:text-sm"
              >
                <Trash2 size={16} aria-hidden="true" />
                Limpiar favoritos
              </button>
            </div>

            {/* Productos guardados */}

            <WishlistGrid products={products} />

            {/* Continuar explorando */}

            <div className="flex justify-center border-t border-[#E8DFD2] pt-8">
              <Link
                to={ROUTES.CATALOG}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#AD3658] px-6 py-3 text-sm font-semibold text-[#AD3658] transition-colors hover:bg-[#AD3658] hover:text-white"
              >
                <ArrowLeft size={18} aria-hidden="true" />
                Seguir explorando
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Modal de confirmación */}

      <dialog
        ref={dialogRef}
        aria-labelledby="clear-wishlist-title"
        aria-describedby="clear-wishlist-description"
        onCancel={(event) => {
          event.preventDefault();

          setConfirmOpen(false);
        }}
        onClose={() => setConfirmOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setConfirmOpen(false);
          }
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#E8DFD2] bg-white p-0 shadow-2xl backdrop:bg-black/40"
      >
        <div className="space-y-6 p-6 sm:p-8">
          {/* Cerrar */}

          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Cerrar confirmación"
              onClick={() => setConfirmOpen(false)}
              className="rounded-full p-2 text-[#756B72] transition-colors hover:bg-[#F3E7D5]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Icono */}

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-[#B42318]">
            <AlertTriangle size={30} strokeWidth={1.5} aria-hidden="true" />
          </div>

          {/* Información */}

          <div className="space-y-3 text-center">
            <h2
              id="clear-wishlist-title"
              className="text-xl font-bold text-[#352B3C]"
            >
              ¿Eliminar todos los favoritos?
            </h2>

            <p
              id="clear-wishlist-description"
              className="text-sm leading-relaxed text-[#756B72]"
            >
              Se eliminarán todos los productos de tu lista de favoritos. Podrás
              volver a guardarlos desde el catálogo.
            </p>
          </div>

          {/* Acciones */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              autoFocus
              onClick={() => setConfirmOpen(false)}
              className="rounded-xl border border-[#E8DFD2] px-4 py-3 text-sm font-semibold text-[#352B3C] transition-colors hover:bg-[#F3E7D5]"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleClearWishlist}
              className="rounded-xl bg-[#B42318] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#912018]"
            >
              Sí, eliminar
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
