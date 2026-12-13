import SpaceBackdrop from './components/common/SpaceBackdrop.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import JavaWorkspace from './components/sections/JavaWorkspace.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import Education from './components/sections/Education.jsx';
import Achievements from './components/sections/Achievements.jsx';
import Contact from './components/sections/Contact.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-canvas text-ink">
      <SpaceBackdrop />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <JavaWorkspace />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
