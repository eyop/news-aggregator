const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  googleId: String,
  name: String,
  email: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  password: { type: String, select: false }, // bcrypt hash
  avatar: String,
  preferences: [String], // Array of user interests or preferred categories
});

module.exports = mongoose.model("User", userSchema);
