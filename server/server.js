// =======================
//  THE REAPER BACKEND (FINAL FIXED VERSION FOR RAILWAY)
// =======================

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// =======================
//  FIX FOR RAILWAY CORS
// =======================
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content, Accept, Content-Type, Authorization"
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

// =======================
// Middleware
// =======================
app.use(express.json({ limit: "20mb" }));

// =======================
// Routes
// =======================
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// =======================
// Test Route
// =======================
app.get("/", (req, res) => {
  res.send("REAPER API is running...");
});

// =======================
// Server + DB
// =======================
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("MongoDB Connected ✔");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`REAPER API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("DB Error:", err);
  });
