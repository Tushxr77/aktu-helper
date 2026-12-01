
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md border-b dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Theme Toggle - Left Side */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark and light mode"
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-yellow-300 hover:scale-105 transition"
        >
          {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
        </button>

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            A
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              AKTU <span className="text-blue-600">Helper</span>
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-300">
              By Tushar Sharma
            </p>
          </div>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-800 dark:text-gray-100">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-blue-600"}>
            Home
          </NavLink>

          <NavLink to="/papers" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-blue-600"}>
            Papers
          </NavLink>

          <NavLink to="/upload" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-blue-600"}>
            Upload
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => isActive ? "text-blue-600" : "hover:text-blue-600"}>
            About
          </NavLink>

          <NavLink
            to="/papers"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
          >
            Explore Papers
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-gray-800 dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
          <NavLink to="/" onClick={closeMenu} className="block px-6 py-4 hover:bg-gray-100 dark:hover:bg-gray-700">
            Home
          </NavLink>

          <NavLink to="/papers" onClick={closeMenu} className="block px-6 py-4 hover:bg-gray-100 dark:hover:bg-gray-700">
            Papers
          </NavLink>

          <NavLink to="/upload" onClick={closeMenu} className="block px-6 py-4 hover:bg-gray-100 dark:hover:bg-gray-700">
            Upload
          </NavLink>

          <NavLink to="/about" onClick={closeMenu} className="block px-6 py-4 hover:bg-gray-100 dark:hover:bg-gray-700">
            About
          </NavLink>

          <div className="p-6">
            <NavLink
              to="/papers"
              onClick={closeMenu}
              className="block bg-blue-600 text-white text-center py-3 rounded-xl"
            >
              Explore Papers
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
