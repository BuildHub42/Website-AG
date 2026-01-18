
import React, { useState, createContext, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowWeWork } from './components/HowWeWork';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

interface EditContextType {
  isEditMode: boolean;
  setIsEditMode: (value: boolean) => void;
}

export const EditContext = createContext<EditContextType>({
  isEditMode: false,
  setIsEditMode: () => {},
});

const App: React.FC = () => {
  const [isEditMode, setIsEditMode] = useState(false);

  // Auto-enable edit mode if we are in a development or preview environment
  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const isDevEnv = 
      hostname === 'localhost' || 
      hostname === '127.0.0.1' || 
      hostname.includes('googleusercontent.com') ||
      hostname.includes('aistudio') ||
      hostname.includes('idx.dev') ||
      hostname.includes('webcontainer') ||
      hostname.includes('stackblitz') ||
      hostname.includes('preview');

    if (isDevEnv) {
      setIsEditMode(true);
    }
  }, []);

  return (
    <EditContext.Provider value={{ isEditMode, setIsEditMode }}>
      <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-primary-500/30 selection:text-primary-200">
        <Header />
        <main>
          <Hero />
          <Features />
          <HowWeWork />
          <About />
          <Contact />
        </main>
        <Footer />
        
        {isEditMode && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md text-white px-6 py-4 rounded-2xl shadow-2xl border border-primary-500/50 flex flex-col items-center gap-2 animate-slide-up min-w-[280px]">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-primary-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(129,140,248,0.8)]"></div>
              <span className="font-bold text-sm tracking-wide text-primary-100 uppercase">AI Editor Active</span>
            </div>
            <p className="text-slate-400 text-xs text-center">Click any text block to rewrite it with Gemini</p>
          </div>
        )}
      </div>
    </EditContext.Provider>
  );
};

export default App;
