export const PlaceholderImage = ({ title, className = "", year, genre, rating }) => {
  // Extract initials from title
  const getInitials = (title) => {
    if (!title) return "MV";
    const words = title.split(" ").filter(word => word.length > 0);
    if (words.length === 0) return "MV";
    
    if (words.length === 1) {
      return words[0].substring(0, 2).toUpperCase();
    }
    
    return words
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const initials = getInitials(title);

  // Genre-based color mapping for more appropriate colors
  const getGenreColors = (genre) => {
    if (!genre) return null;
    
    const genreLower = genre.toLowerCase();
    const genreMap = {
      action: "from-red-700 to-orange-600",
      adventure: "from-orange-600 to-yellow-600",
      comedy: "from-yellow-500 to-green-500",
      drama: "from-blue-700 to-indigo-600",
      horror: "from-gray-800 to-red-900",
      thriller: "from-purple-800 to-gray-900",
      "sci-fi": "from-cyan-600 to-blue-700",
      scifi: "from-cyan-600 to-blue-700",
      science: "from-cyan-600 to-blue-700",
      fantasy: "from-purple-600 to-pink-600",
      romance: "from-pink-600 to-rose-600",
      crime: "from-gray-700 to-gray-900",
      mystery: "from-indigo-700 to-purple-800",
      animation: "from-green-500 to-teal-500",
      family: "from-blue-500 to-cyan-500",
      western: "from-amber-700 to-orange-800",
      war: "from-gray-600 to-red-800",
      history: "from-amber-800 to-brown-700",
      documentary: "from-teal-600 to-green-600",
      music: "from-pink-500 to-purple-500",
      sport: "from-green-600 to-emerald-600",
    };

    for (const [key, value] of Object.entries(genreMap)) {
      if (genreLower.includes(key)) {
        return value;
      }
    }
    return null;
  };

  // Fallback color gradients if no genre match
  const fallbackColors = [
    "from-blue-600 to-purple-600",
    "from-purple-600 to-pink-600",
    "from-pink-600 to-red-600",
    "from-red-600 to-orange-600",
    "from-orange-600 to-yellow-600",
    "from-yellow-600 to-green-600",
    "from-green-600 to-teal-600",
    "from-teal-600 to-cyan-600",
    "from-indigo-600 to-blue-600",
    "from-violet-600 to-purple-600",
  ];
  
  // Try to get genre-based color, otherwise use title-based color
  const genreColor = genre ? getGenreColors(genre) : null;
  const colorIndex = title ? title.charCodeAt(0) % fallbackColors.length : 0;
  const gradientClass = genreColor || fallbackColors[colorIndex];

  // Get genre icon/emoji
  const getGenreIcon = (genre) => {
    if (!genre) return "🎬";
    
    const genreLower = genre.toLowerCase();
    const iconMap = {
      action: "💥",
      adventure: "🗺️",
      comedy: "😂",
      drama: "🎭",
      horror: "👻",
      thriller: "🔪",
      "sci-fi": "🚀",
      scifi: "🚀",
      science: "🚀",
      fantasy: "✨",
      romance: "💕",
      crime: "🔫",
      mystery: "🔍",
      animation: "🎨",
      family: "👨‍👩‍👧‍👦",
      western: "🤠",
      war: "⚔️",
      history: "📜",
      documentary: "📹",
      music: "🎵",
      sport: "⚽",
    };

    for (const [key, value] of Object.entries(iconMap)) {
      if (genreLower.includes(key)) {
        return value;
      }
    }
    return "🎬";
  };

  const genreIcon = getGenreIcon(genre);

  // Format title for display (truncate if too long)
  const displayTitle = title ? (title.length > 30 ? title.substring(0, 27) + "..." : title) : "Movie";

  return (
    <div className={`bg-gradient-to-br ${gradientClass} flex items-center justify-center ${className} relative overflow-hidden`}>
      {/* Decorative film strip pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 right-0 h-2 bg-black/20"></div>
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/20"></div>
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-black/20"></div>
        <div className="absolute top-0 bottom-0 right-0 w-1 bg-black/20"></div>
      </div>

      {/* Main content */}
      <div className="text-center p-3 sm:p-4 md:p-6 relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Genre icon */}
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 sm:mb-3 drop-shadow-lg">
          {genreIcon}
        </div>
        
        {/* Initials badge */}
        <div className="bg-white/20 backdrop-blur-sm rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 mb-2 sm:mb-3 border border-white/30 shadow-lg">
          <div className="text-white font-bold text-xl sm:text-2xl md:text-3xl drop-shadow-lg">
            {initials}
          </div>
        </div>
        
        {/* Title */}
        <div className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg mb-1 sm:mb-2 drop-shadow-lg px-2 line-clamp-2">
          {displayTitle}
        </div>
        
        {/* Year and Rating */}
        {(year || rating) && (
          <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2 flex-wrap justify-center">
            {year && (
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 text-white text-xs sm:text-sm font-medium drop-shadow">
                📅 {year}
              </div>
            )}
            {rating && rating !== "N/A" && (
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 text-white text-xs sm:text-sm font-medium drop-shadow flex items-center gap-1">
                <span className="text-yellow-300">⭐</span>
                {rating}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255,255,255,0.1) 10px,
            rgba(255,255,255,0.1) 20px
          )`
        }}></div>
      </div>
    </div>
  );
};

