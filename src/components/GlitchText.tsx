import React, { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = '' }) => {
  const [glitchText, setGlitchText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const startGlitch = () => {
      setIsGlitching(true);
      let iterations = 0;
      
      const interval = setInterval(() => {
        setGlitchText(prev => 
          prev.split('').map((char, index) => {
            if (Math.random() < 0.3 && iterations < 10) {
              return glitchChars[Math.floor(Math.random() * glitchChars.length)];
            }
            return text[index] || char;
          }).join('')
        );
        
        iterations++;
        
        if (iterations >= 15) {
          clearInterval(interval);
          setGlitchText(text);
          setIsGlitching(false);
        }
      }, 50);
    };

    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.1) {
        startGlitch();
      }
    }, 2000);

    return () => clearInterval(glitchInterval);
  }, [text]);

  return (
    <span 
      className={`${className} ${isGlitching ? 'animate-pulse' : ''}`}
      style={{
        textShadow: isGlitching 
          ? '2px 0 #ff00ff, -2px 0 #00ffff, 0 2px #ffff00' 
          : '0 0 10px currentColor'
      }}
    >
      {glitchText}
    </span>
  );
};

export default GlitchText;