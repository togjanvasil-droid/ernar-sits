import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ArrowUpRight, Box } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { t } = useLanguage();

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 sm:py-28 bg-[#1a1111]/50 border-y border-white/5" id="projects">
      <div className="px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white uppercase tracking-tight">
              {t.projects.sectionTitle}
            </h2>
            <p className="font-['Outfit'] text-white/60 text-base sm:text-lg mt-2">
              {t.projects.subtitle}
            </p>
            <div className="w-24 h-1 bg-[#E6192E] mt-3"></div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: t.projects.all },
              { id: 'web', label: 'WEB & PLATFORMS' },
              { id: 'ai', label: 'AI & VISION' },
              { id: 'ecommerce', label: '3D & E-COMMERCE' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 font-['Outfit'] font-bold text-xs uppercase tracking-wider transition-all border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#E6192E] text-white border-[#E6192E]'
                    : 'bg-[#1A1A1A] text-white/60 border-white/10 hover:border-white/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group relative overflow-hidden bg-[#1A1A1A] border border-white/10 hover:border-[#E6192E] transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden bg-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />

                {/* 3D Indicator Badge */}
                {project.is3D && (
                  <div className="absolute top-4 left-4 bg-[#E6192E] text-white font-['Outfit'] font-bold text-xs px-3 py-1 uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Box size={14} /> 3D STL VIEWER
                  </div>
                )}

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-[#E6192E]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#0A0404] text-white font-display text-xl px-5 py-2 border border-[#E6192E] uppercase tracking-wider transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    INSPECT PROJECT →
                  </span>
                </div>
              </div>

              {/* Card Footer Content */}
              <div className="p-6 sm:p-8 border-t border-white/10 bg-[#1A1A1A] group-hover:bg-[#231919] transition-colors">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[#E6192E] font-display text-2xl sm:text-3xl block leading-none mb-1">
                      {project.number}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white group-hover:text-[#E6192E] transition-colors uppercase leading-tight">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="p-2 border border-white/10 group-hover:border-[#E6192E] group-hover:bg-[#E6192E] text-white/50 group-hover:text-white transition-all shrink-0">
                    <ArrowUpRight size={22} />
                  </div>
                </div>

                <p className="font-['Outfit'] font-bold text-xs sm:text-sm text-white/40 mt-3 uppercase tracking-wider">
                  {project.subtitle}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white/5 text-white/70 font-['Outfit'] font-medium text-xs uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
