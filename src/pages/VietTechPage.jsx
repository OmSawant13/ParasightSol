import React from 'react';
import { Languages, Code2, Award, Clock, Building, ArrowRight, CheckCircle2 } from 'lucide-react';
import { vietTech } from '../data/content';

export default function VietTechPage({ onOpenQuote }) {
  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-offwhite">

      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
          Educational Division • Kalyan (West)
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-graphite mt-4 leading-[1.12]">
          VietTech Training Center — Technology & Mandarin Chinese.
        </h1>
        <p className="mt-4 text-base text-grey leading-relaxed font-normal">
          {vietTech.summary}
        </p>
      </div>

      {/* Highlights Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="spotlight-card rounded-3xl p-8 sm:p-9 bg-white border border-offwhite-border shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 mb-5 shadow-sm">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-graphite">Flexible Schedules</h3>
          <p className="text-sm sm:text-base text-grey mt-2.5 leading-relaxed">Weekend and evening batches designed for working executives, engineers and college students.</p>
        </div>
        <div className="spotlight-card rounded-3xl p-8 sm:p-9 bg-white border border-offwhite-border shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 mb-5 shadow-sm">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-graphite">HSK Certification Prep</h3>
          <p className="text-sm sm:text-base text-grey mt-2.5 leading-relaxed">Official Chinese language exam prep covering grammar, Pinyin phonetics, and Hanzi characters.</p>
        </div>
        <div className="spotlight-card rounded-3xl p-8 sm:p-9 bg-white border border-offwhite-border shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 mb-5 shadow-sm">
            <Building className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-graphite">Live Production Labs</h3>
          <p className="text-sm sm:text-base text-grey mt-2.5 leading-relaxed">Direct apprenticeship and code reviews on live production systems engineered by Parasight.</p>
        </div>
      </div>

      {/* Two Detailed Tracks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Track 1: Software & Web Technologies */}
        <div className="spotlight-card rounded-3xl p-8 sm:p-12 bg-white flex flex-col justify-between border border-offwhite-border shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-offwhite-border mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 shadow-md">
                  <Code2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-graphite tracking-tight">Full-Stack Web & Software</h3>
                  <span className="text-sm sm:text-base font-mono text-grey font-bold mt-1 block">Track 01 • Engineering & Development</span>
                </div>
              </div>
              <span className="text-xs sm:text-sm font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full font-black">
                8–12 Weeks
              </span>
            </div>

            <div className="space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-offwhite border border-offwhite-border">
                <h4 className="text-base sm:text-lg font-black text-graphite">Full-Stack Web Foundations</h4>
                <p className="text-sm sm:text-base text-grey mt-2 leading-relaxed">
                  HTML5 semantic structure, modern CSS architectures, JavaScript, React components, and responsive mobile-first layouts.
                </p>
                <div className="mt-3 text-xs font-mono text-emerald-800 font-bold bg-white inline-block px-3 py-1 rounded-md border border-offwhite-border">
                  Hands-on Labs Included
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-offwhite border border-offwhite-border">
                <h4 className="text-base sm:text-lg font-black text-graphite">Digital Marketing & Search Growth</h4>
                <p className="text-sm sm:text-base text-grey mt-2 leading-relaxed">
                  On-page/off-page SEO technical audits, Google Search Console, Google Ads campaign management, Meta advertising, and conversion funnels.
                </p>
                <div className="mt-3 text-xs font-mono text-emerald-800 font-bold bg-white inline-block px-3 py-1 rounded-md border border-offwhite-border">
                  Live Campaign Management
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-offwhite-border flex items-center justify-between">
            <span className="text-xs sm:text-sm font-mono text-grey font-medium">Batch Starting Next Month</span>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-black px-7 py-3.5 rounded-full transition-all shadow-md hover:scale-105 border border-emerald-500 shimmer-btn group"
            >
              <span>Enroll in Tech Batch</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Track 2: Mandarin Chinese Foreign Language */}
        <div className="spotlight-card rounded-3xl p-8 sm:p-12 bg-white flex flex-col justify-between border border-offwhite-border shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-offwhite-border mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 shadow-md">
                  <Languages className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-graphite tracking-tight">Mandarin Chinese Proficiency</h3>
                  <span className="text-sm sm:text-base font-mono text-grey font-bold mt-1 block">Track 02 • Language & Global Business</span>
                </div>
              </div>
              <span className="text-xs sm:text-sm font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full font-black">
                HSK Levels 1–4
              </span>
            </div>

            <div className="space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-offwhite border border-offwhite-border">
                <h4 className="text-base sm:text-lg font-black text-graphite">HSK Aligned Structured Modules</h4>
                <p className="text-sm sm:text-base text-grey mt-2 leading-relaxed">
                  Covers Pinyin phonetics, essential tonal pronunciation, Hanzi character stroke orders, core vocabulary (150 to 1,200 words), and grammatical structures.
                </p>
                <div className="mt-3 text-xs font-mono text-emerald-800 font-bold bg-white inline-block px-3 py-1 rounded-md border border-offwhite-border">
                  Official Exam Practice Tests
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-offwhite border border-offwhite-border">
                <h4 className="text-base sm:text-lg font-black text-graphite">Business & Supply Chain Mandarin</h4>
                <p className="text-sm sm:text-base text-grey mt-2 leading-relaxed">
                  Specialized terminology for trade negotiators, import-export merchants, engineers, and international logistics coordinators dealing with Asian suppliers.
                </p>
                <div className="mt-3 text-xs font-mono text-emerald-800 font-bold bg-white inline-block px-3 py-1 rounded-md border border-offwhite-border">
                  Conversational Fluency Focus
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-offwhite-border flex items-center justify-between">
            <span className="text-xs sm:text-sm font-mono text-grey font-medium">Weekend & Evening Slots</span>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-black px-7 py-3.5 rounded-full transition-all shadow-md hover:scale-105 border border-emerald-500 shimmer-btn group"
            >
              <span>Inquire Language Batch</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
