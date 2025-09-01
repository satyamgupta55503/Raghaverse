import React, { useEffect, useRef } from 'react';

const SpaceBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating stars
    const createStar = () => {
      const star = document.createElement('div');
      star.className = 'absolute animate-pulse';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.width = Math.random() * 4 + 1 + 'px';
      star.style.height = star.style.width;
      star.style.backgroundColor = ['#00bcd4', '#9c27b0', '#e91e63', '#ffd700'][Math.floor(Math.random() * 4)];
      star.style.borderRadius = '50%';
      star.style.boxShadow = `0 0 ${Math.random() * 20 + 10}px currentColor`;
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = Math.random() * 2 + 2 + 's';
      
      container.appendChild(star);

      // Remove star after animation
      setTimeout(() => {
        if (container.contains(star)) {
          container.removeChild(star);
        }
      }, 8000);
    };

    // Create shooting stars
    const createShootingStar = () => {
      const shootingStar = document.createElement('div');
      shootingStar.className = 'absolute';
      shootingStar.style.left = '-100px';
      shootingStar.style.top = Math.random() * 50 + '%';
      shootingStar.style.width = '2px';
      shootingStar.style.height = '2px';
      shootingStar.style.backgroundColor = '#ffffff';
      shootingStar.style.boxShadow = '0 0 20px #00bcd4, 0 0 40px #00bcd4';
      shootingStar.style.borderRadius = '50%';
      
      // Animate across screen
      shootingStar.style.animation = 'shootingStar 3s linear forwards';
      
      container.appendChild(shootingStar);

      setTimeout(() => {
        if (container.contains(shootingStar)) {
          container.removeChild(shootingStar);
        }
      }, 3000);
    };

    // Create nebula clouds
    const createNebula = () => {
      const nebula = document.createElement('div');
      nebula.className = 'absolute rounded-full opacity-20 animate-pulse';
      nebula.style.left = Math.random() * 100 + '%';
      nebula.style.top = Math.random() * 100 + '%';
      nebula.style.width = Math.random() * 200 + 100 + 'px';
      nebula.style.height = nebula.style.width;
      nebula.style.background = `radial-gradient(circle, ${['#00bcd4', '#9c27b0', '#e91e63'][Math.floor(Math.random() * 3)]}20, transparent)`;
      nebula.style.filter = 'blur(20px)';
      nebula.style.animationDuration = Math.random() * 4 + 4 + 's';
      
      container.appendChild(nebula);

      setTimeout(() => {
        if (container.contains(nebula)) {
          container.removeChild(nebula);
        }
      }, 10000);
    };

    // Start creating space elements
    const starInterval = setInterval(createStar, 500);
    const shootingStarInterval = setInterval(createShootingStar, 4000);
    const nebulaInterval = setInterval(createNebula, 8000);

    // Initial burst of stars
    for (let i = 0; i < 50; i++) {
      setTimeout(createStar, i * 100);
    }

    return () => {
      clearInterval(starInterval);
      clearInterval(shootingStarInterval);
      clearInterval(nebulaInterval);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Static space background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/50 to-blue-950/50"></div>
      
      {/* Animated galaxy spiral */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute inset-0 bg-gradient-radial from-purple-500/10 via-transparent to-transparent animate-spin-slow"></div>
        <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent animate-spin-reverse"></div>
      </div>

      {/* Floating tech orbs */}
      <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-cyan-400/60 rounded-full animate-float blur-sm"></div>
      <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-400/60 rounded-full animate-bounce blur-sm"></div>
      <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-pink-400/60 rounded-full animate-ping blur-sm"></div>
      <div className="absolute top-1/3 right-1/3 w-10 h-10 bg-yellow-400/40 rounded-full animate-pulse blur-sm"></div>
    </div>
  );
};

export default SpaceBackground;