const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Update the signed-in user's preferences
router.post("/", async (req, res) => {
  if (!req.isAuthenticated?.()) return res.status(401).json({ error: "Not signed in" });

  const { preferences } = req.body;
  if (!Array.isArray(preferences) || !preferences.every((p) => typeof p === "string")) {
    return res.status(400).json({ error: "preferences must be a list of strings" });
  }

  try {
    const user = await User.findByIdAndUpdate(req.user.id, { preferences }, { returnDocument: "after" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to update preferences" });
  }
});

module.exports = router;
