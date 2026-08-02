import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { Service } from '../types';
import { ChevronRight, Layers, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto" id="services">
      {/* Section Header */}
      <div className="mb-14">
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white uppercase mb-3 tracking-tight">
          {t.services.sectionTitle}
        </h2>
        <p className="font-['Outfit'] text-white/60 text-base sm:text-lg mb-4">
          {t.services.subtitle}
        </p>
        <div className="w-24 h-1 bg-[#E6192E]"></div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            onClick={() => setSelectedService(service)}
            className="p-8 bg-[#1A1A1A] border-l-4 border-[#E6192E] hover:bg-[#231919] transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Material Icon */}
              <span
                className="material-symbols-outlined fill-1 text-[#E6192E] text-4xl sm:text-5xl mb-6 block group-hover:scale-110 transition-transform origin-left"
              >
                {service.icon}
              </span>

              {/* Title */}
              <h3 className="font-display text-3xl sm:text-4xl text-white mb-3 group-hover:text-[#E6192E] transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-['Outfit'] text-sm sm:text-base text-white/60 leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Interactive hint */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-['Outfit'] font-bold text-white/40 group-hover:text-[#E6192E] uppercase tracking-wider">
              <span>View Breakdown</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-[#1A1A1A] border-2 border-[#E6192E] p-6 sm:p-8 max-w-xl w-full text-white space-y-6 relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined fill-1 text-[#E6192E] text-4xl">
                  {selectedService.icon}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl">{selectedService.title}</h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="text-white/60 hover:text-white text-2xl font-bold px-2 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <p className="text-white/80 font-['Outfit'] text-base leading-relaxed">
              {selectedService.description}
            </p>

            {selectedService.details && (
              <div className="space-y-3 pt-2">
                <h4 className="font-display text-xl text-[#E6192E] tracking-wider uppercase flex items-center gap-2">
                  <Layers size={18} /> Key Technical Capabilities:
                </h4>
                <ul className="space-y-2">
                  {selectedService.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/80 font-['Outfit']">
                      <CheckCircle2 size={16} className="text-[#E6192E] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setSelectedService(null)}
                className="px-6 py-2.5 bg-[#E6192E] text-white font-display text-xl uppercase hover:bg-white hover:text-[#0A0404] transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
