import { useState, useEffect } from "react";

const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      return storedTheme;
    } else {
      const prefersDarkMode = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      return prefersDarkMode ? "dark" : "light";
    }
  });

  useEffect(() => {
    const handleStorageChange = (event: any) => {
      if (event.key === "theme") {
        setTheme(event.newValue);
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleThemeToggle = () => {
    // Toggle between "dark" and "light" when the checkbox is clicked
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme); // Update the state to re-render the component and apply the theme class
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.className = theme === "dark" ? "dark" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  return { theme, handleThemeToggle }; // Return the handleThemeToggle function to be used in the component
};

export default useTheme;
