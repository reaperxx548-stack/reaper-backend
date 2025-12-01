import { Product } from "../types";

export const mockProducts: Product[] = [
  {
    _id: "1",
    id: "1",

    name: "Reaper Oversized Black Hoodie",
    title: "Reaper Oversized Black Hoodie",

    price: 750,
    originalPrice: 750,

    image: "https://images.pexels.com/photos/6311655/pexels-photo-6311655.jpeg",
    images: [
      "https://images.pexels.com/photos/6311655/pexels-photo-6311655.jpeg"
    ],

    category: "Hoodies",   // ✔ مطابق للفلاتر
    description: "Premium oversized hoodie",

    sizes: ["S", "M", "L", "XL"],  // ✔ إضافة سايز
    colors: ["#000000"],           // ✔ إضافة لون

    featured: true,
    inStock: true,

    bestSelling: true,
    newArrival: false,
    discount: 0,
  },

  {
    _id: "2",
    id: "2",

    name: "Shadow Skeleton Tee",
    title: "Shadow Skeleton Tee",

    price: 450,
    originalPrice: 450,

    image: "https://images.pexels.com/photos/6311656/pexels-photo-6311656.jpeg",
    images: [
      "https://images.pexels.com/photos/6311656/pexels-photo-6311656.jpeg"
    ],

    category: "Hoodies",   // أو اعمل فئة جديدة لو هتضيفها للفلتر
    description: "Skeleton printed tee",

    sizes: ["M", "L"],
    colors: ["#FFFFFF"],   // white

    featured: true,
    inStock: true,

    bestSelling: false,
    newArrival: true,
    discount: 0,
  },

  {
    _id: "3",
    id: "3",

    name: "Urban Reaper Cargo Pants",
    title: "Urban Reaper Cargo Pants",

    price: 680,
    originalPrice: 680,

    image: "https://images.pexels.com/photos/17492922/pexels-photo-17492922.jpeg",
    images: [
      "https://images.pexels.com/photos/17492922/pexels-photo-17492922.jpeg"
    ],

    category: "Pants",   // ✔ مطابق للفلاتر
    description: "High-quality cargo pants",

    sizes: ["M", "L", "XL"],
    colors: ["#000000"],

    featured: false,
    inStock: true,

    bestSelling: false,
    newArrival: false,
    discount: 20,
  },

  {
    _id: "4",
    id: "4",

    name: "Gold Reaper Premium Cap",
    title: "Gold Reaper Premium Cap",

    price: 300,
    originalPrice: 300,

    image: "https://images.pexels.com/photos/6311653/pexels-photo-6311653.jpeg",
    images: [
      "https://images.pexels.com/photos/6311653/pexels-photo-6311653.jpeg"
    ],

    category: "Hoodies",  // أو ضيف "Caps" للفلتر عندك
    description: "Premium embroidered cap",

    sizes: ["One Size"],
    colors: ["#FFD700"],  // gold

    featured: false,
    inStock: true,

    bestSelling: true,
    newArrival: true,
    discount: 10,
  },
];
