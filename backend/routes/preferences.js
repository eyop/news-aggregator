const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Update user preferences
router.post("/", async (req, res) => {
  const { userId, preferences } = req.body;
  try {
    const user = await User.findByIdAndUpdate(userId, { preferences }, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to update preferences" });
  }
});

module.exports = router;
