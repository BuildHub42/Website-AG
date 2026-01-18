
import React from 'react';
import { MagicText } from './MagicText';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 text-xs font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span>Now accepting projects for Q2 2026</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-8 animate-slide-up">
          <MagicText initialText="Accelerating New Ventures" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400 block mt-2">
             <MagicText initialText="Optimizing Enterprise Strategy" />
          </span>
        </h1>
        
        <div className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <MagicText 
            initialText="Build42 is a venture accelerator and strategic consultancy. We partner with governments, enterprises, and academia to turn ambitious concepts into reality. Whether you are building a venture from scratch or optimizing a legacy enterprise, we bring the seasoned operational and technical guidance and extensive global connections necessary to bypass development bottlenecks and ensure rapid market entry." 
            multiline 
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <a 
            href="#services" 
            onClick={(e) => handleScroll(e, '#services')}
            className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary-500/25"
          >
            <MagicText initialText="Explore Our Services" as="span" />
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
