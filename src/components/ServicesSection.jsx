import React from 'react';
import { 
  Code2, Palette, Cpu, Smartphone, TrendingUp, ShieldCheck, 
  GraduationCap, PenTool, Briefcase, Layers, ArrowUpRight, ArrowRight 
} from 'lucide-react';
import { services } from '../data/content';

export default function ServicesSection({ onOpenQuote }) {
  const getIcon = (name) => {
    switch (name) {
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'PenTool': return <PenTool className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      default: return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 relative bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-zinc-500 uppercase bg-zinc-100 border border-zinc-200 px-3 py-1 rounded-full">
              Full-Stack Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight mt-3">
              10 Specialized Digital Services
            </h2>
          </div>
          <p className="text-zinc-600 text-sm sm:text-base max-w-md">
            Delivering clean architectural design, responsive frontend engineering, custom API backends, and targeted search visibility.
          </p>
        </div>

        {/* Bento Grid - Notion/Dub White Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc) => {
            const isWide = svc.id === "10";
            return (
              <div
                key={svc.id}
                className={`bg-white border border-zinc-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-zinc-300 transition-all ${
                  isWide ? 'sm:col-span-2 lg:col-span-3 bg-gradient-to-r from-white via-zinc-50/50 to-white' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                      {getIcon(svc.icon)}
                    </div>
                    <span className="text-xs font-mono font-medium text-zinc-400 group-hover:text-zinc-700 transition-colors">
                      #{svc.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 mb-2 group-hover:text-black">
                    {svc.title}
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {svc.deliverables.map((d, i) => (
                      <span 
                        key={i} 
                        className="text-[11px] bg-zinc-100 border border-zinc-200/80 text-zinc-700 px-2.5 py-0.5 rounded-md font-medium"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {isWide ? (
                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                      <span className="text-xs text-zinc-500 font-medium">Ready for bespoke enterprise architecture?</span>
                      <button
                        type="button"
                        onClick={onOpenQuote}
                        className="inline-flex items-center gap-2 bg-zinc-900 text-white hover:bg-black font-medium text-xs px-5 py-2.5 rounded-full transition-all shadow-sm"
                      >
                        <span>Discuss Custom Architecture</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                      <span className="font-medium">{svc.badge}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
