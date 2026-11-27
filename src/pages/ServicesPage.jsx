import React, { useState } from 'react';
import {
  Code2, Palette, Cpu, Smartphone, TrendingUp, ShieldCheck,
  GraduationCap, PenTool, Briefcase, Layers, ArrowRight,
  Download, CheckCircle2, Maximize2, X
} from 'lucide-react';
import { services, mobileApps } from '../data/content';

export default function ServicesPage({ onOpenQuote }) {
  const [lightboxImg, setLightboxImg] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Capabilities (10)' },
    { id: 'web', label: 'Web & UI/UX' },
    { id: 'software', label: 'Software & Mobile' },
    { id: 'cloud', label: 'Cloud & Commerce' },
    { id: 'growth', label: 'Marketing & Training' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => {
        if (selectedCategory === 'growth') return s.category === 'growth' || s.category === 'training' || s.category === 'design';
        return s.category === selectedCategory;
      });

  const getServiceIcon = (name) => {
    switch (name) {
      case 'Code2': return <Code2 className="w-6 h-6 text-emerald-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-emerald-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-emerald-400" />;
      case 'PenTool': return <PenTool className="w-6 h-6 text-emerald-400" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-emerald-400" />;
      case 'Layers': return <Layers className="w-6 h-6 text-emerald-400" />;
      default: return <Code2 className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-offwhite">

      {/* Page Header */}
      <div className="max-w-4xl">
        <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-300">
          Capabilities Catalog
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-graphite mt-5 leading-[1.12]">
          10 Full-Stack Digital & Software Engineering Services.
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-grey leading-relaxed font-normal">
          From custom cloud backends and responsive React applications to native Android binaries and search engine growth, our 100% in-house engineering team delivers with precision.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'bg-pine text-white border border-emerald-900 shadow-md font-black'
                : 'bg-white hover:bg-emerald-50 text-graphite border border-offwhite-border hover:border-emerald-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 10 Services Bento Grid with Spotlight Animation & Elevated Design */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((svc) => (
          <div
            key={svc.id}
            className="spotlight-card rounded-3xl p-8 sm:p-10 bg-white flex flex-col justify-between group border border-offwhite-border shadow-xs hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden"
          >
            {/* Monospace Watermark Number in background */}
            <span className="absolute top-5 right-6 text-5xl font-black font-mono text-emerald-950/5 group-hover:text-emerald-700/15 transition-colors select-none pointer-events-none">
              #{svc.id}
            </span>

            <div>
              {/* Icon Container & Badge Header */}
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white border border-offwhite-border text-graphite shadow-xs flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  {getServiceIcon(svc.icon)}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-300 whitespace-nowrap flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {svc.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">
                {svc.title}
              </h3>

              <p className="text-sm sm:text-base text-grey mt-3 leading-relaxed">
                {svc.description}
              </p>

              {/* Tech Architecture Stack Pill */}
              <div className="mt-4 pt-3 border-t border-offwhite-border">
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-pine bg-emerald-50/90 border border-emerald-200/80 px-3 py-1.5 rounded-xl">
                  <span className="text-emerald-600">⚡ Stack:</span>
                  <span>{svc.techStack}</span>
                </span>
              </div>

              {/* Key Deliverables Chips */}
              <div className="mt-5 space-y-2">
                <span className="text-xs font-mono text-emerald-800 uppercase tracking-wider block font-bold">Key Deliverables</span>
                <div className="flex flex-wrap gap-2">
                  {svc.deliverables.map((d, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-offwhite border border-offwhite-border group-hover:border-emerald-200 text-graphite px-3 py-1 rounded-lg font-semibold group-hover:bg-emerald-50/50 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{d}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action Row: Metric Tag + Engage Service Button */}
            <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-mono text-emerald-900 bg-emerald-100/70 px-3 py-1.5 rounded-xl border border-emerald-300 font-bold whitespace-nowrap">
                {svc.metric}
              </span>
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold bg-offwhite group-hover:bg-emerald-600 group-hover:text-white text-graphite border border-offwhite-border group-hover:border-emerald-500 px-4 py-2 rounded-full transition-all shadow-2xs whitespace-nowrap flex-shrink-0"
              >
                <span>Engage Service</span>
                <ArrowRight className="w-3.5 h-3.5 text-grey group-hover:text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Apps Spotlight Section with Authentic Android Smartphone Mockups */}
      <div id="mobile" className="pt-12 border-t border-offwhite-border space-y-10">
        <div>
          <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
            Mobile Engineering Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-graphite mt-3">
            Native Android Applications in Active Production
          </h2>
          <p className="mt-2 text-sm text-grey max-w-2xl">
            High-performance mobile solutions built natively for Google Play, with local SQLite caching, push notification gateways, and low-latency REST API sync.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mobileApps.map((app, idx) => (
            <div key={idx} className="spotlight-card rounded-3xl overflow-hidden bg-white flex flex-col justify-between border border-offwhite-border shadow-xs hover:shadow-lg transition-all group">

              {/* Smartphone Frame with Screenshot */}
              <div className="bg-graphite p-6 flex flex-col items-center justify-center border-b border-graphite-surface relative">
                {/* Phone Shell */}
                <div className="w-56 rounded-[2.5rem] bg-graphite-surface p-2.5 shadow-2xl border-4 border-graphite-subtle relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  {/* Notch / Status Bar */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-graphite rounded-full z-20 flex items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-graphite-subtle"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>

                  {/* App Screen */}
                  <div
                    className="rounded-[2rem] overflow-hidden bg-graphite-deep cursor-pointer relative"
                    onClick={() => setLightboxImg(app.image)}
                  >
                    <img
                      src={app.image}
                      alt={app.title}
                      className="w-full h-80 object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-graphite/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/95 text-graphite text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-md backdrop-blur-xs flex items-center gap-1.5">
                        <Maximize2 className="w-4 h-4 text-graphite" />
                        <span>Inspect Screen</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating App Icon Badge */}
                {app.logo && (
                  <div className="absolute bottom-3 right-6 w-14 h-14 rounded-2xl bg-white p-1.5 shadow-xl border border-offwhite-border flex items-center justify-center">
                    <img
                      src={app.logo}
                      alt={`${app.title} logo`}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-8 sm:p-9 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-offwhite-border mb-4">
                    <span className="text-xs sm:text-sm font-mono text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-black">
                      Google Play Production
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-grey font-bold">{app.category}</span>
                  </div>

                  <h3 className="text-2xl font-black text-graphite mt-1">{app.title}</h3>
                  <p className="text-sm sm:text-base text-grey mt-2.5 leading-relaxed">{app.description}</p>

                  <div className="mt-6 space-y-2.5 pt-4 border-t border-offwhite-border">
                    {app.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-graphite font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-offwhite-border">
                  <button
                    type="button"
                    onClick={onOpenQuote}
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base py-4 rounded-full transition-all shadow-md hover:scale-[1.02] border border-emerald-500 shimmer-btn"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>Request Custom Mobile Build</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-graphite/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-offwhite-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-graphite text-offwhite px-5 py-3 flex items-center justify-between border-b border-graphite-surface">
              <span className="text-xs font-mono font-semibold text-grey">
                Parasight Solutions • Production Mobile Android Capture
              </span>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="p-1 rounded-lg bg-graphite-surface hover:bg-graphite-subtle text-offwhite transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="p-4 max-h-[80vh] overflow-auto flex items-center justify-center bg-graphite">
              <img
                src={lightboxImg}
                alt="Enlarged mobile app screenshot"
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
