import {
  Fingerprint,
  Palette,
  HeartHandshake,
  MessageCircle,
} from "lucide-react";

/* =========================================
   BENEFICIOS
========================================= */

const benefits = [
  {
    id: "identity",
    icon: Fingerprint,
    title: "Identidad y expresión",
    description:
      "Encuentra prendas que reflejan tu personalidad y tu conexión con la cultura.",
  },
  {
    id: "design",
    icon: Palette,
    title: "Diversidad de estilos",
    description:
      "Explora diferentes propuestas, colores y diseños para cada ocasión.",
  },
  {
    id: "selection",
    icon: HeartHandshake,
    title: "Elige a tu manera",
    description:
      "Descubre productos, compara alternativas y selecciona tus favoritos.",
  },
  {
    id: "support",
    icon: MessageCircle,
    title: "Atención personalizada",
    description:
      "Consulta disponibilidad, tallas y opciones de personalización con el negocio.",
  },
];

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function CollectionBenefits() {
  return (
    <section
      aria-labelledby="collection-benefits-title"
      className="rounded-3xl border border-border bg-surface-alt px-6 py-12 sm:px-10 lg:py-16"
    >
      {/* Encabezado */}

      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Nuestra esencia
        </p>

        <h2
          id="collection-benefits-title"
          className="mt-3 font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Más que una colección
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
          Una manera diferente de descubrir la moda y conectar con tu propio
          estilo.
        </p>
      </div>

      {/* Beneficios */}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <article
              key={benefit.id}
              className="rounded-2xl border border-border bg-surface p-6 text-center shadow-soft"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <Icon size={29} strokeWidth={1.7} aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-heading text-base font-bold text-text">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {benefit.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
