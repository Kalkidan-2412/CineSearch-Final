export const PlaceholderImage = ({ title, className = "" }) => {
  const initials = title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  // Generate a color based on the title for consistency
  const colors = [
    "from-blue-600 to-purple-600",
    "from-purple-600 to-pink-600",
    "from-pink-600 to-red-600",
    "from-red-600 to-orange-600",
    "from-orange-600 to-yellow-600",
    "from-yellow-600 to-green-600",
    "from-green-600 to-teal-600",
    "from-teal-600 to-cyan-600",
  ];
  
  const colorIndex = title.charCodeAt(0) % colors.length;
  const gradientClass = colors[colorIndex];

  return (
    <div className={`bg-gradient-to-br ${gradientClass} flex items-center justify-center ${className}`}>
      <div className="text-center p-4">
        <div className="text-4xl sm:text-6xl mb-2">🎬</div>
        <div className="text-white font-bold text-lg sm:text-xl drop-shadow-lg">{initials}</div>
        <div className="text-white/90 text-xs sm:text-sm mt-1 font-medium drop-shadow">{title.substring(0, 25)}</div>
      </div>
    </div>
  );
};

