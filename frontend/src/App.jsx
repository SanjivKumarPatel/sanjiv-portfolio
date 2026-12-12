import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Project from "./components/Project.jsx";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Project />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
