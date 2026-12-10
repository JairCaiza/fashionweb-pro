import { Shirt, Droplets, CheckCircle2, Info } from "lucide-react";

import type { Product } from "../../catalog/types/product.types";

interface ProductCareProps {
  product: Product;
}

export default function ProductCare({ product }: ProductCareProps) {
  const hasMaterials = product.materials.length > 0;

  const hasInstructions = product.careInstructions.length > 0;

  return (
    <section className="space-y-8">
      {/* Materiales */}

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Shirt size={23} className="text-[#AD3658]" />

          <h3 className="text-xl font-bold text-[#352B3C]">Materiales</h3>
        </div>

        {hasMaterials ? (
          <div className="flex flex-wrap gap-2">
            {product.materials.map((material, index) => (
              <span
                key={`${material}-${index}`}
                className="rounded-lg border border-[#E8DFD2] bg-[#F3E7D5]/60 px-4 py-2 text-sm font-medium text-[#352B3C]"
              >
                {material}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#756B72]">
            Consulta la composición con nuestro equipo.
          </p>
        )}
      </div>

      {/* Instrucciones */}

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Droplets size={23} className="text-[#AD3658]" />

          <h3 className="text-xl font-bold text-[#352B3C]">
            Instrucciones de cuidado
          </h3>
        </div>

        {hasInstructions ? (
          <ul className="space-y-3">
            {product.careInstructions.map((instruction, index) => (
              <li
                key={`${instruction}-${index}`}
                className="flex items-start gap-3 rounded-xl border border-[#E8DFD2] bg-white p-4"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#287A50]"
                />

                <span className="text-sm leading-relaxed text-[#352B3C]">
                  {instruction}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[#756B72]">
            Consulta las recomendaciones específicas de cuidado antes de
            utilizar el producto.
          </p>
        )}
      </div>

      {/* Recomendación */}

      <div className="flex items-start gap-3 rounded-xl bg-[#F3E7D5]/60 p-4">
        <Info size={20} className="mt-0.5 shrink-0 text-[#78518C]" />

        <p className="text-sm leading-relaxed text-[#756B72]">
          Sigue las instrucciones específicas de la etiqueta del producto para
          conservar su calidad y prolongar su vida útil.
        </p>
      </div>
    </section>
  );
}
