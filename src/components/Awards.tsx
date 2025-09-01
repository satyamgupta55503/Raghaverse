import React from 'react';
import { Trophy, Mic, Music, Zap, BookOpen, Video, Users, Award } from 'lucide-react';

const Awards = () => {
  const achievements = [
    { 
      title: 'Running Competitions', 
      icon: <Zap className="w-8 h-8" />, 
      color: 'from-yellow-400 to-orange-500',
      description: 'Multiple victories in inter-school running events'
    },
    { 
      title: 'Dance Performer', 
      icon: <Music className="w-8 h-8" />, 
      color: 'from-pink-400 to-purple-500',
      description: 'Outstanding performances in cultural festivals'
    },
    { 
      title: 'Speech & Lecturer', 
      icon: <Mic className="w-8 h-8" />, 
      color: 'from-blue-400 to-cyan-500',
      description: 'Recognized speaker at school events and competitions'
    },
    { 
      title: 'Singing Talent', 
      icon: <Music className="w-8 h-8" />, 
      color: 'from-green-400 to-blue-500',
      description: 'Musical performances and vocal competitions'
    },
    { 
      title: 'Ramayan Storyteller', 
      icon: <BookOpen className="w-8 h-8" />, 
      color: 'from-orange-400 to-red-500',
      description: 'Epic storytelling and cultural preservation'
    },
    { 
      title: 'Story & Cartoons', 
      icon: <Award className="w-8 h-8" />, 
      color: 'from-purple-400 to-pink-500',
      description: 'Creative storytelling and cartoon creation'
    },
    { 
      title: 'YouTuber', 
      icon: <Video className="w-8 h-8" />, 
      color: 'from-red-400 to-pink-500',
      description: 'Content creation and digital media expertise'
    },
    { 
      title: 'Team Leader', 
      icon: <Users className="w-8 h-8" />, 
      color: 'from-cyan-400 to-blue-500',
      description: 'Leading teams and inspiring collaboration'
    },
  ];

  const leadershipRoles = [
    { title: 'Class Monitor', description: 'Leading classroom activities and student coordination' },
    { title: 'School Speaker', description: 'Representing school in various events and ceremonies' },
    { title: 'Team Leader', description: 'Guiding project teams and fostering innovation' },
  ];

  return (
    <section id="awards" className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-purple-400 bg-clip-text text-transparent">
              Awards & Achievements
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Recognition across academics, sports, arts, and leadership roles
          </p>
        </div>

        {/* Leadership Roles Highlight */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Leadership Positions
            </span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {leadershipRoles.map((role, index) => (
              <div key={index} className="group relative space-hover interactive-space">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 holographic">
                  <div className="text-center">
                    <div className="relative mx-auto mb-4 w-12 h-12">
                      <Trophy className="w-12 h-12 text-yellow-400 animate-pulse" />
                      <div className="absolute inset-0 w-12 h-12 border-2 border-yellow-400/30 rounded-full animate-spin-slow"></div>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{role.title}</h4>
                    <p className="text-white/70 text-sm">{role.description}</p>
                    {/* Space orbs for interaction */}
                    <div className="space-orb absolute -top-2 -right-2 w-4 h-4 bg-cyan-400/60 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 transform hover:scale-110 hover:rotate-1 space-hover holographic particle-burst"
            >
              {/* Glowing Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-all duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Animated Icon */}
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${achievement.color} mb-4 group-hover:animate-pulse`}>
                  {achievement.icon}
                </div>
                
                <h4 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {achievement.title}
                </h4>
                
                <p className="text-white/60 text-sm leading-relaxed">
                  {achievement.description}
                </p>
                
                {/* Achievement Badge */}
                <div className="mt-4 inline-flex items-center space-x-1 text-xs">
                  <div className={`w-2 h-2 bg-gradient-to-r ${achievement.color} rounded-full animate-pulse`}></div>
                  <span className="text-white/50">Achieved</span>
                </div>
              </div>

              {/* Particle Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-2 right-2 w-1 h-1 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400 rounded-full animate-ping delay-300"></div>
                <div className="absolute top-1/2 left-2 w-1 h-1 bg-pink-400 rounded-full animate-ping delay-700"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Awards Won' },
              { number: '5+', label: 'Leadership Roles' },
              { number: '100+', label: 'Events Participated' },
              { number: '50+', label: 'Speeches Given' },
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;