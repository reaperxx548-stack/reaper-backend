import { create } from "zustand";
import axios from "axios";
import { Product } from "../types";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

interface WishlistItem {
  productId: string;
  name: string;
  price: number;
  image: string;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  orders: any[];

  searchQuery: string;
  setSearchQuery: (query: string) => void;

  fetchProducts: () => Promise<void>;

  addProduct: (product: Product) => Promise<void>;
  updateProduct: (id: string, product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  updateCartQuantity: (
    id: string,
    size: string,
    color: string,
    quantity: number
  ) => void;

  getCartCount: () => number;
  getCartTotal: () => number;
  clearCart: () => void;

  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;

  addOrder: (order: any) => Promise<void>;
  updateOrderStatus: (id: string, status: string) => void;
}

// ================================
//  ✅ API CONNECTED TO LOCALHOST ONLY
// ================================
const API_BASE = "http://localhost:5000";

const API_PRODUCTS = `${API_BASE}/api/products`;
const API_ORDERS = `${API_BASE}/api/orders`;

export const useStore = create<StoreState>((set, get) => ({
  products: [],
  cart: [],
  wishlist: [],
  orders: [],

  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  // ================================
  //  ✅ FETCH PRODUCTS
  // ================================
  fetchProducts: async () => {
    const res = await axios.get(API_PRODUCTS);

    const cleanData: Product[] = res.data.map((p: any) => ({
      ...p,
      id: p._id,
      _id: p._id,

      name: p.title,
      title: p.title,

      image: p.images?.[0] || p.image || "/fallback.png",
      images:
        Array.isArray(p.images) && p.images.length > 0
          ? p.images
          : p.image
          ? [p.image]
          : ["/fallback.png"],

      category: p.category || "",
      description: p.description || "",
      sizes: Array.isArray(p.sizes) ? p.sizes : [],
      colors: Array.isArray(p.colors) ? p.colors : [],

      bestSelling: Boolean(p.bestSelling),
      newArrival: Boolean(p.newArrival),
      discount: Number(p.discount ?? 0),
    }));

    set({ products: cleanData });
  },

  // ================================
  //  ✅ ADD PRODUCT
  // ================================
  addProduct: async (product) => {
    const token = localStorage.getItem("token");

    const res = await axios.post(API_PRODUCTS, product, {
      headers: { Authorization: `Bearer ${token}` },
    });

    set((state) => ({
      products: [...state.products, { ...res.data, id: res.data._id }],
    }));
  },

  // ================================
  //  ✅ UPDATE PRODUCT
  // ================================
  updateProduct: async (id, product) => {
    const token = localStorage.getItem("token");

    const res = await axios.put(`${API_PRODUCTS}/${id}`, product, {
      headers: { Authorization: `Bearer ${token}` },
    });

    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...res.data, id: res.data._id } : p
      ),
    }));
  },

  // ================================
  //  ✅ DELETE PRODUCT
  // ================================
  deleteProduct: async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`${API_PRODUCTS}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },

  // ================================
  //  🛒 CART
  // ================================
  addToCart: (item) =>
    set((state) => {
      const exist = state.cart.find(
        (x) =>
          x.id === item.id && x.size === item.size && x.color === item.color
      );

      if (exist) {
        return {
          cart: state.cart.map((x) =>
            x.id === item.id && x.size === item.size && x.color === item.color
              ? { ...x, quantity: x.quantity + 1 }
              : x
          ),
        };
      }

      return { cart: [...state.cart, item] };
    }),

  removeFromCart: (id, size, color) =>
    set((state) => ({
      cart: state.cart.filter(
        (i) => !(i.id === id && i.size === size && i.color === color)
      ),
    })),

  updateCartQuantity: (id, size, color, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      ),
    })),

  getCartCount: () => get().cart.length,

  getCartTotal: () =>
    get().cart.reduce((t, i) => t + i.price * i.quantity, 0),

  clearCart: () => set({ cart: [] }),

  // ================================
  //  ❤️ WISHLIST
  // ================================
  addToWishlist: (item) =>
    set((state) => ({
      wishlist: [...state.wishlist, item],
    })),

  removeFromWishlist: (id) =>
    set((state) => ({
      wishlist: state.wishlist.filter((i) => i.productId !== id),
    })),

  isInWishlist: (id) => get().wishlist.some((i) => i.productId === id),

  // ================================
  //  📦 ORDERS
  // ================================
  addOrder: async (order) => {
    const res = await axios.post(API_ORDERS, order);

    set((state) => ({
      orders: [...state.orders, res.data],
    }));
  },

  updateOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status } : o
      ),
    })),
}));
