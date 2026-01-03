import { MovieCard } from "./MovieCard";

export const MovieList = ({ movies, onMovieClick, theme = "dark" }) => {
  if (movies.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {movies.map((m) => (
        <MovieCard
          key={m.imdbID}
          movie={m}
          onClick={() => onMovieClick(m.imdbID)}
          theme={theme}
        />
      ))}
    </div>
  );
};

