
import React, { useState, useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import ChaosCursor from './components/ChaosCursor';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      const scrollPos = containerRef.current.scrollTop;
      const height = window.innerHeight;
      const index = Math.round(scrollPos / height);
      setActiveSection(index);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const sections = [
    { id: 'hero', component: <Hero /> },
    { id: 'skills', component: <Skills /> },
    { id: 'experience', component: <Experience /> },
    { id: 'education', component: <Education /> },
    { id: 'contact', component: <Contact /> },
  ];

  return (
    <div className="relative bg-black text-white">
      <ChaosCursor />
      
      {/* Navigation Dots */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {sections.map((_, i) => (
          <button
            key={i}
            onClick={() => containerRef.current?.scrollTo({ top: i * window.innerHeight, behavior: 'smooth' })}
            className={`w-3 h-3 rounded-full transition-all duration-300 border-2 ${
              activeSection === i ? 'bg-pink-500 scale-150 border-white' : 'bg-gray-700 border-transparent hover:bg-pink-400'
            }`}
          />
        ))}
      </nav>

      {/* Main Container */}
      <main ref={containerRef} className="section-snap">
        {sections.map((section, i) => (
          <section key={section.id} className="section-child overflow-hidden">
            {section.component}
          </section>
        ))}
      </main>

      {/* Bottom Floating Info */}
      <div className="fixed bottom-4 left-4 z-40 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-mono text-pink-400 border border-white/10 animate-pulse">
        CURRENT MODE: {sections[activeSection].id.toUpperCase()} EXPLORATION
      </div>
    </div>
  );
};

export default App;
