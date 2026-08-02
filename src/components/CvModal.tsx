import React from 'react';
import { PORTRAIT_IMAGE } from '../data/portfolioData';
import { X, Printer, GraduationCap, Mail, MapPin, Globe, CheckCircle, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:p-0 print:static print:bg-white print:text-black"
      onClick={onClose}
    >
      <div
        className="bg-[#1A1A1A] border-2 border-[#E6192E] max-w-3xl w-full max-h-[92vh] overflow-y-auto text-white relative animate-in fade-in zoom-in-95 duration-200 shadow-2xl print:max-h-none print:border-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Actions */}
        <div className="sticky top-0 z-20 bg-[#0A0404] px-6 py-4 border-b border-white/10 flex justify-between items-center print:hidden">
          <h3 className="font-display text-2xl text-white uppercase tracking-wider">
            {t.cvModal.title}
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-[#E6192E] text-white font-['Outfit'] font-bold text-xs uppercase flex items-center gap-1.5 hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <Printer size={14} /> {t.cvModal.print}
            </button>
            <button
              onClick={onClose}
              className="p-1 text-white/60 hover:text-white cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* CV Document Content */}
        <div className="p-6 sm:p-10 space-y-8 bg-[#1A1A1A] print:bg-white print:text-black">
          
          {/* Header Brief */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-white/10 pb-8 print:border-gray-300">
            <img
              src={PORTRAIT_IMAGE}
              alt="Nasir Ernar"
              referrerPolicy="no-referrer"
              className="w-24 h-24 sm:w-28 sm:h-28 object-cover border-2 border-[#E6192E]"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <h1 className="font-display text-4xl sm:text-5xl text-white print:text-black uppercase">
                NASIR ERNAR
              </h1>
              <p className="font-['Outfit'] text-[#E6192E] font-bold text-sm uppercase tracking-wider">
                Full-Stack & Flutter Developer • AI & Robotics Trainer
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs text-white/60 print:text-gray-600 font-['Outfit'] pt-1">
                <span className="flex items-center gap-1"><Mail size={12} /> mailnasirernar@gmail.com</span>
                <span className="flex items-center gap-1"><MapPin size={12} /> Kerala, India</span>
                <span className="flex items-center gap-1"><Globe size={12} /> github.com/nasirernar</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl text-[#E6192E] uppercase flex items-center gap-2 border-b border-white/5 pb-1">
              <GraduationCap size={20} /> Education
            </h2>
            <div className="bg-[#0A0404] p-4 border-l-2 border-[#E6192E] print:bg-gray-100">
              <div className="flex justify-between items-start">
                <h3 className="font-['Outfit'] font-bold text-white print:text-black text-base">
                  B.Tech in Computer Science & Engineering (2nd Year)
                </h3>
                <span className="text-xs text-[#E6192E] font-bold">2023 - Present</span>
              </div>
              <p className="text-xs text-white/60 print:text-gray-700 mt-1">
                KMCT College of Engineering and Management, Kerala, India
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl text-[#E6192E] uppercase flex items-center gap-2 border-b border-white/5 pb-1">
              Technical Core Competencies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-['Outfit']">
              {[
                'Full-Stack Web (React, Next.js, Node)',
                'Mobile Dev (Flutter, Dart)',
                'AI & Vision (Python, OpenCV, ESP32-CAM)',
                'Embedded IoT (Arduino, C++, ESP32)',
                'Databases (PostgreSQL, MongoDB, Supabase)',
                'UI Architecture (Tailwind CSS v4, Motion)'
              ].map((skill, idx) => (
                <div key={idx} className="p-2.5 bg-[#0A0404] text-white/80 print:bg-gray-100 print:text-black border border-white/5 flex items-center gap-2">
                  <CheckCircle size={14} className="text-[#E6192E] shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Roles */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl text-[#E6192E] uppercase flex items-center gap-2 border-b border-white/5 pb-1">
              <Award size={20} /> Key Leadership & Honors
            </h2>
            <div className="space-y-2 text-xs font-['Outfit']">
              <div className="p-3 bg-[#0A0404] text-white/80 print:bg-gray-100 print:text-black">
                <span className="font-bold text-white print:text-black">Technical Head - IEDC KMCT:</span> Organizing college hackathons, robotics bootcamps, and technical expos.
              </div>
              <div className="p-3 bg-[#0A0404] text-white/80 print:bg-gray-100 print:text-black">
                <span className="font-bold text-white print:text-black">Best Innovation Award:</span> Recognized at Campus Tech Expo for automated attendance AI prototypes.
              </div>
              <div className="p-3 bg-[#0A0404] text-white/80 print:bg-gray-100 print:text-black">
                <span className="font-bold text-white print:text-black">Lead Developer - PIBOTS:</span> Driving official robotics platform, STL 3D renderer, and web admin tools.
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
