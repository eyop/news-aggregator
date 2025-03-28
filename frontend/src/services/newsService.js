import axios from "axios";

const API_URL = "http://localhost:5000/api/news";

export const fetchNews = async (page) => {
  const response = await axios.get(`${API_URL}?page=${page}`);
  return response.data;
};
