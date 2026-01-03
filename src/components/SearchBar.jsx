export const SearchBar = ({ query, setQuery, onSearch, loading, theme = "dark" }) => {
  const inputClass = theme === "light" 
    ? "bg-white border-gray-300 text-gray-900 placeholder-gray-500" 
    : "bg-gray-800 border-gray-700 text-white placeholder-gray-400";
  const buttonClass = theme === "light"
    ? "bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300"
    : "bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700";

  return (
    <div className="max-w-2xl mx-auto mb-6 sm:mb-8 px-2 sm:px-0">
      <div className="flex gap-1.5 sm:gap-2">
        <input
          type="text"
          className={`flex-1 p-3 sm:p-4 rounded-lg sm:rounded-xl border focus:border-blue-500 focus:outline-none text-sm sm:text-base md:text-lg ${inputClass}`}
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          aria-label="Search for movies"
        />
        <button
          onClick={onSearch}
          disabled={loading}
          className={`px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-sm sm:text-base ${buttonClass} disabled:cursor-not-allowed rounded-lg sm:rounded-xl font-semibold text-white transition-colors whitespace-nowrap`}
        >
          <span className="hidden sm:inline">{loading ? "Searching..." : "Search"}</span>
          <span className="sm:hidden">🔍</span>
        </button>
      </div>
    </div>
  );
};

