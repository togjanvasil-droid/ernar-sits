import React from 'react';
import { WORK_EXPERIENCE, AWARDS } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export const Experience: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0A0404]/80 backdrop-blur-sm" id="experience">
      <div className="px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Work Experience */}
        <div className="space-y-10">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#E6192E] text-3xl">work</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wider">
              {t.experience.titleWork}
            </h2>
          </div>

          <div className="space-y-8 relative border-l-2 border-[#E6192E]/30 pl-8 ml-3">
            {WORK_EXPERIENCE.map((exp) => (
              <div key={exp.id} className="relative group">
                {/* Timeline Node Dot */}
                <div
                  className={`absolute -left-[41px] top-1 w-4 h-4 rounded-full ${
                    exp.active ? 'bg-[#E6192E] ring-4 ring-[#E6192E]/20 animate-pulse' : 'bg-[#1A1A1A] border-2 border-[#E6192E]'
                  }`}
                ></div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#E6192E] uppercase group-hover:text-white transition-colors">
                    {exp.company}
                  </h3>
                  {exp.active && (
                    <span className="text-xs bg-[#E6192E]/10 text-[#E6192E] border border-[#E6192E]/30 px-2.5 py-0.5 uppercase font-bold tracking-wider">
                      Active
                    </span>
                  )}
                </div>

                <p className="font-['Outfit'] font-bold text-white text-base mb-2">
                  {exp.role}
                </p>

                <p className="font-['Outfit'] text-white/50 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Awards */}
        <div className="space-y-10" id="awards">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#E6192E] text-3xl">military_tech</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wider">
              {t.experience.titleCertifications}
            </h2>
          </div>

          <div className="grid gap-6">
            {AWARDS.map((award, index) => (
              <div
                key={award.id}
                className={`p-6 bg-[#1A1A1A] border-l-4 ${
                  index === 0 ? 'border-[#E6192E]' : 'border-white/20 hover:border-[#E6192E]'
                } transition-all duration-300 group`}
              >
                <h4 className="font-['Outfit'] font-bold text-[#E6192E] text-sm uppercase mb-1 tracking-wider group-hover:translate-x-1 transition-transform inline-block">
                  {award.title}
                </h4>
                <p className="font-['Outfit'] text-white text-base">
                  {award.organization}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
