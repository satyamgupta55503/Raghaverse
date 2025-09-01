import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          {/* Orbiting Elements */}
          <div className="absolute animate-spin-slow">
            <div className="w-4 h-4 bg-cyan-400 rounded-full absolute -top-48 left-1/2 transform -translate-x-1/2"></div>
            <div className="w-3 h-3 bg-purple-400 rounded-full absolute top-48 -left-48"></div>
            <div className="w-5 h-5 bg-pink-400 rounded-full absolute -bottom-48 right-1/2 transform translate-x-1/2"></div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full absolute bottom-48 -right-48"></div>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Profile Image */}
        <div className="relative mb-8 mx-auto w-48 h-48">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse opacity-75"></div>
          <div className="absolute inset-0 border-4 border-cyan-400/30 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-2 border-2 border-purple-400/30 rounded-full animate-spin-reverse"></div>
          <img
            src="/raghav image.jpg"
            alt="Raghav Gupta - Future Tech Leader"
            className="relative z-10 w-44 h-44 rounded-full object-cover border-4 border-white/20 mx-auto mt-2 ml-2 hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              // Fallback to placeholder if image doesn't load
              (e.target as HTMLImageElement).src = "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg";
            }}
          />
          {/* Orbital elements */}
          <div className="absolute inset-0 animate-spin-slow">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300"></div>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-400 rounded-full animate-pulse delay-700"></div>
            <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-4 relative">
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
            RAGHAV
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            GUPTA
          </span>
          {/* Code Stream Animation */}
          <div className="absolute -top-4 -right-8 text-cyan-400/30 text-sm font-mono animate-bounce">
            &lt;/developer&gt;
          </div>
        </h1>

        {/* Taglines */}
        <div className="space-y-2 mb-8">
          <p className="text-xl md:text-2xl text-cyan-400 font-semibold animate-pulse delay-300">
            Class Monitor • School Speaker • Team Leader
          </p>
          <p className="text-lg text-white/80">
            Born December 2, 2013 • Future Tech Innovator • AI/ML Enthusiast
          </p>
          <p className="text-base text-white/60">
            Full-Stack Developer • Supported by Educator Parents & Aviation Legacy
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-cyan-400/25 transition-all duration-300 transform hover:scale-105">
            Explore My Universe
          </button>
          <button className="px-8 py-4 border-2 border-purple-400 rounded-full text-purple-400 font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300">
            View Projects
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;