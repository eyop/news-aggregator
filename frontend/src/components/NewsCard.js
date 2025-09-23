const NewsCard = ({ article }) => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm transition-transform duration-300 hover:scale-105">
      <img
        src={article.urlToImage || "https://via.placeholder.com/600x400"}
        alt={article.title}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{article.title}</h3>
      <p className="text-gray-600 text-base mb-4 line-clamp-4">{article.description}</p>
      {article.summary && (
        <div className="bg-blue-50 text-blue-700 p-2 mb-2 rounded text-sm font-medium">
          <strong>Summary:</strong> {article.summary}
        </div>
      )}
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 font-semibold hover:underline"
      >
        Read More &rarr;
      </a>
    </div>
  );
};

export default NewsCard;
