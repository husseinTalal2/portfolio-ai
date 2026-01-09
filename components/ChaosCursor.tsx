
import React, { useEffect, useState } from 'react';

const ChaosCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ x: number, y: number, id: number, char: string }[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      if (Math.random() > 0.8) {
        const chars = ['{', '}', '<', '/>', '[]', '()', '=>', '0', '1', 'JS', 'RN'];
        const newTrail = {
          x: e.clientX,
          y: e.clientY,
          id: Date.now(),
          char: chars[Math.floor(Math.random() * chars.length)]
        };
        setTrail(prev => [...prev.slice(-15), newTrail]);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div 
        className="fixed w-8 h-8 pointer-events-none z-[9999] mix-blend-difference border-2 border-pink-500 rounded-full flex items-center justify-center transition-transform duration-75"
        style={{ left: position.x - 16, top: position.y - 16, transform: `scale(${Math.random() * 0.5 + 0.8})` }}
      >
        <div className="w-1 h-1 bg-white rounded-full" />
      </div>
      {trail.map(t => (
        <span
          key={t.id}
          className="fixed pointer-events-none text-pink-500/40 font-mono text-xs z-[9998] animate-out fade-out duration-500"
          style={{ left: t.x, top: t.y }}
        >
          {t.char}
        </span>
      ))}
    </>
  );
};

export default ChaosCursor;
