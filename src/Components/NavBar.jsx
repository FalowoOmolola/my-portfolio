import { useState } from "react";
import { useTheme } from "../Context/ThemeContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/20 dark:bg-black/20 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

        <h1 className="text-xl font-extrabold tracking-wide">Omolola Falowo</h1>

        {/* Desktop */}
        <div className="hidden md:flex space-x-6 font-semibold">
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-(--accent) transition">{item}</a>
          ))}
          <button onClick={toggleTheme} className="px-3 py-1 border border-current rounded hover:opacity-70 transition">{darkMode ? "Light" : "Dark"}</button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-3xl" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center bg-(--accent) dark:bg-(--primary-dark) text-(--primary-dark) dark:text-(--accent) py-6 space-y-6 animate-fadeIn">
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="text-lg hover:opacity-70 transition">{item}</a>
          ))}
          <button onClick={toggleTheme} className="px-4 py-1 border border-current rounded hover:opacity-70 transition">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
}
