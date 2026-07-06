import Background from "../components/Background/Background";
import Navbar from "../components/Navbar/Navbar";

import Hero from "../components/Hero/Hero";
import About from "../components/about/About";
import Skills from "../components/skills/Skills";
import Projects from "../components/projects/Projects";
import Experience from "../components/experience/Experience";
import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";



const Home = () => {
  return (
    <main className="relative overflow-x-hidden bg-[#050816] text-white">
      {/* Animated Background */}
      <Background />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About */}
      <About />

      {/* Skills */}
      <Skills />

      {/* Projects */}
      <Projects />

      {/* Experience */}
      <Experience />

      {/* Contact */}
      <Contact />

      {/* Footer */}
       <Footer /> 
    </main>
  );
};

export default Home;