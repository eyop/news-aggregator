const express = require("express");
const axios = require("axios");
const openai = require("../config/openai");
require("dotenv").config();

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    // Fetching top news from NewsAPI
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.NEWS_API_KEY}`
    );

    const articles = response.data.articles;

    // Summarize each article's content, but keep the original image
    const summarizedArticles = await Promise.all(
      articles.map(async (article) => {
        const summary = await generateSummary(article.content);
        return {
          title: article.title,
          description: article.description,
          url: article.url,
          urlToImage: article.urlToImage,  // Keep the original image
          summary,  // Apply summarization only to the content
        };
      })
    );

    res.json(summarizedArticles); // Return summarized news
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch and summarize news" });
  }
});

// AI Summarization using OpenAI
const generateSummary = async (text) => {
  if (!text) return "No content available for summarization.";
  try {
    const prompt = `Please provide a concise summary of the following text:\n\n${text}`;
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 100,
    });
    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Summary not available.";
  }
};

module.exports = router;
