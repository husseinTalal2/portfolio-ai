
import React from 'react';

const Education: React.FC = () => {
  return (
    <div className="h-full w-full bg-[#110022] flex items-center justify-center p-6 relative">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#ff0055 1px, transparent 1px), linear-gradient(90deg, #ff0055 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="z-10 max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <div className="bg-gradient-to-br from-indigo-900 to-black p-8 rounded-3xl border-2 border-indigo-500/30 hover:border-indigo-500 transition-all duration-500 group relative">
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center rotate-12 shadow-xl animate-pulse text-2xl">🎓</div>
          <h2 className="text-indigo-400 font-mono text-sm mb-2 uppercase font-bold">University Degree</h2>
          <h3 className="text-2xl font-bungee mb-4 leading-tight">Bachelor of Software & Informatics Engineering</h3>
          <p className="text-zinc-400 mb-6">Salahaddin University | Erbil, Iraq</p>
          <div className="bg-indigo-950/50 p-4 rounded-xl border border-indigo-500/20">
            <span className="text-indigo-300 font-mono text-xs">YEARS: 2019 - 2023</span>
            <div className="h-2 w-full bg-zinc-800 mt-2 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-full animate-progress" />
            </div>
            <p className="mt-2 text-[10px] text-zinc-500 text-right">COMPLETED 100%</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-gradient-to-br from-pink-900 to-black p-8 rounded-3xl border-2 border-pink-500/30 hover:border-pink-500 transition-all duration-500 group relative">
          <div className="absolute -top-6 -right-6 w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center -rotate-12 shadow-xl animate-bounce text-2xl">⚡</div>
          <h2 className="text-pink-400 font-mono text-sm mb-2 uppercase font-bold">Bootcamp Mastery</h2>
          <h3 className="text-2xl font-bungee mb-4 leading-tight">Web Development Bootcamp</h3>
          <p className="text-zinc-400 mb-6">Re:Coded + Flatiron School</p>
          <div className="bg-pink-950/50 p-4 rounded-xl border border-pink-500/20">
            <span className="text-pink-300 font-mono text-xs">DURATION: 5 Months Intense</span>
            <div className="mt-2 flex gap-1">
                {[...Array(5)].map((_, i) => <div key={i} className="flex-1 h-3 bg-pink-500 rounded-sm animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
            </div>
            <p className="mt-2 text-[10px] text-zinc-500 text-right">SKILL_UNLOCKED: FULL_STACK</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 text-center">
        <div className="flex gap-4 justify-center mb-4">
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono">Arabic (Native)</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono">English (Prof)</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono">Kurdish (Inter)</span>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Education;
