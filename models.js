const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    price: Number,
    stock: Number,
  },
  { timestamps: true }
);

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    items: [{ productId: String, qty: Number }],
    total: Number,
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

module.exports = {
  User: mongoose.model("User", UserSchema),
  Product: mongoose.model("Product", ProductSchema),
  Order: mongoose.model("Order", OrderSchema),
};