/* =========================================
   TIPOS DE SCHEMA.ORG
========================================= */

export type SchemaType =
  | "Organization"
  | "WebSite"
  | "WebPage"
  | "Product"
  | "Offer"
  | "AggregateOffer"
  | "Brand"
  | "BreadcrumbList"
  | "ListItem"
  | "CollectionPage"
  | "ItemList"
  | "ContactPage"
  | "AboutPage"
  | "PostalAddress";

/* =========================================
   VALORES JSON-LD
========================================= */

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdObject
  | JsonLdValue[];

/* =========================================
   OBJETO JSON-LD
========================================= */

export interface JsonLdObject {
  [key: string]: JsonLdValue | undefined;
}

/* =========================================
   ENTIDAD SCHEMA.ORG
========================================= */

export interface SchemaEntity extends JsonLdObject {
  "@type": SchemaType;
  "@id"?: string;
}

/* =========================================
   DOCUMENTO JSON-LD
========================================= */

export interface JsonLdDocument extends JsonLdObject {
  "@context": "https://schema.org";
  "@graph": SchemaEntity[];
}

/* =========================================
   NAVEGACIÓN JERÁRQUICA
========================================= */

export interface BreadcrumbItem {
  name: string;
  pathname: string;
}

/* =========================================
   ELEMENTOS DE LISTADO
========================================= */

export interface SchemaListItem {
  name: string;
  pathname: string;
}

/* =========================================
   DISPONIBILIDAD COMERCIAL
========================================= */

export type SchemaAvailability =
  | "https://schema.org/InStock"
  | "https://schema.org/OutOfStock"
  | "https://schema.org/PreOrder"
  | "https://schema.org/BackOrder"
  | "https://schema.org/LimitedAvailability";
