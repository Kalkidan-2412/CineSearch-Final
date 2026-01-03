import { useState, useEffect, useRef, useCallback } from "react";
import { Header } from "../components/Header";
import { SearchBar } from "../components/SearchBar";
import { MovieList } from "../components/MovieList";
import { MovieListVertical } from "../components/MovieListVertical";
import { MovieCard } from "../components/MovieCard";
import { useTheme } from "../contexts/ThemeContext";
import { useFavorites } from "../hooks/useFavorites";
import { movieService } from "../services/movieService";

export const Home = ({ 
  onMovieClick, 
  onFavoritesClick, 
  favoritesCount,
  recentMovies 
}) => {
  const { theme } = useTheme();
  const { toggleFavorite, isFavorite } = useFavorites();
  
  // Handle favorite click - fetch full details if needed
  const handleFavoriteClick = async (movie, e) => {
    if (e) {
      e.stopPropagation();
    }
    
    // If movie already has full details, use it directly
    if (movie.Plot || movie.Actors) {
      toggleFavorite(movie);
      return;
    }
    
    // Otherwise, fetch full details first
    try {
      const fullMovie = await movieService.getMovieDetails(movie.imdbID);
      if (fullMovie.Response === "True") {
        toggleFavorite(fullMovie);
      } else {
        // Fallback to using partial movie data
        toggleFavorite(movie);
      }
    } catch (err) {
      console.error("Error fetching movie details for favorite:", err);
      if (err.name === "TypeError" || err.message.includes("fetch")) {
        setNetworkError("Network error: Unable to add to favorites. Please check your internet connection.");
      }
      // Fallback to using partial movie data - still add to favorites
      toggleFavorite(movie);
    }
  };
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [error, setError] = useState("");
  const [networkError, setNetworkError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadingNewReleases, setLoadingNewReleases] = useState(false);
  const [loadingMoreReleases, setLoadingMoreReleases] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [hasMoreReleases, setHasMoreReleases] = useState(false);
  const searchTimeoutRef = useRef(null);

  const bgClass = theme === "light" ? "bg-white" : "bg-[#0d0f14]";
  const textClass = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondaryClass = theme === "light" ? "text-gray-600" : "text-gray-400";

  // Store all fetched releases for infinite scroll
  const [allFetchedReleases, setAllFetchedReleases] = useState([]);
  const [releasesYearIndex, setReleasesYearIndex] = useState(0);

  // Fetch new releases on mount (2025, 2024, 2023, 2022 backwards)
  useEffect(() => {
    const fetchNewReleases = async (isLoadMore = false) => {
      if (isLoadMore) {
        setLoadingMoreReleases(true);
      } else {
        setLoadingNewReleases(true);
      }
      setNetworkError("");
      const today = new Date();
      const currentYear = today.getFullYear();
      
      try {
        // Determine which years to fetch
        let yearsToFetch = [];
        let startYear = currentYear;
        let yearIndex = 0;
        
        if (isLoadMore && releasesYearIndex > 0) {
          // Continue from where we left off
          startYear = currentYear - releasesYearIndex;
          yearIndex = releasesYearIndex;
        }
        
        // Fetch movies from the next year in sequence
        const targetYear = startYear - yearIndex;
        if (targetYear >= 1900) { // Don't go too far back
          yearsToFetch = [targetYear];
        } else {
          setHasMoreReleases(false);
          if (isLoadMore) {
            setLoadingMoreReleases(false);
          } else {
            setLoadingNewReleases(false);
          }
          return;
        }
        
        // Fetch movies from the year
        const yearPromises = yearsToFetch.map(year => movieService.getMoviesByYear(year));
        const yearResults = await Promise.allSettled(yearPromises);
        
        let allReleases = [];
        let hasNetworkError = false;
        
        yearResults.forEach((result) => {
          if (result.status === "rejected") {
            hasNetworkError = true;
          } else if (result.status === "fulfilled" && result.value.Response === "True" && result.value.Search) {
            allReleases = [...allReleases, ...result.value.Search];
          }
        });
        
        // Filter out unreleased movies based on year first (faster)
        const currentYearMovies = allReleases.filter(movie => {
          const movieYear = parseInt(movie.Year);
          return movieYear <= currentYear; // Only include movies from current year or earlier
        });
        
        // For initial load, fetch full details for a limited number
        // For load more, use basic info to avoid too many API calls
        let moviesWithDetails = [];
        
        if (!isLoadMore) {
          // Initial load: fetch details for first batch
          const moviesToCheck = currentYearMovies.slice(0, 20);
          
          // Process in batches to avoid overwhelming the API
          for (let i = 0; i < moviesToCheck.length; i += 5) {
            const batch = moviesToCheck.slice(i, i + 5);
            const batchPromises = batch.map(async (movie) => {
              try {
                const details = await movieService.getMovieDetails(movie.imdbID);
                if (details.Response === "True") {
                  // Check if movie has been released
                  if (details.Released && details.Released !== "N/A") {
                    const releaseDate = new Date(details.Released);
                    if (releaseDate <= today && !isNaN(releaseDate.getTime())) {
                      return details;
                    }
                  } else {
                    // No release date, but year is valid, use it
                    const movieYear = parseInt(details.Year || movie.Year);
                    if (movieYear <= currentYear) {
                      return details;
                    }
                  }
                }
                return null;
              } catch (err) {
                // If we can't get details, use the basic movie info if year is valid
                const movieYear = parseInt(movie.Year);
                if (movieYear <= currentYear) {
                  return movie;
                }
                return null;
              }
            });
            
            const batchResults = await Promise.all(batchPromises);
            moviesWithDetails.push(...batchResults.filter(m => m !== null));
          }
          
          // Add remaining movies that we didn't check (they passed year filter)
          const checkedIds = new Set(moviesWithDetails.map(m => m.imdbID));
          const remainingMovies = currentYearMovies
            .slice(20)
            .filter(m => !checkedIds.has(m.imdbID));
          moviesWithDetails.push(...remainingMovies);
        } else {
          // Load more: use basic movie info, fetch details for a few
          const moviesToCheck = currentYearMovies.slice(0, 10);
          
          for (let i = 0; i < moviesToCheck.length; i += 5) {
            const batch = moviesToCheck.slice(i, i + 5);
            const batchPromises = batch.map(async (movie) => {
              try {
                const details = await movieService.getMovieDetails(movie.imdbID);
                if (details.Response === "True") {
                  return details;
                }
                return movie;
              } catch (err) {
                return movie;
              }
            });
            
            const batchResults = await Promise.all(batchPromises);
            moviesWithDetails.push(...batchResults.filter(m => m !== null));
          }
          
          // Add remaining without details
          const checkedIds = new Set(moviesWithDetails.map(m => m.imdbID));
          const remainingMovies = currentYearMovies
            .slice(10)
            .filter(m => !checkedIds.has(m.imdbID));
          moviesWithDetails.push(...remainingMovies);
        }
        
        // Remove duplicates
        const uniqueReleases = moviesWithDetails.filter((movie, index, self) =>
          index === self.findIndex((m) => m.imdbID === movie.imdbID)
        );
        
        // Sort by release date (newest first), fallback to year if no release date
        const sortedReleases = uniqueReleases.sort((a, b) => {
          const dateA = a.Released && a.Released !== "N/A" ? new Date(a.Released) : null;
          const dateB = b.Released && b.Released !== "N/A" ? new Date(b.Released) : null;
          
          if (dateA && dateB) {
            return dateB - dateA; // Newest first
          } else if (dateA) {
            return -1; // A has date, B doesn't - A comes first
          } else if (dateB) {
            return 1; // B has date, A doesn't - B comes first
          } else {
            // Both use year
            const yearA = parseInt(a.Year) || 0;
            const yearB = parseInt(b.Year) || 0;
            return yearB - yearA;
          }
        });
        
        if (isLoadMore) {
          // Add to existing releases
          const existingIds = new Set(allFetchedReleases.map(m => m.imdbID));
          const newMovies = sortedReleases.filter(m => !existingIds.has(m.imdbID));
          setAllFetchedReleases(prev => [...prev, ...newMovies]);
          setNewReleases(prev => [...prev, ...newMovies]);
          setReleasesYearIndex(prev => prev + 1);
        } else {
          // Initial load
          setAllFetchedReleases(sortedReleases);
          setNewReleases(sortedReleases.slice(0, 20));
          setReleasesYearIndex(1); // Start from next year on load more
          setHasMoreReleases(true);
        }
        
        // Check if we should continue loading more
        if (targetYear - 1 >= 1900 && sortedReleases.length > 0) {
          setHasMoreReleases(true);
        } else {
          setHasMoreReleases(false);
        }
        
        if (hasNetworkError && sortedReleases.length === 0 && !isLoadMore) {
          setNetworkError("Network error: Unable to load some movies. Please check your internet connection.");
        }
      } catch (err) {
        console.error("Error fetching new releases:", err);
        if (err.name === "TypeError" || err.message.includes("fetch")) {
          setNetworkError("Network error: Unable to connect to the server. Please check your internet connection.");
        } else {
          setNetworkError(`An error occurred while loading movies: ${err.message || "Please try again later."}`);
        }
        if (!isLoadMore) {
          setNewReleases([]);
        }
      } finally {
        if (isLoadMore) {
          setLoadingMoreReleases(false);
        } else {
          setLoadingNewReleases(false);
        }
      }
    };

    fetchNewReleases(false);
  }, []);

  const loadMoreReleases = useCallback(() => {
    if (!loadingMoreReleases && hasMoreReleases && !query.trim()) {
      const fetchNewReleases = async () => {
        setLoadingMoreReleases(true);
        setNetworkError("");
        const today = new Date();
        const currentYear = today.getFullYear();
        
        try {
          // Continue from where we left off
          const targetYear = currentYear - releasesYearIndex;
          if (targetYear < 1900) {
            setHasMoreReleases(false);
            setLoadingMoreReleases(false);
            return;
          }
          
          // Fetch movies from the next year
          const data = await movieService.getMoviesByYear(targetYear);
          
          if (data.Response === "True" && data.Search) {
            const currentYearMovies = data.Search.filter(movie => {
              const movieYear = parseInt(movie.Year);
              return movieYear <= currentYear;
            });
            
            // Fetch details for a few movies
            const moviesToCheck = currentYearMovies.slice(0, 10);
            const moviesWithDetails = [];
            
            for (let i = 0; i < moviesToCheck.length; i += 5) {
              const batch = moviesToCheck.slice(i, i + 5);
              const batchPromises = batch.map(async (movie) => {
                try {
                  const details = await movieService.getMovieDetails(movie.imdbID);
                  if (details.Response === "True") {
                    return details;
                  }
                  return movie;
                } catch (err) {
                  return movie;
                }
              });
              
              const batchResults = await Promise.all(batchPromises);
              moviesWithDetails.push(...batchResults.filter(m => m !== null));
            }
            
            // Add remaining without details
            const checkedIds = new Set(moviesWithDetails.map(m => m.imdbID));
            const remainingMovies = currentYearMovies
              .slice(10)
              .filter(m => !checkedIds.has(m.imdbID));
            moviesWithDetails.push(...remainingMovies);
            
            // Remove duplicates
            const uniqueReleases = moviesWithDetails.filter((movie, index, self) =>
              index === self.findIndex((m) => m.imdbID === movie.imdbID)
            );
            
            // Sort by year (newest first)
            const sortedReleases = uniqueReleases.sort((a, b) => {
              const yearA = parseInt(a.Year) || 0;
              const yearB = parseInt(b.Year) || 0;
              return yearB - yearA;
            });
            
            // Add to existing releases
            const existingIds = new Set(allFetchedReleases.map(m => m.imdbID));
            const newMovies = sortedReleases.filter(m => !existingIds.has(m.imdbID));
            
            if (newMovies.length > 0) {
              setAllFetchedReleases(prev => [...prev, ...newMovies]);
              setNewReleases(prev => [...prev, ...newMovies]);
              setReleasesYearIndex(prev => prev + 1);
              
              // Check if we should continue
              if (targetYear - 1 >= 1900) {
                setHasMoreReleases(true);
              } else {
                setHasMoreReleases(false);
              }
            } else {
              // No new movies, try next year
              setReleasesYearIndex(prev => prev + 1);
              if (targetYear - 1 >= 1900) {
                setHasMoreReleases(true);
              } else {
                setHasMoreReleases(false);
              }
            }
          } else {
            // No results for this year, try next
            setReleasesYearIndex(prev => prev + 1);
            if (targetYear - 1 >= 1900) {
              setHasMoreReleases(true);
            } else {
              setHasMoreReleases(false);
            }
          }
        } catch (err) {
          console.error("Error loading more releases:", err);
          setReleasesYearIndex(prev => prev + 1);
          if (currentYear - releasesYearIndex - 1 >= 1900) {
            setHasMoreReleases(true);
          } else {
            setHasMoreReleases(false);
          }
        } finally {
          setLoadingMoreReleases(false);
        }
      };
      
      fetchNewReleases();
    }
  }, [loadingMoreReleases, hasMoreReleases, query, releasesYearIndex, allFetchedReleases]);

  const performSearch = useCallback(async (searchQuery, page = 1, isNewSearch = false) => {
    if (!searchQuery.trim()) {
      setError("Please enter a movie name to search.");
      return;
    }

    if (isNewSearch) {
      setLoading(true);
      setCurrentPage(1);
      setMovies([]);
    } else {
      setLoadingMore(true);
    }
    
    setError("");
    
    try {
      const data = await movieService.searchMovies(searchQuery, page);
      
      if (data.Response === "False") {
        if (isNewSearch) {
          setMovies([]);
          setError(data.Error || "No movies found. Please try a different search term.");
        }
        setHasMore(false);
      } else if (data.Search && data.Search.length > 0) {
        // Fetch ratings for each movie
        const moviesWithRatings = await Promise.allSettled(
          data.Search.map(async (movie) => {
            try {
              const details = await movieService.getMovieDetails(movie.imdbID);
              if (details.Response === "True") {
                return {
                  ...movie,
                  imdbRating: details.imdbRating,
                  Released: details.Released
                };
              }
              return movie;
            } catch (err) {
              return movie; // Return original if fetch fails
            }
          })
        );

        const successfulMovies = moviesWithRatings
          .filter(result => result.status === "fulfilled")
          .map(result => result.value);

        if (isNewSearch) {
          setMovies(successfulMovies);
        } else {
          setMovies(prev => [...prev, ...successfulMovies]);
        }
        
        setError("");
        setHasMore(data.Search.length === 10); // OMDB returns 10 per page
        setCurrentPage(page);
      } else {
        if (isNewSearch) {
          setMovies([]);
          setError("No movies found. Please try a different search term.");
        }
        setHasMore(false);
      }
    } catch (err) {
      if (isNewSearch) {
        setMovies([]);
      }
      if (err.name === "TypeError" || err.message.includes("fetch")) {
        setError("Network error: Unable to connect to the server. Please check your internet connection.");
        setNetworkError("Network error: Unable to connect to the server. Please check your internet connection.");
      } else {
        setError(`An error occurred: ${err.message || "Please try again later."}`);
      }
      setHasMore(false);
    } finally {
      if (isNewSearch) {
        setLoading(false);
      } else {
        setLoadingMore(false);
      }
    }
  }, []);

  const loadMoreMovies = useCallback(() => {
    if (!loadingMore && hasMore && query.trim()) {
      performSearch(query, currentPage + 1, false);
    }
  }, [loadingMore, hasMore, query, currentPage, performSearch]);

  // Auto-search as user types (debounced)
  useEffect(() => {
    // Clear movies immediately when query is deleted
    if (!query.trim()) {
      setMovies([]);
      setError("");
      setCurrentPage(1);
      setHasMore(false);
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
        searchTimeoutRef.current = null;
      }
      return;
    }

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search - wait 500ms after user stops typing
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(query, 1, true);
    }, 500);

    // Cleanup
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, performSearch]);

  // Infinite scroll handler for search results
  useEffect(() => {
    const handleScroll = () => {
      if (loadingMore || !hasMore || !query.trim()) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // Load more when user is 200px from bottom
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        loadMoreMovies();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMore, query, loadMoreMovies]);

  // Infinite scroll handler for new releases
  useEffect(() => {
    const handleScroll = () => {
      if (loadingMoreReleases || !hasMoreReleases || query.trim()) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // Load more when user is 200px from bottom
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        loadMoreReleases();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMoreReleases, hasMoreReleases, query, loadMoreReleases]);

  const searchMovies = () => {
    performSearch(query, 1, true);
  };

  const handleHomeClick = () => {
    setQuery("");
    setMovies([]);
    setError("");
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        <Header 
          onHomeClick={handleHomeClick}
          onFavoritesClick={onFavoritesClick}
          favoritesCount={favoritesCount}
        />

        <SearchBar 
          query={query}
          setQuery={setQuery}
          onSearch={searchMovies}
          loading={loading}
          theme={theme}
        />

        {/* Network Error Message */}
        {networkError && (
          <div className={`max-w-2xl mx-auto mb-6 ${theme === "light" ? "bg-yellow-100 border-yellow-400" : "bg-yellow-900/30 border-yellow-500"} border rounded-lg p-4`}>
            <div className="flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              <p className={`${theme === "light" ? "text-yellow-800" : "text-yellow-400"} text-center flex-1`}>{networkError}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className={`max-w-2xl mx-auto mb-6 ${theme === "light" ? "bg-red-100 border-red-400" : "bg-red-900/30 border-red-500"} border rounded-lg p-4`}>
            <p className="text-red-400 text-center">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center min-h-[300px]">
            <div className="text-center">
              <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"} mx-auto mb-4`}></div>
              <p className={textSecondaryClass}>Searching for movies...</p>
            </div>
          </div>
        )}

        {/* Search Results */}
        {!loading && movies.length > 0 && (
          <>
            <h2 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 px-2 sm:px-0 ${textClass}`}>Search Results</h2>
            <div className="mb-8">
              <MovieListVertical 
                movies={movies} 
                onMovieClick={onMovieClick}
                onFavoriteClick={handleFavoriteClick}
                isFavorite={isFavorite}
                theme={theme}
              />
              {/* Loading More Indicator */}
              {loadingMore && (
                <div className="flex justify-center py-4">
                  <div className={`animate-spin rounded-full h-8 w-8 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"}`}></div>
                </div>
              )}
            </div>
          </>
        )}

        {/* New Releases Section */}
        {!loading && movies.length === 0 && (
          <div className="mb-6 sm:mb-8">
            <h2 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 px-2 sm:px-0 ${textClass}`}>Recent Movies ({new Date().getFullYear()} - {new Date().getFullYear() - releasesYearIndex})</h2>
            {loadingNewReleases ? (
              <div className="flex justify-center py-8">
                <div className={`animate-spin rounded-full h-8 w-8 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"}`}></div>
              </div>
            ) : newReleases.length > 0 ? (
              <>
                <MovieListVertical 
                  movies={newReleases} 
                  onMovieClick={onMovieClick}
                  onFavoriteClick={handleFavoriteClick}
                  isFavorite={isFavorite}
                  theme={theme}
                />
                {/* Loading More Indicator */}
                {loadingMoreReleases && (
                  <div className="flex justify-center py-4">
                    <div className={`animate-spin rounded-full h-8 w-8 border-b-2 ${theme === "light" ? "border-gray-900" : "border-white"}`}></div>
                  </div>
                )}
              </>
            ) : (
              <p className={textSecondaryClass}>No new releases available.</p>
            )}
          </div>
        )}

        {/* Recent Movies Section */}
        {!loading && recentMovies.length > 0 && movies.length === 0 && (
          <div className="mb-6 sm:mb-8">
            <h2 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 px-2 sm:px-0 ${textClass}`}>Recent Movies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-6">
              {recentMovies.map((m) => (
                <MovieCard
                  key={m.imdbID}
                  movie={m}
                  onClick={() => onMovieClick(m.imdbID)}
                  onFavoriteClick={handleFavoriteClick}
                  isFavorite={isFavorite}
                  theme={theme}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && movies.length === 0 && !error && query && (
          <div className="text-center py-12">
            <p className={textSecondaryClass}>No results yet. Try searching for a movie!</p>
          </div>
        )}

        {/* Initial State */}
        {!loading && movies.length === 0 && !error && !query && recentMovies.length === 0 && newReleases.length === 0 && (
          <div className="text-center py-12">
            <p className={textSecondaryClass}>Start by searching for a movie above!</p>
          </div>
        )}
      </div>
    </div>
  );
};

