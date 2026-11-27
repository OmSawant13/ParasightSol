import React from 'react';
import { BookOpen, Languages, Code2, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { viettechCourses } from '../data/content';

export default function VietTechSection({ onOpenQuote }) {
  return (
    <section id="viettech" className="py-20 bg-zinc-50/60 border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-700 text-xs font-mono mb-3 shadow-2xs">
            <span>Corporate & Individual Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            VietTech Training Center — Technology & Mandarin Chinese.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            Parasight's dedicated educational wing equipping professionals and engineering students with industry-grade software skills and specialized Chinese language proficiency.
          </p>
        </div>

        {/* 2 Track Bento Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Track 1: Software & Web Technologies */}
          <div className="notion-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 tracking-tight">Full-Stack & Software Engineering</h3>
                    <span className="text-xs font-mono text-zinc-500">Hands-on Production Curriculum</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">Track 01</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {viettechCourses.filter(c => c.category === 'Tech').map((course, i) => (
                  <div key={i} className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/70">
                    <div className="text-xs font-bold text-zinc-900">{course.title}</div>
                    <div className="text-[11px] text-zinc-500 mt-1">{course.desc}</div>
                    <div className="mt-2 text-[10px] font-mono text-blue-600">{course.duration}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-mono">Live Labs & Project Mentorship</span>
              <button
                type="button"
                onClick={onOpenQuote}
                className="text-xs font-semibold text-zinc-900 hover:text-black flex items-center gap-1"
              >
                <span>Enroll in Next Batch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Track 2: Mandarin Chinese Foreign Language */}
          <div className="notion-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <Languages className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 tracking-tight">Mandarin Chinese Proficiency</h3>
                    <span className="text-xs font-mono text-zinc-500">HSK Aligned & Business Conversational</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">Track 02</span>
              </div>

              <div className="space-y-3 mt-4">
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
                  <div className="text-xs font-bold text-zinc-900">HSK Level 1 to Level 4 Certifications</div>
                  <div className="text-[11px] text-zinc-600 mt-1">
                    Structured grammar, vocabulary, Pinyin phonetics, and Hanzi character recognition taught by experienced linguists.
                  </div>
                  <div className="mt-2 text-[10px] font-mono text-emerald-700">Official Exam Prep Modules</div>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
                  <div className="text-xs font-bold text-zinc-900">Corporate & Business Mandarin</div>
                  <div className="text-[11px] text-zinc-600 mt-1">
                    Tailored for executives, import-export traders, and engineers communicating with international supply chain partners.
                  </div>
                  <div className="mt-2 text-[10px] font-mono text-emerald-700">Conversational Fluency Focus</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-mono">Weekend & Evening Batches Available</span>
              <button
                type="button"
                onClick={onOpenQuote}
                className="text-xs font-semibold text-zinc-900 hover:text-black flex items-center gap-1"
              >
                <span>Inquire Language Batch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
