import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import Preferences from "./pages/Preferences";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      <Navbar />
      <div className="fixed top-4 right-4 z-50">
        <button
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-800 px-4 py-2 rounded shadow"
          onClick={() => setDarkMode((d) => !d)}
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/preferences" element={<Preferences />} />
      </Routes>
    </Router>
  );
}

export default App;
