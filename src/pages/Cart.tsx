import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useStore } from "../store/useStore";
import toast from "react-hot-toast";

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart, getCartTotal, clearCart } =
    useStore();

  const total = getCartTotal();
  const shipping = total >= 500 ? 0 : 50;
  const finalTotal = total + shipping;

  const handleQuantityChange = (
    id: string,
    size: string,
    color: string,
    quantity: number
  ) => {
    if (quantity < 1) {
      removeFromCart(id, size, color);
      toast.success("Item removed from cart");
    } else {
      updateCartQuantity(id, size, color, quantity);
    }
  };

  const handleRemove = (id: string, size: string, color: string) => {
    removeFromCart(id, size, color);
    toast.success("Item removed from cart");
  };

  // ---------------- EMPTY CART ----------------
  if (cart.length === 0) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <ShoppingBag
              size={64}
              className="mx-auto text-reaper-bone/40 mb-6"
            />
            <h1 className="text-3xl font-serif font-bold text-reaper-gold mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-lg text-reaper-bone/80 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link to="/shop" className="btn-primary inline-flex items-center">
              <ArrowLeft className="mr-2" size={20} />
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  // ---------------- FULL CART ----------------
  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-4">
            Shopping Cart
          </h1>
          <p className="text-lg text-reaper-bone/80">
            {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ============ LEFT: CART ITEMS ============ */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className="card p-6"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* IMAGE */}
                  <img
                    src={item.image || "/fallback.png"}
                    alt={item.name}
                    className="w-full sm:w-24 h-32 sm:h-24 object-cover"
                  />

                  {/* INFO */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-reaper-bone mb-2">
                      {item.name}
                    </h3>

                    <div className="text-sm text-reaper-bone/80 mb-2">
                      Size: {item.size} <span className="mx-2">•</span> Color:{" "}
                      {item.color}
                    </div>

                    <div className="text-lg font-bold text-reaper-gold">
                      EGP {item.price}
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4">
                    {/* Quantity */}
                    <div className="flex items-center border border-reaper-bone/20">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity - 1
                          )
                        }
                        className="p-2 text-reaper-bone hover:text-reaper-gold"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="px-4 py-2 min-w-[3rem] text-center text-reaper-bone">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity + 1
                          )
                        }
                        className="p-2 text-reaper-bone hover:text-reaper-gold"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Remove */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        handleRemove(item.id, item.size, item.color)
                      }
                      className="p-2 text-reaper-bone hover:text-reaper-crimson"
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="mt-4 pt-4 border-t border-reaper-bone/10 flex justify-between">
                  <span className="text-reaper-bone/80">Subtotal:</span>
                  <span className="font-bold text-reaper-gold">
                    EGP {item.price * item.quantity}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Continue + Clear */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: cart.length * 0.07 }}
              className="flex justify-between items-center pt-4"
            >
              <Link to="/shop" className="btn-secondary inline-flex items-center">
                <ArrowLeft size={20} className="mr-2" />
                Continue Shopping
              </Link>

              <button
                onClick={() => {
                  clearCart();
                  toast.success("Cart cleared");
                }}
                className="text-reaper-bone/60 hover:text-reaper-crimson"
              >
                Clear Cart
              </button>
            </motion.div>
          </div>

          {/* ============ RIGHT: SUMMARY ============ */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card p-6 h-fit sticky top-24"
          >
            <h2 className="text-xl font-semibold text-reaper-gold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-reaper-bone/80">
                <span>Subtotal</span>
                <span>EGP {total}</span>
              </div>

              <div className="flex justify-between text-reaper-bone/80">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `EGP ${shipping}`}</span>
              </div>

              {shipping > 0 && (
                <div className="text-sm text-reaper-bone/60 bg-reaper-black/50 p-3 rounded">
                  Add EGP {500 - total} more for free shipping
                </div>
              )}

              <div className="border-t border-reaper-bone/10 pt-4">
                <div className="flex justify-between text-lg font-bold text-reaper-gold">
                  <span>Total</span>
                  <span>EGP {finalTotal}</span>
                </div>
              </div>
            </div>

            <Link to="/checkout" className="w-full btn-primary block text-center">
              Proceed to Checkout
            </Link>

            <div className="mt-6 text-center">
              <div className="flex justify-center space-x-2 text-sm text-reaper-bone/60">
                <span>🔒</span>
                <span>Secure checkout guaranteed</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
