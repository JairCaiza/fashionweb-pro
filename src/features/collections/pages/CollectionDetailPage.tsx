import { useParams } from "react-router-dom";

import Container from "../../../components/ui/Container";

import CollectionBreadcrumb from "../components/CollectionBreadcrumb";

import CollectionDetailHero from "../components/CollectionDetailHero";

import CollectionStory from "../components/CollectionStory";

import CollectionProducts from "../components/CollectionProducts";

import RelatedCollections from "../components/RelatedCollections";

import CollectionBenefits from "../components/CollectionBenefits";

import EmptyCollections from "../components/EmptyCollections";

import { useCollectionDetail } from "../hooks/useCollectionDetail";

/* =========================================
   NOMBRES DE CATEGORÍAS
========================================= */

const categoryNames: Record<string, string> = {
  women: "Mujer",

  men: "Hombre",

  children: "Infantil",

  puruha: "Moda Puruhá",

  accessories: "Accesorios",

  footwear: "Calzado",

  crafts: "Artesanías",
};

/* =========================================
   PROPIEDADES
========================================= */

interface CollectionDetailContentProps {
  slug: string;
}

/* =========================================
   CONTENIDO DEL DETALLE
========================================= */

function CollectionDetailContent({ slug }: CollectionDetailContentProps) {
  const {
    collection,

    filteredProducts,

    relatedCollections,

    availableCategoryIds,

    filters,

    totalProducts,

    hasActiveFilters,

    setSearch,

    setCategoryId,

    setAvailableOnly,

    setSort,

    resetFilters,
  } = useCollectionDetail(slug);

  /* =====================================
     COLECCIÓN NO ENCONTRADA
  ===================================== */

  if (!collection) {
    return (
      <section className="bg-background py-12 sm:py-16">
        <Container>
          <EmptyCollections variant="not-found" />
        </Container>
      </section>
    );
  }

  /* =====================================
     CATEGORÍAS DISPONIBLES
  ===================================== */

  const categories = availableCategoryIds
    .map((categoryId) => ({
      id: categoryId,

      name: categoryNames[categoryId] ?? categoryId,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <section className="bg-background py-6 sm:py-8 lg:py-10">
      <Container>
        {/* =================================
            NAVEGACIÓN
        ================================= */}

        <CollectionBreadcrumb collectionName={collection.name} />

        {/* =================================
            HERO
        ================================= */}

        <CollectionDetailHero collection={collection} />

        {/* =================================
            HISTORIA E INSPIRACIÓN
        ================================= */}

        <CollectionStory collection={collection} />

        {/* =================================
            PRODUCTOS Y FILTROS
        ================================= */}

        <CollectionProducts
          collectionName={collection.name}
          products={filteredProducts}
          categories={categories}
          filters={filters}
          totalProducts={totalProducts}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearch}
          onCategoryChange={setCategoryId}
          onAvailabilityChange={setAvailableOnly}
          onSortChange={setSort}
          onReset={resetFilters}
        />

        {/* =================================
            COLECCIONES RELACIONADAS
        ================================= */}

        <RelatedCollections collections={relatedCollections} />

        {/* =================================
            BENEFICIOS COMERCIALES
        ================================= */}

        <CollectionBenefits />
      </Container>
    </section>
  );
}

/* =========================================
   PÁGINA PRINCIPAL
========================================= */

export default function CollectionDetailPage() {
  const { slug } = useParams<{
    slug: string;
  }>();

  return <CollectionDetailContent key={slug ?? ""} slug={slug ?? ""} />;
}
