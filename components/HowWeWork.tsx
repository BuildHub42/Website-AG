import React from 'react';
import { MagicText } from './MagicText';
import { Rocket, Building2, CheckCircle2 } from 'lucide-react';

const TrackItem: React.FC<{ title: string, items: {header: string, text: string}[] }> = ({ title, items }) => (
    <div className="space-y-6">
        <h4 className="text-lg font-bold text-white border-b border-slate-700 pb-2 mb-4">
            <MagicText initialText={title} />
        </h4>
        <ul className="space-y-6">
            {items.map((item, idx) => (
                <li key={idx} className="flex gap-4">
                    <CheckCircle2 className="text-primary-500 shrink-0 mt-1" size={20} />
                    <div>
                        <strong className="block text-white mb-1"><MagicText initialText={item.header} /></strong>
                        <span className="text-slate-400 text-sm leading-relaxed"><MagicText initialText={item.text} multiline /></span>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

export const HowWeWork: React.FC = () => {
  return (
    <section id="methodology" className="py-24 px-6 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            <MagicText initialText="Engineered for the Global Economy" />
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            <MagicText initialText="Our methodology is adapted from the rigorous operational standards of the world’s leading technology and infrastructure firms." multiline />
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Track 01 */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-primary-500/30 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Rocket size={120} />
                </div>
                <div className="relative z-10">
                    <div className="text-primary-500 font-mono text-sm mb-2">TRACK 01</div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2"><MagicText initialText="The Venture Engine" /></h3>
                    <p className="text-slate-400 mb-8 italic text-sm sm:text-base"><MagicText initialText="For Startups & New Concepts" /></p>
                    
                    <p className="text-slate-300 mb-8 border-l-2 border-primary-500 pl-4 text-sm sm:text-base">
                        <MagicText initialText="We apply the discipline of enterprise engineering to the agility of early-stage ventures. We do not just launch; we follow through." multiline />
                    </p>

                    <TrackItem 
                        title="Core Process"
                        items={[
                            { header: "Validation & Diligence", text: "We stress-test business models using frameworks derived from global tech giants, ensuring technical feasibility before capital is deployed." },
                            { header: "Accelerated Market Entry", text: "Leveraging our Transatlantic network, we bypass the 'cold start' phase, connecting ventures directly with decision-makers in the US and Europe." },
                            { header: "Operational Architecture", text: "We build startups with the governance, compliance, and structure required for eventual acquisition by Fortune 500 entities." }
                        ]}
                    />
                </div>
            </div>

            {/* Track 02 */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-purple-500/30 transition-colors">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Building2 size={120} />
                </div>
                <div className="relative z-10">
                    <div className="text-purple-500 font-mono text-sm mb-2">TRACK 02</div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2"><MagicText initialText="The Enterprise Optimizer" /></h3>
                    <p className="text-slate-400 mb-8 italic text-sm sm:text-base"><MagicText initialText="For Governments & Legacy Organizations" /></p>
                    
                     <p className="text-slate-300 mb-8 border-l-2 border-purple-500 pl-4 text-sm sm:text-base">
                        <MagicText initialText="We bring a founder’s velocity to complex environments. We navigate bureaucracy with precision to unlock hidden value." multiline />
                    </p>

                    <TrackItem 
                        title="Core Process"
                        items={[
                            { header: "The 'Operator' Audit", text: "We assess technical debt and operational bottlenecks with the expertise of seasoned CTOs and COOs." },
                            { header: "Strategic Modernization", text: "We redesign legacy workflows to allow for data-native execution without disrupting core business continuity." },
                            { header: "Cross-Border Execution", text: "Bridging the gap between American innovation speeds and European regulatory frameworks, we help global organizations implement change effectively." }
                        ]}
                    />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};