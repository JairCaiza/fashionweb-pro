export type PolicyId =
  | "terms"
  | "privacy"
  | "shipping"
  | "returns"
  | "payments"
  | "customization";

export type PolicyIcon =
  | "file-text"
  | "shield-check"
  | "truck"
  | "refresh-cw"
  | "credit-card"
  | "sparkles";

export interface PolicyContentBlock {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface Policy {
  id: PolicyId;
  icon: PolicyIcon;
  title: string;
  shortTitle: string;
  description: string;
  sections: PolicyContentBlock[];
}

export interface PoliciesHeroContent {
  eyebrow: string;
  title: string;
  highlightedText: string;
  description: string;
}
