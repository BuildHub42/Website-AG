
import React, { useState } from 'react';
import { MagicText } from './MagicText';
import { Mail, MapPin, Loader2, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSchedule = () => {
    window.location.href = "mailto:hello@build42.com?subject=Consultation%20Request";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            <MagicText initialText="Ready to Execute?" />
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
            <MagicText initialText="Whether you are seeking acceleration for a new concept or strategic transformation for an existing enterprise, the first step is a conversation." multiline />
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={scrollToForm}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-all shadow-lg shadow-primary-500/20 active:scale-95 text-center"
            >
                <MagicText initialText="Apply for Acceleration" as="span" />
            </button>
             <button 
                onClick={handleSchedule}
                className="px-6 py-3 bg-transparent border border-slate-600 hover:border-white text-white rounded-lg font-semibold transition-all active:scale-95 text-center"
             >
                <MagicText initialText="Schedule a Consultation" as="span" />
            </button>
          </div>

          <div className="space-y-6 border-t border-slate-800 pt-8">
            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary-400 shrink-0">
                <Mail size={20} />
              </div>
              <MagicText initialText="hello@build42.com" className="break-all" />
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary-400 shrink-0">
                <MapPin size={20} />
              </div>
              <a 
                href="https://www.google.com/maps/place/Melbourne,+FL" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors border-b border-transparent hover:border-primary-400"
              >
                <MagicText initialText="Melbourne, Florida, USA" as="span" />
              </a>
            </div>
          </div>
        </div>

        <div id="contact-form" className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl min-h-[480px] flex flex-col justify-center">
            {formStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
                    <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Request Initiated</h3>
                    <p className="text-slate-400 max-w-xs mx-auto">We have received your details. A strategic partner will contact you shortly.</p>
                    <button 
                        onClick={() => setFormStatus('idle')}
                        className="mt-6 px-6 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors border border-slate-700 rounded-full hover:bg-slate-800"
                    >
                        Send another request
                    </button>
                </div>
            ) : (
              <form className="space-y-4 animate-fade-in" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">First Name</label>
                    <input required type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Last Name</label>
                    <input required type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Organization / Venture</label>
                  <input required type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all" placeholder="Company Name" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Message</label>
                  <textarea required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all h-32 resize-none" placeholder="Tell us about your venture or strategic needs..." />
                </div>

                <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Processing...
                      </>
                  ) : (
                      'Initiate Request'
                  )}
                </button>
              </form>
            )}
        </div>
      </div>
    </section>
  );
};
