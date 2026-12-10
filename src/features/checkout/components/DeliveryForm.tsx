import { Truck, Store, MapPin, CheckCircle2, Info } from "lucide-react";

import { businessConfig } from "../../../config/business.config";

import { DELIVERY_OPTIONS } from "../types/checkout.types";

import type {
  DeliveryData,
  DeliveryMethod,
  CheckoutErrors,
} from "../types/checkout.types";

import {
  ECUADOR_PROVINCES,
  CHECKOUT_LIMITS,
} from "../utils/checkout-validation.utils";

/* =========================================
   PROPIEDADES
========================================= */

interface DeliveryFormProps {
  delivery: DeliveryData;

  errors: CheckoutErrors;

  onMethodChange: (method: DeliveryMethod) => void;

  onChange: <K extends Exclude<keyof DeliveryData, "method">>(
    field: K,
    value: DeliveryData[K],
  ) => void;
}

/* =========================================
   ESTILOS DE CAMPOS
========================================= */

function getInputClass(hasError: boolean): string {
  return `w-full rounded-xl border bg-background px-4 py-3.5 text-sm text-text outline-none transition-colors placeholder:text-text-muted/70 focus:ring-2 ${
    hasError
      ? "border-error focus:border-error focus:ring-error/10"
      : "border-border focus:border-primary focus:ring-primary/10"
  }`;
}

/* =========================================
   FORMULARIO DE ENTREGA
========================================= */

