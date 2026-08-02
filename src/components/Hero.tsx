import React from 'react';
import { PORTRAIT_IMAGE } from '../data/portfolioData';
import { Download, ArrowRight, Code2, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onOpenCv }) => {
  return (
    <header className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 md:px-16 pt-28 pb-16 overflow-hidden">
      <div className="relative z-10 max-w-[1280px] mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline & Intro */}
        <div className="lg:col-span-7 space-y-6">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-3 text-[#E6192E]">
            <span className="w-8 sm:w-12 h-[2px] bg-[#E6192E]"></span>
            <span className="flex items-center gap-2 font-['Outfit'] font-bold text-xs sm:text-sm uppercase tracking-widest text-[#E6192E]">
              <span className="w-2 h-2 rounded-full bg-[#E6192E] animate-ping"></span>
              Available for Hire
            </span>
          </div>

          {/* Main Display Name */}
          <h1 className="font-display text-[72px] sm:text-[110px] md:text-[140px] lg:text-[160px] leading-[0.88] uppercase tracking-tighter text-white">
            SHADIN<br />
            <span className="text-[#E6192E] drop-shadow-[0_0_25px_rgba(230,25,46,0.25)]">KAPPACHALI</span>
          </h1>

          {/* Taglines */}
          <p className="font-['Outfit'] text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
            FULL-STACK & FLUTTER DEVELOPER • VIBE CODER (AI-PROMPT WEB DEV)<br />
            <span className="text-white/50 text-sm sm:text-base">
              AI & ROBOTICS TRAINER • B.TECH CS STUDENT (2ND YEAR)
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onOpenContact}
              className="px-8 py-4 bg-[#E6192E] text-white font-display text-2xl uppercase tracking-wide hover:bg-white hover:text-[#0A0404] transition-all duration-300 shadow-xl shadow-[#E6192E]/25 flex items-center gap-2 group cursor-pointer"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="group-hover:translate-x-1.5 transition-transform" size={24} />
            </button>

            <button
              onClick={onOpenCv}
              className="px-8 py-4 border-2 border-white text-white font-display text-2xl uppercase tracking-wide hover:bg-white hover:text-[#0A0404] transition-all duration-300 flex items-center gap-3 cursor-pointer group"
            >
              <Download className="group-hover:-translate-y-0.5 transition-transform" size={22} />
              <span>DOWNLOAD CV</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Portrait Visual */}
        <div className="lg:col-span-5 relative flex justify-center items-center mt-6 lg:mt-0">
          {/* Glow backdrop */}
          <div className="absolute w-[130%] h-[130%] hero-glow pointer-events-none -z-10"></div>
          
          <div className="relative w-full max-w-md border-[14px] sm:border-[20px] border-[#1A1A1A] bg-[#1a1111] shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 group">
            <img
              src={PORTRAIT_IMAGE}
              alt="Shadin Kappachali Professional Portrait"
              className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            {/* Dev Badge Overlay */}
            <div className="absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-6 bg-[#E6192E] p-4 sm:p-6 text-white font-display text-3xl sm:text-4xl tracking-wider shadow-lg border border-white/10 flex items-center gap-2">
              <Code2 size={28} className="hidden sm:inline-block" />
              <span>DEV</span>
            </div>
          </div>
        </div>

      </div>

      {/* Stats Brief Grid */}
      <div className="relative z-10 max-w-[1280px] mx-auto w-full mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 border-t border-white/10 pt-10">
        <div className="space-y-1">
          <div className="font-display text-4xl sm:text-5xl text-[#E6192E]">2ND YR</div>
          <div className="font-['Outfit'] font-bold text-xs sm:text-sm text-white/40 uppercase tracking-wider">
            B.TECH CS • KMCT
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-display text-4xl sm:text-5xl text-[#E6192E]">4+</div>
          <div className="font-['Outfit'] font-bold text-xs sm:text-sm text-white/40 uppercase tracking-wider">
            FEATURED PROJECTS
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-display text-4xl sm:text-5xl text-[#E6192E]">IEDC</div>
          <div className="font-['Outfit'] font-bold text-xs sm:text-sm text-white/40 uppercase tracking-wider">
            TECHNICAL HEAD
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-display text-4xl sm:text-5xl text-[#E6192E]">INDIA</div>
          <div className="font-['Outfit'] font-bold text-xs sm:text-sm text-white/40 uppercase tracking-wider">
            KERALA BASED
          </div>
        </div>
      </div>
    </header>
  );
};
