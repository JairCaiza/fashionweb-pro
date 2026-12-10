export interface BusinessConfig {
  name: string;
  slogan: string;

  contact: {
    whatsapp: string;
    email: string;
    phone: string;
  };

  location: {
    country: string;
    city: string;
    address: string;
  };

  social: {
    facebook: string;
    instagram: string;
    tiktok: string;
  };

  currency: string;
  locale: string;
  siteUrl: string;
}

export const businessConfig: BusinessConfig = {
  name: import.meta.env.VITE_BUSINESS_NAME || "FashionWeb Pro",

  slogan:
    import.meta.env.VITE_BUSINESS_SLOGAN ||
    "Tu estilo. Tu cultura. Tu esencia.",

  contact: {
    whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || "",

    email: import.meta.env.VITE_BUSINESS_EMAIL || "",

    phone: import.meta.env.VITE_BUSINESS_PHONE || "",
  },

  location: {
    country: import.meta.env.VITE_BUSINESS_COUNTRY || "Ecuador",

    city: import.meta.env.VITE_BUSINESS_CITY || "",

    address: import.meta.env.VITE_BUSINESS_ADDRESS || "",
  },

  social: {
    facebook: import.meta.env.VITE_FACEBOOK_URL || "",

    instagram: import.meta.env.VITE_INSTAGRAM_URL || "",

    tiktok: import.meta.env.VITE_TIKTOK_URL || "",
  },

  currency: import.meta.env.VITE_BUSINESS_CURRENCY || "USD",

  locale: import.meta.env.VITE_BUSINESS_LOCALE || "es-EC",

  siteUrl: import.meta.env.VITE_SITE_URL || "",
};
