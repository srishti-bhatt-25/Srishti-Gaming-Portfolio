import React from 'react';
import { Github, ExternalLink, Shield, Phone, Search, Brain, Code, Database, Monitor, Zap, Star, Trophy } from 'lucide-react';
import GlitchText from './GlitchText';

const Projects = () => {
  const projects = [
    {
      title: "My Portfolio Website",
      description: "A personal portfolio website showcasing my projects and skills.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      features: [
        "Responsive design",
        "Smooth scrolling",
        "Secure user authentication",
        "Data management system"
      ],
      github: "###############",
      icon: <Shield className="w-8 h-8" />,
      gradient: "from-cyan-400 to-blue-600",
      status: "LEGENDARY",
      difficulty: "EXPERT",
      xp: "2500 XP"
    },
    {
      title: "Smart PhoneBook",
      description: "An efficient contact management system built in C with advanced data structures for optimal performance.",
      technologies: ["C", "Arrays", "Structures", "Sorting", "Searching"],
      features: [
        "Add/edit/delete/search contacts",
        "Menu-based user interface",
        "Efficient navigation system",
        "Optimized data structures"
      ],
      github: "https://github.com/srishti-bhatt-25/Smart-PhoneBook",
      icon: <Phone className="w-8 h-8" />,
      gradient: "from-green-400 to-emerald-600",
      status: "EPIC",
      difficulty: "INTERMEDIATE",
      xp: "1800 XP"
    },
    {
      title: "Currency Arbitrage System",
      description: "A system that identifies and exploits price differences in different currencies to find perfect arbitrage opportunities.",
      technologies: ["Python", "APIs", "Data Analysis", "C++"],
      features: [
        "Clean UI design",
        "Search functionality",
        "Responsive layout"
      ],
      github: "###############",
      icon: <Search className="w-8 h-8" />,
      gradient: "from-purple-400 to-pink-600",
      status: "RARE",
      difficulty: "BEGINNER",
      xp: "1200 XP"
    },
    {
      title: "Breast Cancer Prediction Model",
      description: "Machine learning model for breast cancer prediction using advanced algorithms and data analysis techniques.",
      technologies: ["Python", "Machine Learning", "Data Analysis", "Classification"],
      features: [
        "k-NN algorithm implementation",
        "Decision Trees (Classification, Regression)",
        "Entropy and Gini Index analysis",
        "Information Gain calculation"
      ],
      github: "#",
      icon: <Brain className="w-8 h-8" />,
      gradient: "from-red-400 to-orange-600",
      status: "IN_PROGRESS",
      difficulty: "EXPERT",
      xp: "3000 XP"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LEGENDARY': return 'bg-yellow-500 text-black';
      case 'EPIC': return 'bg-purple-500 text-white';
      case 'RARE': return 'bg-blue-500 text-white';
      case 'IN_PROGRESS': return 'bg-orange-500 text-black animate-pulse';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EXPERT': return 'text-red-400';
      case 'INTERMEDIATE': return 'text-yellow-400';
      case 'BEGINNER': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const getTechIcon = (tech: string) => {
    if (tech.toLowerCase().includes('python')) return <Code className="w-4 h-4" />;
    if (tech.toLowerCase().includes('mysql')) return <Database className="w-4 h-4" />;
    if (tech.toLowerCase().includes('html') || tech.toLowerCase().includes('css')) return <Monitor className="w-4 h-4" />;
    return <Zap className="w-4 h-4" />;
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-black to-cyan-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              rgba(0,255,255,0.1) 0px,
              rgba(0,255,255,0.1) 1px,
              transparent 1px,
              transparent 20px
            ),
            repeating-linear-gradient(
              -45deg,
              rgba(255,0,255,0.1) 0px,
              rgba(255,0,255,0.1) 1px,
              transparent 1px,
              transparent 20px
            )
          `
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold font-mono mb-6">
            <GlitchText 
              text="PROJECT_QUESTS"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </h2>
          <div className="max-w-3xl mx-auto bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-6">
            <p className="text-xl text-cyan-400 font-mono">
              <span className="text-green-400">[QUEST_LOG]</span> Here are the projects I've completed and currently working on, 
              showcasing my skills in various technologies and problem-solving approaches.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <div className={`bg-gradient-to-r ${project.gradient} p-1 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] hover:rotate-1`}>
                <div className="bg-black/95 rounded-lg overflow-hidden h-full">
                  {/* Project Header */}
                  <div className="p-6 border-b border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`text-white p-3 bg-gradient-to-r ${project.gradient} rounded-lg`}>
                        {project.icon}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                        <span className={`px-3 py-1 bg-black/60 rounded-full text-xs font-bold font-mono ${getDifficultyColor(project.difficulty)}`}>
                          {project.difficulty}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 font-mono">{project.title}</h3>
                    <p className="text-gray-300 text-sm font-mono leading-relaxed">{project.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-2 text-cyan-400 font-mono text-sm">
                        <Star className="w-4 h-4" />
                        <span>{project.xp}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-cyan-400 mb-3 font-mono flex items-center">
                        <Code className="w-4 h-4 mr-2" />
                        TECH_STACK
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="flex items-center space-x-1 px-3 py-1 bg-gray-800/60 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-mono font-medium hover:border-cyan-400/50 transition-all duration-300">
                            {getTechIcon(tech)}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-purple-400 mb-3 font-mono flex items-center">
                        <Trophy className="w-4 h-4 mr-2" />
                        FEATURES_UNLOCKED
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-2 text-sm text-gray-300 font-mono">
                            <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                      {project.github !== '#' ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 text-sm font-mono font-bold border border-gray-700 hover:border-cyan-400"
                        >
                          <Github className="w-4 h-4" />
                          <span>VIEW_CODE</span>
                        </a>
                      ) : (
                        <span className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 text-gray-500 rounded-lg text-sm font-mono font-bold cursor-not-allowed border border-gray-700">
                          <Github className="w-4 h-4" />
                          <span>COMING_SOON</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300">
            <h3 className="text-3xl font-bold font-mono text-cyan-400 mb-4">
              <GlitchText text="WANT_MORE_QUESTS?" />
            </h3>
            <p className="text-gray-300 mb-6 font-mono">Check out my GitHub profile for more projects and contributions to the open source community.</p>
            <a
              href="https://github.com/srishti-bhatt-25"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-black rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 font-mono font-bold"
            >
              <Github className="w-6 h-6" />
              <span>EXPLORE_GITHUB</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;