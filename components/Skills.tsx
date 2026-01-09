
import React, { useState } from 'react';

const Skills: React.FC = () => {
  const skillGroups = [
    { name: "Frontend", items: ["React.js", "React Native", "Next.js", "Tailwind", "Styled Components"], color: "bg-blue-500" },
    { name: "Backend", items: ["Node.js", "NestJS", "Express.js", "Kafka", "Redis", "Prisma", "Knex"], color: "bg-green-500" },
    { name: "Languages", items: ["JavaScript", "TypeScript", "Go", "Python"], color: "bg-yellow-500" },
    { name: "Paradigms", items: ["Event Driven", "Functional", "TDD", "CI/CD"], color: "bg-purple-500" }
  ];

  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="h-full w-full bg-zinc-950 p-8 flex flex-col justify-center overflow-hidden relative">
      <h2 className="text-5xl font-bungee mb-12 text-center text-white/10 absolute top-10 left-0 right-0 pointer-events-none">POWER UPGRADE</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto w-full">
        {skillGroups.map((group, i) => (
          <div 
            key={i}
            className="group relative"
            onMouseEnter={() => setHovered(group.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <h3 className="text-xl font-bold mb-6 text-pink-500 font-mono tracking-widest">{group.name.toUpperCase()}</h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill, si) => (
                <div 
                  key={si}
                  className={`px-4 py-2 rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 cursor-default
                    ${hovered === group.name ? 'scale-110 shadow-[0_0_20px_rgba(255,0,85,0.3)] border-pink-500' : 'hover:scale-105 hover:bg-white/10'}
                  `}
                  style={{ transitionDelay: `${si * 50}ms` }}
                >
                  <span className="font-mono text-sm">{skill}</span>
                </div>
              ))}
            </div>
            {/* Chaotic Decoration */}
            <div className={`absolute -inset-4 rounded-2xl border-2 border-dashed border-white/5 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${group.color.replace('bg-', 'border-')}`} />
          </div>
        ))}
      </div>

      {/* Physics Simulation Visual Hint */}
      <div className="mt-20 text-center text-zinc-600 font-mono text-sm animate-pulse">
        [ SYSTEM DETECTING: HIGH LEVEL COMPETENCY ]
      </div>

      {/* Floating Blobs in BG */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default Skills;
