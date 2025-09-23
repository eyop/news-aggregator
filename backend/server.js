const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
//console.log('MongoDB URI:', process.env.MONGO_URI);
require("./config/passport"); // Import Passport config

const app = express();
const cor = require("cors");
app.use(express.json());
app.use(cor({
  origin: "http://localhost:3000",
  methods: "GET,POST",
  credentials: true
}));
app.use("/api/news", require("./routes/news"));


// Session Middleware
const session = require("express-session");

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }, // In production, set secure to true
  })
);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// MongoDB Connection

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/auth", require("./routes/googleAuth"));
const newsRoutes = require('./routes/news');
app.use("/api/preferences", require("./routes/preferences"));

// User profile/dashboard route
app.get("/api/profile", (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.json({
    user: {
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      preferences: req.user.preferences || []
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
