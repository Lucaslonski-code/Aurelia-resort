import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/resortData';
import { GalleryImage } from '../types';
import { Image as ImageIcon, Maximize2, X, ChevronLeft, ChevronRight, Share2, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryImage | null>(null);

  const filteredImages = GALLERY_IMAGES.filter((img) => {
    if (activeCategory === 'all') return true;
    return img.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-24 bg-[#F5F2ED] relative border-b border-[#0C1B33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#B39359]/30 bg-white mb-4">
            <ImageIcon className="w-3.5 h-3.5 text-[#B39359]" />
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#B39359] uppercase font-semibold">
              GALERIA FOTOGRÁFICA DE ARQUITETURA & BELEZA
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-light text-[#0C1B33] leading-tight mb-4">
            Visões do Santuário Aurelia
          </h2>

          <p className="text-sm text-[#0C1B33]/75 font-light">
            Explore a estético do resort capturada sob a luz dourada do Mediterrâneo.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {[
            { id: 'all', label: 'Todas as Fotos' },
            { id: 'architecture', label: 'Arquitetura & Piscinas' },
            { id: 'suites', label: 'Suítes & Vilas' },
            { id: 'gastronomy', label: 'Gastronomia Michelin' },
            { id: 'nature', label: 'Praia & Paisagem' },
            { id: 'experiences', label: 'Experiências Exclusive' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-cinzel font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0C1B33] text-white shadow-md scale-105'
                  : 'bg-white text-[#0C1B33]/80 border border-[#0C1B33]/15 hover:border-[#B39359]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Irregular Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setActiveLightbox(img)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#0C1B33]/12 cursor-pointer shadow-sm h-72 sm:h-80"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B33]/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-[10px] font-cinzel text-[#B39359] uppercase tracking-wider block font-bold">
                  {img.category}
                </span>
                <h3 className="font-serif-display text-xl font-light">
                  {img.title}
                </h3>
                <p className="text-[11px] text-white/80 line-clamp-1 font-light opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.caption}
                </p>
              </div>

              <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#0C1B33] opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8">
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center space-y-4">
            
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-0 right-0 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer z-50"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative max-h-[70vh] rounded-2xl overflow-hidden border border-[#C5A059]/40 shadow-2xl">
              <img
                src={activeLightbox.url}
                alt={activeLightbox.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="text-center text-[#FBF9F5] max-w-xl space-y-2">
              <span className="text-xs font-cinzel text-[#D4AF37] uppercase tracking-widest font-bold">
                {activeLightbox.category}
              </span>
              <h3 className="font-serif-display text-3xl font-light">
                {activeLightbox.title}
              </h3>
              <p className="text-xs text-[#B3C0D1] font-light">
                {activeLightbox.caption}
              </p>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
