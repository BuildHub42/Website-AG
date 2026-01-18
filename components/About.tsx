
import React from 'react';
import { MagicText } from './MagicText';
import { Users, Briefcase } from 'lucide-react';

const LogoItem: React.FC<{ name: string }> = ({ name }) => (
    <div className="text-xl sm:text-2xl font-bold text-slate-600 hover:text-slate-400 transition-colors select-none">
        {name}
    </div>
);

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro */}
        <div className="max-w-4xl mb-24">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                <MagicText initialText="Operators First, Advisors Second" />
            </h2>
            <div className="text-lg sm:text-xl text-slate-300 leading-relaxed space-y-6">
                <p>
                    <MagicText initialText="Build42 Labs is a venture accelerator and advisory platform specializing in data, AI, agentic systems, and enterprise applications. Headquartered at the Florida Space Coast, with a strategic hub in Paris, France, we help technology startups scale, governments and businesses adopt advanced AI and data strategies, and organizations leverage global development capabilities." multiline />
                </p>
                <div className="pl-6 border-l-4 border-slate-800">
                    <p className="text-slate-400 text-base sm:text-lg">
                        <MagicText initialText="Founded by senior executives with leadership experience at Oracle, SAP, SAS, General Electric, and Deutsche Telekom — and deep expertise in AI, data, and enterprise technology — Build42 empowers founders, policymakers, and corporate leaders with operator-led guidance, U.S. market access, and execution support through global centers of excellence and strategic relationships with elite academic institutions and tech hubs." multiline />
                    </p>
                </div>
                <p>
                    <MagicText initialText="At the heart of Build42 is a collaborative ecosystem where startups, investors, corporates, and governments help each other succeed — building a community of shared growth, innovation, and opportunity." multiline />
                </p>
            </div>
        </div>

        {/* Leadership */}
        <div className="mb-32 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 rounded-3xl border border-slate-800/50 -z-10"></div>
            
            <div className="p-8 md:p-12 lg:p-16 grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-primary-400 text-xs font-medium uppercase tracking-wider">
                         <Users size={14} />
                         <MagicText initialText="Executive Council" />
                    </div>
                    
                    <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                        <MagicText initialText="A Collective of Industry Veterans" />
                    </h3>
                    
                    <div className="space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg">
                        <p>
                            <MagicText initialText="Build42 is led by a council of founding partners with extensive operational and management experience across both the 'Big Tech' sector and the global startup ecosystem. Based between the USA and France, this group specializes in bridging the gap between technical innovation and commercial scalability." multiline />
                        </p>
                        <p>
                            <MagicText initialText="Having managed operations in the USA and around the world, our leadership brings a unique dual perspective: the structural discipline of global enterprise and the agile execution of venture building. They lead the firm’s strategic direction, ensuring that every venture and consultation delivers measurable operational value." multiline />
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-5">
                    <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-primary-500/30 transition-colors duration-300">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                         
                         <div className="relative z-10">
                             <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-primary-400 mb-6 border border-slate-800">
                                <Briefcase size={24} />
                             </div>
                             
                             <h4 className="text-white font-bold text-xl mb-4">
                                <MagicText initialText="Strategic Focus" />
                             </h4>
                             
                             <p className="text-slate-300 mb-6 leading-relaxed">
                                <MagicText initialText="The leadership team holds deep expertise in business strategy, technical engineering, product development, and finance." multiline />
                             </p>
                             
                             <div className="pt-6 border-t border-slate-900">
                                 <p className="text-slate-500 text-sm font-medium">
                                    <MagicText initialText="Methodologies: Cutting-edge & Commercially Viable" />
                                 </p>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Partners / DNA */}
        <div className="border-t border-slate-800 pt-16">
            <p className="text-center text-slate-500 text-xs sm:text-sm font-medium uppercase tracking-widest mb-10">
                <MagicText initialText="Our Collective DNA: Proven execution at" />
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 sm:gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
                <LogoItem name="ORACLE" />
                <LogoItem name="SAP" />
                <LogoItem name="SAS" />
                <LogoItem name="General Electric" />
                <LogoItem name="Deutsche Telekom" />
            </div>
        </div>
      </div>
    </section>
  );
};
