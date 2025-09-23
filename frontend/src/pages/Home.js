import { useEffect, useState } from "react";
import { fetchNews } from "../services/newsService";
import NewsCard from "../components/NewsCard";
import InfiniteScroll from "react-infinite-scroll-component";

const trendingTopics = ["Technology", "Business", "Sports", "Health", "Science", "Entertainment"];

const Home = () => {
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState("");

  useEffect(() => {
    const loadNews = async () => {
      const articles = await fetchNews(page, selectedTopic);
      if (articles.length === 0) {
        setHasMore(false);
      } else {
        setNews((prevNews) => [...prevNews, ...articles]);
      }
    };
    loadNews();
  }, [page, selectedTopic]);

  const fetchMoreData = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const handleTopicChange = (topic) => {
    setSelectedTopic(topic);
    setNews([]);
    setPage(1);
    setHasMore(true);
  };

  return (
    <div className="container mx-auto p-6">
      <header className="text-center my-8">
        <h1 className="text-4xl font-bold text-gray-800">Latest News</h1>
        <p className="text-lg text-gray-600 mt-2">
          Stay informed with the latest updates and in-depth analysis.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {trendingTopics.map((topic) => (
            <button
              key={topic}
              className={`px-4 py-2 rounded-full border ${selectedTopic === topic ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"}`}
              onClick={() => handleTopicChange(topic)}
              aria-label={`Filter by ${topic}`}
            >
              {topic}
            </button>
          ))}
        </div>
      </header>

      <InfiniteScroll
        dataLength={news.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={<div className="text-center text-xl text-gray-600">Loading...</div>}
        endMessage={<div className="text-center text-xl text-gray-500">No more articles</div>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {news.map((article, index) => (
            <NewsCard key={index} article={article} summary={article.summary} />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default Home;
