import { ClipboardList } from "lucide-react";

import type {
  Product,
  ProductSpecification,
} from "../../catalog/types/product.types";

interface ProductSpecificationsProps {
  product: Product;
}

export default function ProductSpecifications({
  product,
}: ProductSpecificationsProps) {
  const specifications: ProductSpecification[] = [
    {
      label: "Marca",
      value: product.brand,
    },
    {
      label: "Referencia",
      value: product.sku,
    },
    ...product.specifications,
    ...(product.origin
      ? [
          {
            label: "Origen",
            value: product.origin,
          },
        ]
      : []),
    ...(product.technique
      ? [
          {
            label: "Técnica",
            value: product.technique,
          },
        ]
      : []),
    {
      label: "Personalizable",
      value: product.customizable ? "Sí" : "No",
    },
  ];

  const uniqueSpecifications = [
    ...new Map(
      specifications.map((item) => [item.label.trim().toLowerCase(), item]),
    ).values(),
  ];

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <ClipboardList size={23} className="text-[#AD3658]" />

        <h3 className="text-xl font-bold text-[#352B3C]">
          Características del producto
        </h3>
      </div>

      <dl className="overflow-hidden rounded-xl border border-[#E8DFD2]">
        {uniqueSpecifications.map((item, index) => (
          <div
            key={item.label}
            className={`grid grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-2 sm:gap-4 ${
              index % 2 === 0 ? "bg-[#FFFCF5]" : "bg-white"
            }`}
          >
            <dt className="text-sm font-semibold text-[#352B3C]">
              {item.label}
            </dt>

            <dd className="text-sm leading-relaxed text-[#756B72]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
