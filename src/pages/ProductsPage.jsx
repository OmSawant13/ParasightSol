import React, { useState } from 'react';
import {
  GraduationCap,
  Receipt,
  Stethoscope,
  BookOpen,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  ArrowRight,
  Database,
  Lock,
  Cloud,
  Sparkles,
  Maximize2,
  X,
  ExternalLink,
  Layers
} from 'lucide-react';
import { products } from '../data/content';

export default function ProductsPage({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);

  const getProductIcon = (id) => {
    switch (id) {
      case 'edutech': return <GraduationCap className="w-5 h-5 text-emerald-400" />;
      case 'billcloud': return <Receipt className="w-5 h-5 text-emerald-400" />;
      case 'cloudclin': return <Stethoscope className="w-5 h-5 text-emerald-400" />;
      case 'classesmanager': return <BookOpen className="w-5 h-5 text-emerald-400" />;
      default: return <GraduationCap className="w-5 h-5 text-emerald-400" />;
    }
  };

  const current = products[activeTab];

  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-offwhite">

      {/* Page Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
          Proprietary Cloud Platforms
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-graphite mt-4">
          Four battle-tested software suites engineered for scale.
        </h1>
        <p className="mt-4 text-base text-grey leading-relaxed font-normal">
          Designed from the ground up for Indian compliance, institutional workflows, and high-concurrency environments. Every platform is available as a managed cloud subscription or custom enterprise deployment.
        </p>
      </div>

      {/* Segmented Tab Controls */}
      <div className="flex items-center gap-2.5 p-2 bg-offwhite-muted/60 border border-offwhite-border rounded-2xl overflow-x-auto no-scrollbar shadow-xs">
        {products.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveTab(idx)}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${activeTab === idx
              ? 'bg-graphite text-offwhite shadow-md border border-graphite ring-2 ring-emerald-500/50 font-black'
              : 'text-grey hover:text-graphite hover:bg-white/80'
              }`}
          >
            <span>{p.title}</span>
            <span className={`text-xs font-mono px-2.5 py-1 rounded-md font-bold ${activeTab === idx ? 'bg-emerald-600 text-white font-black' : 'bg-offwhite text-grey'
              }`}>
              {p.version}
            </span>
          </button>
        ))}
      </div>

      {/* Main Product Deep-Dive Card */}
      <div className="spotlight-card rounded-3xl p-6 sm:p-10 lg:p-12 bg-white border border-offwhite-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Details Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3.5">
              <span className="text-xs sm:text-sm font-mono font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                {current.category}
              </span>
              <span className="text-xs sm:text-sm font-mono text-grey font-semibold">
                Production Architecture • {current.version}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-graphite flex items-center justify-center shadow-md flex-shrink-0 border border-graphite-subtle">
                {getProductIcon(current.id)}
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-graphite tracking-tight">
                  {current.title}
                </h2>
                <p className="text-base sm:text-lg font-bold text-emerald-800 mt-1">{current.subtitle}</p>
              </div>
            </div>

            <p className="text-grey text-base sm:text-lg leading-relaxed">
              {current.description}
            </p>

            <div className="space-y-4 pt-3">
              <h4 className="text-sm font-black text-graphite uppercase tracking-wider font-mono">
                Key Production Modules & Capabilities
              </h4>
              <div className="space-y-3">
                {current.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3.5 text-sm sm:text-base text-graphite font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-3.5 pt-3">
              {current.mockMetrics.map((m, i) => (
                <div key={i} className="bg-offwhite p-4 rounded-xl border border-offwhite-border">
                  <span className="text-xs text-grey font-bold block truncate">{m.label}</span>
                  <p className="text-xl sm:text-2xl font-black text-emerald-800 mt-1 font-mono">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="pt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-lg hover:scale-[1.03] transition-all shimmer-btn border border-emerald-500"
              >
                <Calendar className="w-5 h-5 text-white" />
                <span>Request {current.title} Demonstration</span>
              </button>
            </div>
          </div>

          {/* Screenshot & Architecture Column */}
          <div className="lg:col-span-6 space-y-6">

            {/* Real Dashboard Screenshot Window */}
            <div className="rounded-2xl overflow-hidden border border-offwhite-border shadow-lg bg-graphite group">
              {/* Window Header */}
              <div className="bg-graphite-surface px-4 py-2.5 flex items-center justify-between border-b border-graphite-subtle">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-graphite/60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-graphite/40"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 text-xs font-mono text-offwhite font-semibold">{current.id}.parasight.app</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxImg(current.image)}
                  className="inline-flex items-center gap-1.5 text-xs text-white hover:text-emerald-300 font-bold bg-graphite/80 hover:bg-black px-2.5 py-1 rounded-md transition-colors border border-graphite-subtle"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge</span>
                </button>
              </div>

              {/* High-DPI Screenshot Image */}
              <div
                className="relative cursor-pointer overflow-hidden bg-graphite"
                onClick={() => setLightboxImg(current.image)}
              >
                <img
                  src={current.image}
                  alt={`${current.title} interface capture`}
                  className="w-full h-auto max-h-[380px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-graphite/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs font-mono text-white bg-emerald-600 px-3 py-1 rounded-full font-black shadow-md">
                    Click to inspect full resolution dashboard
                  </span>
                </div>
              </div>

              {/* Footer bar */}
              <div className="bg-pine px-5 py-3 flex items-center justify-between text-xs sm:text-sm font-mono text-emerald-200/90 border-t border-emerald-950">
                <span>Status: Enterprise Cloud Node</span>
                <span className="text-grey font-bold">99.9% Production SLA</span>
              </div>
            </div>

            {/* Technical Stack Highlights */}
            <div className="bg-offwhite rounded-2xl p-6 border border-offwhite-border space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-graphite font-black">
                <Database className="w-5 h-5 text-emerald-700" />
                <span className="text-sm sm:text-base">Enterprise Technical Specifications</span>
              </div>
              <div className="space-y-2 text-grey font-mono text-xs sm:text-sm">
                <div className="flex justify-between border-b border-offwhite-border pb-1.5">
                  <span>• Database Engine:</span>
                  <span className="text-graphite font-bold">PostgreSQL Relational Storage</span>
                </div>
                <div className="flex justify-between border-b border-offwhite-border pb-1.5">
                  <span>• Access Security:</span>
                  <span className="text-graphite font-bold">Role-Based Access Control (RBAC)</span>
                </div>
                <div className="flex justify-between border-b border-offwhite-border pb-1">
                  <span>• Encryption:</span>
                  <span className="text-graphite font-bold">256-Bit SSL + Encrypted Backups</span>
                </div>
                <div className="flex justify-between">
                  <span>• Reporting Engine:</span>
                  <span className="text-graphite font-bold">Automated PDF, Excel & Print Templates</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-offwhite border border-offwhite-border rounded-xl text-graphite text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-graphite flex-shrink-0 mt-0.5" />
              <span className="font-medium text-grey">Includes 12 months complimentary version upgrades, on-premise staff onboarding, and daily encrypted cloud backups.</span>
            </div>

          </div>

        </div>
      </div>

      {/* All 4 Platforms at a Glance */}
      <div className="space-y-6 pt-8 border-t border-offwhite-border">
        <div>
          <span className="text-xs font-mono font-bold tracking-wider text-grey uppercase bg-white border border-offwhite-border px-3 py-1 rounded-full">
            Full Product Lineup
          </span>
          <h3 className="text-2xl font-black text-graphite tracking-tight mt-3">
            Compare all 4 Parasight software platforms.
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, idx) => (
            <div
              key={p.id}
              onClick={() => setActiveTab(idx)}
              className={`rounded-3xl border p-6 sm:p-7 transition-all cursor-pointer bg-white flex flex-col justify-between shadow-xs ${activeTab === idx
                ? 'border-emerald-500 shadow-emerald-glow/20 ring-2 ring-emerald-500/40'
                : 'border-offwhite-border hover:border-emerald-400 hover:shadow-md'
                }`}
            >
              <div>
                <div className="rounded-2xl overflow-hidden border border-offwhite-border mb-4 bg-graphite">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-36 object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 font-bold px-2.5 py-0.5 rounded-full inline-block">{p.version}</span>
                <h4 className="text-xl font-black text-graphite mt-2">{p.title}</h4>
                <p className="text-sm text-grey line-clamp-2 mt-1.5 leading-relaxed">{p.subtitle}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-offwhite-border flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-grey">{p.category}</span>
                <span className="text-sm font-bold text-emerald-700">Explore →</span>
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
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-offwhite-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-graphite text-offwhite px-5 py-3 flex items-center justify-between border-b border-graphite-surface">
              <span className="text-xs font-mono font-semibold text-grey">
                Parasight Solutions • High-Resolution Production Interface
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
            <div className="p-2 sm:p-4 max-h-[80vh] overflow-auto flex items-center justify-center bg-graphite">
              <img
                src={lightboxImg}
                alt="Enlarged screenshot preview"
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
