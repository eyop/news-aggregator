const express = require("express");
const axios = require("axios");
const openai = require("../config/openai");
const User = require("../models/User");
require("dotenv").config();

const router = express.Router();

router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    const preferences = user.preferences.join(",");

    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?q=${preferences}&apiKey=${process.env.NEWS_API_KEY}`
    );

    const articles = response.data.articles;

    const summarizedArticles = await Promise.all(
      articles.map(async (article) => {
        const summary = await generateSummary(article.content);
        return { ...article, summary };
      })
    );

    res.json(summarizedArticles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch and summarize news" });
  }
});

const generateSummary = async (text) => {
  if (!text) return "No content available for summarization.";
  try {
    const prompt = `Please provide a concise summary of the following text:\n\n${text}`;
    const response = await openai.createCompletion({
      model: "text-davinci-003",
      prompt,
      max_tokens: 100,
    });
    return response.data.choices[0].text.trim();
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Summary not available.";
  }
};

module.exports = router;
