
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const titles = ["Full Stack Wizard", "React Native King", "Bug Hunter", "Kafka Connoisseur", "200k MAU Handler", "Intern Mentor", "Scrolls Feature Architect"];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative bg-gradient-to-br from-black via-zinc-900 to-indigo-950 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl animate-bounce" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      
      <div className="z-10 text-center">
        <h2 className="text-pink-500 font-bungee text-2xl mb-2 tracking-widest animate-pulse">HELLO WORLD, I AM</h2>
        <h1 className="text-7xl md:text-9xl font-bungee mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-500 to-cyan-400 drop-shadow-2xl">
          HUSSEIN
        </h1>
        
        <div className="h-16 flex items-center justify-center">
          <p className="text-2xl md:text-4xl font-mono text-cyan-300 transition-all duration-500 ease-in-out transform uppercase tracking-tighter">
             {titles[titleIndex]}
          </p>
        </div>

        <p className="mt-8 text-zinc-400 max-w-xl mx-auto text-lg leading-relaxed">
          Transforming complex problems into scalable, user-centric apps for <span className="text-white font-bold">4+ years</span>. 
          Specializing in React Native, Node.js, and making apps that actually <span className="text-pink-400 line-through">crash</span> <span className="text-green-400">work beautifully</span>.
        </p>
      </div>

      <div className="absolute bottom-12 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-zinc-500">Scroll to get messy</span>
        <div className="w-1 h-12 bg-gradient-to-b from-pink-500 to-transparent rounded-full animate-bounce" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         {[...Array(12)].map((_, i) => (
           <div 
            key={i} 
            className="absolute animate-float"
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
           >
              {['⚛️', '📱', '🔥', '🚀', '☕', '🐍'][Math.floor(Math.random() * 6)]}
           </div>
         ))}
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-40px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
