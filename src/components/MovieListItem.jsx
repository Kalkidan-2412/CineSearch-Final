import { PlaceholderImage } from "./GeneratedPoster";

export const MovieListItem = ({ 
  movie, 
  onClick, 
  onFavoriteClick, 
  isFavorite, 
  theme = "dark" 
}) => {
  const bgClass = theme === "light" 
    ? "bg-white border-gray-300" 
    : "bg-[#1a1d24] border-gray-700";
  const hoverClass = theme === "light" 
    ? "hover:bg-gray-50" 
    : "hover:bg-gray-800";
  const textClass = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondaryClass = theme === "light" ? "text-gray-600" : "text-gray-400";

  return (
    <div
      className={`${bgClass} ${hoverClass} rounded-lg sm:rounded-xl border p-2 sm:p-3 md:p-4 cursor-pointer transition-all duration-200 flex items-center gap-2 sm:gap-3 md:gap-4`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Movie Poster Thumbnail */}
      <div className="w-12 h-18 sm:w-16 sm:h-24 md:w-20 md:h-28 flex-shrink-0 rounded overflow-hidden bg-gray-700">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img 
            src={movie.Poster} 
            alt={`${movie.Title || movie.title} poster`}
            className="w-full h-full object-cover"
          />
        ) : (
          <PlaceholderImage 
            title={movie.Title || movie.title || "Movie"}
            year={movie.Year || movie.year}
            genre={movie.Genre}
            rating={movie.imdbRating}
            className="w-full h-full"
          />
        )}
      </div>
      
      {/* Movie Info */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold text-sm sm:text-base md:text-lg mb-0.5 sm:mb-1 ${textClass} truncate`}>
          {movie.Title || movie.title}
        </h3>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <p className={`text-xs sm:text-sm ${textSecondaryClass}`}>
            📅 {movie.Year || movie.year}
          </p>
          {movie.imdbRating && movie.imdbRating !== "N/A" && (
            <>
              <span className={`${textSecondaryClass} text-xs`}>•</span>
              <p className={`text-xs sm:text-sm ${textSecondaryClass} flex items-center gap-0.5 sm:gap-1`}>
                <span className="text-yellow-400 text-xs sm:text-sm">⭐</span>
                {movie.imdbRating}
              </p>
            </>
          )}
        </div>
      </div>
      
      {/* Favorite Button and Arrow */}
      <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            if (onFavoriteClick) {
              onFavoriteClick(movie, e);
            }
          }}
          className={`text-lg sm:text-xl md:text-2xl transition-transform hover:scale-110 active:scale-95 ${
            isFavorite ? "text-red-500" : textSecondaryClass
          }`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          type="button"
        >
          {isFavorite ? "❤️" : "♡"}
        </button>
        <span className={`text-base sm:text-lg md:text-xl ${textSecondaryClass}`}>›</span>
      </div>
    </div>
  );
};

