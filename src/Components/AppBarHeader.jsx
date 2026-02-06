import React, { useState, useEffect } from "react";
import "./App.css";
function App() {
  // Load theme from localStorage or default to dark
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark-theme";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "dark-theme" ? "light-theme" : "dark-theme"
    );
  };

  return (
    <div className="app-container">
      {/* Theme toggle button */}
      <button className="theme-toggle-btn" onClick={toggleTheme}>
        {theme === "dark-theme" ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Main content */}
      <div className="content">
        <h1>Dashboard</h1>
        {/* Other components go here */}
      </div>
    </div>
  );
}

export default App;
