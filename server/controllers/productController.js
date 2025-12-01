const Product = require("../dbModels/Product");

// GET all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD product
exports.addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      images,
      sizes,
      colors,

      bestSelling,
      newArrival,
      discount
    } = req.body;

    const newProduct = new Product({
      title: name,
      description,
      price,
      category,

      image: images?.[0] || "",
      images: images || [],
      sizes: sizes || [],
      colors: colors || [],

      // ⭐ تصليح القيم الجديدة بحيث لا تعمل errors
      bestSelling: Boolean(bestSelling),
      newArrival: Boolean(newArrival),
      discount: Number(discount) >= 0 ? Number(discount) : 0
    });

    const saved = await newProduct.save();
    res.json(saved);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,

        bestSelling: Boolean(req.body.bestSelling),
        newArrival: Boolean(req.body.newArrival),
        discount: Number(req.body.discount) >= 0 ? Number(req.body.discount) : 0
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
