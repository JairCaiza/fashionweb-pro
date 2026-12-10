/* =========================================
   TIPOS DEL MÓDULO CONTACTO
========================================= */

export type ContactSubject =
  | "general"
  | "products"
  | "orders"
  | "delivery"
  | "payments"
  | "customization"
  | "other";

export interface ContactSubjectOption {
  value: ContactSubject;
  label: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  subject: ContactSubject | "";
  message: string;
  acceptedPrivacy: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export interface ContactHeroContent {
  eyebrow: string;
  title: string;
  highlightedText: string;
  description: string;
}

export interface ContactSchedule {
  id: string;
  days: string;
  hours: string;
  available: boolean;
}

export interface ContactFAQItem {
  id: string;
  question: string;
  answer: string;
}

export type ContactSocialPlatform = "facebook" | "instagram" | "tiktok";

export interface ContactSocialItem {
  platform: ContactSocialPlatform;
  name: string;
  description: string;
  url: string;
}

export type ContactResult =
  | {
      success: true;
      whatsappUrl: string;
      message: string;
    }
  | {
      success: false;
      message: string;
      errors?: ContactFormErrors;
    };
