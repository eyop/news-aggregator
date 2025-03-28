const NewsCard = ({ article }) => {
  return (
    <div className="bg-white shadow-md p-4 rounded">
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full h-40 object-cover rounded"
        />
      )}
      <h3 className="text-lg font-bold mt-2">{article.title}</h3>
      <p className="text-gray-600 text-sm">{article.summary}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 mt-2 block"
      >
        Read More
      </a>
    </div>
  );
};

export default NewsCard;
