import { useEffect, useRef } from "react";

import { Ruler, X, Info } from "lucide-react";

import type { Product } from "../../catalog/types/product.types";

import { getAllProductSizes } from "../utils/product-detail.utils";

interface SizeGuideProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export default function SizeGuide({ product, open, onClose }: SizeGuideProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const sizes = getAllProductSizes(product);

  const isFootwear = product.categoryId === "footwear";

  const isChildren = product.categoryId === "children";

  const isAccessory =
    product.categoryId === "accessories" || product.categoryId === "crafts";

  const instructions = isFootwear
    ? [
        "Coloca el pie sobre una superficie plana.",
        "Mide desde el talón hasta el dedo más largo.",
        "Mide ambos pies y utiliza la medida mayor.",
        "Confirma la equivalencia de talla con el vendedor.",
      ]
    : isChildren
      ? [
          "Mide la estatura del niño o niña.",
          "Mide el contorno de pecho y cintura.",
          "Comprueba el largo de la prenda.",
          "No selecciones la talla únicamente por la edad.",
        ]
      : isAccessory
        ? [
            "Consulta las dimensiones del producto.",
            "Comprueba las medidas indicadas en sus características.",
            "Confirma si existen opciones de personalización.",
          ]
        : [
            "Pecho: mide alrededor de la parte más amplia.",
            "Cintura: mide alrededor de la cintura natural.",
            "Cadera: mide alrededor de la parte más amplia.",
            "Comprueba el largo requerido para la prenda.",
          ];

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
      aria-label="Guía de tallas"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[94vw] max-w-2xl overflow-y-auto rounded-2xl border border-[#E8DFD2] bg-white p-0 shadow-2xl backdrop:bg-black/50"
    >
      {/* Encabezado */}

      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E8DFD2] bg-white px-5 py-4">
        <div className="flex items-center gap-3">
          <Ruler size={24} className="text-[#AD3658]" />

          <h2 className="text-lg font-bold text-[#352B3C]">Guía de tallas</h2>
        </div>

        <button
          type="button"
          aria-label="Cerrar guía de tallas"
          onClick={onClose}
          className="rounded-full p-2 text-[#756B72] hover:bg-[#F3E7D5] hover:text-[#AD3658]"
        >
          <X size={23} />
        </button>
      </header>

      {/* Contenido */}

      <div className="space-y-6 p-5 sm:p-7">
        <div>
          <h3 className="text-lg font-bold text-[#352B3C]">{product.name}</h3>

          <p className="mt-2 text-sm leading-relaxed text-[#756B72]">
            Encuentra la opción adecuada consultando las tallas y medidas de
            este producto.
          </p>
        </div>

        {/* Tallas registradas */}

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[#352B3C]">
            Tallas registradas
          </h4>

          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <span
                key={size}
                className="rounded-lg border border-[#E8DFD2] bg-[#FFFCF5] px-4 py-2 text-sm font-semibold text-[#352B3C]"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Instrucciones */}

        <div className="space-y-4">
          <h4 className="font-bold text-[#352B3C]">Cómo tomar tus medidas</h4>

          <ol className="space-y-3">
            {instructions.map((instruction, index) => (
              <li key={instruction} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3E7D5] text-xs font-bold text-[#AD3658]">
                  {index + 1}
                </span>

                <p className="pt-1 text-sm leading-relaxed text-[#756B72]">
                  {instruction}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Advertencia */}

        <div className="flex items-start gap-3 rounded-xl bg-[#F3E7D5]/60 p-4">
          <Info size={20} className="shrink-0 text-[#78518C]" />

          <p className="text-xs leading-relaxed text-[#756B72]">
            Las tallas pueden variar según el fabricante, el diseño y la técnica
            de confección. Confirma las medidas exactas antes de realizar tu
            pedido.
          </p>
        </div>

        {product.customizable && (
          <div className="rounded-xl border border-[#78518C]/20 bg-white p-4">
            <p className="text-sm font-semibold text-[#78518C]">
              ¿Necesitas una medida personalizada?
            </p>

            <p className="mt-2 text-sm text-[#756B72]">
              Consulta las opciones de confección personalizada para este
              producto.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="min-h-12 w-full rounded-xl bg-[#AD3658] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8E2946]"
        >
          Entendido
        </button>
      </div>
    </dialog>
  );
}
