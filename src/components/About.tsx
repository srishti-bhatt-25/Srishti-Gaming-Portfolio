import React from 'react';
import { Award, Users, Lightbulb, MessageCircle, Globe, Heart, Shield, Zap, Star, Trophy, Search } from 'lucide-react';
import GlitchText from './GlitchText';

const About = () => {
  const achievements = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Google Girl Hackathon",
      description: "Advanced to coding round",
      rarity: "LEGENDARY",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "AlgoUniversity Tech Fellowship",
      description: "Qualified Stage-1 coding round (Sept 2024)",
      rarity: "EPIC",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "National Innovation Foundation",
      description: "Selected at State Level for innovative idea (Dec 2020)",
      rarity: "RARE",
      color: "from-blue-400 to-cyan-500"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "GirlScript Summer of Code",
      description: "Contributor at GSSoC 2025",
      rarity: "UNCOMMON",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "SheFi Web3 Scholar 2025",
      description: "Full scholarship of $800 to join the SheFi Web3 Scholar program.",
      rarity: "LEGENDARY",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Campus Ambassador at IIT Delhi 2025",
      description: "Worked under Entrepreneurship Development Cell of IIT Delhi and attended various workshops.",
      rarity: "RARE",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Mentee at Codess.Cafe",
      description: "Learning Web3 Development",
      rarity: "Opportunity",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Published Poetry",
      description: "Published my poetry book \"Out of Sight, but Never Forgotten\".",
      rarity: "LEGENDARY",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Instagram influencer with 18k followers",
      description: "poetry account dedicated to sharing original works.",
      rarity: "EPIC",
      color: "from-purple-400 to-pink-500"
    }
  ];

  const softSkills = [
    { icon: <Users className="w-5 h-5" />, skill: "Leadership & Public Speaking", level: 95 },
    { icon: <Users className="w-5 h-5" />, skill: "Team Collaboration", level: 90 },
    { icon: <Lightbulb className="w-5 h-5" />, skill: "Problem Solving", level: 88 }
  ];

  const hobbies = [
    { icon: <MessageCircle className="w-5 h-5" />, hobby: "Public Speaking (Debates, MUNs)", xp: "2500 XP" },
    { icon: <Heart className="w-5 h-5" />, hobby: "Collecting Unique Stones", xp: "1800 XP" },
    { icon: <Globe className="w-5 h-5" />, hobby: "Exploring Nature", xp: "2200 XP" }
  ];

  const languages = [
    { name: "English", proficiency: "PROFICIENT", color: "text-green-400" },
    { name: "Hindi", proficiency: "NATIVE", color: "text-green-400" },
    { name: "German", proficiency: "BEGINNER", color: "text-yellow-400" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-black to-purple-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(0,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(255,0,255,0.1) 0%, transparent 50%)
          `
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold font-mono mb-6">
            <GlitchText 
              text="PLAYER_PROFILE"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </h2>
          <div className="max-w-4xl mx-auto bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-8">
            <p className="text-xl text-cyan-400 leading-relaxed font-mono">
              <span className="text-green-400">[SYSTEM_INFO]</span> Passionate Computer Science Engineering student at Graphic Era Hill University. 
              Currently in <span className="text-purple-400">SEMESTER_5</span> with a strong foundation in programming and problem-solving. 
              Dedicated to building innovative solutions and contributing to the tech community.
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold font-mono text-center mb-8 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-yellow-400 mr-3 animate-pulse" />
            <GlitchText text="ACHIEVEMENTS_UNLOCKED" className="text-cyan-400" />
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="group relative">
                <div className={`bg-gradient-to-br ${achievement.color} p-1 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:rotate-1`}>
                  <div className="bg-black/90 p-6 rounded-lg h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-white">
                        {achievement.icon}
                      </div>
                      <span className={`px-2 py-1 text-xs font-bold font-mono rounded ${
                        achievement.rarity === 'LEGENDARY' ? 'bg-yellow-500 text-black' :
                        achievement.rarity === 'EPIC' ? 'bg-purple-500 text-white' :
                        achievement.rarity === 'RARE' ? 'bg-blue-500 text-white' :
                        'bg-green-500 text-black'
                      }`}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <h4 className="font-bold text-white mb-2 font-mono text-sm">{achievement.title}</h4>
                    <p className="text-gray-300 text-xs font-mono">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills and Interests Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Soft Skills */}
          <div className="bg-black/60 backdrop-blur-md border border-cyan-500/30 p-8 rounded-xl hover:border-cyan-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold font-mono text-cyan-400 mb-6 flex items-center">
              <Users className="w-6 h-6 mr-2 animate-pulse" />
              SOFT_SKILLS
            </h3>
            <div className="space-y-6">
              {softSkills.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-purple-400">{item.icon}</div>
                      <span className="text-white font-mono text-sm">{item.skill}</span>
                    </div>
                    <span className="text-cyan-400 font-mono text-sm">{item.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div className="bg-black/60 backdrop-blur-md border border-purple-500/30 p-8 rounded-xl hover:border-purple-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold font-mono text-purple-400 mb-6 flex items-center">
              <Heart className="w-6 h-6 mr-2 animate-pulse" />
              SIDE_QUESTS
            </h3>
            <div className="space-y-4">
              {hobbies.map((item, index) => (
                <div key={index} className="bg-purple-900/30 p-4 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="flex items-start space-x-3">
                    <div className="text-pink-400 mt-1">{item.icon}</div>
                    <div className="flex-1">
                      <span className="text-white font-mono text-sm block">{item.hobby}</span>
                      <span className="text-purple-400 font-mono text-xs">{item.xp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-black/60 backdrop-blur-md border border-green-500/30 p-8 rounded-xl hover:border-green-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold font-mono text-green-400 mb-6 flex items-center">
              <Globe className="w-6 h-6 mr-2 animate-pulse" />
              LANGUAGE_PACK
            </h3>
            <div className="space-y-4">
              {languages.map((language, index) => (
                <div key={index} className="flex items-center justify-between bg-green-900/20 p-3 rounded-lg border border-green-500/20">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white font-mono text-sm">{language.name}</span>
                  </div>
                  <span className={`${language.color} font-mono text-xs font-bold`}>
                    {language.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Certifications */}
        <div className="mt-12 bg-black/60 backdrop-blur-md border border-cyan-500/30 p-8 rounded-xl">
          <h3 className="text-2xl font-bold font-mono text-cyan-400 mb-6 text-center">
            <Award className="w-6 h-6 inline mr-2" />
            BONUS_ACHIEVEMENTS
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "B Certificate holder, National Service Scheme (NSS)",
              "Deputy Secretary General at DSBMUN",
              "Naukri Campus Young Turks - Stage-1 qualified",
              "UI/UX Design Course (Infosys Springboard)",
              "Cloud Computing Course (AWS): got this opportunity by the campus selection process",
              "Basic Fundamentals of Cloud Computing course from IIT Kharagpur(SWAYAM)",
              "Founder's launchpad cohort member for entrepreneurship and innovation",
              "Member of Center of excellence  in cyber security audit and compliance course by GEHU",
              "Currently working on research paper based on blockchain technology."
            ].map((cert, index) => (
              <div key={index} className="flex items-center space-x-3 bg-cyan-900/20 p-3 rounded-lg border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-cyan-100 font-mono text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;