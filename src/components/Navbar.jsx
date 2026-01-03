export const Navbar = ({ onBack, theme }) => {
  const textClass = theme === "light" 
    ? "text-gray-700 hover:text-gray-900" 
    : "text-gray-300 hover:text-white";

  return (
    <button
      onClick={onBack}
      className={`mb-4 flex items-center gap-2 transition-colors ${textClass}`}
      aria-label="Back"
    >
      <span className="text-2xl">←</span>
      <span>Back</span>
    </button>
  );
};

