import type { Product } from "../types/product.types";

interface ProductBadgeProps {
  product: Product;
}

interface BadgeItem {
  id: string;
  label: string;
  className: string;
}

export default function ProductBadge({ product }: ProductBadgeProps) {
  const badges: BadgeItem[] = [];

  const hasStock = product.variants.some(
    (variant) => variant.availability === "in_stock" && variant.stock > 0,
  );

  const hasMadeToOrder = product.variants.some(
    (variant) => variant.availability === "made_to_order",
  );

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )
      : 0;

  if (!hasStock && !hasMadeToOrder) {
    badges.push({
      id: "out-of-stock",
      label: "Agotado",
      className: "bg-[#E5E7EB] text-[#352B3C]",
    });
  } else if (!hasStock && hasMadeToOrder) {
    badges.push({
      id: "made-to-order",
      label: "Bajo pedido",
      className: "bg-[#F3E7D5] text-[#795548]",
    });
  }

  if (discount > 0) {
    badges.push({
      id: "discount",
      label: `-${discount}%`,
      className: "bg-[#AD3658] text-white",
    });
  }

  if (product.isNew) {
    badges.push({
      id: "new",
      label: "Nuevo",
      className: "bg-[#78518C] text-white",
    });
  }

  if (product.customizable) {
    badges.push({
      id: "customizable",
      label: "Personalizable",
      className: "bg-[#F3E7D5] text-[#78518C]",
    });
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.map((badge) => (
        <span
          key={badge.id}
          className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${badge.className}`}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}
