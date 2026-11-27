import React, { useState } from 'react';
import { GraduationCap, Receipt, Stethoscope, BookOpen, CheckCircle2, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { products } from '../data/content';

export default function ProductsShowcase({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState('edutech');

  const currentProduct = products.find(p => p.id === activeTab) || products[0];

  const getTabIcon = (id) => {
    switch (id) {
      case 'edutech': return <GraduationCap className="w-4 h-4" />;
      case 'billcloud': return <Receipt className="w-4 h-4" />;
      case 'cloudclin': return <Stethoscope className="w-4 h-4" />;
      case 'classesmanager': return <BookOpen className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <section id="products" className="py-20 lg:py-28 relative bg-white border-y border-zinc-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-semibold tracking-wider text-zinc-500 uppercase bg-zinc-100 border border-zinc-200/80 px-3 py-1 rounded-full">
            Proprietary SaaS Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight mt-3">
            Production Software Suites
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed">
            In-house software platforms engineered to automate academic operations, GST billing & inventory, outpatient clinic EHR, and coaching academies.
          </p>
        </div>

        {/* Tab Controls - Dub.co Segmented Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-full bg-zinc-100 border border-zinc-200/80 max-w-2xl mx-auto mb-12 shadow-xs">
          {products.map((p) => {
            const isActive = activeTab === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveTab(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200 font-semibold'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'
                }`}
              >
                {getTabIcon(p.id)}
                <span>{p.title}</span>
              </button>
            );
          })}
        </div>

        {/* Product Card Container - Notion / Dub Card */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 font-mono">
                  {currentProduct.category}
                </span>
                <span className="text-xs text-zinc-500 font-mono">{currentProduct.version} • Cloud Architecture</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                {currentProduct.title} — {currentProduct.subtitle}
              </h3>

              <p className="text-zinc-600 leading-relaxed text-sm">
                {currentProduct.description}
              </p>

              <div className="space-y-2.5 pt-1">
                {currentProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-black text-white font-medium text-xs px-5 py-2.5 rounded-full transition-all shadow-sm hover:scale-[1.02]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request {currentProduct.title} Demo</span>
                </button>
              </div>
            </div>

            {/* Visual Mockup Dashboard (Dub.co Style) */}
            <div className="lg:col-span-6 bg-zinc-50 rounded-2xl border border-zinc-200 p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 text-xs font-mono text-zinc-500">{currentProduct.id}.portal/v2</span>
                </div>
                <span className="text-[10px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Online & Active
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {currentProduct.mockMetrics.map((m, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-zinc-200/80 shadow-2xs">
                    <span className="text-[10px] font-medium text-zinc-500 block">{m.label}</span>
                    <p className="text-base sm:text-lg font-bold text-zinc-900 mt-0.5 tracking-tight">{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white p-4 rounded-xl border border-zinc-200/80 text-xs space-y-2.5 font-mono shadow-2xs">
                <div className="flex justify-between text-zinc-600">
                  <span>Database Engine:</span>
                  <span className="font-semibold text-emerald-600">PostgreSQL / Cloud Sync</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Role Permissions:</span>
                  <span className="text-zinc-900 font-semibold">Granular RBAC</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Automated Backups:</span>
                  <span className="text-zinc-900 font-semibold">Continuous Multi-Region</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
