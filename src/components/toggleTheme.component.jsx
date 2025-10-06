import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load stored theme or default to light
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false); // Default light
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Sync theme with state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <>
      {/* Desktop Version */}
      <button
        onClick={() => setIsDarkMode((p) => !p)}
        className="hidden md:flex fixed top-5 right-5 z-[10000] p-2 rounded-full transition-colors duration-300 focus:outline-none bg-white/10 hover:bg-white/20"
        aria-label="Toggle theme (desktop)"
      >
        {isDarkMode ? (
          <Sun className="h-6 w-6 text-yellow-300" />
        ) : (
          <Moon className="h-6 w-6 text-blue-900" />
        )}
      </button>

      {/* Mobile Version */}
      <button
        onClick={() => setIsDarkMode((p) => !p)}
        className="flex md:hidden fixed top-6 right-3 z-[10000] p-3 rounded-full transition-colors duration-300 focus:outline-none bg-white/10 hover:bg-white/20"
        aria-label="Toggle theme (mobile)"
      >
        {isDarkMode ? (
          <Sun className="h-3 w-3 text-yellow-300" />
        ) : (
          <Moon className="h-3 w-3 text-blue-900" />
        )}
      </button>
    </>
  );
};
