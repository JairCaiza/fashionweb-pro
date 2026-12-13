import type { JsonLdDocument } from "../../types/structured-data.types";

/* =========================================
   PROPIEDADES
========================================= */

interface JsonLdProps {
  data: JsonLdDocument | null | undefined;
}

/* =========================================
   COMPONENTE JSON-LD
========================================= */

export default function JsonLd({ data }: JsonLdProps) {
  if (!data || data["@graph"].length === 0) {
    return null;
  }

  const serializedData = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializedData,
      }}
    />
  );
}
