

import { useTheme } from "../contexts/ThemeContext";
export const Header = ({ onHomeClick, onFavoritesClick, favoritesCount }) => {
  const { theme, toggleTheme } = useTheme();
  const logoClass = theme === "light" 
    ? "text-gray-900 hover:text-blue-600" 
    : "text-white hover:text-blue-400";
  const buttonClass = theme === "light"
    ? "text-gray-900 hover:text-red-600"
    : "text-white hover:text-red-400";
  const themeButtonClass = theme === "light"
    ? "text-gray-900 hover:text-yellow-500"
    : "text-white hover:text-yellow-400";
  return (
    <div className="flex justify-between items-center mb-4 sm:mb-6 px-2 sm:px-4 lg:px-0 gap-2 sm:gap-4">
      <button
        onClick={onHomeClick}
        className={`flex items-center gap-2 sm:gap-3 transition-colors ${logoClass}`}
      >
       
      
        <span className="text-xl sm:text-2xl md:text-3xl font-bold"> 🎬 CineSearch</span>
      </button>
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleTheme}
          className="text-xl sm:text-2xl md:text-3xl transition-colors"
          style={{ color: '#fbbf24' }}
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button
          onClick={onFavoritesClick}
          className="flex items-center gap-1 sm:gap-2 text-xl sm:text-2xl md:text-3xl transition-colors relative"
          style={{ color: '#ec4899' }}
          aria-label="Favorites"
          title="View favorites"
        >
          <span>❤️</span>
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
 
