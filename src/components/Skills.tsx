import React from 'react';
import { Code, Database, Palette, Brain, Wrench, Star, Zap, Shield, Trophy, Target } from 'lucide-react';
import GlitchText from './GlitchText';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      gradient: "from-cyan-400 to-blue-600",
      borderColor: "border-cyan-500/30",
      skills: [
        { name: "C", level: 90, mastery: "EXPERT", color: "from-cyan-400 to-blue-500" },
        { name: "C++", level: 85, mastery: "ADVANCED", color: "from-blue-400 to-purple-500" },
        { name: "Python", level: 80, mastery: "ADVANCED", color: "from-green-400 to-emerald-500" },
        { name: "JavaScript", level: 60, mastery: "LEARNING", color: "from-yellow-400 to-orange-500" }
      ]
    },
    {
      title: "Technologies & Tools",
      icon: <Wrench className="w-6 h-6" />,
      gradient: "from-green-400 to-emerald-600",
      borderColor: "border-green-500/30",
      skills: [
        { name: "HTML", level: 90, mastery: "EXPERT", color: "from-orange-400 to-red-500" },
        { name: "CSS", level: 85, mastery: "ADVANCED", color: "from-blue-400 to-cyan-500" },
        { name: "MySQL", level: 80, mastery: "ADVANCED", color: "from-purple-400 to-pink-500" },
        { name: "UI Design", level: 75, mastery: "INTERMEDIATE", color: "from-pink-400 to-purple-500" }
      ]
    },
    {
      title: "Machine Learning",
      icon: <Brain className="w-6 h-6" />,
      gradient: "from-purple-400 to-pink-600",
      borderColor: "border-purple-500/30",
      skills: [
        { name: "k-NN Algorithm", level: 70, mastery: "THEORY", color: "from-purple-400 to-indigo-500" },
        { name: "Decision Trees", level: 70, mastery: "CLASSIFICATION", color: "from-indigo-400 to-purple-500" },
        { name: "Entropy & Gini Index", level: 65, mastery: "INTERMEDIATE", color: "from-pink-400 to-red-500" },
        { name: "Information Gain", level: 65, mastery: "INTERMEDIATE", color: "from-red-400 to-orange-500" }
      ]
    },
    {
      title: "Data Structures",
      icon: <Database className="w-6 h-6" />,
      gradient: "from-red-400 to-orange-600",
      borderColor: "border-red-500/30",
      skills: [
        { name: "Arrays", level: 90, mastery: "EXPERT", color: "from-red-400 to-pink-500" },
        { name: "Structures", level: 85, mastery: "ADVANCED", color: "from-orange-400 to-red-500" },
        { name: "Sorting Algorithms", level: 80, mastery: "ADVANCED", color: "from-yellow-400 to-orange-500" },
        { name: "Searching Algorithms", level: 80, mastery: "ADVANCED", color: "from-green-400 to-yellow-500" }
      ]
    }
  ];

  const getMasteryIcon = (mastery: string) => {
    switch (mastery) {
      case 'EXPERT': return <Trophy className="w-4 h-4 text-yellow-400" />;
      case 'ADVANCED': return <Star className="w-4 h-4 text-purple-400" />;
      case 'INTERMEDIATE': return <Target className="w-4 h-4 text-blue-400" />;
      case 'LEARNING': return <Zap className="w-4 h-4 text-green-400 animate-pulse" />;
      default: return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const getMasteryColor = (mastery: string) => {
    switch (mastery) {
      case 'EXPERT': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'ADVANCED': return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
      case 'INTERMEDIATE': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case 'LEARNING': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-black via-gray-900 to-purple-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(0,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,0,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255,255,0,0.1) 0%, transparent 50%)
          `
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold font-mono mb-6">
            <GlitchText 
              text="SKILL_MATRIX"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </h2>
          <div className="max-w-3xl mx-auto bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-6">
            <p className="text-xl text-cyan-400 font-mono">
              <span className="text-green-400">[ABILITIES_OVERVIEW]</span> Here's my technical expertise and the technologies I've mastered in my journey.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="group relative">
              <div className={`bg-gradient-to-r ${category.gradient} p-1 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]`}>
                <div className="bg-black/95 rounded-lg overflow-hidden h-full">
                  {/* Category Header */}
                  <div className={`bg-gradient-to-r ${category.gradient} p-6 text-black`}>
                    <div className="flex items-center space-x-3">
                      <div className="text-black/80">
                        {category.icon}
                      </div>
                      <h3 className="text-xl font-bold font-mono">{category.title}</h3>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="p-6">
                    <div className="space-y-6">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="relative group/skill">
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center space-x-3">
                              <span className="font-bold text-white font-mono">{skill.name}</span>
                              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-mono font-bold border ${getMasteryColor(skill.mastery)}`}>
                                {getMasteryIcon(skill.mastery)}
                                <span>{skill.mastery}</span>
                              </div>
                            </div>
                            <span className="text-sm text-cyan-400 font-mono font-bold">{skill.level}%</span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="relative">
                            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden border border-gray-700">
                              <div 
                                className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                                style={{ width: `${skill.level}%` }}
                              >
                                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                              </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skill Highlights */}
        <div className="mt-16 bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8">
          <h3 className="text-3xl font-bold font-mono text-center text-cyan-400 mb-8 flex items-center justify-center">
            <Star className="w-8 h-8 text-yellow-400 mr-3 animate-pulse" />
            <GlitchText text="MASTERY_HIGHLIGHTS" />
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-cyan-900/50 to-blue-900/50 rounded-lg border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300">
              <Code className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
              <h4 className="font-bold text-white mb-2 font-mono">PROGRAMMING</h4>
              <p className="text-gray-300 text-sm font-mono">Strong foundation in C, C++, and Python with focus on problem-solving</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-green-900/50 to-emerald-900/50 rounded-lg border border-green-500/30 hover:border-green-400/50 transition-all duration-300">
              <Database className="w-16 h-16 text-green-400 mx-auto mb-4 animate-pulse" />
              <h4 className="font-bold text-white mb-2 font-mono">DATA_STRUCTURES</h4>
              <p className="text-gray-300 text-sm font-mono">Proficient in implementing and optimizing various data structures</p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300">
              <Brain className="w-16 h-16 text-purple-400 mx-auto mb-4 animate-pulse" />
              <h4 className="font-bold text-white mb-2 font-mono">MACHINE_LEARNING</h4>
              <p className="text-gray-300 text-sm font-mono">Understanding of ML algorithms and their theoretical foundations</p>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div className="mt-12 bg-gradient-to-r from-purple-900/50 to-cyan-900/50 rounded-xl p-8 border border-purple-500/30">
          <h3 className="text-2xl font-bold font-mono text-center text-purple-400 mb-6 flex items-center justify-center">
            <Zap className="w-6 h-6 mr-2 animate-pulse" />
            CURRENTLY_LEARNING
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Advanced JavaScript",
              "React.js",
              "Machine Learning Implementation",
              "Full Stack Development"
            ].map((skill, index) => (
              <span key={index} className="px-6 py-3 bg-black/60 text-cyan-400 rounded-full font-mono font-bold shadow-lg border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;