const API_KEY = "ef4282b3";
const BASE_URL = "https://www.omdbapi.com";

export const movieService = {
  searchMovies: async (query, page = 1) => {
    const res = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query.trim())}&page=${page}`
    );
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  },

  getMovieDetails: async (id) => {
    const res = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&i=${id}&plot=full`
    );
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  },

  getMoviesByYear: async (year) => {
    // Try multiple search terms to get movies from the year
    const searchTerms = ["movie", "film", "action", "drama", "comedy"];
    const results = [];
    
    for (const term of searchTerms) {
      try {
        const res = await fetch(
          `${BASE_URL}/?apikey=${API_KEY}&s=${term}&y=${year}&type=movie`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.Response === "True" && data.Search) {
            // Filter to only include movies from the exact year
            const yearMovies = data.Search.filter(m => m.Year === year.toString());
            results.push(...yearMovies);
          }
        }
      } catch (err) {
        console.error(`Error fetching movies for ${term}:`, err);
      }
    }
    
    // Remove duplicates and return
    const unique = results.filter((movie, index, self) =>
      index === self.findIndex((m) => m.imdbID === movie.imdbID)
    );
    
    return {
      Response: unique.length > 0 ? "True" : "False",
      Search: unique.slice(0, 20)
    };
  },

  getMoviesByGenre: async (genre) => {
    const res = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(genre)}&type=movie`
    );
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  },
};

