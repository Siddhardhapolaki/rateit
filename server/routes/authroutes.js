const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();

// 🔹 Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, address, password } = req.body;
    // console.log("hi",name);
    // Validate password
   const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
if (!passwordRegex.test(password)) {
  return res.status(400).json({ message: "Password must be 8-16 chars, include 1 uppercase & 1 special char" });
}


    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      address,
      password:hashedPassword,
      role: "user" // default normal user
    });

    res.status(201).json({ message: "Signup successful", user });
  } catch (err) {
    //console.log(err); 
    res.status(400).json({ error: err.message });
  }
});

// 🔹 Login
router.post("/login", async (req, res) => {
  try {
    const { email , password } = req.body;

    // Check user exists
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    // Create token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
