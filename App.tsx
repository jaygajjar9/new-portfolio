import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="text-white font-sans leading-normal tracking-tight" style={{ backgroundColor: '#0d1117' }}>
      <ParticleBackground />
      <div className="relative z-10">
        <main>
          <Hero />
          <About id="about" animationType="fade-up" />
          <Experience id="experience" animationType="fade-up" />
          <Projects id="projects" animationType="fade-up" />
          <Skills id="skills" animationType="fade-up" />
          <Certifications id="certifications" animationType="fade-up" />
          <Contact id="contact" animationType="fade-up" />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;