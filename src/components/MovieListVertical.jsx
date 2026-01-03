import { MovieListItem } from "./MovieListItem";

export const MovieListVertical = ({ 
  movies, 
  onMovieClick, 
  onFavoriteClick, 
  isFavorite, 
  theme = "dark" 
}) => {
  if (movies.length === 0) return null;

  return (
    <div className="space-y-2 sm:space-y-3">
      {movies.map((m) => (
        <MovieListItem
          key={m.imdbID}
          movie={m}
          onClick={() => onMovieClick(m.imdbID)}
          onFavoriteClick={onFavoriteClick}
          isFavorite={isFavorite ? isFavorite(m.imdbID) : false}
          theme={theme}
        />
      ))}
    </div>
  );
};

