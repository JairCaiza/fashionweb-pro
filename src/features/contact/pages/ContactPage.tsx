import { Home, ChevronRight } from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   COMPONENTES
========================================= */

import ContactHero from "../components/ContactHero";
import ContactInformation from "../components/ContactInformation";
import ContactForm from "../components/ContactForm";
import ContactHours from "../components/ContactHours";
import ContactLocation from "../components/ContactLocation";
import ContactSocial from "../components/ContactSocial";
import ContactFAQ from "../components/ContactFAQ";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA CONTACTO
========================================= */

export default function ContactPage() {
  return (
    <div className="bg-background">
      <Seo
        title="Contacto"
        description="Comunícate con nuestro equipo para consultar productos, pedidos, entregas, disponibilidad y opciones de personalización."
        pathname="/contacto"
      />
      <Container className="pb-16 pt-6 lg:pb-24 lg:pt-8">
        {/* BREADCRUMB */}

        <nav aria-label="Ruta de navegación" className="mb-6 lg:mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link
                to={ROUTES.HOME}
                className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-primary"
              >
                <Home size={16} aria-hidden="true" />
                Inicio
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={15} className="text-text-muted" />
            </li>

            <li aria-current="page" className="font-semibold text-primary">
              Contacto
            </li>
          </ol>
        </nav>

        {/* CONTENIDO */}

        <div className="space-y-12 lg:space-y-16">
          <ContactHero />

          <ContactInformation />

          {/* FORMULARIO Y BARRA LATERAL */}

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <ContactForm />

            <div className="space-y-6">
              <ContactHours />

              <ContactLocation />
            </div>
          </div>

          <ContactFAQ />

          <ContactSocial />
        </div>
      </Container>
    </div>
  );
}
