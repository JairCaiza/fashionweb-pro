export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  highlightedTitle: string;
  description: string;
  image: string;
  imageAlt: string;

  primaryAction: {
    label: string;
    path: string;
  };

  secondaryAction: {
    label: string;
    path: string;
  };
}
