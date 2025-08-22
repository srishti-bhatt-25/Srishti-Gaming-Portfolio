import React from 'react';
import { Heart, Github, Linkedin, Code, Mail, Terminal, Zap } from 'lucide-react';
import GlitchText from './GlitchText';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-cyan-500/30 text-white py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px),
            linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center animate-pulse">
                  <span className="text-black font-bold text-lg font-mono">SB</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-lg blur-md opacity-50"></div>
              </div>
              <div className="text-2xl font-bold font-mono">
                <GlitchText text="SRISHTI.EXE" className="text-cyan-400" />
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed font-mono text-sm">
              <span className="text-green-400">[SYSTEM_INFO]</span> Computer Science Engineering student passionate about creating innovative solutions 
              and contributing to the tech community.
            </p>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-sm">
              <Terminal className="w-4 h-4" />
              <span>STATUS: ONLINE</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-mono text-purple-400 flex items-center">
              <Zap className="w-5 h-5 mr-2 animate-pulse" />
              QUICK_NAVIGATION
            </h3>
            <div className="space-y-2">
              {[
                { name: 'INIT', id: 'about' },
                { name: 'STATS', id: 'education' },
                { name: 'QUESTS', id: 'projects' },
                { name: 'SKILLS', id: 'skills' },
                { name: 'CONNECT', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    const element = document.getElementById(item.id);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200 font-mono text-sm hover:translate-x-2 transform transition-transform"
                >
                  <span className="text-cyan-500">{'>'}</span> {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-mono text-green-400 flex items-center">
              <Mail className="w-5 h-5 mr-2 animate-pulse" />
              COMMUNICATION_CHANNELS
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:srishtibhatt100@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors duration-200 font-mono text-sm group"
              >
                <Mail className="w-4 h-4 group-hover:animate-bounce" />
                <span>srishtibhatt100@gmail.com</span>
              </a>
              <div className="pt-2">
                <p className="text-gray-500 font-mono text-xs mb-3">SOCIAL_NETWORKS:</p>
                <div className="flex space-x-4">
                  {[
                    { 
                      icon: <Github className="w-5 h-5" />, 
                      url: "https://github.com/srishti-bhatt-25", 
                      color: "hover:text-green-400",
                      name: "GITHUB"
                    },
                    { 
                      icon: <Linkedin className="w-5 h-5" />, 
                      url: "https://www.linkedin.com/in/srishti-bhatt-60a3ba220", 
                      color: "hover:text-blue-400",
                      name: "LINKEDIN"
                    },
                    { 
                      icon: <Code className="w-5 h-5" />, 
                      url: "https://leetcode.com/u/srishti_bhatt/", 
                      color: "hover:text-yellow-400",
                      name: "LEETCODE"
                    }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 bg-gray-900 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 ${social.color} hover:border-current transition-all duration-300 transform hover:scale-110 hover:rotate-12 group`}
                      title={social.name}
                    >
                      <div className="group-hover:animate-pulse">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400 font-mono text-sm">
              <span>© {currentYear} SRISHTI_BHATT.EXE | MADE_WITH</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>AND_LOTS_OF_COFFEE</span>
              <span className="text-yellow-400">☕</span>
            </div>
            <div className="text-gray-400 font-mono text-xs">
              <span className="text-cyan-400">[TECH_STACK]</span> REACT + TYPESCRIPT + TAILWIND_CSS + CYBERPUNK_VIBES
            </div>
          </div>
          
          {/* Easter Egg */}
          <div className="text-center mt-4">
            <p className="text-gray-600 font-mono text-xs">
              <span className="text-green-400">{'>'}</span> KONAMI_CODE_ACTIVATED 
              <span className="text-purple-400 animate-pulse ml-2">◆◆◆</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;