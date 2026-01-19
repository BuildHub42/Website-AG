
import React, { useContext, useState, useEffect } from 'react';
import { EditContext } from '../context/EditContext';
import { ToggleLeft, ToggleRight, Menu, X, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const { isEditMode, setIsEditMode } = useContext(EditContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEditToggle, setShowEditToggle] = useState(false);

  const navItems = [
    { label: 'Capabilities', href: '#services' },
    { label: 'Methodology', href: '#methodology' },
    { label: 'About', href: '#about' },
  ];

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
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const checkEnvironment = () => {
      const hostname = window.location.hostname.toLowerCase();
      const search = window.location.search.toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);

      // Check for admin/owner flag
      if (searchParams.get('admin') === 'true') {
        localStorage.setItem('isOwner', 'true');
      }

      const isOwner = localStorage.getItem('isOwner') === 'true';

      // Detect if we are in a preview environment (AI Studio, local, or cloud IDE)
      const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
      const isCloudIDE = hostname.includes('idx.dev') ||
        hostname.includes('stackblitz') ||
        hostname.includes('webcontainer') ||
        hostname.includes('github.dev') ||
        hostname.includes('gitpod') ||
        hostname.includes('ngrok');

      const isGooglePreview = hostname.includes('googleusercontent.com') ||
        hostname.includes('aistudio') ||
        hostname.includes('google.com');

      // AI Studio often renders apps in an iframe
      const isInIframe = window.self !== window.top;

      // Manual bypass or standard preview patterns
      const isPreviewUrl = search.includes('preview=true') ||
        hostname.includes('preview') ||
        hostname.includes('vercel.app');

      // Show if explicitly owner OR in a dev/preview environment (optional, can be stricter)
      setShowEditToggle(isOwner || isLocal || isCloudIDE || isGooglePreview || isInIframe || isPreviewUrl);
    };

    checkEnvironment();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-primary-500/20 text-lg">
            42
          </div>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="text-xl md:text-2xl font-bold text-white tracking-tight cursor-pointer"
          >
            Build42
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors uppercase tracking-widest text-[10px]"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-4 border-l border-slate-800 pl-8">
            {showEditToggle && (
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[10px] font-bold uppercase tracking-widest group ${isEditMode
                  ? 'bg-primary-600 text-white border-primary-400 shadow-[0_0_20px_rgba(99,102,241,0.5)]'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500 hover:bg-slate-800'
                  }`}
              >
                <Sparkles size={14} className={isEditMode ? 'animate-pulse text-primary-200' : 'text-slate-500'} />
                <span>{isEditMode ? 'Edit Active' : 'AI Edit'}</span>
                {isEditMode ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
              </button>
            )}
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="px-5 py-2.5 bg-white text-slate-900 rounded-lg text-xs font-bold hover:bg-slate-200 transition-all"
            >
              Connect
            </a>
          </div>
        </nav>

        {/* Mobile Actions (Toggle + Hamburger) */}
        <div className="flex lg:hidden items-center gap-3">
          {showEditToggle && (
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[10px] font-bold uppercase tracking-widest group ${isEditMode
                ? 'bg-primary-600 text-white border-primary-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
            >
              <Sparkles size={14} className={isEditMode ? 'animate-pulse' : ''} />
              <span className="hidden sm:inline-block">{isEditMode ? 'Editing' : 'AI Edit'}</span>
              {isEditMode ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
            </button>
          )}

          <button
            className="text-slate-300 p-2 hover:bg-slate-900 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-6 py-8 space-y-6 shadow-2xl animate-fade-in absolute top-20 left-0 right-0">
          <div className="space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="block text-xl font-bold text-slate-300 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-6 border-t border-slate-800">
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="block w-full py-4 bg-white text-slate-900 rounded-xl text-center font-bold text-lg hover:bg-slate-200 transition-colors"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
