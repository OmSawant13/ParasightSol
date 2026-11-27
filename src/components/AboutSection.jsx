import React from 'react';
import { companyInfo } from '../data/content';
import { CheckCircle2, ShieldCheck, Award } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Story & History */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono">
              <span>Agency Foundation</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              13+ years of dependability, engineering rigor, and real client partnerships.
            </h2>
            
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              Founded in 2011, <strong className="text-zinc-900 font-semibold">Parasight Solutions</strong> is a full-lifecycle software development and digital engineering firm headquartered in Kalyan (Mumbai). Over more than a decade, we have built a reputation for designing, maintaining, and supporting business-critical technology systems.
            </p>
            
            <p className="text-zinc-600 text-sm leading-relaxed">
              We serve academic institutions, healthcare clinics, wholesale distributors, legal professionals, and commercial enterprises. Unlike agencies that outsource, our engineering, UI/UX, and maintenance teams are 100% in-house.
            </p>
            
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-zinc-100">
              <div>
                <span className="text-2xl font-bold text-zinc-900 tracking-tight block">2011</span>
                <span className="text-xs text-zinc-500 font-medium">Year Established</span>
              </div>
              <div className="border-l border-zinc-200 pl-4">
                <span className="text-2xl font-bold text-zinc-900 tracking-tight block">Kalyan (W)</span>
                <span className="text-xs text-zinc-500 font-medium">Headquarters</span>
              </div>
              <div className="border-l border-zinc-200 pl-4">
                <span className="text-2xl font-bold text-zinc-900 tracking-tight block">100%</span>
                <span className="text-xs text-zinc-500 font-medium">In-House Engineering</span>
              </div>
            </div>
          </div>

          {/* Capabilities & Reliability Cards */}
          <div className="lg:col-span-6 space-y-3.5">
            
            <div className="notion-card rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-zinc-900">Custom Web & Application Development</span>
                <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">95%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                <div className="h-full bg-zinc-900 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div className="notion-card rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-zinc-900">Mobile Application Engineering (Android/Flutter)</span>
                <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">90%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                <div className="h-full bg-zinc-900 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>

            <div className="notion-card rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-zinc-900">Enterprise Cloud Hosting & Server SLA</span>
                <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">99.9% Uptime</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '99%' }}></div>
              </div>
            </div>

            <div className="notion-card rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-zinc-900">Digital Marketing & Search Visibility</span>
                <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">88%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                <div className="h-full bg-zinc-900 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
