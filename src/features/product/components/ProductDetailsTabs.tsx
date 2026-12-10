import { useId, useRef, useState } from "react";

import type { KeyboardEvent } from "react";

import ProductSpecifications from "./ProductSpecifications";
import ProductCare from "./ProductCare";
import ProductCulturalStory from "./ProductCulturalStory";

import type { Product } from "../../catalog/types/product.types";

type TabId = "description" | "specifications" | "care" | "culture";

interface ProductTab {
  id: TabId;
  label: string;
}

interface ProductDetailsTabsProps {
  product: Product;
}

export default function ProductDetailsTabs({
  product,
}: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");

  const instanceId = useId();

  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  /* =====================================
     PESTAÑAS DISPONIBLES
  ===================================== */

  const tabs: ProductTab[] = [
    {
      id: "description",
      label: "Descripción",
    },
    {
      id: "specifications",
      label: "Características",
    },
    {
      id: "care",
      label: "Materiales y cuidados",
    },
  ];

  if (
    product.culturalStory ||
    product.origin ||
    product.artisan ||
    product.technique
  ) {
    tabs.push({
      id: "culture",
      label: "Identidad cultural",
    });
  }

  const currentTab = tabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : "description";

  /* =====================================
     NAVEGACIÓN MEDIANTE TECLADO
  ===================================== */

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;

      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = tabs.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    const nextTab = tabs[nextIndex]?.id;

    if (!nextTab) return;

    setActiveTab(nextTab);

    tabRefs.current[nextTab]?.focus();
  }

  /* =====================================
     INTERFAZ PRINCIPAL
  ===================================== */

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8DFD2] bg-white">
      {/* Navegación */}

      <div
        role="tablist"
        aria-label="Información del producto"
        className="flex overflow-x-auto border-b border-[#E8DFD2] px-4 sm:px-6"
      >
        {tabs.map((tab, index) => {
          const selected = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[tab.id] = element;
              }}
              id={`${instanceId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${instanceId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-5 text-sm font-semibold transition-colors ${
                selected
                  ? "border-[#AD3658] text-[#AD3658]"
                  : "border-transparent text-[#756B72] hover:text-[#AD3658]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Paneles de información */}

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${instanceId}-panel-${tab.id}`}
          aria-labelledby={`${instanceId}-tab-${tab.id}`}
          hidden={currentTab !== tab.id}
          tabIndex={0}
          className="p-5 sm:p-8"
        >
          {/* Descripción */}

          {tab.id === "description" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#352B3C]">
                Sobre este producto
              </h3>

              <p className="whitespace-pre-line text-sm leading-loose text-[#756B72] sm:text-base">
                {product.description}
              </p>

              {product.customizable && (
                <div className="rounded-xl border border-[#78518C]/20 bg-[#F3E7D5]/40 p-4">
                  <p className="text-sm font-semibold text-[#78518C]">
                    Producto personalizable
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-[#756B72]">
                    Consulta las opciones de personalización disponibles antes
                    de confirmar tu pedido.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Características */}

          {tab.id === "specifications" && (
            <ProductSpecifications product={product} />
          )}

          {/* Materiales y cuidados */}

          {tab.id === "care" && <ProductCare product={product} />}

          {/* Identidad cultural */}

          {tab.id === "culture" && <ProductCulturalStory product={product} />}
        </div>
      ))}
    </section>
  );
}
