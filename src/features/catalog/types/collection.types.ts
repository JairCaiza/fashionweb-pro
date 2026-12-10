export interface Collection {
  id: string;

  name: string;
  slug: string;

  subtitle: string;
  description: string;

  image: string;
  imageAlt: string;

  featured: boolean;
  active: boolean;

  displayOrder: number;
}
