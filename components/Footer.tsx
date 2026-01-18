
import React from 'react';
import { MagicText } from './MagicText';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center font-bold text-white text-lg md:text-xl">
              42
            </div>
          <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">Build42</span>
        </div>
        
        <div className="text-slate-400 text-sm">
          <MagicText initialText="Build42, Florida, USA. © 2025 Build42 Labs LLC. All Rights Reserved." />
        </div>
      </div>
    </footer>
  );
};
