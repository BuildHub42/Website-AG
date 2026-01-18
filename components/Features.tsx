import React from 'react';
import { MagicText } from './MagicText';
import { Server, Zap, Globe } from 'lucide-react';

const CapabilityCard: React.FC<{ icon: React.ReactNode, title: string, subtitle: string, desc: string, delay: string }> = ({ icon, title, subtitle, desc, delay }) => (
  <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-primary-500/50 transition-all hover:bg-slate-800/50 group animate-slide-up flex flex-col h-full" style={{ animationDelay: delay }}>
    <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/20">
      {icon}
    </div>
    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
      <MagicText initialText={title} />
    </h3>
    <h4 className="text-primary-400 font-medium mb-4 text-xs sm:text-sm uppercase tracking-wider">
      <MagicText initialText={subtitle} />
    </h4>
    <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
      <MagicText initialText={desc} multiline />
    </p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            <MagicText initialText="Core Capabilities" />
          </h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <CapabilityCard 
            icon={<Server size={32} />}
            title="Technical Architecture & Engineering"
            subtitle="The Blueprint for Scale"
            desc="We provide the specialized technical guidance needed to build future-proof systems. From auditing legacy stacks to architecting new computational engines, we ensure your infrastructure is robust, secure, and ready for exponential data growth."
            delay="0s"
          />
          <CapabilityCard 
            icon={<Zap size={32} />}
            title="Strategic Operations & Execution"
            subtitle="The Engine for Velocity"
            desc="We translate ambition into action. Our team applies decades of operational experience to streamline governance, navigate regulatory complexities, and accelerate commercialization—removing the friction that kills early-stage ventures."
            delay="0.1s"
          />
           <CapabilityCard 
            icon={<Globe size={32} />}
            title="Global Ecosystem & Strategic Alliances"
            subtitle="The Keys to Access"
            desc="Technology means nothing without adoption. We leverage an extensive network across governments, academia, and private enterprise to secure the pilot programs, capital partnerships, and talent pipelines necessary for rapid market entry."
            delay="0.2s"
          />
        </div>
      </div>
    </section>
  );
};