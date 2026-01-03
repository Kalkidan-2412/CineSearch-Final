import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("cinesearch_theme");
    return saved || "dark";
  });

  // Initialize theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("cinesearch_theme");
    const initialTheme = saved || "dark";
    const html = document.documentElement;
    const body = document.body;
    
    if (initialTheme === "light") {
      html.classList.remove("dark-theme");
      html.classList.add("light-theme");
      body.className = "light-theme bg-white text-gray-900";
    } else {
      html.classList.remove("light-theme");
      html.classList.add("dark-theme");
      body.className = "dark-theme bg-[#0d0f14] text-white";
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cinesearch_theme", theme);
    const html = document.documentElement;
    const body = document.body;
    
    if (theme === "light") {
      html.classList.remove("dark-theme");
      html.classList.add("light-theme");
      body.className = "light-theme bg-white text-gray-900";
    } else {
      html.classList.remove("light-theme");
      html.classList.add("dark-theme");
      body.className = "dark-theme bg-[#0d0f14] text-white";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

