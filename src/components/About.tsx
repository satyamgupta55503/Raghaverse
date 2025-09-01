import React from 'react';
import { Brain, Cloud, Code, Globe, BookOpen, Atom, Languages } from 'lucide-react';

const About = () => {
  const subjects = [
    { name: 'Mathematics', icon: <Atom className="w-6 h-6" />, color: 'from-blue-400 to-cyan-400' },
    { name: 'Science & Space', icon: <Globe className="w-6 h-6" />, color: 'from-purple-400 to-pink-400' },
    { name: 'AI/ML', icon: <Brain className="w-6 h-6" />, color: 'from-green-400 to-blue-400' },
    { name: 'Cloud Computing', icon: <Cloud className="w-6 h-6" />, color: 'from-cyan-400 to-purple-400' },
    { name: 'Full-Stack Dev', icon: <Code className="w-6 h-6" />, color: 'from-orange-400 to-red-400' },
    { name: 'Languages', icon: <Languages className="w-6 h-6" />, color: 'from-yellow-400 to-orange-400' },
  ];

  const educationPath = [
    { year: '2020', event: 'Started Academic Journey', description: 'Foundation in core subjects' },
    { year: '2022', event: 'Leadership Role', description: 'Became Class Monitor' },
    { year: '2023', event: 'Tech Exploration', description: 'Discovered AI/ML & Cloud Computing' },
    { year: '2024', event: 'Full-Stack Mastery', description: 'Django, React, Python expertise' },
    { year: '2025', event: 'Future Vision', description: 'Leading next-gen innovations' },
  ];

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Passionate student leader bridging traditional academics with cutting-edge technology,
            creating solutions for tomorrow's world.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Personal Info */}
          <div className="space-y-8">
            {/* Personal Details Card */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-white/60 text-sm">Date of Birth</p>
                      <p className="text-white font-medium">December 2, 2013</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse delay-300"></div>
                    <div>
                      <p className="text-white/60 text-sm">Father</p>
                      <p className="text-white font-medium">Mr. Omprakash Gupta</p>
                      <p className="text-cyan-400/80 text-xs">Govt Teacher • Fertilizer & Soap Business</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full animate-pulse delay-500"></div>
                    <div>
                      <p className="text-white/60 text-sm">Mother</p>
                      <p className="text-white font-medium">Mrs. Pooja Gupta</p>
                      <p className="text-cyan-400/80 text-xs">Government Teacher</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse delay-700"></div>
                    <div>
                      <p className="text-white/60 text-sm">Sister</p>
                      <p className="text-white font-medium">Sanvi Gupta</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse delay-1000"></div>
                    <div>
                      <p className="text-white/60 text-sm">Family Business</p>
                      <p className="text-white font-medium">Railway SpiceJet</p>
                      <p className="text-cyan-400/80 text-xs">Aviation & Transportation</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Family Values */}
              <div className="mt-6 p-4 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-xl border border-cyan-400/20">
                <p className="text-white/80 text-sm italic text-center">
                  "Supported by a loving family that believes in education, innovation, and reaching for the stars"
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">Who I Am</h3>
              <p className="text-white/80 leading-relaxed mb-6">
                I'm <span className="text-cyan-400 font-semibold">Raghav Gupta</span>, born on December 2, 2013, a dynamic student leader who believes in 
                the power of technology to transform education and society. As a Class Monitor and School Speaker, 
                I've learned to inspire and lead while pursuing my passion for AI, cloud computing, and full-stack development.
                Coming from a supportive family with roots in the aviation industry, I'm driven to soar even higher in the tech world.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-cyan-400/20 rounded-full text-cyan-400 text-sm font-medium">Team Leader</span>
                <span className="px-4 py-2 bg-purple-400/20 rounded-full text-purple-400 text-sm font-medium">Speaker</span>
                <span className="px-4 py-2 bg-pink-400/20 rounded-full text-pink-400 text-sm font-medium">YouTuber</span>
                <span className="px-4 py-2 bg-yellow-400/20 rounded-full text-yellow-400 text-sm font-medium">Young Innovator</span>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-purple-400 mb-6">Educational Journey</h3>
              <div className="space-y-4">
                {educationPath.map((item, index) => (
                  <div key={index} className="relative pl-8">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
                    <div className="absolute left-2 top-4 w-0.5 h-full bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
                    <div className="text-cyan-400 font-semibold">{item.year}</div>
                    <div className="font-medium text-white">{item.event}</div>
                    <div className="text-white/60 text-sm">{item.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Areas of Expertise
              </span>
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 transform hover:scale-105"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${subject.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                  <div className="relative z-10">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${subject.color} mb-4`}>
                      {subject.icon}
                    </div>
                    <h4 className="font-semibold text-white mb-2">{subject.name}</h4>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div className={`h-2 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-1000 group-hover:w-full`} 
                           style={{ width: `${70 + Math.random() * 30}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;