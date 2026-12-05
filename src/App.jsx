import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";
import useTheme from "./hooks/useTheme";

// Temporary placeholders, each one gets replaced by a real component in later steps
const PLACEHOLDER_SECTIONS = ["skills", "projects", "contact"];

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />

        {PLACEHOLDER_SECTIONS.map((id) => (
          <section
            key={id}
            id={id}
            className="flex min-h-screen items-center justify-center"
          >
            <h2 className="text-3xl font-bold capitalize">{id} section</h2>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}

export default App;
