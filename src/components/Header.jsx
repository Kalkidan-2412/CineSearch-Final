import { useTheme } from "../contexts/ThemeContext";

export const Header = ({ onHomeClick, onFavoritesClick, favoritesCount }) => {
  const { theme, toggleTheme } = useTheme();
  const logoClass = theme === "light" 
    ? "text-gray-900 hover:text-blue-600" 
    : "text-white hover:text-blue-400";
  const buttonClass = theme === "light"
    ? "bg-red-600 hover:bg-red-700"
    : "bg-red-600 hover:bg-red-700";
  const themeButtonClass = theme === "light"
    ? "bg-gray-800 hover:bg-gray-900 text-white"
    : "bg-white hover:bg-gray-100 text-gray-900";

  return (
    <div className="flex justify-between items-center mb-4 sm:mb-6 px-2 sm:px-4 lg:px-0 gap-2 sm:gap-4">
      <button
        onClick={onHomeClick}
        className={`text-xl sm:text-2xl md:text-3xl font-bold transition-colors ${logoClass}`}
      >
        🎬 <span className="hidden xs:inline">CineSearch</span>
      </button>
      <div className="flex items-center gap-1 sm:gap-2">
        <button
          onClick={toggleTheme}
          className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-sm sm:text-base font-semibold transition-colors ${themeButtonClass}`}
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button
          onClick={onFavoritesClick}
          className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm md:text-base font-semibold transition-colors relative ${buttonClass}`}
        >
          <span className="text-sm sm:text-base">❤️</span>
          <span className="hidden sm:inline">Favorites</span>
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-yellow-400 text-black text-xs font-bold rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-[10px] sm:text-xs">
              {favoritesCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

