import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { portfolio } from '../data/content';

export default function PortfolioGrid({ onOpenQuote }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Education', 'Tech & E-Commerce', 'Marine Logistics', 'Healthcare', 'Corporate', 'Real Estate'];

  const filtered = filter === 'All' 
    ? portfolio 
    : portfolio.filter(p => p.categoryLabel.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="portfolio" className="py-20 bg-zinc-50/60 border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-700 text-xs font-mono mb-3 shadow-2xs">
              <span>Verified Client Deployments</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              15+ Production Portfolios
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600">
              A curated catalog of enterprise applications, educational portals, and web architectures delivered by Parasight Solutions.
            </p>
          </div>

          {/* Filter Pills - Notion Style */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-zinc-200/80 rounded-xl shadow-2xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 15 Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => {
            const cleanUrl = item.url ? item.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

            return (
              <div
                key={idx}
                className="notion-card rounded-2xl p-6 bg-white flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono text-zinc-500 bg-zinc-100 px-2.5 py-0.5 rounded border border-zinc-200/60 font-medium">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight group-hover:text-black transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono text-zinc-600 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-200/50">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/50">
                      Live Production
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-zinc-500 hover:text-zinc-900 truncate max-w-[200px]"
                    >
                      {cleanUrl}
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-zinc-400">Internal Enterprise Suite</span>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 flex items-center justify-center transition-colors shadow-2xs"
                      aria-label={`Visit ${item.title}`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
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
