const express = require("express");
const axios = require("axios");

const router = express.Router();
const PAGE_SIZE = 20;

router.get("/", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > 100) {
    return res.status(400).json({ error: "Invalid page" });
  }

  try {
    const response = await axios.get("https://newsapi.org/v2/top-headlines", {
      params: { country: "us", page, pageSize: PAGE_SIZE },
      headers: { "X-Api-Key": process.env.NEWS_API_KEY }, // keeps the key out of URLs
      timeout: 10000,
    });
    res.json(response.data.articles);
  } catch (error) {
    // Don't log the whole error object: it contains the request headers and API key
    console.error("NewsAPI request failed:", error.response?.status, error.message);
    res.status(502).json({ error: "Failed to fetch news" });
  }
});

module.exports = router;
