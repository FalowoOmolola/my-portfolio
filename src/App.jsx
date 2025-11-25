import { useTheme } from "./Context/ThemeContext";
import Navbar from "./Components/NavBar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Project";
import Experience from "./Components/Experience";
import Contact from "./Components/Contact";

export default function App() {
  const { darkMode } = useTheme();

  return (
    <div className={darkMode ? "dark bg-(--dark-bg) text-(--accent)" : "bg-(--light-bg) text-(--primary-dark)"}>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 pt-28">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
