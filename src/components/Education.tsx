import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, Zap, Star, Trophy } from 'lucide-react';
import GlitchText from './GlitchText';

const Education = () => {
  const educationData = [
    {
      institution: "Graphic Era Hill University",
      location: "Dehradun, Uttarakhand",
      degree: "Bachelor of Technology in Computer Science Engineering",
      duration: "July 2023 - July 2027",
      grade: "UNDER CONSTRUCTION",
      status: "Current Semester: Fifth",
      type: "university",
      level: "CURRENT_QUEST",
      xp: "TOP PERFORMER XP"
    },
    {
      institution: "D.S.B. International Public School",
      location: "Rishikesh, Uttarakhand",
      degree: "12th Grade(SCIENCE)",
      duration: "2022 - 2023",
      grade: "75.33%",
      type: "school",
      level: "COMPLETED",
      xp: "7533 XP"
    },
    {
      institution: "D.S.B. International Public School",
      location: "Rishikesh, Uttarakhand",
      degree: "10th Grade",
      duration: "2020 - 2021",
      grade: "96.17%",
      type: "school",
      level: "MASTERED",
      xp: "9617 XP"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'CURRENT_QUEST': return 'from-cyan-400 to-blue-500';
      case 'MASTERED': return 'from-yellow-400 to-orange-500';
      case 'COMPLETED': return 'from-green-400 to-emerald-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'CURRENT_QUEST': return <Zap className="w-5 h-5" />;
      case 'MASTERED': return <Trophy className="w-5 h-5" />;
      case 'COMPLETED': return <Star className="w-5 h-5" />;
      default: return <Award className="w-5 h-5" />;
    }
  };

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-black via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(0,255,255,0.1) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(255,0,255,0.1) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(0,255,255,0.1) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(255,0,255,0.1) 75%)
          `,
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 0 15px, 15px -15px, -15px 0px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold font-mono mb-6">
            <GlitchText 
              text="EDUCATION_TREE"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </h2>
          <div className="max-w-3xl mx-auto bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-6">
            <p className="text-xl text-cyan-400 font-mono">
              <span className="text-green-400">[ACADEMIC_PROGRESS]</span> My educational journey focused on building a strong foundation in computer science and technology.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <div key={index} className="relative group">
              {/* Connection Line */}
              {index < educationData.length - 1 && (
                <div className="absolute left-8 top-32 w-1 h-24 bg-gradient-to-b from-cyan-400 to-purple-500 hidden md:block opacity-50"></div>
              )}
              
              <div className="bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-[1.02] overflow-hidden group-hover:shadow-2xl group-hover:shadow-cyan-500/20">
                {/* Header Bar */}
                <div className={`bg-gradient-to-r ${getLevelColor(edu.level)} p-1`}>
                  <div className="bg-black/90 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 bg-gradient-to-r ${getLevelColor(edu.level)} rounded-lg flex items-center justify-center`}>
                          {getLevelIcon(edu.level)}
                        </div>
                        <div>
                          <span className="text-white font-mono font-bold text-sm">{edu.level}</span>
                          <div className="text-cyan-400 font-mono text-xs">{edu.xp}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-gray-400 text-sm font-mono">
                          <Calendar className="w-4 h-4 mr-2" />
                          {edu.duration}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-white mb-2 font-mono">{edu.institution}</h3>
                      <p className="text-lg text-cyan-400 font-semibold mb-3 font-mono">{edu.degree}</p>
                      <div className="flex items-center text-gray-400 mb-4 font-mono">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                    
                    <div className="lg:text-right">
                      <div className="flex items-center text-green-400 font-bold font-mono text-lg lg:justify-end mb-2">
                        <Award className="w-5 h-5 mr-2" />
                        <span>{edu.grade}</span>
                      </div>
                      {edu.status && (
                        <div className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-mono font-bold">
                          {edu.status}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Dashboard */}
        <div className="mt-16 bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8">
          <h3 className="text-3xl font-bold font-mono text-center text-cyan-400 mb-8">
            <GraduationCap className="w-8 h-8 inline mr-3" />
            ACADEMIC_STATS
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-purple-900/50 to-cyan-900/50 rounded-lg border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300">
              <div className="text-4xl font-bold text-purple-400 mb-2 font-mono">UNDER CONSTRUCTION</div>
              <div className="text-gray-300 font-mono">CURRENT_SGPA</div>
              <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                <div className="w-3/4 h-full bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"></div>
              </div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-900/50 to-orange-900/50 rounded-lg border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300">
              <div className="text-4xl font-bold text-yellow-400 mb-2 font-mono">96.17%</div>
              <div className="text-gray-300 font-mono">BEST_SCORE</div>
              <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                <div className="w-full h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
              </div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-900/50 to-emerald-900/50 rounded-lg border border-green-500/30 hover:border-green-400/50 transition-all duration-300">
              <div className="text-4xl font-bold text-green-400 mb-2 font-mono">5th</div>
              <div className="text-gray-300 font-mono">CURRENT_LEVEL</div>
              <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                <div className="w-1/2 h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;