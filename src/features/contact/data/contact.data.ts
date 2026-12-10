import type {
  ContactHeroContent,
  ContactSchedule,
  ContactFAQItem,
  ContactSubjectOption,
  ContactFormData,
} from "../types/contact.types";

/* =========================================
   HERO
========================================= */

export const contactHero: ContactHeroContent = {
  eyebrow: "Estamos para ti",

  title: "Queremos",

  highlightedText: "escucharte",

  description:
    "Estamos aquí para ayudarte a encontrar tu estilo, resolver tus inquietudes y acompañarte durante tu experiencia de compra.",
};

/* =========================================
   MOTIVOS DE CONTACTO
========================================= */

export const contactSubjects: ContactSubjectOption[] = [
  {
    value: "general",
    label: "Información general",
  },
  {
    value: "products",
    label: "Consulta sobre productos",
  },
  {
    value: "orders",
    label: "Información sobre pedidos",
  },
  {
    value: "delivery",
    label: "Envíos y entregas",
  },
  {
    value: "payments",
    label: "Métodos de pago",
  },
  {
    value: "customization",
    label: "Prendas personalizadas",
  },
  {
    value: "other",
    label: "Otro motivo",
  },
];

/* =========================================
   ESTADO INICIAL DEL FORMULARIO
========================================= */

export const initialContactForm: ContactFormData = {
  fullName: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  acceptedPrivacy: false,
};

/* =========================================
   HORARIOS DE ATENCIÓN

   Configurar según el negocio real.
========================================= */

export const contactSchedule: ContactSchedule[] = [
  {
    id: "weekdays",
    days: "Lunes a viernes",
    hours: "Consultar disponibilidad",
    available: true,
  },
  {
    id: "saturday",
    days: "Sábados",
    hours: "Consultar disponibilidad",
    available: true,
  },
  {
    id: "sunday",
    days: "Domingos y feriados",
    hours: "Previa coordinación",
    available: true,
  },
];

/* =========================================
   PREGUNTAS FRECUENTES
========================================= */

export const contactFAQs: ContactFAQItem[] = [
  {
    id: "orders",

    question: "¿Cómo puedo realizar un pedido?",

    answer:
      "Explora nuestro catálogo, selecciona los productos y sus variantes, agrégalos al carrito y completa la solicitud de pedido mediante WhatsApp.",
  },
  {
    id: "delivery",

    question: "¿Realizan envíos a otras ciudades?",

    answer:
      "Puedes consultar la disponibilidad, los costos y los tiempos de entrega mediante nuestros canales de contacto antes de confirmar tu pedido.",
  },
  {
    id: "payments",

    question: "¿Qué métodos de pago aceptan?",

    answer:
      "Las modalidades de pago disponibles serán confirmadas por el negocio durante la coordinación de tu pedido.",
  },
  {
    id: "sizes",

    question: "¿Cómo puedo elegir mi talla?",

    answer:
      "Revisa las tallas y variantes disponibles en el detalle de cada producto. Si tienes dudas, puedes solicitar asesoramiento mediante WhatsApp.",
  },
  {
    id: "customization",

    question: "¿Puedo solicitar una prenda personalizada?",

    answer:
      "Algunos productos pueden admitir personalización o fabricación bajo pedido. Consulta las opciones, condiciones y tiempos de elaboración.",
  },
  {
    id: "availability",

    question: "¿Cómo confirmo la disponibilidad de un producto?",

    answer:
      "Consulta las variantes del catálogo y confirma la disponibilidad directamente con el negocio antes de realizar el pago.",
  },
  {
    id: "returns",

    question: "¿Puedo solicitar un cambio o devolución?",

    answer:
      "Las condiciones de cambios y devoluciones se encuentran en nuestras políticas comerciales, sin perjuicio de los derechos legales del consumidor.",
  },
];
