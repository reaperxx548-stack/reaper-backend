import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Package, Truck, MessageCircle } from "lucide-react";

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ⭐ استلام رقم الطلب من Checkout
  const orderId = location.state?.orderId;

  useEffect(() => {
    if (!orderId) navigate("/shop");
  }, [orderId, navigate]);

  if (!orderId) return null;

  const orderNumber = orderId;

  const steps = [
    { icon: CheckCircle, title: "Order Confirmed", status: "completed" },
    { icon: Package, title: "Processing", status: "current" },
    { icon: Truck, title: "Shipped", status: "pending" },
    { icon: CheckCircle, title: "Delivered", status: "pending" },
  ];

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* SUCCESS HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-6"
          >
            <CheckCircle size={40} className="text-white" />
          </motion.div>

          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-4">
            Order Confirmed!
          </h1>

          <p className="text-xl text-reaper-bone/80 mb-1">
            Thank you for your order
          </p>

          <p className="text-lg text-reaper-bone/60">
            Order #{orderNumber}
          </p>
        </motion.div>

        {/* ORDER STATUS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-8 mb-8"
        >
          <h2 className="text-xl font-semibold text-reaper-gold mb-6 text-center">
            Order Status
          </h2>

          <div className="flex justify-between items-center relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1 relative">
                {index < steps.length - 1 && (
                  <div
                    className={`absolute top-6 left-1/2 w-full h-0.5 -z-10 ${
                      step.status === "completed"
                        ? "bg-green-500"
                        : "bg-reaper-bone/20"
                    }`}
                  />
                )}

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    step.status === "completed"
                      ? "bg-green-500 text-white"
                      : step.status === "current"
                      ? "bg-reaper-gold text-reaper-black"
                      : "bg-reaper-bone/20 text-reaper-bone/60"
                  }`}
                >
                  <step.icon size={20} />
                </motion.div>

                <span
                  className={`text-sm text-center ${
                    step.status === "completed" || step.status === "current"
                      ? "text-reaper-bone"
                      : "text-reaper-bone/60"
                  }`}
                >
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* NEXT STEPS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="card p-8 mb-8"
        >
          <h2 className="text-xl font-semibold text-reaper-gold mb-6">
            What's Next?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-reaper-bone mb-3">📧 Confirmation Email</h3>
              <p className="text-reaper-bone/80 text-sm">
                You’ll receive an email with your order details soon.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-reaper-bone mb-3">📦 Processing Time</h3>
              <p className="text-reaper-bone/80 text-sm">
                Orders are processed within 1–2 business days.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-reaper-bone mb-3">🚚 Delivery</h3>
              <p className="text-reaper-bone/80 text-sm">
                Delivery usually takes 3–5 business days across Egypt.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-reaper-bone mb-3">📞 Support</h3>
              <p className="text-reaper-bone/80 text-sm">
                Contact us anytime through WhatsApp.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ACTION BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/shop" className="btn-primary text-center">
            Continue Shopping
          </Link>

          <button
            onClick={() => {
              const phone = "201026823644";
              const msg = `Hello! I just placed order #${orderNumber} and want to confirm details.`;
              window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
            }}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <MessageCircle size={20} />
            <span>Contact Support</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
