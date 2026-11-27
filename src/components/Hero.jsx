import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Activity, 
  FileText, 
  Users, 
  TrendingUp,
  GraduationCap,
  Stethoscope,
  Receipt,
  BookOpen
} from 'lucide-react';
import { products, stats, portfolio } from '../data/content';

export default function Hero({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState(0);

  const previewData = [
    {
      id: 'edutech',
      name: 'Edutech 2.0',
      tag: 'School & College ERP',
      url: 'parasight.app/edutech-v2',
      statLabel: 'Active Students Enrolled',
      statVal: '14,250+',
      statSub: '+18% vs last academic year',
      metric2Label: 'Fee Collection Rate',
      metric2Val: '99.4%',
      badge: 'CBSE & State Board Compliant',
      items: [
        { title: 'Smart Attendance', meta: 'Biometric & RFID Sync', status: 'Live', code: 'ATT-902' },
        { title: 'Automated Fee Invoicing', meta: 'GST Receipts & SMS Alerts', status: 'Processed', code: 'INV-418' },
        { title: 'Report Card Engine', meta: 'CBSE Grading Format', status: 'Generated', code: 'REP-104' },
      ]
    },
    {
      id: 'billcloud',
      name: 'Bill Cloud 1.6',
      tag: 'Enterprise Billing & GST',
      url: 'parasight.app/billcloud-v1.6',
      statLabel: 'Total Invoices Dispatched',
      statVal: '184,920',
      statSub: '₹3.4 Cr reconciled this quarter',
      metric2Label: 'E-Way Bill Generation',
      metric2Val: 'Instant',
      badge: 'Multi-Branch Inventory Ready',
      items: [
        { title: 'Tax Invoice #BC-2024-912', meta: 'Wholesale Hardware Supplier', status: 'Paid', code: '₹48,250' },
        { title: 'Tax Invoice #BC-2024-913', meta: 'Logistics & Distribution', status: 'Pending', code: '₹12,400' },
        { title: 'Barcode Inventory Sync', meta: 'Warehouse Rack B-12', status: 'Updated', code: '240 Units' },
      ]
    },
    {
      id: 'cloudclin',
      name: 'Cloudclin 1.9',
      tag: 'Clinical OPD & Medical EHR',
      url: 'parasight.app/cloudclin-v1.9',
      statLabel: 'Patients Managed Today',
      statVal: '128 OPD',
      statSub: 'Avg consult wait time: 11 mins',
      metric2Label: 'Digital Rx Issued',
      metric2Val: '1,420 / mo',
      badge: 'HIPAA & Medical Council Aligned',
      items: [
        { title: 'OPD Token #042 - Dr. K. Sharma', meta: 'General Physician • Vitals Logged', status: 'In Clinic', code: 'Room 3' },
        { title: 'Digital Rx & Pathology Sync', meta: 'CBC & Lipid Profile Linked', status: 'Sent to Lab', code: 'Rx-771' },
        { title: 'Patient History - Rajan M.', meta: 'Follow-up Scheduled in 7 days', status: 'Discharged', code: 'PT-980' },
      ]
    },
    {
      id: 'classesmanager',
      name: 'Classes Manager 2.4',
      tag: 'Coaching Institute Suite',
      url: 'parasight.app/classes-manager',
      statLabel: 'Batches Running Concurrently',
      statVal: '36 Batches',
      statSub: 'JEE / NEET & Foundation tracks',
      metric2Label: 'Attendance Accuracy',
      metric2Val: '99.8%',
      badge: 'Automatic Parent SMS Gateway',
      items: [
        { title: 'Batch JEE-Adv-2025 (Morning)', meta: 'Physics Module 4 • Test Conducted', status: 'Graded', code: 'Ranklist Out' },
        { title: 'Quarterly Installment Reminders', meta: 'SMS sent to 410 Parents', status: 'Delivered', code: 'Gateway OK' },
        { title: 'Biometric Punch In - Hall A', meta: '184 Students Checked In', status: 'Active', code: '08:00 AM' },
      ]
    }
  ];

  const current = previewData[activeTab];

  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      
      {/* Top subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-gradient-to-b from-blue-50/70 via-zinc-100/40 to-transparent blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Hero Pitch */}
        <div className="text-center max-w-3xl mx-auto">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200/80 text-zinc-700 text-xs font-medium mb-6 shadow-xs hover:border-zinc-300 transition-colors cursor-default">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Parasight Solutions 2.0</span>
            <span className="text-zinc-300">•</span>
            <span className="text-zinc-500 font-mono">13+ Years in Production</span>
          </div>

          {/* Main Title - Tight Tracking Dub/Notion Style */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 leading-[1.1] sm:leading-[1.12]">
            Software engineering & enterprise cloud suites <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-500">built to scale.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
            From specialized cloud software for schools and clinics to automated GST billing and native mobile apps, Parasight Solutions has delivered dependable, mission-critical technology across Maharashtra and beyond since 2011.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-black text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all hover:scale-[1.02]"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-white hover:bg-zinc-50 text-zinc-800 text-sm font-medium px-5 py-2.5 rounded-full border border-zinc-200 shadow-xs hover:border-zinc-300 transition-all"
            >
              <span>Explore 4 SaaS Suites</span>
            </a>
          </div>

          {/* Metric highlights */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-zinc-200/70 text-left">
            <div>
              <div className="text-2xl font-bold text-zinc-900 tracking-tight">13+</div>
              <div className="text-xs text-zinc-500 mt-0.5">Years of Engineering (2011)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-900 tracking-tight">4 Suites</div>
              <div className="text-xs text-zinc-500 mt-0.5">Flagship Cloud Platforms</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-900 tracking-tight">10 Core</div>
              <div className="text-xs text-zinc-500 mt-0.5">Full-Stack Services</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-900 tracking-tight">15+ Live</div>
              <div className="text-xs text-zinc-500 mt-0.5">Enterprise Client Portfolios</div>
            </div>
          </div>
        </div>

        {/* Interactive Live SaaS Preview Component (Dub.co style product demo) */}
        <div className="mt-14 max-w-5xl mx-auto">
          
          {/* Outer Browser Shell */}
          <div className="rounded-2xl bg-white border border-zinc-200 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] overflow-hidden">
            
            {/* Browser Top Window Bar */}
            <div className="bg-zinc-50/90 border-b border-zinc-200 px-4 py-3 flex items-center justify-between">
              
              {/* Traffic light dots */}
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400 border border-red-500/20"></span>
                <span className="w-3 h-3 rounded-full bg-zinc-400 border border-zinc-500/20"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400 border border-emerald-500/20"></span>
              </div>

              {/* URL Address Pill */}
              <div className="flex items-center gap-2 bg-white border border-zinc-200 px-3 py-1 rounded-md text-xs font-mono text-zinc-500 shadow-2xs max-w-sm w-full justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="truncate">{current.url}</span>
              </div>

              {/* Live Status indicator */}
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="hidden sm:inline">Operational</span>
              </div>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="bg-zinc-100/60 border-b border-zinc-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {previewData.map((tab, idx) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === idx
                      ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200/80 font-semibold'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/60'
                  }`}
                >
                  {tab.id === 'edutech' && <GraduationCap className="w-3.5 h-3.5 text-blue-600" />}
                  {tab.id === 'billcloud' && <Receipt className="w-3.5 h-3.5 text-emerald-600" />}
                  {tab.id === 'cloudclin' && <Stethoscope className="w-3.5 h-3.5 text-cyan-600" />}
                  {tab.id === 'classesmanager' && <BookOpen className="w-3.5 h-3.5 text-indigo-600" />}
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>

            {/* Inner Dashboard View */}
            <div className="p-5 sm:p-7 bg-white">
              
              {/* Product Info & KPI Banner */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-6 border-b border-zinc-100">
                <div className="md:col-span-1">
                  <div className="inline-block text-[11px] font-mono font-semibold text-zinc-500 bg-zinc-100 px-2.5 py-0.5 rounded-md mb-2">
                    {current.tag}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{current.name}</h3>
                  <div className="text-xs text-zinc-500 mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{current.badge}</span>
                  </div>
                </div>

                <div className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-200/60">
                  <div className="text-xs text-zinc-500 font-medium">{current.statLabel}</div>
                  <div className="text-2xl font-bold text-zinc-900 mt-1 tracking-tight">{current.statVal}</div>
                  <div className="text-[11px] text-emerald-700 font-medium mt-0.5">{current.statSub}</div>
                </div>

                <div className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-200/60">
                  <div className="text-xs text-zinc-500 font-medium">{current.metric2Label}</div>
                  <div className="text-2xl font-bold text-zinc-900 mt-1 tracking-tight">{current.metric2Val}</div>
                  <div className="text-[11px] text-zinc-500 font-medium mt-0.5">Real-time sync engine</div>
                </div>
              </div>

              {/* Realistic Activity Feed / Data List */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-zinc-700 uppercase tracking-wider font-mono">
                    Live Operational Stream
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">Simulated Sandbox</span>
                </div>

                <div className="space-y-2">
                  {current.items.map((item, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-zinc-50/70 hover:bg-zinc-100/80 border border-zinc-200/70 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <div>
                          <div className="text-xs font-semibold text-zinc-900">{item.title}</div>
                          <div className="text-[11px] text-zinc-500">{item.meta}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-medium text-zinc-700 bg-white border border-zinc-200 px-2 py-0.5 rounded">
                          {item.code}
                        </span>
                        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action bar inside preview */}
              <div className="mt-6 pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-zinc-500">
                  Want a live deployment or customized on-premise installation?
                </span>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="font-medium text-zinc-900 hover:text-black flex items-center gap-1 group"
                >
                  <span>Request Full Architecture Demo</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Client Logos / Social Proof Row */}
        <div className="mt-16 pt-10 border-t border-zinc-200/70">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6">
            Trusted by Organizations, Educational Institutions & Healthcare Providers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-semibold text-zinc-500">
            {portfolio.slice(0, 6).map((c, i) => (
              <div key={i} className="flex items-center gap-2 hover:text-zinc-900 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                <span>{c.title}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
