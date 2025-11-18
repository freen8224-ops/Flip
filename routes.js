const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Product, Order } = require("./models");

// Middleware
function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  } catch {
    res.status(401).json({ msg: "Unauthorized" });
  }
}

function admin(req, res, next) {
  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Admins only" });
  next();
}

// Auth: Register
router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const u = await User.create({ email, password: hashed });
  res.json({ ok: true });
});

// Auth: Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if (!u) return res.status(400).json({ msg: "Invalid" });

  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(400).json({ msg: "Invalid" });

  const token = jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET);
  res.json({ token });
});

// Public products
router.get("/products", async (req, res) => {
  res.json(await Product.find());
});

// Admin add product
router.post("/products", auth, admin, async (req, res) => {
  res.json(await Product.create(req.body));
});

// Admin edit product
router.put("/products/:id", auth, admin, async (req, res) => {
  res.json(
    await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
});

// Admin delete product
router.delete("/products/:id", auth, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

// Orders
router.post("/order", auth, async (req, res) => {
  res.json(await Order.create(req.body));
});

module.exports = router;