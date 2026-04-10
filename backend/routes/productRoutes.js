const express = require("express");
const multer = require("multer");
const path = require("path");
const Product = require("../models/Product");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const router = express.Router();

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET /api/products - get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.findAll({ order: [["createdAt", "DESC"]] });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/deals - get deal products only
router.get("/deals", async (req, res) => {
  try {
    const deals = await Product.findAll({
      where: { isDeal: true },
      order: [["createdAt", "DESC"]]
    });
    res.json(deals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id - get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products - create product (admin only)
router.post("/", auth, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, price, description, category, isDeal } = req.body;
    const image = req.file ? req.file.filename : "";

    const product = await Product.create({
      name,
      price,
      description,
      image,
      category,
      isDeal: isDeal === "true" || isDeal === true
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/products/:id - update product (admin only)
router.put("/:id", auth, admin, upload.single("image"), async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { name, price, description, category, isDeal } = req.body;
    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.category = category || product.category;
    product.isDeal = isDeal === "true" || isDeal === true;

    if (req.file) {
      product.image = req.file.filename;
    }

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/products/:id - delete product (admin only)
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.destroy();
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
