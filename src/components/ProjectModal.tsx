import React, { useState } from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, Box, CheckCircle2, Play, RefreshCw, Eye } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'simulator' | '3d'>('overview');
  const [rotation, setRotation] = useState(0);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#1A1A1A] border-2 border-[#E6192E] max-w-4xl w-full max-h-[90vh] overflow-y-auto text-white relative animate-in fade-in zoom-in-95 duration-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-20 bg-[#0A0404] px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-[#E6192E] font-display text-2xl">{project.number}</span>
            <h3 className="font-display text-2xl sm:text-3xl text-white uppercase truncate">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 bg-[#E6192E] text-white hover:bg-white hover:text-black transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Top Preview Canvas or Image */}
          <div className="relative aspect-video bg-black border border-white/10 overflow-hidden group">
            {activeTab === '3d' ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1a1111] to-[#0A0404] p-6 text-center space-y-4">
                <div
                  className="w-32 h-32 border-4 border-[#E6192E] bg-[#231919] flex items-center justify-center transition-transform duration-300 shadow-[0_0_30px_rgba(230,25,46,0.4)]"
                  style={{ transform: `rotateY(${rotation}deg) rotateX(15deg)` }}
                >
                  <Box size={56} className="text-[#E6192E]" />
                </div>
                <div>
                  <p className="font-display text-2xl text-white uppercase">Interactive 3D STL Viewer Simulator</p>
                  <p className="font-['Outfit'] text-xs text-white/60">Drag or click rotate button below to inspect 3D geometry</p>
                </div>
                <button
                  onClick={() => setRotation((prev) => prev + 45)}
                  className="px-4 py-2 bg-[#E6192E] text-white font-['Outfit'] font-bold text-xs uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-colors"
                >
                  <RefreshCw size={14} /> Rotate 3D Chassis (+45°)
                </button>
              </div>
            ) : activeTab === 'simulator' ? (
              <div className="w-full h-full bg-[#0A0404] p-4 flex flex-col justify-between border border-[#E6192E]">
                <div className="flex justify-between items-center bg-[#1A1A1A] p-2 text-xs font-mono text-white/60">
                  <span>LIVE DEMO SIMULATION • {project.title}</span>
                  <span className="text-[#E6192E] flex items-center gap-1">● ONLINE</span>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E6192E]/20 text-[#E6192E] flex items-center justify-center">
                    <Play size={24} />
                  </div>
                  <p className="font-display text-2xl text-white uppercase">{project.subtitle}</p>
                  <p className="font-['Outfit'] text-xs text-white/70 max-w-md">{project.description}</p>
                </div>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            )}

            {/* Mode Switcher Tabs */}
            <div className="absolute bottom-3 left-3 flex gap-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-1 font-['Outfit'] font-bold text-xs uppercase ${
                  activeTab === 'overview' ? 'bg-[#E6192E] text-white' : 'bg-black/80 text-white/70 hover:text-white'
                }`}
              >
                Overview
              </button>

              {project.is3D && (
                <button
                  onClick={() => setActiveTab('3d')}
                  className={`px-3 py-1 font-['Outfit'] font-bold text-xs uppercase flex items-center gap-1 ${
                    activeTab === '3d' ? 'bg-[#E6192E] text-white' : 'bg-black/80 text-white/70 hover:text-white'
                  }`}
                >
                  <Box size={12} /> 3D Inspection
                </button>
              )}

              <button
                onClick={() => setActiveTab('simulator')}
                className={`px-3 py-1 font-['Outfit'] font-bold text-xs uppercase flex items-center gap-1 ${
                  activeTab === 'simulator' ? 'bg-[#E6192E] text-white' : 'bg-black/80 text-white/70 hover:text-white'
                }`}
              >
                <Eye size={12} /> Interactive Preview
              </button>
            </div>
          </div>

          {/* Subtitle & Description */}
          <div className="space-y-3">
            <p className="font-['Outfit'] font-bold text-xs text-[#E6192E] uppercase tracking-widest">
              {project.subtitle}
            </p>
            <p className="font-['Outfit'] text-base text-white/80 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Feature Highlights */}
          {project.features && (
            <div className="space-y-3 pt-2 border-t border-white/10">
              <h4 className="font-display text-xl text-white uppercase tracking-wider">
                Key Features & Architecture:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 font-['Outfit']">
                    <CheckCircle2 size={16} className="text-[#E6192E] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Badges */}
          <div className="pt-2">
            <p className="font-['Outfit'] font-bold text-xs text-white/40 uppercase mb-2">Technologies Used</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#E6192E]/10 border border-[#E6192E] text-[#E6192E] font-['Outfit'] font-bold text-xs uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#E6192E] text-white font-display text-xl uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center gap-2"
              >
                <span>VISIT LIVE PLATFORM</span>
                <ExternalLink size={18} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-white text-white font-display text-xl uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center gap-2"
              >
                <Github size={18} />
                <span>SOURCE CODE</span>
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
