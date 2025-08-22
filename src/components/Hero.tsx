import React, { useEffect, useState } from 'react';
import { MapPin, Mail, Phone, Download, ArrowDown, Zap, Terminal, Play } from 'lucide-react';
import GlitchText from './GlitchText';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "INITIALIZING NEURAL NETWORK...";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 flex items-center justify-center relative overflow-hidden">
      <ParticleBackground />
      
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          {/* Terminal Window */}
          <div className="bg-black/80 backdrop-blur-md border border-cyan-500/50 rounded-lg p-6 mb-8 max-w-2xl mx-auto shadow-2xl shadow-cyan-500/20">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-100"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-200"></div>
              <span className="text-cyan-400 font-mono text-sm ml-4">SRISHTI_TERMINAL_v2.0</span>
            </div>
            <div className="text-left font-mono text-green-400 text-sm">
              <div className="mb-2">
                <span className="text-cyan-400">$</span> {typedText}
                <span className="animate-pulse">|</span>
              </div>
              {currentIndex >= fullText.length && (
                <div className="space-y-1 animate-fadeIn">
                  <div><span className="text-cyan-400">{'>'}</span> STATUS: ONLINE</div>
                  <div><span className="text-cyan-400">{'>'}</span> LOCATION: UTTARAKHAND, INDIA</div>
                  <div><span className="text-cyan-400">{'>'}</span> ROLE: FULL_STACK_DEVELOPER || AI ML ENTHUSIAST </div>
                  <div><span className="text-cyan-400">{'>'}</span> LEVEL: RISING_STAR</div>
                </div>
              )}
            </div>
          </div>

          {/* Avatar */}
          <div className="relative w-40 h-40 mx-auto mb-8">
            <div className="w-full h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50 animate-pulse">
              <span className="text-black text-6xl font-bold"><img src="/sri.jpg" alt="Srishti Bhatt" className="w-full h-full rounded-full object-cover" /></span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
              <Zap className="w-4 h-4 text-black" />
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 font-mono">
            <GlitchText 
              text="SRISHTI BHATT"
              className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            />
          </h1>
          
          {/* Subtitle with Gaming Terms */}
          <div className="text-xl md:text-3xl text-cyan-400 mb-8 font-mono space-y-2">
            <div className="flex items-center justify-center space-x-4">
              <Terminal className="w-6 h-6 animate-pulse" />
              <span>CODE_WARRIOR</span>
              <span className="text-purple-400">|</span>
              <span>PROBLEM_SOLVER</span>
              <span className="text-pink-400">|</span>
              <span>TECH_INNOVATOR</span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-6 mb-12 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "XP LEVEL", value: "IN PROGRESS", icon: <Zap className="w-5 h-5" /> },
                { label: "PROJECTS", value: "4+", icon: <Terminal className="w-5 h-5" /> },
                { label: "LOCATION", value: "INDIA", icon: <MapPin className="w-5 h-5" /> },
                { label: "STATUS", value: "ACTIVE", icon: <Play className="w-5 h-5" /> }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center space-x-2 text-cyan-400 mb-2">
                    {stat.icon}
                    <span className="font-mono text-sm">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center items-center gap-6 mb-12 text-cyan-400 font-mono">
            <div className="flex items-center space-x-2 bg-black/40 px-4 py-2 rounded-full border border-cyan-500/30">
              <Phone size={18} className="text-green-400" />
              <span>+91 9548######</span>
            </div>
            <div className="flex items-center space-x-2 bg-black/40 px-4 py-2 rounded-full border border-cyan-500/30">
              <Mail size={18} className="text-blue-400" />
              <span>srishtibhatt100@gmail.com</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={scrollToAbout}
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-black rounded-lg font-bold font-mono hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <Play className="w-5 h-5 group-hover:animate-spin" />
              <span>START_GAME</span>
            </button>
            <a
              href="/Srishti_Bhatt_Resume_Google.pdf"
              download
              className="group px-8 py-4 border-2 border-cyan-500 text-cyan-400 rounded-lg font-bold font-mono hover:bg-cyan-500 hover:text-black transition-all duration-300 flex items-center space-x-2 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              <Download size={18} className="group-hover:animate-bounce" />
              <span>DOWNLOAD_RESUME.PDF</span>
            </a>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce text-cyan-400 hover:text-purple-400 transition-colors duration-300 group"
          >
            <ArrowDown size={32} className="group-hover:animate-pulse" />
            <div className="text-sm font-mono mt-2">SCROLL_TO_CONTINUE</div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;