import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import useTheme from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />

        {/* Temporary placeholder, replaced by the Contact form in the next step */}
        <section
          id="contact"
          className="flex min-h-screen items-center justify-center"
        >
          <h2 className="text-3xl font-bold">Contact section</h2>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
