import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Home } from "./pages/Home";
import { Favorites } from "./pages/Favorites";
import { MovieDetailsPage } from "./pages/MovieDetailsPage";
import { useFavorites } from "./hooks/useFavorites";
import { useRecentMovies } from "./hooks/useRecentMovies";

function AppContent() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recentMovies, addToRecent } = useRecentMovies();

  const handleMovieClick = (movieId) => {
    setSelectedMovieId(movieId);
    setCurrentPage("details");
  };

  const handleHomeClick = () => {
    setCurrentPage("home");
    setSelectedMovieId(null);
  };

  const handleFavoritesClick = () => {
    setCurrentPage("favorites");
    setSelectedMovieId(null);
  };

  const handleBack = () => {
    setCurrentPage("home");
    setSelectedMovieId(null);
  };

  // Render based on current page
  if (currentPage === "favorites") {
    return (
      <Favorites
        favorites={favorites}
        onMovieClick={handleMovieClick}
        onHomeClick={handleHomeClick}
        onFavoritesClick={handleFavoritesClick}
        favoritesCount={favorites.length}
      />
    );
  }

  if (currentPage === "details" && selectedMovieId) {
    return (
      <MovieDetailsPage
        movieId={selectedMovieId}
        onBack={handleBack}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        onMovieClick={handleMovieClick}
        onFavoritesClick={handleFavoritesClick}
        favoritesCount={favorites.length}
        addToRecent={addToRecent}
      />
    );
  }

  return (
    <Home
      onMovieClick={handleMovieClick}
      onFavoritesClick={handleFavoritesClick}
      favoritesCount={favorites.length}
      recentMovies={recentMovies}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
