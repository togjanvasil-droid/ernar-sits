import React from 'react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-[#0A0404] py-10 sm:py-12 border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-8 md:px-16 gap-6 max-w-[1280px] mx-auto">
        {/* Brand Name */}
        <div className="font-display text-2xl sm:text-3xl text-[#E6192E] tracking-tight">
          SHADIN KAPPACHALI
        </div>

        {/* Copyright notice */}
        <div className="font-['Outfit'] font-medium text-xs text-white/40 text-center uppercase tracking-widest leading-relaxed">
          © 2024 SHADIN KAPPACHALI • FULL-STACK DEVELOPER • KMCT COLLEGE
        </div>

        {/* Links */}
        <div className="flex gap-6 items-center">
          <a
            href="https://linkedin.com/in/shadin-kappachali"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors font-['Outfit'] font-medium text-xs uppercase"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/shadinkappachali"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors font-['Outfit'] font-medium text-xs uppercase"
          >
            GitHub
          </a>

          <button
            onClick={onOpenAdmin}
            className="text-white/40 hover:text-white transition-colors font-['Outfit'] font-medium text-xs uppercase underline decoration-[#E6192E] decoration-2 underline-offset-4 cursor-pointer"
          >
            Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
};
