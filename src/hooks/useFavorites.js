import { useState, useEffect } from "react";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("cinesearch_favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading favorites:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cinesearch_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (movieData) => {
    setFavorites((prev) => {
      const isFavorite = prev.some((m) => m.imdbID === movieData.imdbID);
      if (isFavorite) {
        return prev.filter((m) => m.imdbID !== movieData.imdbID);
      } else {
        return [...prev, movieData];
      }
    });
  };

  const isFavorite = (imdbID) => {
    return favorites.some((m) => m.imdbID === imdbID);
  };

  return { favorites, toggleFavorite, isFavorite };
};

