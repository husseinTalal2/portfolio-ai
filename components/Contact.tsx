
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [isCopied, setIsCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('hossientalal2@gmail.com');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="h-full w-full bg-gradient-to-t from-pink-600/20 to-black flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl">
        <h2 className="text-6xl md:text-8xl font-bungee mb-8 text-white">LET'S <span className="text-pink-500">JAM!</span></h2>
        
        <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
          Need a scalable app? A React Native wizard? Or just want to argue about event-driven architectures? 
          Hussein is just one "Click of Doom" away.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button 
            onClick={copyEmail}
            className={`group relative px-8 py-4 bg-white text-black font-bungee text-xl rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95`}
          >
            <span className="relative z-10">{isCopied ? 'EMAIL COPIED! 🎉' : 'GET IN TOUCH'}</span>
            <div className="absolute inset-0 bg-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>

          <div className="flex gap-4">
             <a href="https://github.com/husseintalal" target="_blank" className="p-4 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors text-2xl">🐙</a>
             <a href="https://linkedin.com/in/husseintalal" target="_blank" className="p-4 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors text-2xl">🔗</a>
             <a href="https://medium.com/@husseintalal" target="_blank" className="p-4 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors text-2xl">✍️</a>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center">
            <div className="w-px h-24 bg-gradient-to-b from-white to-transparent" />
            <p className="mt-4 text-xs font-mono text-zinc-600 uppercase tracking-widest">End of Simulation. See you in the console.</p>
        </div>
      </div>
      
      {/* Easter Egg */}
      <div className="absolute bottom-4 right-4 text-[10px] text-zinc-800 hover:text-pink-500 cursor-help transition-colors font-mono">
        MADE WITH PURE CHAOS AND REACT
      </div>
    </div>
  );
};

export default Contact;
