import { createContext, useContext, useState } from "react";

// Shared theme context
const ThemeContext = createContext(null);

// Provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  }

  const value = {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Theme button component
function ThemeToggler() {
  const themeData = useContext(ThemeContext);

  if (!themeData) {
    return <p>ThemeProvider is missing.</p>;
  }

  const { theme, toggleTheme, isDark } = themeData;

  return (
    <section
      className={`rounded-xl p-8 shadow-xl transition duration-300 ${
        isDark
          ? "bg-[#25262b] text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-2xl font-bold">Theme Toggler</h2>

      <p className="mt-2">
        Current theme: <strong>{theme}</strong>
      </p>

      <button
        type="button"
        onClick={toggleTheme}
        className={`mt-6 flex h-16 w-16 cursor-pointer items-center justify-center rounded-md border-2 text-4xl transition duration-300 ${
          isDark
            ? "border-gray-500 bg-[#2d2e33] text-white"
            : "border-gray-400 bg-gray-100 text-gray-900"
        }`}
      >
        {isDark ? "☀" : "☾"}
      </button>
    </section>
  );
}

export default ThemeToggler;