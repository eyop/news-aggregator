const express = require("express");
const axios = require("axios");
require("dotenv").config();
const openai = require('../config/openai');

const router = express.Router();

async function summarizeArticle(text) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Summarize the following news article in 2 sentences." },
        { role: "user", content: text }
      ]
    });
    return completion.choices[0].message.content;
  } catch (err) {
    return null;
  }
}

router.get("/", async (req, res) => {
  const page = req.query.page || 1;
  const pageSize = 20;
  const category = req.query.category || "";

  try {
    let apiUrl = `https://newsapi.org/v2/top-headlines?country=us&page=${page}&pageSize=${pageSize}&apiKey=${process.env.NEWS_API_KEY}`;
    if (category) {
      apiUrl += `&category=${encodeURIComponent(category)}`;
    }
    const response = await axios.get(apiUrl);
    const articles = await Promise.all(response.data.articles.map(async (article) => {
      const summary = await summarizeArticle(article.description || article.content || article.title);
      return { ...article, summary };
    }));
    res.json(articles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

module.exports = router;
