import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store/useStore";
import { Product } from "../types";
import ProductCard from "../components/common/ProductCard";
import { X } from "lucide-react";
import toast from "react-hot-toast";

const Shop = () => {
  const { products, fetchProducts, addToCart } = useStore();

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showQuickView, setShowQuickView] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");

  const [filterCategory, setFilterCategory] = useState<string>("");
  const [filterSize, setFilterSize] = useState<string>("");
  const [filterColor, setFilterColor] = useState<string>("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);

  const [specialFilter, setSpecialFilter] = useState<string>("");

  const FIXED_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let data = [...products];

    // ⭐ SPECIAL FILTERS
    if (specialFilter === "best") data = data.filter((p) => p.bestSelling === true);
    if (specialFilter === "new") data = data.filter((p) => p.newArrival === true);
    if (specialFilter === "discount") data = data.filter((p) => (p.discount ?? 0) > 0);

    // ⭐ CATEGORY
    if (filterCategory) data = data.filter((p) => p.category === filterCategory);

    // ⭐ SIZE
    if (filterSize) data = data.filter((p) => p.sizes.includes(filterSize));

    // ⭐ COLOR
    if (filterColor) data = data.filter((p) => p.colors.includes(filterColor));

    // ⭐ PRICE
    data = data.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    setFilteredProducts(data);
  }, [products, filterCategory, filterSize, filterColor, priceRange, specialFilter]);

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize("");
    setSelectedColor("");
    setShowQuickView(true);
  };

  const addQuickCart = () => {
    if (!selectedSize || !selectedColor)
      return toast.error("Please select size & color");

    if (!selectedProduct) return;

    addToCart({
      id: String(selectedProduct.id || selectedProduct._id),
      name: selectedProduct.name,
      price: selectedProduct.price,
      image:
        selectedProduct.images?.[0] ||
        selectedProduct.image ||
        "/fallback.png",
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });

    toast.success("Added to cart");
  };

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl text-reaper-gold mb-8">Shop Collection</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* FILTERS */}
          <div className="md:col-span-1 bg-reaper-black border border-reaper-bone/20 p-5">
            <h2 className="text-xl text-reaper-gold mb-4">Filters</h2>

            {/* CATEGORY */}
            <div className="mb-6">
              <h3 className="text-sm text-reaper-bone/70 mb-2">Category</h3>

              {["Hoodies", "Sweatshirts", "Pants"].map((cat) => (
                <label key={cat} className="flex items-center gap-2 mb-1">
                  <input
                    type="radio"
                    checked={filterCategory === cat}
                    onChange={() => {
                      setSpecialFilter("");
                      setFilterCategory(cat);
                    }}
                  />
                  <span>{cat}</span>
                </label>
              ))}

              <button
                onClick={() => {
                  setFilterCategory("");
                  setSpecialFilter("");
                }}
                className="text-xs text-reaper-gold mt-2"
              >
                Clear
              </button>
            </div>

            {/* SIZE */}
            <div className="mb-6">
              <h3 className="text-sm text-reaper-bone/70 mb-2">Size</h3>
              <div className="flex flex-wrap gap-2">
                {FIXED_SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() =>
                      setFilterSize(filterSize === size ? "" : size)
                    }
                    className={`px-3 py-1 border ${
                      filterSize === size
                        ? "bg-reaper-gold text-black border-reaper-gold"
                        : "border-reaper-bone text-reaper-bone"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                className="text-xs text-reaper-gold mt-2"
                onClick={() => setFilterSize("")}
              >
                Clear
              </button>
            </div>

            {/* COLOR */}
            <div className="mb-6">
              <h3 className="text-sm text-reaper-bone/70 mb-2">Color</h3>
              <div className="flex flex-col gap-1">

                {[
                  { name: "black", value: "#000000" },
                  { name: "white", value: "#FFFFFF" },
                  { name: "gray", value: "#808080" },
                  { name: "blue", value: "#0000FF" },
                  { name: "red", value: "#FF0000" },
                ].map((col) => (
                  <label key={col.name} className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={filterColor === col.value}
                      onChange={() => setFilterColor(col.value)}
                    />
                    {col.name}
                  </label>
                ))}

              </div>

              <button
                onClick={() => setFilterColor("")}
                className="text-xs text-reaper-gold mt-2"
              >
                Clear
              </button>
            </div>

            {/* PRICE */}
            <div className="mb-6">
              <h3 className="text-sm text-reaper-bone/70 mb-2">Price Range</h3>
              <input
                type="range"
                min={0}
                max={2000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                className="w-full"
              />
              <div className="flex justify-between text-xs mt-2 text-reaper-bone/60">
                <span>EGP 0</span>
                <span>EGP {priceRange[1]}</span>
              </div>
            </div>

            {/* SPECIAL FILTERS */}
            <div className="mt-8 border-t border-reaper-bone/20 pt-6">
              {[
                { key: "best", label: "Best Selling" },
                { key: "new", label: "New Arrivals" },
                { key: "discount", label: "Discounts" },
              ].map((item) => (
                <div
                  key={item.key}
                  className="mb-5 cursor-pointer hover:text-reaper-gold transition"
                  onClick={() => {
                    setSpecialFilter(item.key);
                    setFilterCategory("");
                  }}
                >
                  <h3 className="text-lg text-reaper-gold font-semibold">
                    {item.label}
                  </h3>
                  <p className="text-xs text-reaper-bone/60">
                    View {item.label.toLowerCase()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PRODUCTS GRID */}
          <div className="md:col-span-3">
            <p className="text-reaper-bone/80 mb-4">
              {filteredProducts.length} products found
            </p>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product, i) => (
                <ProductCard
                  key={String(product.id || product._id)}
                  product={product}
                  index={i}
                  onQuickView={() => openQuickView(product)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* QUICK VIEW */}
      <AnimatePresence>
        {showQuickView && selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-black/70 z-[100] flex justify-center items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-reaper-charcoal p-6 max-w-3xl w-full relative border border-reaper-bone/20"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <button
                className="absolute top-3 right-3 text-reaper-bone hover:text-reaper-gold"
                onClick={() => setShowQuickView(false)}
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <img
                  src={
                    selectedProduct.images?.[0] ||
                    selectedProduct.image ||
                    "/fallback.png"
                  }
                  className="w-full h-80 object-cover border border-reaper-bone/20"
                />

                <div>
                  <h2 className="text-3xl text-reaper-gold mb-4">
                    {selectedProduct.name}
                  </h2>

                  <p className="text-xl mb-3">EGP {selectedProduct.price}</p>

                  <p className="text-reaper-bone/70 mb-6">
                    {selectedProduct.description}
                  </p>

                  {/* SIZES */}
                  {selectedProduct.sizes?.length > 0 && (
                    <div className="mb-5">
                      <h3 className="text-sm mb-2">Sizes</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((s, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedSize(s)}
                            className={`px-3 py-1 border ${
                              selectedSize === s
                                ? "bg-reaper-gold text-black border-reaper-gold"
                                : "border-reaper-bone text-reaper-bone"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COLORS */}
                  {selectedProduct.colors?.length > 0 && (
                    <div className="mb-5">
                      <h3 className="text-sm mb-2">Colors</h3>
                      <div className="flex gap-3">
                        {selectedProduct.colors.map((c, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedColor(c)}
                            className={`px-3 py-1 border rounded ${
                              selectedColor === c
                                ? "bg-reaper-gold text-black border-reaper-gold"
                                : "border-reaper-bone text-reaper-bone"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={addQuickCart}
                    className="btn-primary w-full py-3 mt-4"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
