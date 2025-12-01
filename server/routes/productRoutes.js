const router = require("express").Router();
const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const Product = require("../dbModels/Product");

// ---------------- GET ALL PRODUCTS ----------------
router.get("/", getProducts);

// ---------------- GET SINGLE PRODUCT ----------------
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ error: "Product not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- ADD PRODUCT ----------------
router.post("/", addProduct);

// ---------------- UPDATE PRODUCT ----------------
router.put("/:id", updateProduct);

// ---------------- DELETE PRODUCT ----------------
router.delete("/:id", deleteProduct);

module.exports = router;
