import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Code, Send, MessageCircle, Zap, Terminal, Instagram } from 'lucide-react';
import GlitchText from './GlitchText';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || 'Contact from Gaming Portfolio');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:srishtibhatt100@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "EMAIL_ADDRESS",
      value: "srishtibhatt100@gmail.com",
      link: "mailto:srishtibhatt100@gmail.com",
      gradient: "from-cyan-400 to-blue-600",
      borderColor: "border-cyan-500/30"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "PHONE_NUMBER",
      value: "+91 9548######",
      link: "tel:+919548#####",
      gradient: "from-green-400 to-emerald-600",
      borderColor: "border-green-500/30"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "LOCATION",
      value: "Uttarakhand, India",
      link: "#",
      gradient: "from-purple-400 to-pink-600",
      borderColor: "border-purple-500/30"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-6 h-6" />,
      name: "GITHUB",
      url: "https://github.com/srishti-bhatt-25",
      gradient: "from-gray-600 to-gray-800",
      hoverColor: "hover:from-cyan-500 hover:to-blue-600"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      name: "LINKEDIN",
      url: "https://www.linkedin.com/in/srishti-bhatt-60a3ba220",
      gradient: "from-blue-500 to-blue-700",
      hoverColor: "hover:from-cyan-400 hover:to-purple-500"
    },
    {
      icon: <Code className="w-6 h-6" />,
      name: "LEETCODE",
      url: "https://leetcode.com/u/srishti_bhatt/",
      gradient: "from-orange-500 to-red-600",
      hoverColor: "hover:from-yellow-400 hover:to-orange-500"
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      name: "INSTAGRAM",
      url: "https://www.instagram.com/sri._.krise/",
      gradient: "from-pink-500 to-red-600",
      hoverColor: "hover:from-yellow-400 hover:to-orange-500"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-black via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            conic-gradient(from 0deg at 50% 50%, rgba(0,255,255,0.1) 0deg, transparent 60deg, transparent 300deg, rgba(255,0,255,0.1) 360deg)
          `
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold font-mono mb-6">
            <GlitchText 
              text="CONNECT_PROTOCOL"
              className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            />
          </h2>
          <div className="max-w-3xl mx-auto bg-black/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-6">
            <p className="text-xl text-cyan-400 font-mono">
              <span className="text-green-400">[COMMUNICATION_CHANNEL_OPEN]</span> Ready to collaborate, discuss opportunities, or just chat about technology!
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8">
              <h3 className="text-2xl font-bold font-mono text-cyan-400 mb-6 flex items-center">
                <Terminal className="w-6 h-6 mr-2 animate-pulse" />
                <GlitchText text="CONTACT_INFO" />
              </h3>
              <div className="space-y-1 font-mono text-green-400 text-sm mb-6">
                <div><span className="text-cyan-400">{'>'}</span> STATUS: ONLINE</div>
                <div><span className="text-cyan-400">{'>'}</span> RESPONSE_TIME: &lt; 24H</div>
                <div><span className="text-cyan-400">{'>'}</span> AVAILABILITY: ALWAYS</div>
              </div>
              <p className="text-gray-300 leading-relaxed font-mono">
                Whether you have a project in mind, want to collaborate, or just want to say hello, 
                I'd love to hear from you. Feel free to reach out through any of the channels below.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className={`block group ${info.link === '#' ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className={`bg-gradient-to-r ${info.gradient} p-1 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]`}>
                    <div className="bg-black/95 p-6 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${info.gradient} rounded-lg flex items-center justify-center text-black`}>
                          {info.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-white font-mono text-sm">{info.title}</h4>
                          <p className="text-gray-300 font-mono text-sm">{info.value}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="bg-black/80 backdrop-blur-md border border-purple-500/30 rounded-xl p-8">
              <h4 className="text-lg font-bold font-mono text-purple-400 mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-2 animate-pulse" />
                SOCIAL_NETWORKS
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-14 h-14 bg-gradient-to-r ${social.gradient} ${social.hoverColor} rounded-lg flex items-center justify-center text-white hover:shadow-2xl transform hover:scale-110 hover:rotate-12 transition-all duration-300 group`}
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

          {/* Contact Form */}
          <div className="bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300">
            <h3 className="text-2xl font-bold font-mono text-cyan-400 mb-6 flex items-center">
              <MessageCircle className="w-6 h-6 mr-2 animate-pulse" />
              SEND_MESSAGE
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold font-mono text-cyan-400 mb-2">
                    USERNAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900/80 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 text-white font-mono placeholder-gray-500"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold font-mono text-cyan-400 mb-2">
                    EMAIL_ADDRESS
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900/80 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 text-white font-mono placeholder-gray-500"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-bold font-mono text-cyan-400 mb-2">
                  MESSAGE_SUBJECT
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900/80 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 text-white font-mono placeholder-gray-500"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-bold font-mono text-cyan-400 mb-2">
                  MESSAGE_CONTENT
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-900/80 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 resize-none text-white font-mono placeholder-gray-500"
                  placeholder="Tell me about your project or just say hello!"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-black rounded-lg font-bold font-mono hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <Send className="w-5 h-5 group-hover:animate-pulse" />
                <span>TRANSMIT_MESSAGE</span>
              </button>
            </form>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-black/80 backdrop-blur-md border border-purple-500/30 rounded-xl p-8 hover:border-purple-400/50 transition-all duration-300">
            <h3 className="text-3xl font-bold font-mono text-purple-400 mb-4">
              <GlitchText text="READY_TO_COLLABORATE?" />
            </h3>
            <p className="text-gray-300 mb-6 font-mono">
              I'm currently open to new opportunities and exciting projects. Let's create something amazing together!
            </p>
            <a
              href="mailto:srishtibhatt100@gmail.com"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-black rounded-lg font-bold font-mono hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 group"
            >
              <Mail className="w-6 h-6 group-hover:animate-bounce" />
              <span>INITIATE_CONVERSATION</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;