import type { ProductColor } from "../types/product.types";

export const PRODUCT_COLORS = {
  white: {
    id: "white",
    name: "Blanco",
    hex: "#FFFFFF",
  },

  black: {
    id: "black",
    name: "Negro",
    hex: "#171717",
  },

  beige: {
    id: "beige",
    name: "Beige",
    hex: "#DCC8AD",
  },

  ivory: {
    id: "ivory",
    name: "Marfil",
    hex: "#FFF5E1",
  },

  magenta: {
    id: "magenta",
    name: "Magenta",
    hex: "#AD3658",
  },

  terracotta: {
    id: "terracotta",
    name: "Terracota",
    hex: "#C76D48",
  },

  purple: {
    id: "purple",
    name: "Violeta",
    hex: "#78518C",
  },

  navy: {
    id: "navy",
    name: "Azul marino",
    hex: "#24364B",
  },

  red: {
    id: "red",
    name: "Rojo",
    hex: "#B42318",
  },

  gold: {
    id: "gold",
    name: "Dorado",
    hex: "#DDA83C",
  },

  brown: {
    id: "brown",
    name: "Café",
    hex: "#795548",
  },

  gray: {
    id: "gray",
    name: "Gris",
    hex: "#9CA3AF",
  },

  pink: {
    id: "pink",
    name: "Rosado",
    hex: "#E8A5B5",
  },

  sky: {
    id: "sky",
    name: "Celeste",
    hex: "#9DC8E2",
  },

  olive: {
    id: "olive",
    name: "Verde oliva",
    hex: "#78845C",
  },

  multicolor: {
    id: "multicolor",
    name: "Multicolor",
    hex: "#AD3658",
  },
} satisfies Record<string, ProductColor>;

export type ProductColorKey = keyof typeof PRODUCT_COLORS;

export const colors: ProductColor[] = Object.values(PRODUCT_COLORS);

export function getColorById(id: string): ProductColor | undefined {
  return colors.find((color) => color.id === id);
}

export function getProductColors(
  keys: readonly ProductColorKey[],
): ProductColor[] {
  return keys.map((key) => PRODUCT_COLORS[key]);
}
