import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";

import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

import { Link } from "react-router-dom";

import Container from "../ui/Container";
import Logo from "../ui/Logo";

import { businessConfig } from "../../config/business.config";

import { ROUTES, getCategoryRoute } from "../../config/routes.config";

import { categories } from "../../config/categories.config";
import { companyNavigation } from "../../config/navigation.config";

export default function Footer() {
  const { contact, location, social } = businessConfig;

  const socialLinks = [
    {
      label: "Facebook",
      url: social.facebook,
      icon: FaFacebookF,
    },
    {
      label: "Instagram",
      url: social.instagram,
      icon: FaInstagram,
    },
    {
      label: "TikTok",
      url: social.tiktok,
      icon: FaTiktok,
    },
  ].filter((item) => /^https?:\/\//i.test(item.url));

  const whatsappNumber = contact.whatsapp.replace(/\D/g, "");

  const locationText = [location.address, location.city, location.country]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="border-t border-border bg-surface-alt">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Identidad */}

          <div>
            <Logo size="lg" />

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-muted">
              {businessConfig.slogan}
            </p>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              Moda contemporánea, tradición e identidad cultural en cada prenda.
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-secondary transition-colors hover:bg-primary hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columna 2: Categorías */}

          <div>
            <h3 className="font-heading text-base font-bold">
              Explorar tienda
            </h3>

            <nav
              aria-label="Categorías de productos"
              className="mt-5 flex flex-col gap-3"
            >
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={getCategoryRoute(category.slug)}
                  className="text-sm text-text-muted transition-colors hover:text-primary"
                >
                  {category.name}
                </Link>
              ))}

              <Link
                to={ROUTES.CATALOG}
                className="text-sm font-semibold text-primary"
              >
                Ver todo el catálogo
              </Link>
            </nav>
          </div>

          {/* Columna 3: Atención al cliente */}

          <div>
            <h3 className="font-heading text-base font-bold">
              Atención al cliente
            </h3>

            <nav
              aria-label="Información comercial"
              className="mt-5 flex flex-col gap-3"
            >
              {companyNavigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-text-muted transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                to={ROUTES.WISHLIST}
                className="text-sm text-text-muted hover:text-primary"
              >
                Mis favoritos
              </Link>

              <Link
                to={ROUTES.CART}
                className="text-sm text-text-muted hover:text-primary"
              >
                Mi carrito
              </Link>
            </nav>
          </div>

          {/* Columna 4: Contacto */}

          <div>
            <h3 className="font-heading text-base font-bold">Contáctanos</h3>

            <div className="mt-5 flex flex-col gap-4 text-sm text-text-muted">
              {locationText && (
                <div className="flex items-start gap-3">
                  <MapPin size={19} className="shrink-0 text-secondary" />

                  <span>{locationText}</span>
                </div>
              )}

              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 hover:text-primary"
                >
                  <Phone size={18} className="shrink-0 text-secondary" />

                  {contact.phone}
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-3 break-all hover:text-primary"
                >
                  <Mail size={18} className="shrink-0 text-secondary" />

                  {contact.email}
                </a>
              )}

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  <MessageCircle size={18} />
                  Escríbenos
                </a>
              )}

              <Link
                to={ROUTES.CONTACT}
                className="font-semibold text-primary hover:text-primary-hover"
              >
                Más información de contacto
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {businessConfig.name}. Todos los
            derechos reservados.
          </p>

          <p className="text-xs text-text-muted">Moda · Cultura · Identidad</p>
        </div>
      </Container>
    </footer>
  );
}
