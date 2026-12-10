import { useEffect, useState } from "react";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";
import ProductImage from "../../../components/ui/ProductImage";

import { cn } from "../../../utils/cn";

import { heroSlides } from "../data/hero.data";

const AUTOPLAY_INTERVAL = 6500;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const [isHovered, setIsHovered] = useState(false);

  const [hasFocus, setHasFocus] = useState(false);

  const slide = heroSlides[activeIndex];

  const totalSlides = heroSlides.length;

  useEffect(() => {
    if (!isPlaying || isHovered || hasFocus) return;

    const interval = window.setInterval(() => {
      setActiveIndex((previous) => (previous + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(interval);
  }, [isPlaying, isHovered, hasFocus, totalSlides]);

  function previousSlide() {
    setActiveIndex((previous) => (previous - 1 + totalSlides) % totalSlides);
  }

  function nextSlide() {
    setActiveIndex((previous) => (previous + 1) % totalSlides);
  }

  return (
    <section
      aria-label="Colecciones destacadas"
      aria-roledescription="carrusel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
        }
      }}
      className="py-5 md:py-8"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-surface-alt">
          {/* Contenido principal */}

          <div key={slide.id} className="grid animate-fade-in lg:grid-cols-2">
            {/* Columna de contenido */}

            <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14 lg:py-20">
              <span className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                {slide.eyebrow}
              </span>

              <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">
                {slide.title}

                <span className="mt-2 block text-primary">
                  {slide.highlightedTitle}
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-text-muted lg:text-lg">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={slide.primaryAction.path}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  {slide.primaryAction.label}

                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  to={slide.secondaryAction.path}
                  className="inline-flex items-center justify-center rounded-xl border border-secondary px-6 py-4 text-sm font-semibold text-secondary transition-colors hover:bg-secondary-light"
                >
                  {slide.secondaryAction.label}
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-px w-10 bg-primary" />

                <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
                  Moda · Cultura · Identidad
                </span>
              </div>
            </div>

            {/* Columna de imagen */}

            <ProductImage
              src={slide.image}
              alt={slide.imageAlt}
              loading="eager"
              fetchPriority="high"
              wrapperClassName="h-[340px] sm:h-[450px] lg:h-auto lg:min-h-[560px]"
              className="absolute inset-0 object-center"
              fallbackText="Fotografía de colección pendiente"
            />
          </div>

          {/* Controles del carrusel */}

          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-surface/95 p-2 shadow-card sm:bottom-6 sm:right-6">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Colección anterior"
              className="rounded-full p-2 text-text transition-colors hover:bg-primary-light hover:text-primary"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((previous) => !previous)}
              aria-label={isPlaying ? "Pausar carrusel" : "Reproducir carrusel"}
              className="rounded-full p-2 text-text transition-colors hover:bg-primary-light hover:text-primary"
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Siguiente colección"
              className="rounded-full p-2 text-text transition-colors hover:bg-primary-light hover:text-primary"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Indicadores */}

        <div className="mt-5 flex items-center justify-center gap-2">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Mostrar colección ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex h-7 items-center justify-center px-1"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  activeIndex === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-border hover:bg-secondary",
                )}
              />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
