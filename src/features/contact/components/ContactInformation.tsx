import { MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

import { businessConfig } from "../../../config/business.config";

import { buildWhatsAppUrl } from "../services/contact.service";

export default function ContactInformation() {
  const { contact, location } = businessConfig;

  const whatsappUrl = buildWhatsAppUrl(
    `Hola, ${businessConfig.name}. Me gustaría obtener más información.`,
  );

  const address = [location.address, location.city, location.country]
    .filter(Boolean)
    .join(", ");

  const hasLocation = Boolean(location.address || location.city);

  const cards = [
    {
      id: "whatsapp",
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Atención personalizada",
      value: whatsappUrl ? contact.whatsapp : "Próximamente disponible",
      href: whatsappUrl,
      external: true,
    },
    {
      id: "email",
      icon: Mail,
      title: "Correo electrónico",
      description: "Envíanos tus consultas",
      value: contact.email || "Pendiente de configurar",
      href: contact.email ? `mailto:${contact.email}` : null,
      external: false,
    },
    {
      id: "phone",
      icon: Phone,
      title: "Teléfono",
      description: "Comunicación directa",
      value: contact.phone || "Pendiente de configurar",
      href: contact.phone ? `tel:${contact.phone}` : null,
      external: false,
    },
    {
      id: "location",
      icon: MapPin,
      title: "Ubicación",
      description: "Encuentra nuestro negocio",
      value: hasLocation ? address : "Ubicación por confirmar",
      href: hasLocation
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            address,
          )}`
        : null,
      external: true,
    },
  ];

  return (
    <section
      aria-label="Canales de contacto"
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article
            key={card.id}
            className="group flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all hover:border-primary/30 hover:shadow-elevated"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
            </div>

            <h2 className="font-heading text-lg font-bold text-text">
              {card.title}
            </h2>

            <p className="mt-2 text-sm text-text-muted">{card.description}</p>

            {card.href ? (
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-primary hover:underline"
              >
                {card.value}

                <ArrowUpRight
                  size={16}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <p className="mt-4 text-sm font-medium text-text-muted">
                {card.value}
              </p>
            )}
          </article>
        );
      })}
    </section>
  );
}
