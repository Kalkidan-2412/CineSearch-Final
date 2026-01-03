export const Footer = ({ theme }) => {
  const textClass = theme === "light" ? "text-gray-600" : "text-gray-400";
  const bgClass = theme === "light" ? "bg-gray-100" : "bg-gray-900";

  return (
    <footer className={`${bgClass} mt-12 py-6 border-t ${theme === "light" ? "border-gray-300" : "border-gray-800"}`}>
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className={textClass}>
          © 2024 CineSearch. Powered by OMDB API.
        </p>
      </div>
    </footer>
  );
};

