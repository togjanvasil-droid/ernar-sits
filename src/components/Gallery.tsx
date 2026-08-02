import React, { useState } from 'react';
import { GALLERY } from '../data/portfolioData';
import { GalleryItem } from '../types';
import { Maximize2, X, Calendar, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#1a1111]/80 backdrop-blur-sm">
      <div className="px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto">
        {/* Header */}
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white uppercase mb-12 sm:mb-16 tracking-tight">
          {t.gallery.title}
        </h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative overflow-hidden aspect-square border-4 border-[#1A1A1A] bg-black cursor-pointer shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              />

              {/* Crimson Hover Overlay */}
              <div className="absolute inset-0 bg-[#E6192E]/85 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-6 text-center">
                <p className="font-display text-3xl sm:text-4xl text-white uppercase tracking-wider mb-2">
                  {item.title}
                </p>
                <span className="font-['Outfit'] font-bold text-xs text-white/80 uppercase tracking-widest bg-black/40 px-3 py-1 mb-4">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white font-['Outfit'] font-bold uppercase underline tracking-wider">
                  <Maximize2 size={14} /> ZOOM VIEW
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-[#1A1A1A] border-2 border-[#E6192E] max-w-3xl w-full text-white overflow-hidden relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="relative aspect-video bg-black">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-[#E6192E] text-white p-2 hover:bg-white hover:text-black transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Caption Content */}
            <div className="p-6 sm:p-8 space-y-3">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="font-display text-3xl sm:text-4xl text-[#E6192E] uppercase">
                  {selectedImage.title}
                </h3>
                <span className="font-['Outfit'] font-bold text-xs text-white/60 uppercase tracking-wider bg-white/5 px-3 py-1">
                  {selectedImage.category}
                </span>
              </div>

              <p className="font-['Outfit'] text-sm sm:text-base text-white/80 leading-relaxed pt-2">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
