import { Link } from "react-router-dom";

import { ShoppingBag } from "lucide-react";

import { ROUTES } from "../../../config/routes.config";

import { useCart } from "../hooks/useCart";

/* =========================================
   PROPIEDADES
========================================= */

interface CartButtonProps {
  variant?: "icon" | "full";
  onClick?: () => void;
  className?: string;
}

/* =========================================
   BOTÓN DEL CARRITO
========================================= */

export default function CartButton({
  variant = "full",
  onClick,
  className = "",
}: CartButtonProps) {
  const { totalItems } = useCart();

  const accessibleLabel = `Mi bolsa, ${totalItems} unidades`;

  const buttonClasses = `
    relative inline-flex items-center justify-center
    gap-2 rounded-xl px-3 py-2
    text-[#352B3C] transition-colors
    hover:bg-[#F3E7D5] hover:text-[#AD3658]
    ${className}
  `;

  const content = (
    <>
      <span className="relative">
        <ShoppingBag size={23} strokeWidth={1.7} aria-hidden="true" />

        {totalItems > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#AD3658] px-1 text-[10px] font-bold text-white"
          >
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </span>

      {variant === "full" && (
        <span className="ml-1 text-sm font-semibold">Mi bolsa</span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={accessibleLabel}
        className={buttonClasses}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={ROUTES.CART}
      aria-label={accessibleLabel}
      className={buttonClasses}
    >
      {content}
    </Link>
  );
}
