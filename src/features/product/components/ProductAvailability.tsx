import { CheckCircle2, Clock, PackageX, Info } from "lucide-react";

import type { ProductVariant } from "../../catalog/types/product.types";

interface ProductAvailabilityProps {
  variant?: ProductVariant;
}

export default function ProductAvailability({
  variant,
}: ProductAvailabilityProps) {
  /* =====================================
     SIN VARIANTE
  ===================================== */

  if (!variant) {
    return (
      <div
        aria-live="polite"
        className="flex items-start gap-3 rounded-xl border border-[#E8DFD2] bg-[#FFFCF5] p-4"
      >
        <Info size={21} className="mt-0.5 shrink-0 text-[#756B72]" />

        <div>
          <p className="text-sm font-bold text-[#352B3C]">
            Selecciona una variante
          </p>

          <p className="mt-1 text-xs leading-relaxed text-[#756B72]">
            Elige un color y una talla para consultar su disponibilidad.
          </p>
        </div>
      </div>
    );
  }

  /* =====================================
     BAJO PEDIDO
  ===================================== */

  if (variant.availability === "made_to_order") {
    return (
      <div
        aria-live="polite"
        className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
      >
        <Clock size={21} className="mt-0.5 shrink-0 text-[#A16207]" />

        <div>
          <p className="text-sm font-bold text-[#A16207]">
            Disponible bajo pedido
          </p>

          <p className="mt-1 text-xs leading-relaxed text-[#A16207]">
            {variant.leadTimeDays && variant.leadTimeDays > 0
              ? `Tiempo estimado de preparación: ${variant.leadTimeDays} ${
                  variant.leadTimeDays === 1 ? "día" : "días"
                }.`
              : "El tiempo de preparación será confirmado al realizar el pedido."}
          </p>
        </div>
      </div>
    );
  }

  /* =====================================
     AGOTADO
  ===================================== */

  if (variant.availability !== "in_stock" || variant.stock <= 0) {
    return (
      <div
        aria-live="polite"
        className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
      >
        <PackageX size={21} className="mt-0.5 shrink-0 text-[#B42318]" />

        <div>
          <p className="text-sm font-bold text-[#B42318]">Producto agotado</p>

          <p className="mt-1 text-xs leading-relaxed text-[#B42318]">
            Esta combinación de color y talla no está disponible. Prueba otra
            variante.
          </p>
        </div>
      </div>
    );
  }

  /* =====================================
     DISPONIBLE
  ===================================== */

  return (
    <div
      aria-live="polite"
      className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4"
    >
      <CheckCircle2 size={21} className="mt-0.5 shrink-0 text-[#287A50]" />

      <div>
        <p className="text-sm font-bold text-[#287A50]">Disponible</p>

        <p className="mt-1 text-xs leading-relaxed text-[#287A50]">
          {variant.stock === 1
            ? "1 unidad disponible."
            : `${variant.stock} unidades disponibles.`}
        </p>
      </div>
    </div>
  );
}
