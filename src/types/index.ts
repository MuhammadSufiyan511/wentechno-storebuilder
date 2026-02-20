export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  colors?: string[];
  description?: string;
  features?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  count: number;
  color: string;
}

export type Page = 'home' | 'product' | 'shop';
