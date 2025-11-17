import { useState } from 'react';
import { Menu, X, Instagram, Mail } from 'lucide-react';
import logo from '../assets/logo.svg';

interface HeaderProps {
  scrollToSection: (id: string) => void;
}

function Header({ scrollToSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Aumentamos la altura general del header */}
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* LOGO */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection('inicio')}
          >
            {/* Ajustamos la altura del logo según el viewport */}
            <img
              src={logo}
              alt="Atypic Sessions Logo"
              className="h-14 md:h-40 w-auto object-contain"
            />
          </div>

          {/* LINKS DESKTOP */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')} 
              className="text-white hover:text-[#ff74cc] transition-colors duration-300"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('nosotros')} 
              className="text-white hover:text-[#d6f344] transition-colors duration-300"
            >
              Nosotros
            </button>
            <button 
              onClick={() => scrollToSection('eventos')} 
              className="text-white hover:text-[#2a22f0] transition-colors duration-300"
            >
              Eventos
            </button>
            <button 
              onClick={() => scrollToSection('servicios')} 
              className="text-white hover:text-[#ff74cc] transition-colors duration-300"
            >
              Servicios
            </button>
            <button 
              onClick={() => scrollToSection('contacto')} 
              className="text-white hover:text-[#d6f344] transition-colors duration-300"
            >
              Contacto
            </button>
          </div>

          {/* ICONOS REDES */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://instagram.com/atypicsessions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#ff74cc] transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:atypicsessions@gmail.com"
              className="text-white hover:text-[#d6f344] transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* BOTÓN MOBILE */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="md:hidden text-white hover:text-[#2a22f0] transition-colors duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MENÚ MOBILE */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-md border-t border-[#2a22f0]/30">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button 
              onClick={() => { scrollToSection('inicio'); setIsMenuOpen(false); }} 
              className="block w-full text-left py-2 text-white hover:text-[#ff74cc] transition-colors duration-300"
            >
              Inicio
            </button>
            <button 
              onClick={() => { scrollToSection('nosotros'); setIsMenuOpen(false); }} 
              className="block w-full text-left py-2 text-white hover:text-[#d6f344] transition-colors duration-300"
            >
              Nosotros
            </button>
            <button 
              onClick={() => { scrollToSection('eventos'); setIsMenuOpen(false); }} 
              className="block w-full text-left py-2 text-white hover:text-[#2a22f0] transition-colors duration-300"
            >
              Eventos
            </button>
            <button 
              onClick={() => { scrollToSection('servicios'); setIsMenuOpen(false); }} 
              className="block w-full text-left py-2 text-white hover:text-[#ff74cc] transition-colors duration-300"
            >
              Servicios
            </button>
            <button 
              onClick={() => { scrollToSection('contacto'); setIsMenuOpen(false); }} 
              className="block w-full text-left py-2 text-white hover:text-[#d6f344] transition-colors duration-300"
            >
              Contacto
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Header;