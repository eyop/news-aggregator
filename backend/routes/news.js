const express = require("express");
const axios = require("axios");
require("dotenv").config();

const router = express.Router();

router.get("/", async (req, res) => {
    try {
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.NEWS_API_KEY}`
      );
      res.json(response.data);
    } catch (error) {
      console.error("Error fetching news:", error.message);
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });
  

module.exports = router;
