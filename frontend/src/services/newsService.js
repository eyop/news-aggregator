import axios from "axios";

const API_URL = "http://localhost:5000/api/news";

export const fetchNews = async (page, topic = "") => {
  let url = `${API_URL}?page=${page}`;
  if (topic) {
    url += `&category=${encodeURIComponent(topic)}`;
  }
  const response = await axios.get(url);
  return response.data;
};
