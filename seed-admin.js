require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { User } = require("./models");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const password = await bcrypt.hash("admin", 10);

  await User.create({
    email: "admin@filikart.local",
    password,
    role: "admin",
  });

  console.log("Admin created: admin@filikart.local / admin");
  process.exit();
})();