export default function DeliveryForm({
  delivery,
  errors,
  onMethodChange,
  onChange,
}: DeliveryFormProps) {
  const isDelivery = delivery.method === "delivery";

  const storeLocation = [
    businessConfig.location.address,
    businessConfig.location.city,
    businessConfig.location.country,
  ]
    .filter(Boolean)
    .join(", ");

  const hasStoreAddress = Boolean(businessConfig.location.address.trim());

  return (
    <section
      aria-labelledby="delivery-form-title"
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"
    >
      {/* Encabezado */}

      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
          <Truck size={24} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="delivery-form-title"
            className="font-heading text-lg font-bold text-text sm:text-xl"
          >
            Modalidad de entrega
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            Selecciona cómo deseas recibir tus productos.
          </p>
        </div>
      </div>

      {/* Opciones de entrega */}

      <fieldset>
        <legend className="sr-only">Selecciona una modalidad de entrega</legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DELIVERY_OPTIONS.map((option) => {
            const isSelected = delivery.method === option.value;

            const Icon = option.value === "delivery" ? Truck : Store;

            return (
              <label
                key={option.value}
                className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-colors focus-within:ring-2 focus-within:ring-primary/30 ${
                  isSelected
                    ? "border-primary bg-primary-light"
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onMethodChange(option.value)}
                  className="sr-only"
                />

                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      isSelected
                        ? "bg-primary text-white"
                        : "bg-surface-alt text-text-muted"
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>

                  {isSelected ? (
                    <CheckCircle2
                      size={21}
                      aria-hidden="true"
                      className="text-primary"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 rounded-full border-2 border-border"
                    />
                  )}
                </div>

                <p className="text-sm font-bold text-text">{option.label}</p>

                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {option.description}
                </p>
              </label>
            );
          })}
        </div>

        {errors["delivery.method"] && (
          <p role="alert" className="mt-2 text-xs font-medium text-error">
            {errors["delivery.method"]}
          </p>
        )}
      </fieldset>

      {/* =================================
          ENVÍO A DOMICILIO
      ================================= */}

      {isDelivery ? (
        <div className="mt-7 border-t border-border pt-6">
          <div className="mb-5 flex items-center gap-2">
            <MapPin size={19} aria-hidden="true" className="text-primary" />

            <h3 className="text-sm font-bold text-text">
              Dirección de entrega
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Provincia */}

            <div>
              <label
                htmlFor="checkout-province"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Provincia
                <span className="ml-1 text-primary">*</span>
              </label>

              <select
                id="checkout-province"
                name="province"
                autoComplete="address-level1"
                required
                value={delivery.province}
                onChange={(event) => onChange("province", event.target.value)}
                aria-invalid={Boolean(errors["delivery.province"])}
                aria-describedby={
                  errors["delivery.province"]
                    ? "checkout-province-error"
                    : undefined
                }
                className={getInputClass(Boolean(errors["delivery.province"]))}
              >
                <option value="">Selecciona una provincia</option>

                {ECUADOR_PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>

              {errors["delivery.province"] && (
                <p
                  id="checkout-province-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-error"
                >
                  {errors["delivery.province"]}
                </p>
              )}
            </div>

            {/* Ciudad */}

            <div>
              <label
                htmlFor="checkout-city"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Ciudad o cantón
                <span className="ml-1 text-primary">*</span>
              </label>

              <input
                id="checkout-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                maxLength={CHECKOUT_LIMITS.cityMax}
                value={delivery.city}
                onChange={(event) => onChange("city", event.target.value)}
                placeholder="Ej. Riobamba"
                aria-invalid={Boolean(errors["delivery.city"])}
                aria-describedby={
                  errors["delivery.city"] ? "checkout-city-error" : undefined
                }
                className={getInputClass(Boolean(errors["delivery.city"]))}
              />

              {errors["delivery.city"] && (
                <p
                  id="checkout-city-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-error"
                >
                  {errors["delivery.city"]}
                </p>
              )}
            </div>

            {/* Dirección */}

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-address"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Dirección completa
                <span className="ml-1 text-primary">*</span>
              </label>

              <textarea
                id="checkout-address"
                name="address"
                autoComplete="street-address"
                required
                rows={3}
                maxLength={CHECKOUT_LIMITS.addressMax}
                value={delivery.address}
                onChange={(event) => onChange("address", event.target.value)}
                placeholder="Calle principal, calle secundaria, número de casa, barrio o sector."
                aria-invalid={Boolean(errors["delivery.address"])}
                aria-describedby={
                  errors["delivery.address"]
                    ? "checkout-address-error"
                    : undefined
                }
                className={`${getInputClass(
                  Boolean(errors["delivery.address"]),
                )} resize-y`}
              />

              {errors["delivery.address"] && (
                <p
                  id="checkout-address-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-error"
                >
                  {errors["delivery.address"]}
                </p>
              )}
            </div>

            {/* Referencia */}

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-reference"
                className="mb-2 block text-sm font-semibold text-text"
              >
                Referencia de ubicación
                <span className="ml-1 text-xs font-normal text-text-muted">
                  (Opcional)
                </span>
              </label>

              <input
                id="checkout-reference"
                name="reference"
                type="text"
                maxLength={CHECKOUT_LIMITS.referenceMax}
                value={delivery.reference}
                onChange={(event) => onChange("reference", event.target.value)}
                placeholder="Ej. Frente al parque central"
                aria-invalid={Boolean(errors["delivery.reference"])}
                aria-describedby={
                  errors["delivery.reference"]
                    ? "checkout-reference-error"
                    : undefined
                }
                className={getInputClass(Boolean(errors["delivery.reference"]))}
              />

              {errors["delivery.reference"] && (
                <p
                  id="checkout-reference-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-error"
                >
                  {errors["delivery.reference"]}
                </p>
              )}
            </div>
          </div>

          {/* Información sobre envío */}

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-surface-alt p-4">
            <Info
              size={19}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-primary"
            />

            <div>
              <p className="text-sm font-semibold text-text">
                Información del envío
              </p>

              <p className="mt-1 text-xs leading-relaxed text-text-muted">
                El costo y el tiempo de entrega se confirmarán directamente con
                el negocio según tu ubicación y los productos seleccionados.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ===============================
           RETIRO EN TIENDA
        =============================== */

        <div className="mt-6 rounded-xl border border-border bg-surface-alt p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
              <Store size={22} aria-hidden="true" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-text">Retiro en tienda</h3>

              <p className="mt-1 text-sm font-semibold text-primary">
                {businessConfig.name}
              </p>

              {hasStoreAddress && (
                <p className="mt-2 text-sm text-text-muted">{storeLocation}</p>
              )}

              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                Coordina previamente el lugar, la fecha y el horario de retiro
                mediante WhatsApp.
              </p>

              <p className="mt-3 text-xs font-semibold text-success">
                Sin costo de envío
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
