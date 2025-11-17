import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Header from './components/Header';
import { Instagram, Mail, Music } from 'lucide-react';

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-atypic-graphite text-atypic-smoke">
      <Header scrollToSection={scrollToSection} />

      <main>
        <Hero />
        <About />
        <Events />
        <Services />
        <WhyUs />
        <Contact />
      </main>

      <footer className="bg-atypic-graphite border-t border-atypic-metallic py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Music className="w-5 h-5 text-atypic-neon-pink" />
              <span className="font-bold">ATYPIC SESSIONS</span>
            </div>
            <p className="text-sm text-atypic-smoke/60">© 2025 Atypic Sessions. Todos los derechos reservados.</p>
            <div className="flex items-center space-x-4">
              <a href="https://instagram.com/atypicsessions" target="_blank" rel="noopener noreferrer" className="hover:text-atypic-neon-pink transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:atypicsessions@gmail.com" className="hover:text-atypic-neon-pink transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
