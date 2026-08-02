import React, { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { Quote, Code } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TechStackBento: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const { t } = useLanguage();

  const techDescriptions: Record<string, string> = {
    'REACT.JS': 'Frontend web applications, component architecture, hooks, state management.',
    'NEXT.JS': 'SSR/SSG full-stack applications, API routes, App Router optimization.',
    'FLUTTER': 'Cross-platform mobile applications for iOS & Android with custom UI widgets.',
    'NODE.JS': 'RESTful APIs, Express servers, async event loops, backend microservices.',
    'PYTHON': 'OpenCV computer vision algorithms, AI image processing, micro-frameworks.',
    'MONGODB': 'NoSQL document schemas, aggregation pipelines, scalable datastores.',
    'FIREBASE': 'Firestore realtime database, Auth, Security rules, Cloud Functions.',
    'SUPABASE': 'Postgres-backed open source backend with real-time subscriptions.',
    'OPENCV': 'Real-time facial recognition, frame analysis, motion & edge detection.',
    'ARDUINO': 'C++ microcontroller firmware, sensor interface, hardware automation.',
    'POSTGRESQL': 'Relational schema design, complex SQL queries, index optimization.'
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto" id="skills">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Left Bento: Skills Grid */}
        <div className="md:col-span-2 bg-[#1A1A1A] p-8 sm:p-12 border border-white/5 relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase mb-3 tracking-tight">
              {t.skills.sectionTitle}
            </h2>
            <p className="font-['Outfit'] text-white/60 text-sm sm:text-base mb-8">
              {t.skills.subtitle}
            </p>

            {/* Tech Chips */}
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedTech(selectedTech === skill ? null : skill)}
                  className={`px-4 py-2.5 border font-['Outfit'] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${
                    selectedTech === skill
                      ? 'bg-[#E6192E] text-white border-white'
                      : 'bg-[#E6192E]/10 border-[#E6192E] text-[#E6192E] hover:bg-[#E6192E] hover:text-white'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            {/* Selected Tech Detail Banner */}
            {selectedTech && (
              <div className="mt-8 p-4 bg-[#0A0404] border-l-2 border-[#E6192E] text-white/90 animate-in fade-in duration-200">
                <div className="font-display text-xl text-[#E6192E] uppercase flex items-center gap-2">
                  <Code size={18} /> {selectedTech} Focus
                </div>
                <p className="font-['Outfit'] text-sm text-white/70 mt-1">
                  {techDescriptions[selectedTech] || 'Core technology stack used across Shadin\'s production software and hardware projects.'}
                </p>
              </div>
            )}
          </div>

          {/* Background Ambient Blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E6192E]/10 blur-[100px] pointer-events-none"></div>
        </div>

        {/* Right Bento: Mission Quote */}
        <div className="bg-[#E6192E] p-8 sm:p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <Quote className="text-white text-6xl sm:text-7xl opacity-90 mb-6" size={60} />
          
          <p className="font-display text-2xl sm:text-3xl text-white italic leading-tight uppercase">
            "TO BECOME A SKILLED SOFTWARE ENGINEER DEVELOPING INNOVATIVE AND IMPACTFUL TECHNOLOGY SOLUTIONS IN WEB ENGINEERING, AI, AND ROBOTICS."
          </p>

          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="font-['Outfit'] font-bold text-base text-white uppercase tracking-wider">
              SHADIN KAPPACHALI
            </p>
            <p className="font-['Outfit'] text-xs sm:text-sm text-white/80">
              CS Student & Full-Stack Developer
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
