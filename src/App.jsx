import { useState, useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import ArchitectureOverview from './components/ArchitectureOverview';
import ValidationResults from './components/ValidationResults';
import LiveDemo from './components/LiveDemo';
import Instructions from './components/Instructions';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'problem', 'architecture', 'validation', 'demo', 'instructions'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#hero" className="nav-logo">
            <span className="logo-text">AEGIS</span>
            <span className="logo-version">3.0</span>
          </a>
          <div className="nav-links">
            <a href="#problem" className={activeSection === 'problem' ? 'active' : ''}>Challenge</a>
            <a href="#architecture" className={activeSection === 'architecture' ? 'active' : ''}>Architecture</a>
            <a href="#validation" className={activeSection === 'validation' ? 'active' : ''}>Results</a>
            <a href="#demo" className={activeSection === 'demo' ? 'active' : ''}>Live Demo</a>
            <a href="#instructions" className={activeSection === 'instructions' ? 'active' : ''}>Guide</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="problem">
          <ProblemStatement />
        </section>

        <section id="architecture">
          <ArchitectureOverview />
        </section>

        <section id="validation">
          <ValidationResults />
        </section>

        <section id="demo">
          <LiveDemo />
        </section>

        <section id="instructions">
          <Instructions />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
