const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { connectDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const User = require("./models/User");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Seed admin account on first run
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ where: { email: "admin@gmail.com" } });
    if (!adminExists) {
      await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin"
      });
      console.log("Admin account created: admin@gmail.com / admin123");
    }
  } catch (err) {
    console.log("Admin seed skipped:", err.message);
  }
};

// Start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  seedAdmin();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
