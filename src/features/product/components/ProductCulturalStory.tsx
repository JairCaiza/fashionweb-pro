import { MapPin, Sparkles, UserRound } from "lucide-react";

import type { Product } from "../../catalog/types/product.types";

interface ProductCulturalStoryProps {
  product: Product;
}

export default function ProductCulturalStory({
  product,
}: ProductCulturalStoryProps) {
  const culturalInformation = [
    {
      icon: MapPin,
      label: "Procedencia",
      value: product.origin,
    },
    {
      icon: Sparkles,
      label: "Técnica",
      value: product.technique,
    },
    {
      icon: UserRound,
      label: "Artesano o diseñador",
      value: product.artisan,
    },
  ].filter((item) => Boolean(item.value));

  if (!product.culturalStory && culturalInformation.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E8DFD2] bg-[#F3E7D5]/40">
      {/* Franja decorativa */}

      <div
        aria-hidden="true"
        className="h-2 bg-linear-to-r from-[#AD3658] via-[#78518C] to-[#DDA83C]"
      />

      <div className="space-y-6 p-6 sm:p-8">
        {/* Encabezado */}

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#78518C]">
            Raíces, tradición e identidad
          </p>

          <h3 className="text-2xl font-extrabold leading-tight text-[#352B3C] sm:text-3xl">
            Cada prenda cuenta una historia.
          </h3>
        </div>

        {/* Historia cultural */}

        {product.culturalStory && (
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#756B72] sm:text-base">
            {product.culturalStory}
          </p>
        )}

        {/* Información de procedencia */}

        {culturalInformation.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {culturalInformation.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="space-y-3 rounded-xl border border-[#E8DFD2] bg-white p-4"
                >
                  <Icon size={24} className="text-[#AD3658]" />

                  <div>
                    <p className="text-xs text-[#756B72]">{item.label}</p>

                    <p className="mt-1 text-sm font-semibold text-[#352B3C]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
