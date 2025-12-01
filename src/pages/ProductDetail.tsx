import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useStore } from "../store/useStore";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const ProductDetail = () => {
  const { id } = useParams();
  const { products, addToCart } = useStore();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImage, setActiveImage] = useState("");

  // ----------------- LOADING -----------------
  if (products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-reaper-gold">
        Loading...
      </div>
    );
  }

  // ----------------- FIND PRODUCT -----------------
  const product = products.find((p) => String(p._id) === String(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-reaper-gold">
        Product Not Found
      </div>
    );
  }

  // ----------------- SAFE IMAGES -----------------
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.image || "/fallback.png"];

  const mainImage = activeImage || images[0];

  // ----------------- ADD TO CART -----------------
  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select size & color");
      return;
    }

    addToCart({
      id: String(product._id),
      name: product.name || "Unnamed Product",
      image: mainImage,
      color: selectedColor,
      size: selectedSize,
      price: product.price || 0,
      quantity: 1,
    });

    toast.success("Added to cart");
  };

  return (
    <div className="pt-24 p-6 max-w-7xl mx-auto text-reaper-bone">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* LEFT: IMAGES */}
        <div>
          <motion.img
            key={mainImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={mainImage}
            className="w-full h-[500px] object-cover rounded-xl border border-reaper-bone/20 shadow-lg"
          />

          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <motion.img
                key={idx}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveImage(img)}
                src={img}
                className={`w-20 h-20 object-cover cursor-pointer rounded-lg border ${
                  activeImage === img
                    ? "border-reaper-gold shadow-lg"
                    : "border-reaper-bone/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: INFO */}
        <div>
          <h1 className="text-4xl font-bold mb-4 text-reaper-gold tracking-wide">
            {product.name}
          </h1>

          <p className="text-2xl mb-6 font-semibold">EGP {product.price}</p>

          {product.description && (
            <p className="text-reaper-bone/70 leading-relaxed mb-8 text-lg">
              {product.description}
            </p>
          )}

          {/* SIZES */}
          {Array.isArray(product.sizes) && product.sizes.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg mb-3 font-semibold tracking-wide">Size</h3>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2 border rounded-lg font-semibold transition ${
                      selectedSize === size
                        ? "bg-reaper-gold text-black border-reaper-gold"
                        : "border-reaper-bone text-reaper-bone hover:bg-reaper-bone hover:text-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* COLORS */}
          {Array.isArray(product.colors) && product.colors.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg mb-3 font-semibold tracking-wide">Color</h3>

              <div className="flex gap-4">
                {product.colors.map((color, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-10 h-10 rounded-md border cursor-pointer transition ${
                      selectedColor === color
                        ? "border-reaper-gold scale-110"
                        : "border-reaper-bone/40"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className="mt-8 w-full py-4 bg-reaper-gold text-black font-bold rounded-lg hover:opacity-90 transition text-lg tracking-wide"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
