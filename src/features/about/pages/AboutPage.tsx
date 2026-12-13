import { Home, ChevronRight } from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";

import { ROUTES } from "../../../config/routes.config";

/* =========================================
   COMPONENTES DEL MÓDULO
========================================= */

import AboutHero from "../components/AboutHero";
import AboutStory from "../components/AboutStory";
import MissionVision from "../components/MissionVision";
import AboutValues from "../components/AboutValues";
import CulturalIdentity from "../components/CulturalIdentity";
import AboutBenefits from "../components/AboutBenefits";
import AboutCTA from "../components/AboutCTA";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA NOSOTROS
========================================= */

export default function AboutPage() {
  return (
    <div className="bg-background">
      <Seo
        title="Nosotros"
        description="Conoce nuestra propuesta de moda, cultura e identidad, inspirada en las tradiciones ecuatorianas y el diseño contemporáneo."
        pathname="/nosotros"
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
              Nosotros
            </li>
          </ol>
        </nav>

        {/* CONTENIDO PRINCIPAL */}

        <div className="space-y-14 lg:space-y-20">
          {/* PRESENTACIÓN */}

          <AboutHero />

          {/* HISTORIA */}

          <AboutStory />

          {/* MISIÓN Y VISIÓN */}

          <MissionVision />

          {/* VALORES */}

          <AboutValues />

          {/* IDENTIDAD CULTURAL */}

          <CulturalIdentity />

          {/* BENEFICIOS */}

          <AboutBenefits />

          {/* LLAMADA A LA ACCIÓN */}

          <AboutCTA />
        </div>
      </Container>
    </div>
  );
}
