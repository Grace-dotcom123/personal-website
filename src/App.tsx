import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import {
  personalInfo,
  skillCategories,
  projects,
  experiences,
  testimonials,
} from "./data/portfolioData";

export default function App() {
  return (
    <div className="bg-surface text-on-surface selection:bg-secondary-container selection:text-on-secondary">
      <Navbar personalInfo={personalInfo} />
      <main className="overflow-hidden">
        <Hero personalInfo={personalInfo} />
        <About personalInfo={personalInfo} />
        <Skills skillCategories={skillCategories} />
        <Work projects={projects} />
        <Experience experiences={experiences} />
        <Testimonials testimonials={testimonials} />
        <Contact personalInfo={personalInfo} />
      </main>
      <Footer personalInfo={personalInfo} />
    </div>
  );
}