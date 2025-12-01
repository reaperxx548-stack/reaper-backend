import React from "react";

const ShippingInfo = () => {
  return (
    <div className="pt-20 min-h-screen max-w-3xl mx-auto px-6 text-reaper-bone">
      <h1 className="text-4xl font-serif font-bold text-reaper-gold mb-6">
        Shipping Information
      </h1>

      <p className="text-reaper-bone/70 mb-6">
        Learn more about our delivery process and estimated shipping times.
      </p>

      <ul className="space-y-4">
        <li>🚚 <strong>Delivery Time:</strong> 2–5 business days inside Egypt.</li>
        <li>💳 <strong>Cash on Delivery:</strong> Available nationwide.</li>
        <li>📦 <strong>Shipping Fee:</strong> Free for orders above EGP 500.</li>
        <li>🔄 <strong>Tracking:</strong> You’ll receive a tracking message once shipped.</li>
      </ul>
    </div>
  );
};

export default ShippingInfo;
