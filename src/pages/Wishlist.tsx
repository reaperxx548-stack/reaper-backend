import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import { Heart, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen flex flex-col items-center justify-center text-center">
        <Heart size={64} className="text-reaper-bone/40 mb-4" />
        <h1 className="text-3xl font-serif font-bold text-reaper-gold mb-4">
          Your Wishlist is Empty
        </h1>
        <p className="text-reaper-bone/80 mb-6">
          Browse the shop and add items you love.
        </p>
        <Link to="/shop" className="btn-primary px-6 py-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-serif font-bold text-reaper-gold mb-10">
        Wishlist
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {wishlist.map((item, index) => (
          <motion.div
            key={item.productId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="card p-4 flex flex-col border border-reaper-bone/20"
          >
            <img
              src={item.image || "/fallback.png"}
              alt={item.name}
              className="w-full h-56 object-cover rounded-none mb-4"
            />

            <h3 className="text-lg font-semibold text-reaper-bone">
              {item.name}
            </h3>

            <p className="text-reaper-gold font-medium mb-4">
              EGP {item.price}
            </p>

            <div className="mt-auto flex justify-between items-center">
              <Link
                to={`/product/${item.productId}`}
                className="btn-primary px-4 py-2 text-sm"
              >
                View Product
              </Link>

              <button
                onClick={() => removeFromWishlist(item.productId)}
                className="p-2 text-reaper-bone hover:text-reaper-crimson transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
