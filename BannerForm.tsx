export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  description: string;
  variations?: string[];
  sizes?: string[];
  videoUrl?: string;
}

export interface Banner {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
  link?: string;
  isFixed?: boolean;
}

export type Category = string;
