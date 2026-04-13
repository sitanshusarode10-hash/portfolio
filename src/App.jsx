// App.jsx — Root component that assembles all sections
import Navbar       from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Hero      from "./sections/Hero";
import About     from "./sections/About";
import Skills    from "./sections/Skills";
import Projects  from "./sections/Projects";
import Resume    from "./sections/Resume";
import Contact   from "./sections/Contact";
import Footer    from "./sections/Footer";

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
