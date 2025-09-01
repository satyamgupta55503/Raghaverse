import React, { useEffect, useRef } from 'react';

const SpaceCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const updateCursor = () => {
      // Smooth cursor following
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;

      cursor.style.transform = `translate(${cursorX - 15}px, ${cursorY - 15}px)`;
      trail.style.transform = `translate(${cursorX - 25}px, ${cursorY - 25}px)`;

      requestAnimationFrame(updateCursor);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseEnter = () => {
      cursor.style.opacity = '1';
      trail.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      cursor.style.opacity = '0';
      trail.style.opacity = '0';
    };

    const handleMouseDown = () => {
      cursor.style.transform += ' scale(0.8)';
      trail.style.transform += ' scale(1.2)';
    };

    const handleMouseUp = () => {
      cursor.style.transform = cursor.style.transform.replace(' scale(0.8)', '');
      trail.style.transform = trail.style.transform.replace(' scale(1.2)', '');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    updateCursor();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Main cursor - star shape */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50 opacity-0 transition-opacity duration-300"
        style={{ mixBlendMode: 'difference' }}
      >
        <div className="relative w-8 h-8">
          {/* Star shape using CSS */}
          <div className="absolute inset-0 bg-cyan-400 transform rotate-0 clip-path-star animate-pulse"></div>
          <div className="absolute inset-0 bg-purple-400 transform rotate-45 clip-path-star animate-pulse delay-150"></div>
        </div>
      </div>

      {/* Cursor trail */}
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-40 opacity-0 transition-opacity duration-300"
      >
        <div className="w-12 h-12 border-2 border-cyan-400/50 rounded-full animate-spin-slow"></div>
      </div>

      <style jsx>{`
        .clip-path-star {
          clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
      `}</style>
    </>
  );
};

export default SpaceCursor;