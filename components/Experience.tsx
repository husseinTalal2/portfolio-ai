
import React, { useState } from 'react';

interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  details: string[];
}

const jobs: Job[] = [
  {
    company: "Lezzoo (YC backed)",
    role: "Full Stack Developer",
    period: "Nov 2023 - Present",
    location: "Erbil, Iraq",
    details: [
      "Maintaining customer app with 200k+ MAU",
      "Dynamic help center reduced response time",
      "Shipped 'Scrolls' (Reels) feature end-to-end",
      "Reduced app crash sessions by 40%",
      "Mentored 2 lucky interns"
    ]
  },
  {
    company: "Midient (Kurdivia)",
    role: "Full Stack Developer",
    period: "June 2022 - Oct 2023",
    location: "Erbil, Iraq",
    details: [
      "Transitioned to event-driven architecture",
      "Standardized UI behaviors for cross-lingual support",
      "Improved performance & codebase modularity"
    ]
  },
  {
    company: "ClassyLLC",
    role: "Front End Developer",
    period: "Nov 2021 - Nov 2022",
    location: "Remote",
    details: [
      "Built ERP system (HR, POS, Warehouse)",
      "Single-handedly managed complex UI states"
    ]
  },
  {
    company: "PI Marketing Agency",
    role: "Web Developer",
    period: "Nov 2020 - Apr 2021",
    location: "Erbil, Iraq",
    details: ["Landed first agency job & built web magic"]
  }
];

const Experience: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState(0);

  return (
    <div className="h-full w-full bg-blue-950/20 flex items-center justify-center p-6 font-mono">
      <div className="max-w-6xl w-full bg-zinc-900 rounded-lg border-2 border-zinc-700 shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Terminal Sidebar */}
        <div className="w-full md:w-1/3 bg-zinc-800 border-r-2 border-zinc-700 p-4">
          <div className="flex gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="space-y-2">
            <p className="text-xs text-zinc-500 mb-4 uppercase font-bold">Directories (Jobs)</p>
            {jobs.map((job, i) => (
              <button
                key={i}
                onClick={() => setSelectedJob(i)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-all flex items-center gap-2 ${
                  selectedJob === i ? 'bg-pink-600 text-white' : 'text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                <span>📂</span>
                <span className="truncate">{job.company}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 bg-black/40 min-h-[400px]">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-pink-500">{jobs[selectedJob].role}</h3>
              <p className="text-white font-bold opacity-80">{jobs[selectedJob].company}</p>
            </div>
            <div className="text-right mt-2 md:mt-0">
              <span className="bg-zinc-800 px-3 py-1 rounded text-xs border border-zinc-600">
                {jobs[selectedJob].period}
              </span>
              <p className="text-xs text-zinc-500 mt-1">{jobs[selectedJob].location}</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-zinc-400 text-xs italic uppercase tracking-widest border-b border-zinc-800 pb-2">Achievement_Logs.txt</p>
            <ul className="space-y-3">
              {jobs[selectedJob].details.map((detail, di) => (
                <li key={di} className="flex gap-3 text-sm md:text-base">
                  <span className="text-green-500">➜</span>
                  <span className="text-zinc-200">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex justify-between items-center text-[10px] text-zinc-600">
            <span>READY_TO_DEPLOY: YES</span>
            <span className="animate-pulse">_</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
