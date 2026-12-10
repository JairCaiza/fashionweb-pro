/* =========================================
   TIPOS DEL MÓDULO NOSOTROS
========================================= */

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutHeroContent {
  eyebrow: string;
  title: string;
  highlightedText: string;
  description: string;
  image: AboutImage;
}

export interface AboutStoryContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: AboutImage;
  quote: string;
}

export interface AboutStatement {
  title: string;
  description: string;
}

export interface AboutMissionVision {
  mission: AboutStatement;
  vision: AboutStatement;
}

export type AboutValueIcon = "heart" | "gem" | "handshake" | "lightbulb";

export interface AboutValue {
  id: string;
  icon: AboutValueIcon;
  title: string;
  description: string;
}

export interface CulturalIdentityContent {
  eyebrow: string;
  title: string;
  description: string;
  image: AboutImage;
  highlights: string[];
}

export type AboutBenefitIcon =
  | "shopping-bag"
  | "message-circle"
  | "truck"
  | "sparkles";

export interface AboutBenefit {
  id: string;
  icon: AboutBenefitIcon;
  title: string;
  description: string;
}

export interface AboutCTAContent {
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
}

export interface AboutContent {
  hero: AboutHeroContent;
  story: AboutStoryContent;
  missionVision: AboutMissionVision;
  values: AboutValue[];
  culturalIdentity: CulturalIdentityContent;
  benefits: AboutBenefit[];
  cta: AboutCTAContent;
}
