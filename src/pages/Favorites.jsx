import { Header } from "../components/Header";
import { Navbar } from "../components/Navbar";
import { MovieList } from "../components/MovieList";
import { useTheme } from "../contexts/ThemeContext";

export const Favorites = ({ 
  favorites, 
  onMovieClick, 
  onHomeClick,
  onFavoritesClick,
  favoritesCount 
}) => {
  const { theme } = useTheme();
  const bgClass = theme === "light" ? "bg-white" : "bg-[#0d0f14]";
  const textClass = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondaryClass = theme === "light" ? "text-gray-600" : "text-gray-400";

  const handleBack = () => {
    onHomeClick();
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        <Header 
          onHomeClick={onHomeClick}
          onFavoritesClick={onFavoritesClick}
          favoritesCount={favoritesCount}
        />
        
        <Navbar onBack={handleBack} theme={theme} />
        
        <h2 className={`text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 px-2 sm:px-0 ${textClass}`}>My Favorite Movies</h2>
        
        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💔</div>
            <p className={`${textSecondaryClass} text-lg`}>No favorite movies yet.</p>
            <p className={`${textSecondaryClass} text-sm mt-2`}>Add movies to your favorites from the details page!</p>
          </div>
        ) : (
          <MovieList 
            movies={favorites} 
            onMovieClick={onMovieClick}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
};

