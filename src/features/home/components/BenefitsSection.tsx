import { Truck, MessageCircle, Shirt, HeartHandshake } from "lucide-react";

import Container from "../../../components/ui/Container";

const benefits = [
  {
    id: "delivery",

    icon: Truck,

    title: "Opciones de entrega",

    description: "Consulta las alternativas de envío y retiro disponibles.",
  },

  {
    id: "support",

    icon: MessageCircle,

    title: "Atención personalizada",

    description: "Resuelve tus dudas antes de realizar tu pedido.",
  },

  {
    id: "fashion",

    icon: Shirt,

    title: "Moda para tu estilo",

    description: "Descubre prendas contemporáneas y tradicionales.",
  },

  {
    id: "identity",

    icon: HeartHandshake,

    title: "Identidad y creatividad",

    description: "Explora propuestas inspiradas en nuestras raíces.",
  },
];

export default function BenefitsSection() {
  return (
    <section
      aria-label="Beneficios de nuestra tienda"
      className="border-y border-border bg-surface"
    >
      <Container className="py-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article key={benefit.id} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-heading text-sm font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
