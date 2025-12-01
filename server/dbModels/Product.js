const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },

    image: { type: String, required: true },

    images: { type: [String], default: [] },
    category: { type: String, required: true },

    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },

    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },

    // ⭐⭐⭐ الفلاتر الجديدة
    bestSelling: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    discount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
