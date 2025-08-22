import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Code, Zap, Shield, Gamepad2, Instagram } from 'lucide-react';
import GlitchText from './GlitchText';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/90 backdrop-blur-md border-b border-cyan-500/30 shadow-lg shadow-cyan-500/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform rotate-45 animate-pulse">
                <Gamepad2 className="w-6 h-6 text-black transform -rotate-45" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-lg blur-md opacity-50 animate-pulse"></div>
            </div>
            <div className="text-2xl font-bold">
              <GlitchText 
                text="SRISHTI.EXE" 
                className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { name: 'INIT', id: 'about', icon: <Shield className="w-4 h-4" /> },
              { name: 'STATS', id: 'education', icon: <Zap className="w-4 h-4" /> },
              { name: 'QUESTS', id: 'projects', icon: <Code className="w-4 h-4" /> },
              { name: 'SKILLS', id: 'skills', icon: <Gamepad2 className="w-4 h-4" /> },
              { name: 'CONNECT', id: 'contact', icon: <Menu className="w-4 h-4" /> }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className="group flex items-center space-x-2 text-cyan-400 hover:text-pink-400 transition-all duration-300 font-mono font-bold text-sm tracking-wider relative"
              >
                <span className="group-hover:animate-spin transition-transform duration-300">
                  {item.icon}
                </span>
                <span className="relative">
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </span>
              </button>
            ))}
          </nav>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            {[
              { icon: <Github size={20} />, url: "https://github.com/srishti-bhatt-25", color: "hover:text-green-400" },
              { icon: <Linkedin size={20} />, url: "https://www.linkedin.com/in/srishti-bhatt-60a3ba220", color: "hover:text-blue-400" },
              { icon: <Code size={20} />, url: "https://leetcode.com/u/srishti_bhatt/", color: "hover:text-yellow-400" },
              { icon: <Instagram size={20} />, url: "https://www.instagram.com/sri._.krise/", color: "hover:text-pink-400" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-cyan-400 ${social.color} transition-all duration-300 transform hover:scale-125 hover:rotate-12`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-cyan-400 hover:text-pink-400 transition-colors duration-300 transform hover:scale-110"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-cyan-500/30 py-4 rounded-b-lg">
            <nav className="flex flex-col space-y-4">
              {[
                { name: 'INIT', id: 'about' },
                { name: 'STATS', id: 'education' },
                { name: 'QUESTS', id: 'projects' },
                { name: 'SKILLS', id: 'skills' },
                { name: 'CONNECT', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-cyan-400 hover:text-pink-400 transition-colors duration-300 font-mono font-bold px-4 py-2 hover:bg-cyan-500/10 rounded"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex items-center space-x-4 px-4 pt-4 border-t border-cyan-500/30">
                <a href="https://github.com/srishti-bhatt-25" target="_blank" rel="noopener noreferrer"
                   className="text-cyan-400 hover:text-green-400 transition-colors duration-300">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/srishti-bhatt-60a3ba220" target="_blank" rel="noopener noreferrer"
                   className="text-cyan-400 hover:text-blue-400 transition-colors duration-300">
                  <Linkedin size={20} />
                </a>
                <a href="https://leetcode.com/u/srishti_bhatt/" target="_blank" rel="noopener noreferrer"
                   className="text-cyan-400 hover:text-yellow-400 transition-colors duration-300">
                  <Code size={20} />
                </a>
                <a href="https://instagram.com/u/sri._.krise/" target="_blank" rel="noopener noreferrer"
                   className="text-cyan-400 hover:text-yellow-400 transition-colors duration-300">
                  <Instagram size={20} />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;