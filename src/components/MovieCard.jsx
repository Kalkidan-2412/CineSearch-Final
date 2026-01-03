import { PlaceholderImage } from "./GeneratedPoster";

export const MovieCard = ({ movie, onClick, theme = "dark" }) => {
  const bgClass = theme === "light" ? "bg-white border-gray-300" : "bg-gray-800 border-gray-700";
  const hoverClass = theme === "light" ? "hover:bg-gray-100" : "hover:bg-gray-700";
  const textClass = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondaryClass = theme === "light" ? "text-gray-600" : "text-gray-400";
  const posterBgClass = theme === "light" ? "bg-gray-200" : "bg-gray-700";

  return (
    <div
      onClick={onClick}
      className={`${bgClass} ${hoverClass} rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-2xl border ${textClass}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${movie.Title || movie.title}`}
    >
      {/* Movie Poster */}
      <div className={`aspect-[2/3] ${posterBgClass} overflow-hidden`}>
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img 
            src={movie.Poster} 
            alt={`${movie.Title || movie.title} poster`}
            className="w-full h-full object-cover"
          />
        ) : (
          <PlaceholderImage 
            title={movie.Title || movie.title || "Movie"} 
            className="w-full h-full"
          />
        )}
      </div>
      
      {/* Movie Info */}
      <div className="p-2 sm:p-3 md:p-4">
        <h3 className={`font-semibold text-sm sm:text-base md:text-lg mb-0.5 sm:mb-1 line-clamp-2 ${textClass}`}>
          {movie.Title || movie.title}
        </h3>
        <p className={`text-xs sm:text-sm ${textSecondaryClass}`}>
          📅 {movie.Year || movie.year}
        </p>
        {movie.Type && (
          <p className={`text-xs ${textSecondaryClass} mt-0.5 sm:mt-1 capitalize`}>
            {movie.Type}
          </p>
        )}
      </div>
    </div>
  );
};

