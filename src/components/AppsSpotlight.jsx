import React from 'react';
import { Smartphone, CheckCircle, ExternalLink, Download, Layers } from 'lucide-react';
import { apps } from '../data/content';

export default function AppsSpotlight({ onOpenQuote }) {
  return (
    <section id="apps" className="py-20 bg-white border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono mb-3">
            <span>Mobile Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            Native Android Applications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            High-performance mobile solutions built natively for Google Play, delivering seamless offline storage, push notifications, and low-latency API sync.
          </p>
        </div>

        {/* 3 Apps Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {apps.map((app) => (
            <div 
              key={app.id}
              className="notion-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Header with App Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-900 group-hover:scale-105 transition-transform shadow-2xs">
                    <Smartphone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200 font-medium">
                    {app.stats}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-emerald-700 font-semibold mb-1">
                  {app.category}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 tracking-tight">
                  {app.title}
                </h3>
                <p className="text-xs text-zinc-500 font-medium mt-0.5">
                  {app.tagline}
                </p>

                <p className="mt-4 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {app.description}
                </p>

                {/* Features checklist */}
                <div className="mt-5 space-y-2 pt-4 border-t border-zinc-100">
                  {app.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-zinc-700">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-xs text-zinc-400 font-mono">Google Play Verified</span>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-black group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Inquire Build</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
