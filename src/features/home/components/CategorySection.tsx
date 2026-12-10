import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/ui/Container";
import SectionHeading from "../../../components/ui/SectionHeading";

import CategoryCard from "./CategoryCard";

import { getFeaturedCategories } from "../../../config/categories.config";

import { ROUTES } from "../../../config/routes.config";

export default function CategorySection() {
  const featuredCategories = getFeaturedCategories();

  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Explora nuestra tienda"
          title="Encuentra tu estilo"
          description="Descubre nuestras categorías y encuentra prendas, accesorios y creaciones que reflejen tu personalidad."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {featuredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Link
            to={ROUTES.CATALOG}
            className="inline-flex items-center gap-2 rounded-xl border border-secondary px-6 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-secondary-light"
          >
            Ver todas las categorías
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
