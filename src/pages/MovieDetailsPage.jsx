import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { Navbar } from "../components/Navbar";
import { MovieDetails } from "../components/MovieDetails";
import { useTheme } from "../contexts/ThemeContext";
import { movieService } from "../services/movieService";

export const MovieDetailsPage = ({ 
  movieId, 
  onBack, 
  onToggleFavorite, 
  isFavorite,
  onMovieClick,
  onFavoritesClick,
  favoritesCount,
  addToRecent
}) => {
  const { theme } = useTheme();
  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingRelated, setLoadingRelated] = useState(false);
  const bgClass = theme === "light" ? "bg-white" : "bg-[#0d0f14]";

  useEffect(() => {
    if (movieId) {
      loadMovieDetails();
    }
  }, [movieId]);

  const loadMovieDetails = async () => {
    setLoading(true);
    setError("");
    setRelatedMovies([]);
    
    try {
      const data = await movieService.getMovieDetails(movieId);
      
      if (data.Response === "False") {
        setError(data.Error || "Unable to load movie details. Please try again.");
        setMovie(null);
      } else {
        setMovie(data);
        setError("");
        if (addToRecent) {
          addToRecent(data);
        }
        
        // Fetch related movies based on genre
        if (data.Genre) {
          fetchRelatedMovies(data.Genre);
        }
      }
    } catch (err) {
      setMovie(null);
      if (err.name === "TypeError" || err.message.includes("fetch")) {
        setError("Network error: Unable to load movie details. Please check your internet connection.");
      } else {
        setError(`An error occurred: ${err.message || "Unable to load movie details."}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedMovies = async (genre) => {
    if (!genre || genre === "N/A") return;
    
    setLoadingRelated(true);
    try {
      const firstGenre = genre.split(",")[0].trim();
      const data = await movieService.getMoviesByGenre(firstGenre);
      
      if (data.Response === "True" && data.Search) {
        const filtered = data.Search
          .filter((m) => m.imdbID !== movieId)
          .slice(0, 6);
        setRelatedMovies(filtered);
      }
    } catch (err) {
      console.error("Error fetching related movies:", err);
    } finally {
      setLoadingRelated(false);
    }
  };

  if (!movie && !loading) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Header 
            onHomeClick={onBack}
            onFavoritesClick={onFavoritesClick}
            favoritesCount={favoritesCount}
          />
          <Navbar onBack={onBack} theme={theme} />
          {error && (
            <div className={`${theme === "light" ? "bg-red-100 border-red-400" : "bg-red-900/30 border-red-500"} border rounded-lg p-4`}>
              <p className="text-red-400">{error}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <div className="max-w-4xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        <Header 
          onHomeClick={onBack}
          onFavoritesClick={onFavoritesClick}
          favoritesCount={favoritesCount}
        />

        <div className="mb-3 sm:mb-4 flex items-center gap-2">
          <button
            onClick={onBack}
            className={`${theme === "light" ? "text-gray-700 hover:text-gray-900" : "text-gray-300 hover:text-white"} transition-colors flex items-center gap-1.5 sm:gap-2`}
            aria-label="Back"
          >
            <span className="text-xl sm:text-2xl">←</span>
            <span className="text-base sm:text-lg font-semibold">Movie Details</span>
          </button>
        </div>

        {movie && (
          <MovieDetails
            movie={movie}
            loading={loading}
            error={error}
            relatedMovies={relatedMovies}
            loadingRelated={loadingRelated}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite}
            onRelatedMovieClick={onMovieClick}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
};

