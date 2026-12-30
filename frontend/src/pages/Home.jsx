import { useEffect, useState } from "react";
import { fetchNews } from "../services/newsService";
import NewsCard from "../components/NewsCard";
import InfiniteScroll from "react-infinite-scroll-component";

const Home = () => {
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    let ignore = false; // prevents duplicate appends (e.g. React StrictMode)
    fetchNews(page)
      .then((articles) => {
        if (ignore) return;
        if (articles.length === 0) setHasMore(false);
        else setNews((prevNews) => [...prevNews, ...articles]);
      })
      .catch(() => {
        if (!ignore) setHasMore(false);
      });
    return () => {
      ignore = true;
    };
  }, [page]);

  const fetchMoreData = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <div className="container mx-auto p-6">
      <header className="text-center my-8">
        <h1 className="text-4xl font-bold text-gray-800">Latest News</h1>
        <p className="text-lg text-gray-600 mt-2">
          Stay informed with the latest updates and in-depth analysis.
        </p>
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
            <NewsCard key={index} article={article} />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default Home;
