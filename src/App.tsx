import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Awards from './components/Awards';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';
import SpaceBackground from './components/SpaceBackground';
import SpaceCursor from './components/SpaceCursor';
import SEOHead from './components/SEOHead';
import { Moon, Sun } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for animations
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <div className="text-cyan-400 text-xl font-bold animate-pulse">Loading Future...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${darkMode ? 'dark' : ''} transition-all duration-500`}>
      <SEOHead />
      <SpaceCursor />
      <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 dark:from-black dark:via-purple-950 dark:to-blue-950 text-white overflow-x-hidden">
        <SpaceBackground />
        <ParticleBackground />
        
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group"
        >
          <div className="relative w-6 h-6">
            <Sun className={`absolute inset-0 transform transition-all duration-500 ${darkMode ? 'rotate-90 scale-0' : 'rotate-0 scale-100'} text-yellow-400`} />
            <Moon className={`absolute inset-0 transform transition-all duration-500 ${darkMode ? 'rotate-0 scale-100' : '-rotate-90 scale-0'} text-blue-400`} />
          </div>
        </button>

        <Header />
        <Hero />
        <About />
        <Awards />
        <Skills />
        <Contact />

        {/* Floating Tech Orbs */}
        <div className="fixed top-1/4 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="fixed top-1/2 right-20 w-6 h-6 bg-purple-400 rounded-full animate-bounce opacity-40"></div>
        <div className="fixed bottom-1/4 left-1/4 w-3 h-3 bg-pink-400 rounded-full animate-ping opacity-50"></div>
      </div>
    </div>
  );
}

export default App;