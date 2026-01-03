import { useState, useEffect } from "react";

export const useRecentMovies = () => {
  const [recentMovies, setRecentMovies] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("cinesearch_recent");
    if (saved) {
      try {
        setRecentMovies(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading recent movies:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cinesearch_recent", JSON.stringify(recentMovies));
  }, [recentMovies]);

  const addToRecent = (movieData) => {
    setRecentMovies((prev) => {
      const filtered = prev.filter((m) => m.imdbID !== movieData.imdbID);
      const updated = [movieData, ...filtered].slice(0, 10);
      return updated;
    });
  };

  return { recentMovies, addToRecent };
};

