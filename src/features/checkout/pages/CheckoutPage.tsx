import { useEffect, useRef, useState } from "react";

import type { FormEvent } from "react";

import Container from "../../../components/ui/Container";

import CheckoutHeader from "../components/CheckoutHeader";
import CheckoutSteps from "../components/CheckoutSteps";
import CustomerForm from "../components/CustomerForm";
import DeliveryForm from "../components/DeliveryForm";
import PaymentMethod from "../components/PaymentMethod";
import OrderNotes from "../components/OrderNotes";
import CheckoutSummary from "../components/CheckoutSummary";
import CheckoutActions from "../components/CheckoutActions";
import EmptyCheckout from "../components/EmptyCheckout";

import { useCheckout } from "../hooks/useCheckout";
import Seo from "../../../components/seo/Seo";

/* =========================================
   PÁGINA DEL CHECKOUT
========================================= */

export default function CheckoutPage() {
  const checkout = useCheckout();

  const formRef = useRef<HTMLFormElement>(null);

  const [preparedUrl, setPreparedUrl] = useState<string>();

  /* =====================================
     POSICIÓN INICIAL
  ===================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  /* =====================================
     ENFOCAR PRIMER CAMPO INVÁLIDO
  ===================================== */

  function focusFirstInvalidField() {
    window.requestAnimationFrame(() => {
      const invalidField = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"]',
      );

      if (!invalidField) {
        return;
      }

      invalidField.focus({
        preventScroll: true,
      });

      invalidField.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }

  /* =====================================
     PROCESAR FORMULARIO
  ===================================== */

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setPreparedUrl(undefined);

    const result = checkout.submitOrder();

    if (!result.success) {
      focusFirstInvalidField();

      return;
    }

    setPreparedUrl(result.whatsappUrl);
  }

  /* =====================================
     ESTADO DEL PROGRESO
  ===================================== */

  const currentStep = checkout.status === "ready" ? 3 : 2;

  const whatsappUrl = checkout.status === "ready" ? preparedUrl : undefined;

  /* =====================================
     CONTENIDO
  ===================================== */

  return (
    <section className="bg-background py-8 sm:py-10 lg:py-14">
      <Seo
        title="Finalizar pedido"
        description="Completa los datos necesarios para preparar tu pedido."
        pathname="/checkout"
        noIndex
      />
      <Container>
        {/* Encabezado */}

        <CheckoutHeader />

        {/* Checkout vacío */}

        {checkout.isEmpty ? (
          <EmptyCheckout />
        ) : (
          <>
            {/* Indicador de progreso */}

            <CheckoutSteps currentStep={currentStep} />

            {/* Formulario principal */}

            <form ref={formRef} noValidate onSubmit={handleSubmit}>
              <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_420px]">
                {/* =========================
                    COLUMNA IZQUIERDA
                ========================= */}

                <div className="min-w-0 space-y-6">
                  {/* Datos personales */}

                  <CustomerForm
                    customer={checkout.form.customer}
                    errors={checkout.errors}
                    onChange={checkout.updateCustomer}
                  />

                  {/* Modalidad de entrega */}

                  <DeliveryForm
                    delivery={checkout.form.delivery}
                    errors={checkout.errors}
                    onMethodChange={checkout.setDeliveryMethod}
                    onChange={checkout.updateDelivery}
                  />

                  {/* Preferencia de pago */}

                  <PaymentMethod
                    value={checkout.form.paymentMethod}
                    error={checkout.errors.paymentMethod}
                    onChange={checkout.setPaymentMethod}
                  />

                  {/* Observaciones */}

                  <OrderNotes
                    value={checkout.form.notes}
                    error={checkout.errors.notes}
                    onChange={checkout.setNotes}
                  />
                </div>

                {/* =========================
                    COLUMNA DERECHA
                ========================= */}

                <aside
                  aria-label="Resumen y finalización del pedido"
                  className="min-w-0 space-y-6"
                >
                  {/* Resumen económico */}

                  <CheckoutSummary
                    products={checkout.products}
                    summary={checkout.summary}
                    deliveryMethod={checkout.form.delivery.method}
                  />

                  {/* Acciones comerciales */}

                  <CheckoutActions
                    acceptedPolicies={checkout.form.acceptedPolicies}
                    policyError={checkout.errors.acceptedPolicies}
                    status={checkout.status}
                    message={checkout.message}
                    isConfigured={checkout.isConfigured}
                    canSubmit={checkout.canSubmit}
                    whatsappUrl={whatsappUrl}
                    onAcceptPolicies={checkout.setAcceptedPolicies}
                  />
                </aside>
              </div>
            </form>
          </>
        )}
      </Container>
    </section>
  );
}
