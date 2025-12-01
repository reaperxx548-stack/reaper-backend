const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  city: String,
  paymentMethod: String,

  items: [
    {
      id: String,
      name: String,
      color: String,
      size: String,
      quantity: Number,
      price: Number,
      image: String,
    },
  ],

  total: Number,

  status: {
    type: String,
    enum: ["confirmed", "processing", "shipped", "delivered"],
    default: "confirmed",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
