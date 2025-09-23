const NewsCard = ({ article }) => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm transition-transform duration-300 hover:scale-105 animate-fadeIn" aria-label={article.title}>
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
      <div className="flex gap-2 mt-2">
        <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(article.url)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" className="text-blue-400 hover:text-blue-600 focus:ring-2 focus:ring-blue-400 rounded transition-all duration-200">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.555-2.005.959-3.127 1.184A4.92 4.92 0 0 0 16.616 3c-2.717 0-4.92 2.206-4.92 4.917 0 .386.044.762.127 1.124C7.728 8.816 4.1 6.884 1.671 3.149c-.423.724-.666 1.562-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 19.54a13.94 13.94 0 0 0 7.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0 0 24 4.557z"/></svg>
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(article.url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="text-blue-700 hover:text-blue-900 focus:ring-2 focus:ring-blue-700 rounded transition-all duration-200">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.727 0 1.326-.6 1.326-1.326V1.326C24 .6 23.4 0 22.675 0"/></svg>
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
