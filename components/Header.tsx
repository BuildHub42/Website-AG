
import React, { useContext } from 'react';
import { EditContext } from '../App';
import { ToggleLeft, ToggleRight, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const { isEditMode, setIsEditMode } = useContext(EditContext);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'Capabilities', href: '#services' },
    { label: 'Methodology', href: '#methodology' },
    { label: 'About', href: '#about' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80; // height of header + some padding
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  // Logic: Only show edit tools on localhost, Google AI Studio preview, and other dev environments.
  // This keeps it hidden on standard production domains (e.g. build42.com).
  const hostname = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  const showEditToggle = 
    hostname === 'localhost' || 
    hostname === '127.0.0.1' || 
    hostname.includes('googleusercontent.com') ||
    hostname.includes('ai.studio') ||
    hostname.includes('idx.dev') ||
    hostname.includes('webcontainer.io') ||
    hostname.includes('stackblitz.io');

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-primary-500/20 text-lg md:text-xl">
              42
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-2xl md:text-3xl font-bold text-white tracking-tight cursor-pointer">
              Build42
            </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => handleScroll(e, item.href)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="px-4 py-2 bg-white text-slate-900 rounded-full text-sm font-bold hover:bg-slate-200 transition-colors"
          >
            Start a Project
          </a>
        </nav>
        
        {/* Mobile Menu Toggle & Edit Mode */}
        <div className="flex items-center gap-4">
            {showEditToggle && (
                <button 
                    onClick={() => setIsEditMode(!isEditMode)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs font-medium uppercase tracking-wider ${
                        isEditMode 
                        ? 'bg-primary-900/30 border-primary-500 text-primary-400' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                    title="Toggle AI Edit Mode"
                >
                    {isEditMode ? 'Edit Mode On' : 'Edit Mode Off'}
                    {isEditMode ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                </button>
            )}

            <button className="md:hidden text-slate-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-4 shadow-xl">
             {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => handleScroll(e, item.href)}
              className="block text-sm font-medium text-slate-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
           <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="block text-sm font-bold text-primary-400"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
};
