export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
  // Store discounts as fractions: 0.20 means 20%.
  discount: number;
}
