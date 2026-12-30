const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
require("dotenv").config();

const router = express.Router();

// Register (Sign Up)
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  
  // Require plain strings so query operators such as { "$ne": null } are rejected
  if (![name, email, password].every((v) => typeof v === "string" && v.trim())) {
    return res.status(400).json({ msg: "Please enter all fields" });
  }
  // bcrypt ignores everything after 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ msg: "Password must be 8 to 72 characters" });
  }
  const normalizedEmail = email.trim().toLowerCase();

  try {
    // Check if user exists
    let user = await User.findOne({ email: normalizedEmail });
    if (user) return res.status(400).json({ msg: "User already exists" });
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create new user
    user = new User({ name, email: normalizedEmail, password: hashedPassword });
    await user.save();
    
    res.status(201).json({ msg: "User registered successfully" });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ msg: "User already exists" });
    console.error(err);
    res.status(500).json({ msg: "Registration failed" });
  }
});

module.exports = router;
