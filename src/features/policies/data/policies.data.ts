import { businessConfig } from "../../../config/business.config";

import type { Policy, PoliciesHeroContent } from "../types/policies.types";

const businessName = businessConfig.name;

/* =========================================
   HERO
========================================= */

export const policiesHero: PoliciesHeroContent = {
  eyebrow: "Transparencia y confianza",

  title: "Compra con",

  highlightedText: "tranquilidad",

  description:
    "Conoce nuestras condiciones comerciales, el tratamiento de tus datos y la información necesaria para disfrutar de una experiencia de compra clara y segura.",
};

/* =========================================
   POLÍTICAS COMERCIALES
========================================= */

export const policies: Policy[] = [
  /* =====================================
     TÉRMINOS Y CONDICIONES
  ===================================== */

  {
    id: "terms",

    icon: "file-text",

    title: "Términos y condiciones",

    shortTitle: "Términos y condiciones",

    description:
      "Información general sobre el uso de nuestra plataforma y el proceso de compra.",

    sections: [
      {
        title: "1. Información general",

        paragraphs: [
          `${businessName} ofrece una plataforma digital para consultar productos, colecciones y solicitar pedidos mediante nuestros canales de atención.`,

          "Estas condiciones describen el funcionamiento general de la plataforma y deben interpretarse de conformidad con la normativa aplicable.",
        ],
      },
      {
        title: "2. Uso de la plataforma",

        paragraphs: [
          "El usuario se compromete a utilizar la plataforma de manera responsable y proporcionar información correcta al realizar consultas o solicitudes de pedido.",
        ],

        items: [
          "Proporcionar datos de contacto válidos.",
          "Utilizar los canales de atención de manera responsable.",
          "No realizar actividades fraudulentas.",
          "Respetar los derechos de propiedad intelectual.",
        ],
      },
      {
        title: "3. Información de productos",

        paragraphs: [
          "Las imágenes, descripciones, precios y variantes tienen como finalidad facilitar la consulta de los productos.",

          "Los colores y detalles visuales pueden presentar pequeñas diferencias debido a las características de las pantallas o al proceso artesanal de elaboración.",
        ],
      },
      {
        title: "4. Confirmación de pedidos",

        paragraphs: [
          "La generación de una solicitud mediante WhatsApp no constituye por sí sola la confirmación definitiva de una compra.",

          "El negocio deberá confirmar la disponibilidad, el precio final, los costos de entrega y las condiciones correspondientes antes de solicitar el pago.",
        ],
      },
    ],
  },

  /* =====================================
     PRIVACIDAD
  ===================================== */

  {
    id: "privacy",

    icon: "shield-check",

    title: "Política de privacidad",

    shortTitle: "Privacidad",

    description:
      "Conoce cómo se utilizan los datos personales proporcionados durante tu experiencia de compra.",

    sections: [
      {
        title: "1. Responsable del tratamiento",

        paragraphs: [
          `El negocio responsable de ${businessName} deberá identificarse como responsable del tratamiento de los datos personales y proporcionar sus canales oficiales de contacto.`,
        ],
      },
      {
        title: "2. Información proporcionada",

        paragraphs: [
          "Durante el proceso de contacto o solicitud de pedido, el usuario puede proporcionar los siguientes datos:",
        ],

        items: [
          "Nombre y apellidos.",
          "Número de teléfono.",
          "Correo electrónico.",
          "Dirección de entrega.",
          "Información relacionada con pedidos.",
          "Consultas y preferencias comerciales.",
        ],
      },
      {
        title: "3. Finalidad del tratamiento",

        paragraphs: [
          "Los datos proporcionados se utilizan para gestionar las consultas y solicitudes realizadas por el usuario.",
        ],

        items: [
          "Responder consultas comerciales.",
          "Coordinar pedidos y entregas.",
          "Confirmar disponibilidad de productos.",
          "Gestionar solicitudes de atención al cliente.",
          "Cumplir obligaciones legales aplicables.",
        ],
      },
      {
        title: "4. Servicios externos",

        paragraphs: [
          "La plataforma permite continuar las consultas y solicitudes de pedido mediante WhatsApp.",

          "Al utilizar servicios externos, el usuario debe considerar las condiciones y políticas de privacidad de dichos proveedores.",
        ],
      },
      {
        title: "5. Almacenamiento en el navegador",

        paragraphs: [
          "La aplicación utiliza mecanismos de almacenamiento local del navegador para conservar productos favoritos y elementos del carrito.",

          "También puede conservar temporalmente determinadas preferencias del proceso de compra.",

          "El usuario puede eliminar esta información desde las opciones de almacenamiento de su navegador.",
        ],
      },
      {
        title: "6. Derechos del titular",

        paragraphs: [
          "El titular de los datos personales puede ejercer los derechos reconocidos por la normativa aplicable mediante los canales oficiales del negocio.",

          "Las solicitudes serán atendidas conforme a los requisitos y plazos legalmente establecidos.",
        ],

        items: [
          "Acceso a los datos personales.",
          "Rectificación y actualización.",
          "Eliminación cuando corresponda.",
          "Oposición al tratamiento.",
          "Suspensión y portabilidad cuando sean aplicables.",
        ],
      },
    ],
  },

  /* =====================================
     ENVÍOS Y ENTREGAS
  ===================================== */

  {
    id: "shipping",

    icon: "truck",

    title: "Política de envíos y entregas",

    shortTitle: "Envíos y entregas",

    description:
      "Información sobre la coordinación, preparación y entrega de los pedidos.",

    sections: [
      {
        title: "1. Modalidades de entrega",

        paragraphs: [
          "Las modalidades de entrega disponibles serán confirmadas durante la coordinación del pedido.",
        ],

        items: [
          "Envío a domicilio, según cobertura.",
          "Retiro en el establecimiento, cuando esté disponible.",
          "Entrega mediante operadores logísticos.",
        ],
      },
      {
        title: "2. Costos de envío",

        paragraphs: [
          "Los costos de envío dependerán del destino, las dimensiones del pedido y el servicio de transporte seleccionado.",

          "El importe correspondiente deberá comunicarse al cliente antes de confirmar la compra.",
        ],
      },
      {
        title: "3. Tiempos de entrega",

        paragraphs: [
          "Los tiempos estimados dependerán de la disponibilidad del producto, la ubicación del cliente y las condiciones logísticas.",

          "Los productos elaborados bajo pedido podrán requerir tiempos adicionales de preparación.",
        ],
      },
      {
        title: "4. Recepción del pedido",

        paragraphs: [
          "El cliente deberá proporcionar una dirección correcta y un medio de contacto válido.",

          "Si existe alguna novedad durante la entrega, podrá comunicarse con el negocio mediante sus canales oficiales.",
        ],
      },
    ],
  },

  /* =====================================
     CAMBIOS Y DEVOLUCIONES
  ===================================== */

  {
    id: "returns",

    icon: "refresh-cw",

    title: "Política de cambios y devoluciones",

    shortTitle: "Cambios y devoluciones",

    description:
      "Conoce el procedimiento para solicitar cambios, devoluciones o atención por novedades en tus productos.",

    sections: [
      {
        title: "1. Solicitud de cambio o devolución",

        paragraphs: [
          "El cliente podrá comunicarse con el negocio para solicitar la revisión de un producto o pedido.",

          "Las condiciones y plazos aplicables deberán respetar los derechos reconocidos por la normativa de protección al consumidor.",
        ],
      },
      {
        title: "2. Información de la solicitud",

        paragraphs: [
          "Para facilitar la revisión del caso, se podrá solicitar la siguiente información:",
        ],

        items: [
          "Referencia o comprobante del pedido.",
          "Identificación del producto.",
          "Descripción de la novedad.",
          "Fotografías del producto cuando sean pertinentes.",
        ],
      },
      {
        title: "3. Productos con defectos",

        paragraphs: [
          "Cuando un producto presente defectos, daños o diferencias relevantes respecto de lo acordado, el negocio deberá gestionar la solicitud conforme a las obligaciones legales correspondientes.",
        ],
      },
      {
        title: "4. Resolución de solicitudes",

        paragraphs: [
          "Las alternativas de cambio, reparación, devolución o reembolso se determinarán según las circunstancias y los derechos aplicables.",

          "Ninguna condición comercial podrá limitar los derechos irrenunciables del consumidor.",
        ],
      },
    ],
  },

  /* =====================================
     PAGOS Y PEDIDOS
  ===================================== */

  {
    id: "payments",

    icon: "credit-card",

    title: "Política de pagos y pedidos",

    shortTitle: "Pagos y pedidos",

    description:
      "Información sobre las solicitudes de compra y las modalidades de pago.",

    sections: [
      {
        title: "1. Solicitud de pedido",

        paragraphs: [
          "El usuario puede seleccionar productos, variantes y cantidades mediante el catálogo y el carrito de compras.",

          "La solicitud se prepara para continuar su coordinación mediante WhatsApp.",
        ],
      },
      {
        title: "2. Métodos de pago",

        paragraphs: [
          "Las modalidades de pago disponibles serán confirmadas por el negocio antes de finalizar la compra.",
        ],

        items: [
          "Transferencia bancaria, cuando esté disponible.",
          "Pago en efectivo, cuando corresponda.",
          "Otros métodos previamente acordados.",
        ],
      },
      {
        title: "3. Seguridad de los pagos",

        paragraphs: [
          "La plataforma no solicita directamente números de tarjetas bancarias, contraseñas ni códigos de seguridad.",

          "El cliente deberá verificar los datos del destinatario antes de realizar cualquier transferencia.",
        ],
      },
      {
        title: "4. Confirmación comercial",

        paragraphs: [
          "El negocio deberá confirmar la disponibilidad, el importe final y las condiciones de entrega antes de formalizar el pedido.",

          "Los comprobantes de pago y documentos comerciales se gestionarán conforme a las obligaciones aplicables.",
        ],
      },
    ],
  },

  /* =====================================
     PRODUCTOS PERSONALIZADOS
  ===================================== */

  {
    id: "customization",

    icon: "sparkles",

    title: "Política de productos personalizados",

    shortTitle: "Personalización",

    description:
      "Condiciones generales para productos artesanales, personalizados o elaborados bajo pedido.",

    sections: [
      {
        title: "1. Elaboración bajo pedido",

        paragraphs: [
          "Algunos productos pueden elaborarse según las preferencias del cliente o mediante procesos artesanales específicos.",
        ],
      },
      {
        title: "2. Características y personalización",

        paragraphs: [
          "Antes de confirmar el pedido, deberán acordarse las características del producto.",
        ],

        items: [
          "Talla y medidas.",
          "Colores y materiales.",
          "Diseños y bordados.",
          "Tiempo estimado de elaboración.",
          "Precio y condiciones de pago.",
        ],
      },
      {
        title: "3. Variaciones artesanales",

        paragraphs: [
          "Los productos elaborados artesanalmente pueden presentar pequeñas variaciones propias de su proceso de fabricación.",

          "Estas características deberán comunicarse al cliente y no justifican incumplimientos respecto de lo acordado.",
        ],
      },
      {
        title: "4. Cambios y cancelaciones",

        paragraphs: [
          "Las condiciones de modificación o cancelación deberán acordarse antes de iniciar la elaboración.",

          "Las condiciones especiales de personalización no eliminan los derechos legales del consumidor.",
        ],
      },
    ],
  },
];
