import {
  ShoppingBag,
  Heart,
  Truck,
  MessageCircle,
  PackageCheck,
} from "lucide-react";

interface ProductActionsProps {
  canPurchase: boolean;
  isMadeToOrder: boolean;
  isFavorite?: boolean;
  onAddToCart?: () => void;
  onToggleFavorite?: () => void;
}

const benefits = [
  {
    icon: Truck,
    title: "Opciones de entrega",
    description: "Consulta la cobertura para tu ubicación.",
  },
  {
    icon: MessageCircle,
    title: "Atención personalizada",
    description: "Te ayudamos a elegir tu prenda.",
  },
  {
    icon: PackageCheck,
    title: "Confirmación del pedido",
    description: "Verificación de disponibilidad antes de comprar.",
  },
];

export default function ProductActions({
  canPurchase,
  isMadeToOrder,
  isFavorite = false,
  onAddToCart,
  onToggleFavorite,
}: ProductActionsProps) {
  return (
    <div className="space-y-6">
      {/* Acciones comerciales */}

      <div className="space-y-3">
        <button
          type="button"
          disabled={!canPurchase || !onAddToCart}
          onClick={onAddToCart}
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#AD3658] px-5 py-4 text-sm font-bold text-white transition-all hover:bg-[#8E2946] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag size={21} />

          {!canPurchase
            ? "Producto no disponible"
            : isMadeToOrder
              ? "Solicitar bajo pedido"
              : "Añadir a mi bolsa"}
        </button>

        <button
          type="button"
          disabled={!onToggleFavorite}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
          className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#AD3658] bg-white px-5 py-3 text-sm font-semibold text-[#AD3658] transition-colors hover:bg-[#AD3658]/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />

          {isFavorite ? "Guardado en favoritos" : "Guardar en favoritos"}
        </button>

        {canPurchase && !onAddToCart && (
          <p className="text-center text-xs text-[#756B72]">
            Funcionalidad de compra próximamente.
          </p>
        )}
      </div>

      {/* Beneficios comerciales */}

      <div className="space-y-4 border-t border-[#E8DFD2] pt-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div key={benefit.title} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E7D5] text-[#AD3658]">
                <Icon size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#352B3C]">
                  {benefit.title}
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[#756B72]">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
