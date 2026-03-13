export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  category: string;
  image: string;
  images?: string[];
  description: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestseller?: boolean;
  stockStatus: 'In Stock' | 'Out of Stock';
  specifications: Specification[];
  features: string[];
  reviewsList: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}
