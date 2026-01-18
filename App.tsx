import React, { useState, createContext } from 'react';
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
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-primary-600 text-white px-6 py-3 rounded-full shadow-xl shadow-primary-900/50 flex items-center gap-3 animate-slide-up">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="font-medium text-sm">Tap any text to rewrite with AI</span>
          </div>
        )}
      </div>
    </EditContext.Provider>
  );
};

export default App;