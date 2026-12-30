const express = require("express");
const passport = require("passport");

const router = express.Router();
const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";

// Google Login Route
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// Google OAuth Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: `${clientUrl}/login` }),
  (req, res) => {
    res.redirect(clientUrl);
  }
);

// Logout
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect(clientUrl);
  });
});

module.exports = router;
