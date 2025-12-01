export interface Product {
  _id?: string;
  id?: string;

  name: string;
  title?: string;

  price: number;
  originalPrice?: number;

  images: string[];
  image?: string;

  category: string;
  description: string;

  sizes: string[];
  colors: string[];

  featured?: boolean;
  inStock?: boolean;

  // 👇 الخصائص اللي أنت بتستخدمها في Shop.tsx
  bestSelling?: boolean;
  newArrival?: boolean;
  discount?: number;   // لو انت بتستخدمها في الفلتر
}
