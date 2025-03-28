// const mongoose = require("mongoose");

// const UserSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String },
//   googleId: { type: String },
//   avatar: { type: String },
// }, { timestamps: true });

// module.exports = mongoose.model("User", UserSchema);
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  googleId: String,
  name: String,
  email: String,
  avatar: String,
  preferences: [String], // Array of user interests or preferred categories
});

module.exports = mongoose.model("User", userSchema);
