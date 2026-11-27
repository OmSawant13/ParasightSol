import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle2, Building2, ArrowRight } from 'lucide-react';
import { companyInfo, workflowStages } from '../data/content';

export default function AboutPage({ onOpenQuote }) {
  const capabilities = [
    { title: 'Full-Stack Web & SaaS Architecture', level: '98%' },
    { title: 'Enterprise GST & Invoicing Compliance', level: '95%' },
    { title: 'Clinical OPD & Healthcare Workflows', level: '92%' },
    { title: 'Native Android Application Development', level: '90%' },
    { title: 'Managed Cloud Infrastructure & SLA Maintenance', level: '99%' },
  ];

  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 bg-offwhite">

      {/* Header */}
      <div className="max-w-4xl">
        <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-300">
          Agency Heritage • 2011 to 2026
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-graphite mt-5 leading-[1.12]">
          Over 13 years of pragmatic engineering, stability, and enduring partnerships.
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-grey leading-relaxed font-normal">
          {companyInfo.aboutSummary}
        </p>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="spotlight-card rounded-3xl p-8 sm:p-11 bg-white border border-offwhite-border hover:shadow-xl transition-all">
          <div className="text-4xl sm:text-5xl font-black text-graphite tracking-tight">2011</div>
          <div className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider mt-2 font-bold">Foundation Year</div>
          <p className="text-sm sm:text-base text-grey mt-3 leading-relaxed">
            Started with a mission to deliver resilient software systems to businesses and institutions that value long-term stability over fleeting trends.
          </p>
        </div>

        <div className="spotlight-card rounded-3xl p-8 sm:p-11 bg-white border border-offwhite-border hover:shadow-xl transition-all">
          <div className="text-4xl sm:text-5xl font-black text-graphite tracking-tight">Kalyan (W)</div>
          <div className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider mt-2 font-bold">Registered Headquarters</div>
          <p className="text-sm sm:text-base text-grey mt-3 leading-relaxed">
            Headquartered at Shreeji Solitaire, Near Khadakpada Circle, Kalyan, serving clients throughout the Mumbai metropolitan area and pan-India.
          </p>
        </div>

        <div className="spotlight-card rounded-3xl p-8 sm:p-11 bg-white border border-offwhite-border hover:shadow-xl transition-all">
          <div className="text-4xl sm:text-5xl font-black text-graphite tracking-tight">100% In-House</div>
          <div className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider mt-2 font-bold">Direct Engineering</div>
          <p className="text-sm sm:text-base text-grey mt-3 leading-relaxed">
            No third-party outsourcing. Every line of backend code, UI layout, and database schema is crafted and maintained by our permanent team.
          </p>
        </div>
      </div>

      {/* Engineering Lifecycle (6 Stages) */}
      <div className="space-y-10 pt-10 border-t border-offwhite-border">
        <div>
          <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-300">
            Engineering Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-graphite mt-4">
            A Disciplined, 6-Phase Software Delivery Lifecycle
          </h2>
          <p className="mt-3 text-base sm:text-lg text-grey max-w-3xl">
            From initial requirements discovery to post-deployment SLAs, here is how we ensure software quality and predictability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workflowStages.map((stage) => (
            <div key={stage.step} className="spotlight-card rounded-3xl p-7 sm:p-9 bg-white border border-offwhite-border flex flex-col justify-between hover:shadow-lg transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs sm:text-sm font-mono font-black text-graphite bg-offwhite border border-offwhite-border px-3.5 py-1.5 rounded-lg">
                    STAGE 0{stage.step}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-graphite mt-2">{stage.title}</h3>
                <p className="text-sm sm:text-base text-grey mt-2 leading-relaxed">{stage.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-offwhite-border flex items-center justify-between text-xs sm:text-sm text-grey font-mono">
                <span>Phase Milestone</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Capabilities Progress */}
      <div className="spotlight-card rounded-3xl p-10 sm:p-14 bg-white border border-offwhite-border grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-lg">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider font-bold">Technical Rigor</span>
          <h3 className="text-3xl sm:text-4xl font-black text-graphite tracking-tight">Core Competencies</h3>
          <p className="text-base sm:text-lg text-grey leading-relaxed">
            Over 13 years of full-stack development, our engineering stack has evolved to prioritize maintainability, security, and low operational overhead.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-black px-7 py-3.5 rounded-full transition-all shadow-md hover:scale-105 border border-emerald-500 shimmer-btn group"
            >
              <span>Schedule Technical Consultation</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {capabilities.map((c, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm sm:text-base font-bold text-graphite">
                <span>{c.title}</span>
                <span className="font-mono text-emerald-800 font-bold">{c.level}</span>
              </div>
              <div className="w-full h-3 sm:h-3.5 rounded-full bg-offwhite border border-offwhite-border overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" style={{ width: c.level }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
