import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatIDo from "./components/WhatIDo";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhatIDo/>
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;