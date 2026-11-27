import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Maximize2, X, Globe, CheckCircle2 } from 'lucide-react';
import { portfolio } from '../data/content';

export default function PortfolioPage({ onOpenQuote }) {
  const [filter, setFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const categories = ['All', 'Education', 'Tech & E-Commerce', 'Marine Logistics', 'Healthcare', 'Corporate', 'Real Estate'];

  const filtered = filter === 'All'
    ? portfolio
    : portfolio.filter(p => p.categoryLabel.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 bg-offwhite">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-offwhite-border">
        <div className="max-w-2xl">
          <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
            Verified Production Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-graphite mt-4">
            15+ Production Case Studies & Deployments.
          </h1>
          <p className="mt-3 text-base text-grey font-normal">
            A comprehensive catalog of educational portals, corporate platforms, maritime shipping systems, and commercial web applications delivered by Parasight Solutions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-offwhite-border rounded-2xl shadow-2xs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${filter === cat
                ? 'bg-pine text-white shadow-xs font-black'
                : 'text-grey hover:text-graphite hover:bg-offwhite'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 15 Verified Projects with Real Screenshots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item, idx) => {
          const cleanUrl = item.url ? item.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

          return (
            <div
              key={idx}
              className="spotlight-card rounded-3xl overflow-hidden bg-white flex flex-col justify-between group border border-offwhite-border shadow-xs hover:border-emerald-500 hover:shadow-emerald-glow/20 transition-all"
            >
              {/* Browser Mockup Window with Screenshot */}
              <div className="bg-graphite border-b border-offwhite-border overflow-hidden relative">
                {/* Browser Top Bar */}
                <div className="bg-offwhite px-4 py-2.5 flex items-center justify-between border-b border-offwhite-border">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite/40"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-graphite/30"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  </div>
                  <span className="text-xs font-mono text-grey truncate max-w-[190px] font-medium">
                    {cleanUrl || 'production-system'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxImg(item.image)}
                    className="text-grey hover:text-graphite transition-colors"
                    title="Enlarge screenshot"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Screenshot with Click to Enlarge */}
                <div
                  className="cursor-pointer overflow-hidden relative bg-graphite"
                  onClick={() => setLightboxImg(item.image)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-52 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-graphite/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-emerald-600 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Expand View</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-xs sm:text-sm font-mono text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 font-bold">
                      {item.categoryLabel}
                    </span>
                    <span className="text-xs font-mono text-grey font-bold">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-grey leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer with Links */}
                <div className="mt-7 pt-4 border-t border-offwhite-border flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full font-bold flex items-center gap-2 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Live Production</span>
                  </span>

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-offwhite bg-graphite hover:bg-black px-3 py-1.5 rounded-lg border border-graphite-surface transition-all shadow-xs"
                      aria-label={`Visit ${item.title}`}
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-grey font-medium">On-Premise</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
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
                Parasight Solutions • Production Client Deployment Capture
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
