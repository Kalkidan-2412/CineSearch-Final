import { PlaceholderImage } from "./GeneratedPoster";
import { MovieCard } from "./MovieCard";

export const MovieDetails = ({ 
  movie, 
  loading, 
  error, 
  relatedMovies, 
  loadingRelated,
  onToggleFavorite,
  isFavorite,
  onRelatedMovieClick,
  theme = "dark"
}) => {
  const bgClass = theme === "light" ? "bg-white" : "bg-gray-900";
  const textClass = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondaryClass = theme === "light" ? "text-gray-600" : "text-gray-300";
  const borderClass = theme === "light" ? "border-gray-300" : "border-gray-700";
  const cardBgClass = theme === "light" ? "bg-gray-100" : "bg-gray-800";
  const favoriteButtonClass = isFavorite(movie.imdbID)
    ? "bg-red-600 hover:bg-red-700"
    : theme === "light"
    ? "bg-gray-300 hover:bg-gray-400"
    : "bg-gray-700 hover:bg-gray-600";

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"} mx-auto mb-4`}></div>
          <p className={textSecondaryClass}>Loading movie details...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`${bgClass} rounded-2xl overflow-hidden shadow-2xl`}>
        {/* Hero Section with Proportional Poster */}
        <div className="relative">
          <div className={`w-full movie-poster-container ${theme === "light" ? "bg-gray-200" : "bg-gradient-to-r from-gray-800 to-gray-900"} flex items-center justify-center overflow-hidden`}>
            {movie.Poster && movie.Poster !== "N/A" ? (
              <img 
                src={movie.Poster} 
                alt={`${movie.Title} poster`}
                className="h-full w-auto object-contain"
                style={{ maxWidth: '100%' }}
              />
            ) : (
              <PlaceholderImage 
                title={movie.Title}
                year={movie.Year}
                genre={movie.Genre}
                rating={movie.imdbRating}
                className="w-full h-full"
              />
            )}
          </div>
          <div className={`absolute inset-0 ${theme === "light" ? "bg-gradient-to-t from-white via-white/80 to-transparent" : "bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"}`}></div>
          
          {/* Title and Basic Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
            <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 ${textClass} break-words`}>
              {movie.Title}
            </h1>
            <div className={`flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm md:text-base ${textSecondaryClass}`}>
              {movie.imdbRating && (
                <span className="flex items-center gap-1">
                  <span className="text-yellow-400">⭐</span>
                  <span>{movie.imdbRating}</span>
                </span>
              )}
              {movie.Released && movie.Released !== "N/A" ? (
                <span className="flex items-center gap-1">
                  <span>📅</span>
                  <span>{new Date(movie.Released).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </span>
              ) : (
                movie.Year && <span>📅 {movie.Year}</span>
              )}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Favorite Button */}
          <button
            onClick={() => onToggleFavorite(movie)}
            className={`w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-colors mb-4 sm:mb-6 text-white ${favoriteButtonClass}`}
          >
            {isFavorite(movie.imdbID) ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
          </button>

          {/* Ratings Section */}
          {movie.Ratings && movie.Ratings.length > 0 && (
            <div className="mb-4 sm:mb-6">
              <h2 className={`text-lg sm:text-xl font-semibold mb-3 sm:mb-4 ${textClass}`}>Ratings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {movie.Ratings.map((rating, index) => (
                  <div 
                    key={index}
                    className={`${cardBgClass} rounded-lg p-4 border ${borderClass}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${textSecondaryClass}`}>
                        {rating.Source}
                      </span>
                      {rating.Source === "Internet Movie Database" && (
                        <span className="text-yellow-400">⭐</span>
                      )}
                      {rating.Source === "Rotten Tomatoes" && (
                        <span className="text-red-500">🍅</span>
                      )}
                      {rating.Source === "Metacritic" && (
                        <span className="text-green-400">📊</span>
                      )}
                    </div>
                    <div className={`text-2xl font-bold ${textClass}`}>
                      {rating.Value}
                    </div>
                  </div>
                ))}
              </div>
              {movie.imdbRating && (
                <div className="mt-4 inline-block">
                  <span className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold">
                    ⭐ IMDB: {movie.imdbRating}
                    {movie.imdbVotes && ` (${movie.imdbVotes} votes)`}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Genre Tags */}
          {movie.Genre && movie.Genre !== "N/A" && (
            <div className="mb-6">
              <h2 className={`text-xl font-semibold mb-3 ${textClass}`}>Genre</h2>
              <div className="flex flex-wrap gap-2">
                {movie.Genre.split(", ").map((g) => (
                  <span 
                    key={g} 
                    className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Plot Summary */}
          {movie.Plot && movie.Plot !== "N/A" && (
            <div className="mb-6">
              <h2 className={`text-xl font-semibold mb-3 ${textClass}`}>Plot Summary</h2>
              <p className={`leading-relaxed text-base sm:text-lg ${textSecondaryClass}`}>
                {movie.Plot}
              </p>
            </div>
          )}

          {/* Cast */}
          {movie.Actors && movie.Actors !== "N/A" && (
            <div className="mb-6">
              <h2 className={`text-xl font-semibold mb-3 ${textClass}`}>Cast</h2>
              <p className={`leading-relaxed ${textSecondaryClass}`}>
                {movie.Actors}
              </p>
            </div>
          )}

          {/* Additional Information Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 pt-6 border-t ${borderClass}`}>
            {movie.Director && movie.Director !== "N/A" && (
              <div>
                <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Director</h3>
                <p className={textSecondaryClass}>{movie.Director}</p>
              </div>
            )}
            {movie.Writer && movie.Writer !== "N/A" && (
              <div>
                <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Writer</h3>
                <p className={textSecondaryClass}>{movie.Writer}</p>
              </div>
            )}
            {movie.Language && movie.Language !== "N/A" && (
              <div>
                <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Language</h3>
                <p className={textSecondaryClass}>{movie.Language}</p>
              </div>
            )}
            {movie.Country && movie.Country !== "N/A" && (
              <div>
                <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Country</h3>
                <p className={textSecondaryClass}>{movie.Country}</p>
              </div>
            )}
            {movie.Awards && movie.Awards !== "N/A" && (
              <div className="sm:col-span-2">
                <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>Awards</h3>
                <p className={textSecondaryClass}>{movie.Awards}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Movies Section */}
      {relatedMovies.length > 0 && (
        <div className="mt-8">
          <h2 className={`text-2xl font-bold mb-4 ${textClass}`}>Related Movies</h2>
          {loadingRelated ? (
            <div className="flex justify-center py-8">
              <div className={`animate-spin rounded-full h-8 w-8 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"}`}></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedMovies.map((m) => (
                <MovieCard
                  key={m.imdbID}
                  movie={m}
                  onClick={() => onRelatedMovieClick(m.imdbID)}
                  theme={theme}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className={`mt-4 ${theme === "light" ? "bg-red-100 border-red-400" : "bg-red-900/30 border-red-500"} border rounded-lg p-4`}>
          <p className="text-red-400">{error}</p>
        </div>
      )}
    </>
  );
};

