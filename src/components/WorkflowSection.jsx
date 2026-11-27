import React from 'react';
import { workflowSteps } from '../data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function WorkflowSection({ onOpenQuote }) {
  return (
    <section id="process" className="py-20 bg-white border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono mb-3">
            <span>Execution Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            A disciplined, 6-phase engineering lifecycle.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            How we translate complex operational challenges into dependable, resilient software infrastructure.
          </p>
        </div>

        {/* 6 Step Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {workflowSteps.map((step, idx) => (
            <div
              key={idx}
              className="notion-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-zinc-900 bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md">
                    PHASE {step.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </div>

                <h3 className="text-base font-bold text-zinc-900 tracking-tight">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-mono">
                <span>Phase Deliverable</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
