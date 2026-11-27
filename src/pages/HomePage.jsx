import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Receipt,
  Stethoscope,
  BookOpen,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Code2,
  Smartphone,
  Sparkles,
  Zap,
  Activity,
  Languages,
  Maximize2,
  X,
  Search,
  Check
} from 'lucide-react';
import { portfolio, clientLogos, companyInfo } from '../data/content';

export default function HomePage({ onOpenQuote, onOpenCommand }) {
  const [activeTab, setActiveTab] = useState(0);
  const [simulationTriggered, setSimulationTriggered] = useState(false);
  const [viewMode, setViewMode] = useState('ui');
  const [lightboxImg, setLightboxImg] = useState(null);

  // Interactive Live GST Calculator State
  const [invoiceAmount, setInvoiceAmount] = useState(50000);
  const cgst = Math.round(invoiceAmount * 0.09);
  const sgst = Math.round(invoiceAmount * 0.09);
  const totalTax = cgst + sgst;
  const grandTotal = invoiceAmount + totalTax;

  // Interactive Mobile App Tab State
  const [activeMobileApp, setActiveMobileApp] = useState(0);
  const mobileAppShowcase = [
    {
      name: 'Daily Judgements',
      category: 'Legal Tech',
      screen: '/images/products/android-application/daily-judgements.png',
      icon: '/images/products/android-application/daily-judgements.png',
      metric: '10,000+ Case Laws',
      desc: 'Advocate searchable judgment index with offline cache.'
    },
    {
      name: 'Gurukul School',
      category: 'Education Portal',
      screen: '/images/products/android-application/g2.png',
      icon: '/images/products/android-application/gurukul-logo.png',
      metric: 'Real-Time Homework Sync',
      desc: 'Parent portal for fee tracking and homework notifications.'
    },
    {
      name: 'SMG Vidyamandir',
      category: 'High-Concurrency',
      screen: '/images/products/android-application/g3.png',
      icon: '/images/products/android-application/logosmg.png',
      metric: '4,000+ Active Students',
      desc: 'Instant notice board broadcasts & exam results hub.'
    }
  ];

  // Interactive Project Estimator State
  const [estimatorType, setEstimatorType] = useState('erp');
  const [estimatorScale, setEstimatorScale] = useState('sme');

  const getEstimateTimeline = () => {
    if (estimatorType === 'gst') return '2–3 Weeks';
    if (estimatorType === 'mobile') return '3–5 Weeks';
    if (estimatorType === 'web') return '2–4 Weeks';
    return estimatorScale === 'enterprise' ? '6–8 Weeks' : '3–4 Weeks';
  };

  const previewData = [
    {
      id: 'edutech',
      name: 'Edutech 2.0',
      tag: 'School & College ERP',
      url: 'parasight.app/edutech-v2',
      image: '/images/products/ksp-dash.png',
      statLabel: 'Active Students Enrolled',
      statVal: '14,250+',
      statSub: '+18% vs last academic year',
      metric2Label: 'Fee Collection Rate',
      metric2Val: '99.4%',
      badge: 'CBSE & State Board Compliant',
      actionPrompt: 'Trigger Biometric Sync',
      hotspots: [
        { label: 'Real-time RFID Attendance', x: '55%', y: '40%' },
        { label: 'Student Fees Master', x: '82%', y: '65%' }
      ],
      items: [
        { title: 'Smart Attendance Gateway', meta: 'Biometric & RFID Sync', status: 'Live', code: 'ATT-902' },
        { title: 'Automated Fee Invoicing', meta: 'GST Receipts & SMS Alerts', status: 'Processed', code: 'INV-418' },
        { title: 'Report Card Engine', meta: 'CBSE Grading Format', status: 'Generated', code: 'REP-104' },
      ]
    },
    {
      id: 'billcloud',
      name: 'Bill Cloud 1.6',
      tag: 'Enterprise Billing & GST',
      url: 'parasight.app/billcloud-v1.6',
      image: '/images/products/billing-dash-main.png',
      statLabel: 'Total Invoices Dispatched',
      statVal: '184,920',
      statSub: '₹3.4 Cr reconciled this quarter',
      metric2Label: 'E-Way Bill Generation',
      metric2Val: 'Instant',
      badge: 'Multi-Branch Inventory Ready',
      actionPrompt: 'Generate Mock E-Way Bill',
      hotspots: [
        { label: 'GST Tax Master (CGST/SGST/IGST)', x: '25%', y: '20%' },
        { label: 'Real-time Stock Inventory', x: '60%', y: '35%' },
        { label: '1-Click Dispatch Challan', x: '75%', y: '70%' }
      ],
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
      image: '/images/products/manekskinclinc/clinicmanagernew.png',
      statLabel: 'Patients Managed Today',
      statVal: '128 OPD',
      statSub: 'Avg consult wait time: 11 mins',
      metric2Label: 'Digital Rx Issued',
      metric2Val: '1,420 / mo',
      badge: 'HIPAA & Medical Council Aligned',
      actionPrompt: 'Dispatch OPD Token',
      hotspots: [
        { label: 'Digital Prescription Pad', x: '22%', y: '30%' },
        { label: 'OPD Queue Management', x: '68%', y: '22%' },
        { label: 'Pathology Reports Sync', x: '70%', y: '68%' }
      ],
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
      image: '/images/products/pluspoint-online/pp-dashboard.png',
      statLabel: 'Batches Running Concurrently',
      statVal: '36 Batches',
      statSub: 'JEE / NEET & Foundation tracks',
      metric2Label: 'Attendance Accuracy',
      metric2Val: '99.8%',
      badge: 'Automatic Parent SMS Gateway',
      actionPrompt: 'Broadcast Parent SMS',
      hotspots: [
        { label: 'Student Admissions Pipeline', x: '20%', y: '28%' },
        { label: 'Batch Timetable Scheduler', x: '52%', y: '32%' },
        { label: 'Installment Overdue Reminders', x: '80%', y: '62%' }
      ],
      items: [
        { title: 'Batch JEE-Adv-2025 (Morning)', meta: 'Physics Module 4 • Test Conducted', status: 'Graded', code: 'Ranklist Out' },
        { title: 'Quarterly Installment Reminders', meta: 'SMS sent to 410 Parents', status: 'Delivered', code: 'Gateway OK' },
        { title: 'Biometric Punch In - Hall A', meta: '184 Students Checked In', status: 'Active', code: '08:00 AM' },
      ]
    }
  ];

  const current = previewData[activeTab];
  const featuredPortfolio = portfolio.slice(0, 6);

  const handleSimulateAction = () => {
    setSimulationTriggered(true);
    setTimeout(() => setSimulationTriggered(false), 2400);
  };

  return (
    <div className="space-y-24 sm:space-y-32 pb-28 overflow-hidden bg-offwhite">

      {/* 1. Hero Section with Graphite & Acid Lime Accents */}
      <section className="relative pt-12 pb-8 lg:pt-20 lg:pb-16 text-center">

        {/* Glow Spheres */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[420px] bg-gradient-to-tr from-emerald-500/10 via-offwhite to-emerald-500/5 blur-3xl -z-10 pointer-events-none animate-float"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6">

          {/* Announcement Pill with Emerald Ping */}
          <div
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-offwhite-border text-graphite text-xs font-semibold mb-6 shadow-xs hover:border-emerald-500 transition-all cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-black text-graphite tracking-tight">
              Parasight Engineering v2.0
            </span>
            <span className="text-emerald-700">•</span>
            <span className="text-emerald-900 font-mono text-xs sm:text-sm font-semibold">Continuous Stability Since 2011</span>
            <kbd className="hidden sm:inline bg-offwhite text-graphite px-2 py-0.5 rounded text-xs font-mono border border-offwhite-border font-bold">⌘K</kbd>
          </div>

          {/* Master Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-graphite leading-[1.12]">
            Software engineering & enterprise cloud suites{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-600 bg-clip-text text-transparent">
              built for velocity & scale.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-grey leading-relaxed font-normal max-w-2xl mx-auto">
            From automated GST tax billing and clinical EHR suites to large-scale institutional school ERPs and native Android applications, Parasight crafts robust digital infrastructure across India.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black px-7 py-3.5 rounded-full shadow-[0_4px_20px_rgba(5,150,105,0.35)] hover:shadow-emerald-glow transition-all hover:scale-[1.03] shimmer-btn group border border-emerald-500"
            >
              <span>Schedule Architecture Demo</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 bg-white hover:bg-offwhite text-graphite text-xs sm:text-sm font-bold px-5 py-3.5 rounded-full border border-offwhite-border shadow-2xs hover:border-emerald-500 transition-all"
            >
              <Search className="w-4 h-4 text-grey" />
              <span>Quick Explore</span>
              <kbd className="bg-offwhite text-graphite px-2 py-0.5 rounded text-xs font-mono border border-offwhite-border font-bold">⌘K</kbd>
            </button>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-grey hover:text-graphite font-bold text-xs sm:text-sm px-4 py-3 transition-colors"
            >
              <span>Explore 4 SaaS Suites</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Metric Bar with Bold Large Numbers & Clear Subtext */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10 border-t border-offwhite-border text-left">
            <div className="group">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">13+ Years</div>
              <div className="text-sm sm:text-base text-grey font-semibold mt-1">Continuous Operation (2011)</div>
            </div>
            <div className="group">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">4 Suites</div>
              <div className="text-sm sm:text-base text-grey font-semibold mt-1">Flagship Cloud Platforms</div>
            </div>
            <div className="group">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">10 Core</div>
              <div className="text-sm sm:text-base text-grey font-semibold mt-1">Full-Stack Digital Services</div>
            </div>
            <div className="group">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-graphite tracking-tight group-hover:text-emerald-700 transition-colors">15+ Live</div>
              <div className="text-sm sm:text-base text-grey font-semibold mt-1">Verified Case Studies</div>
            </div>
          </div>

        </div>

        {/* 2. Interactive Product Preview Stage (Hero Sandbox with Hotspots) */}
        <div className="mt-14 w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] bg-white border border-offwhite-border shadow-[0_20px_60px_-15px_rgba(23,23,23,0.08)] overflow-hidden text-left relative">

            {/* Top Browser Window Bar */}
            <div className="bg-offwhite border-b border-offwhite-border px-4 sm:px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-graphite/40"></span>
                <span className="w-3 h-3 rounded-full bg-graphite/30"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500 border border-emerald-600"></span>
              </div>

              <div className="flex items-center gap-2 bg-white border border-offwhite-border px-4 py-1.5 rounded-lg text-xs sm:text-sm font-mono text-graphite shadow-2xs max-w-sm w-full justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span className="truncate font-semibold">{current.url}</span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-grey">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="hidden sm:inline font-bold text-emerald-800">Cluster Health: 100%</span>
              </div>
            </div>

            {/* Interactive Tab Switcher & View Mode */}
            <div className="bg-offwhite/70 border-b border-offwhite-border px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {previewData.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${activeTab === idx
                      ? 'bg-graphite text-offwhite shadow-xs border border-graphite ring-2 ring-emerald-500/50 font-black'
                      : 'text-grey hover:text-graphite hover:bg-white/80'
                      }`}
                  >
                    {tab.id === 'edutech' && <GraduationCap className={`w-4 h-4 ${activeTab === idx ? 'text-emerald-400' : 'text-grey'}`} />}
                    {tab.id === 'billcloud' && <Receipt className={`w-4 h-4 ${activeTab === idx ? 'text-emerald-400' : 'text-grey'}`} />}
                    {tab.id === 'cloudclin' && <Stethoscope className={`w-4 h-4 ${activeTab === idx ? 'text-emerald-400' : 'text-grey'}`} />}
                    {tab.id === 'classesmanager' && <BookOpen className={`w-4 h-4 ${activeTab === idx ? 'text-emerald-400' : 'text-grey'}`} />}
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>

              {/* View Mode Toggle & Simulation Action */}
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white border border-offwhite-border rounded-xl p-1 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('ui')}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-all ${viewMode === 'ui'
                      ? 'bg-pine text-white shadow-xs'
                      : 'text-grey hover:text-graphite'
                      }`}
                  >
                    Interactive UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('telemetry')}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-all ${viewMode === 'telemetry'
                      ? 'bg-pine text-white shadow-xs'
                      : 'text-grey hover:text-graphite'
                      }`}
                  >
                    Event Ledger
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateAction}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-500 transition-colors shadow-2xs whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 text-white animate-bounce" />
                  <span>{current.actionPrompt}</span>
                </button>
              </div>
            </div>

            {/* Simulated Live Toast Alert */}
            {simulationTriggered && (
              <div className="bg-pine text-offwhite border-b border-emerald-900 px-5 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between transition-all animate-fadeIn">
                <span className="flex items-center gap-2 text-emerald-400">
                  <Activity className="w-4 h-4 animate-spin text-emerald-400" />
                  <span className="text-offwhite font-mono">Real-time event simulated: Telemetry payload synced to cluster node [Node-01].</span>
                </span>
                <span className="text-xs font-mono bg-emerald-500 text-white font-black px-2.5 py-1 rounded">ACK 200 OK</span>
              </div>
            )}

            {/* Inner Dashboard View */}
            <div className="p-6 sm:p-10 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-offwhite-border">
                <div className="md:col-span-1">
                  <div className="inline-block text-xs sm:text-sm font-mono font-bold text-emerald-800 bg-emerald-100/80 border border-emerald-300 px-3 py-1 rounded-md mb-2">
                    {current.tag}
                  </div>
                  <h3 className="text-2xl font-black text-graphite tracking-tight">{current.name}</h3>
                  <div className="text-xs sm:text-sm text-grey mt-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="font-semibold text-graphite">{current.badge}</span>
                  </div>
                </div>

                <div className="bg-offwhite rounded-2xl p-5 border border-offwhite-border hover:border-emerald-500 transition-colors">
                  <div className="text-xs sm:text-sm text-grey font-medium">{current.statLabel}</div>
                  <div className="text-2xl sm:text-3xl font-black text-graphite mt-1 tracking-tight">{current.statVal}</div>
                  <div className="text-xs sm:text-sm text-emerald-800 font-bold mt-1">{current.statSub}</div>
                </div>

                <div className="bg-offwhite rounded-2xl p-5 border border-offwhite-border hover:border-emerald-500 transition-colors">
                  <div className="text-xs sm:text-sm text-grey font-medium">{current.metric2Label}</div>
                  <div className="text-2xl sm:text-3xl font-black text-graphite mt-1 tracking-tight">{current.metric2Val}</div>
                  <div className="text-xs sm:text-sm text-grey font-bold mt-1">Real-time sync engine</div>
                </div>
              </div>

              {/* View Content: UI Screenshot Preview with Hotspots vs Event Stream */}
              {viewMode === 'ui' ? (
                <div className="mt-6 relative rounded-2xl overflow-hidden border border-offwhite-border shadow-md bg-graphite group">
                  {/* Hotspots Container */}
                  <div className="relative">
                    <img
                      src={current.image}
                      alt={`${current.name} Dashboard Interface`}
                      className="w-full h-auto max-h-[480px] object-cover object-top cursor-pointer group-hover:scale-[1.01] transition-transform duration-300"
                      onClick={() => setLightboxImg(current.image)}
                    />
                  </div>

                  {/* Bottom Image Caption Bar */}
                  <div className="bg-pine border-t border-emerald-950 px-5 py-3 flex items-center justify-between text-xs sm:text-sm text-offwhite">
                    <span className="font-mono text-xs sm:text-sm text-emerald-200/80">
                      Authentic Parasight Solutions production UI • High-DPI Capture
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxImg(current.image)}
                      className="text-grey hover:text-white font-bold transition-colors"
                    >
                      Click to Expand ↗
                    </button>
                  </div>
                </div>
              ) : (
                /* Data Rows Telemetry */
                <div className="mt-6 space-y-3">
                  {current.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-xl bg-offwhite hover:bg-emerald-50/60 border border-offwhite-border transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform"></div>
                        <div>
                          <div className="text-sm font-bold text-graphite">{item.title}</div>
                          <div className="text-xs sm:text-sm text-grey">{item.meta}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs sm:text-sm font-mono font-bold text-graphite bg-white border border-offwhite-border px-2.5 py-1 rounded shadow-2xs">
                          {item.code}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-100/80 border border-emerald-300 px-3 py-1 rounded-full">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Card Navigation */}
              <div className="mt-6 pt-4 border-t border-offwhite-border flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-grey font-medium">
                  Looking for custom on-premise installation or multi-branch licensing?
                </span>
                <Link
                  to="/products"
                  className="font-bold text-graphite hover:text-black flex items-center gap-1 group transition-colors"
                >
                  <span>Explore all 4 product architectures</span>
                  <ArrowRight className="w-3.5 h-3.5 text-grey group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Infinite Client Marquee Ticker with 3 Alternating Direction Rows */}
      <section className="border-y border-offwhite-border bg-white py-10 sm:py-14 overflow-hidden relative">
        {/* Subtle Edge Fade Overlays */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-white via-white/80 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 mb-7 text-center">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full inline-block">
            Trusted by 150+ Organizations, Educational Centers & Enterprises Pan-India
          </span>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {/* Row 1: Left to Right (Moving Rightwards, 4x Repeat for Truly Infinite Loop) */}
          <div className="flex overflow-hidden py-1 gap-5 sm:gap-6">
            {[0, 1, 2, 3].map((trackIdx) => (
              <div
                key={`r1-track-${trackIdx}`}
                className="animate-marquee-right flex shrink-0 items-center gap-5 sm:gap-6 whitespace-nowrap text-sm font-bold text-graphite"
                aria-hidden={trackIdx > 0 ? "true" : undefined}
              >
                {clientLogos.map((client, i) => (
                  <div
                    key={`r1-${trackIdx}-${i}`}
                    className="flex items-center gap-3.5 sm:gap-4 bg-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl border border-offwhite-border shadow-xs hover:border-emerald-400 hover:shadow-md transition-all shrink-0"
                  >
                    <img
                      src={client.image}
                      alt={client.name}
                      className="h-10 sm:h-12 w-auto max-w-[130px] sm:max-w-[160px] object-contain p-1"
                      loading="eager"
                    />
                    <span className="text-sm sm:text-base font-bold text-graphite whitespace-nowrap">{client.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2: Right to Left (Moving Leftwards, 4x Repeat for Truly Infinite Loop) */}
          <div className="flex overflow-hidden py-1 gap-5 sm:gap-6">
            {[0, 1, 2, 3].map((trackIdx) => (
              <div
                key={`r2-track-${trackIdx}`}
                className="animate-marquee-left flex shrink-0 items-center gap-5 sm:gap-6 whitespace-nowrap text-sm font-bold text-graphite"
                aria-hidden={trackIdx > 0 ? "true" : undefined}
              >
                {[...clientLogos.slice(4), ...clientLogos.slice(0, 4)].map((client, i) => (
                  <div
                    key={`r2-${trackIdx}-${i}`}
                    className="flex items-center gap-3.5 sm:gap-4 bg-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl border border-offwhite-border shadow-xs hover:border-emerald-400 hover:shadow-md transition-all shrink-0"
                  >
                    <img
                      src={client.image}
                      alt={client.name}
                      className="h-10 sm:h-12 w-auto max-w-[130px] sm:max-w-[160px] object-contain p-1"
                      loading="eager"
                    />
                    <span className="text-sm sm:text-base font-bold text-graphite whitespace-nowrap">{client.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 3: Left to Right (Moving Rightwards, 4x Repeat for Truly Infinite Loop) */}
          <div className="flex overflow-hidden py-1 gap-5 sm:gap-6">
            {[0, 1, 2, 3].map((trackIdx) => (
              <div
                key={`r3-track-${trackIdx}`}
                className="animate-marquee-right-slow flex shrink-0 items-center gap-5 sm:gap-6 whitespace-nowrap text-sm font-bold text-graphite"
                aria-hidden={trackIdx > 0 ? "true" : undefined}
              >
                {[...clientLogos.slice(7), ...clientLogos.slice(0, 7)].map((client, i) => (
                  <div
                    key={`r3-${trackIdx}-${i}`}
                    className="flex items-center gap-3.5 sm:gap-4 bg-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl border border-offwhite-border shadow-xs hover:border-emerald-400 hover:shadow-md transition-all shrink-0"
                  >
                    <img
                      src={client.image}
                      alt={client.name}
                      className="h-10 sm:h-12 w-auto max-w-[130px] sm:max-w-[160px] object-contain p-1"
                      loading="eager"
                    />
                    <span className="text-sm sm:text-base font-bold text-graphite whitespace-nowrap">{client.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Interactive "Engine Room" (God-Tier Asymmetric Bento Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
            The Engine Room
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-graphite tracking-tight mt-3">
            Interactive system modules designed to inspire.
          </h2>
          <p className="mt-2 text-grey text-sm">
            Interact with live simulated components from our actual production codebase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-6">

          {/* Bento Box 1: BillCloud 1.6 Live Indian GST Calculator (Spans 7 cols) */}
          <div className="lg:col-span-7 spotlight-card rounded-[2.5rem] p-8 sm:p-11 bg-white flex flex-col justify-between border-2 border-offwhite-border/80 shadow-md hover:shadow-2xl hover:border-emerald-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-offwhite-border mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-offwhite-border shadow-xs flex items-center justify-center text-graphite">
                    <Receipt className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-graphite">Bill Cloud 1.6 — GST Tax Engine</h3>
                    <span className="text-sm font-mono text-grey font-medium mt-0.5 block">Live Interactive Tax Reconciler</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-white bg-emerald-600 px-3 py-1.5 rounded-full font-black shadow-xs whitespace-nowrap flex-shrink-0">
                  Active GST Master
                </span>
              </div>

              {/* Interactive Calculator Slider & Input */}
              <div className="bg-offwhite rounded-3xl p-6 border border-offwhite-border space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="tax-input" className="text-sm sm:text-base font-bold text-graphite font-mono whitespace-nowrap">Invoice Base Amount (INR)</label>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-800 font-mono whitespace-nowrap flex-shrink-0">₹{invoiceAmount.toLocaleString('en-IN')}</div>
                </div>

                <input
                  id="tax-input"
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2.5 bg-emerald-100 rounded-full"
                />

                {/* Instant Calculated Breakdown */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="bg-white p-4 rounded-2xl border border-offwhite-border shadow-2xs">
                    <span className="text-xs text-grey block font-mono font-bold whitespace-nowrap">CGST (9%)</span>
                    <span className="text-base sm:text-lg font-black text-graphite font-mono mt-1 block whitespace-nowrap">₹{cgst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-offwhite-border shadow-2xs">
                    <span className="text-xs text-grey block font-mono font-bold whitespace-nowrap">SGST (9%)</span>
                    <span className="text-base sm:text-lg font-black text-graphite font-mono mt-1 block whitespace-nowrap">₹{sgst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-2xl shadow-xs">
                    <span className="text-xs text-emerald-800 block font-mono font-black whitespace-nowrap">Total (18%)</span>
                    <span className="text-base sm:text-lg font-black text-emerald-950 font-mono mt-1 block whitespace-nowrap">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-grey pt-1 gap-2">
                  <span className="whitespace-nowrap truncate">Generated Challan: <strong className="text-graphite font-black">EWB-2026-IND-8821</strong></span>
                  <span className="text-emerald-700 font-bold whitespace-nowrap flex-shrink-0">✓ Ready for Export</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-grey font-medium whitespace-nowrap">Equipped with Delivery Challan & SKU Stock Master</span>
              <Link to="/products" className="text-sm font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5 group whitespace-nowrap flex-shrink-0">
                <span>View BillCloud Suite</span>
                <ArrowRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento Box 2: Edutech 2.0 Attendance & Leaving Certificate (Spans 5 cols) */}
          <div className="lg:col-span-5 spotlight-card rounded-[2.5rem] p-8 sm:p-11 bg-white flex flex-col justify-between border-2 border-offwhite-border/80 shadow-md hover:shadow-2xl hover:border-emerald-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-offwhite-border mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-offwhite-border shadow-xs flex items-center justify-center text-graphite">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-graphite">Edutech 2.0</h3>
                    <span className="text-sm font-mono text-grey font-medium mt-0.5 block">School & College ERP</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-graphite bg-offwhite px-3 py-1.5 rounded-full border border-offwhite-border font-bold whitespace-nowrap flex-shrink-0">
                  LC & Fee Sync
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-offwhite rounded-3xl p-5 border border-offwhite-border">
                  <div className="flex justify-between items-center text-sm sm:text-base font-bold text-graphite mb-2.5 font-mono gap-2">
                    <span className="whitespace-nowrap">Biometric RFID Attendance</span>
                    <span className="text-emerald-700 font-black whitespace-nowrap flex-shrink-0">99.1% Present</span>
                  </div>
                  <div className="w-full bg-offwhite-muted h-3.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-600 to-amber-500 h-full w-[99.1%] rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm font-mono text-grey mt-2.5 gap-2">
                    <span className="whitespace-nowrap">4,210 Active Students</span>
                    <span className="whitespace-nowrap flex-shrink-0">128 Faculty</span>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-offwhite border border-offwhite-border flex items-center justify-between gap-3 font-semibold">
                  <span className="text-graphite font-bold text-xs sm:text-sm whitespace-nowrap">
                    Automated Leaving Certificate (LC)
                  </span>
                  <span className="text-white font-mono font-bold bg-emerald-600 px-3 py-1 rounded-full shadow-2xs text-xs flex-shrink-0 whitespace-nowrap">
                    PDF Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-mono text-grey whitespace-nowrap">CBSE & State Board</span>
              <Link to="/products" className="text-sm font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5 group whitespace-nowrap flex-shrink-0">
                <span>Inspect ERP</span>
                <ArrowRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento Box 3: Native Android Smartphone Interactive Switcher (Spans 5 cols) */}
          <div className="lg:col-span-5 spotlight-card rounded-[2.5rem] p-8 sm:p-11 bg-white flex flex-col justify-between border-2 border-offwhite-border/80 shadow-md hover:shadow-2xl hover:border-emerald-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-offwhite-border mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-offwhite-border shadow-xs flex items-center justify-center text-graphite">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-graphite">Native Android Ecosystem</h3>
                    <span className="text-sm font-mono text-grey font-medium mt-0.5 block">Google Play Binaries</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-white bg-emerald-600 px-3 py-1.5 rounded-full font-black whitespace-nowrap flex-shrink-0">
                  Offline Sync
                </span>
              </div>

              {/* Switchable Mini App Selector */}
              <div className="flex items-center gap-2 p-1.5 bg-offwhite rounded-2xl mb-5 border border-offwhite-border">
                {mobileAppShowcase.map((app, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveMobileApp(i)}
                    className={`flex-1 py-2 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all truncate ${activeMobileApp === i
                      ? 'bg-pine text-amber-400 shadow-xs font-black'
                      : 'text-grey hover:text-graphite'
                      }`}
                  >
                    {app.name}
                  </button>
                ))}
              </div>

              {/* Mini Smartphone Frame */}
              <div className="bg-pine rounded-3xl p-5 border border-emerald-900 text-offwhite flex items-center gap-5 shadow-inner">
                <img
                  src={mobileAppShowcase[activeMobileApp].screen}
                  alt={mobileAppShowcase[activeMobileApp].name}
                  className="w-20 h-36 object-cover object-top rounded-2xl border border-emerald-800 shadow-lg flex-shrink-0"
                />
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-grey font-bold block">{mobileAppShowcase[activeMobileApp].category}</span>
                  <div className="text-base sm:text-lg font-black text-white leading-tight">{mobileAppShowcase[activeMobileApp].name}</div>
                  <div className="text-xs sm:text-sm text-emerald-200/80 leading-relaxed">{mobileAppShowcase[activeMobileApp].desc}</div>
                  <div className="text-xs sm:text-sm font-mono text-emerald-300 font-black pt-1">{mobileAppShowcase[activeMobileApp].metric}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-grey font-medium whitespace-nowrap">Java / Kotlin Architecture</span>
              <Link to="/services" className="text-sm font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5 group whitespace-nowrap flex-shrink-0">
                <span>Explore Mobile Apps</span>
                <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Bento Box 4: VietTech Academy Dual Terminal (Spans 7 cols) */}
          <div className="lg:col-span-7 spotlight-card rounded-[2.5rem] p-8 sm:p-11 bg-white flex flex-col justify-between border-2 border-offwhite-border/80 shadow-md hover:shadow-2xl hover:border-emerald-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-offwhite-border mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-offwhite-border shadow-xs flex items-center justify-center text-graphite">
                    <Languages className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-graphite">VietTech Academy — Kalyan (W)</h3>
                    <span className="text-sm font-mono text-grey font-medium mt-0.5 block">Tech Labs & Mandarin Chinese</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-white bg-amber-600 px-3 py-1.5 rounded-full font-black whitespace-nowrap flex-shrink-0">
                  HSK 1–4 Exam Prep
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Tech Terminal */}
                <div className="bg-pine rounded-3xl p-5 font-mono text-xs sm:text-sm text-offwhite space-y-2 border border-emerald-900 shadow-inner">
                  <div className="text-xs text-grey uppercase tracking-widest font-black">Web & React Labs</div>
                  <div className="text-emerald-400 font-semibold">const dev = new FullStackDeveloper();</div>
                  <div className="text-offwhite/90">dev.learn(['React', 'Node', 'SQL']);</div>
                  <div className="text-emerald-300 font-semibold">await dev.buildProductionERP();</div>
                  <div className="text-emerald-200/70 text-xs pt-1.5">// Hands-on project reviews</div>
                </div>

                {/* Mandarin Chinese Flashcard */}
                <div className="bg-offwhite rounded-3xl p-5 border border-offwhite-border space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-graphite uppercase whitespace-nowrap">Mandarin Track</span>
                    <span className="text-xs font-mono bg-amber-500 text-pine px-2.5 py-0.5 rounded font-black whitespace-nowrap flex-shrink-0">HSK Certified</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-graphite">你好 • 商业中文</div>
                  <div className="text-sm sm:text-base text-emerald-800 font-mono font-bold">Nǐ hǎo • Shāngyè Zhōngwén</div>
                  <p className="text-xs sm:text-sm text-grey leading-relaxed">Business trade & supply chain fluency for global merchants and engineers.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-grey font-medium whitespace-nowrap">Weekend & Evening Batches in Kalyan</span>
              <Link to="/viettech" className="text-sm font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5 group whitespace-nowrap flex-shrink-0">
                <span>View Academy Curriculum</span>
                <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Interactive Project Estimator Widget ("Estimate in 30 Seconds") */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="spotlight-card rounded-[2.5rem] p-10 sm:p-14 bg-white border-2 border-offwhite-border/80 shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
              Instant Architecture Estimator
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-graphite tracking-tight mt-4">
              Estimate your deployment timeline.
            </h3>
            <p className="text-sm sm:text-base text-grey mt-2">
              Select your requirements below to preview estimated development and deployment schedule.
            </p>
          </div>

          <div className="space-y-7">
            {/* Step 1: Solution Type */}
            <div>
              <label className="text-sm font-mono text-grey uppercase tracking-wider block font-bold mb-3">1. Solution Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'erp', label: 'School / College ERP' },
                  { id: 'gst', label: 'GST Invoicing Software' },
                  { id: 'mobile', label: 'Native Android App' },
                  { id: 'web', label: 'Custom Web Architecture' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEstimatorType(opt.id)}
                    className={`py-3.5 px-3.5 sm:px-4 rounded-2xl text-xs sm:text-sm transition-all border text-left ${estimatorType === opt.id
                      ? 'bg-white text-graphite border-2 border-emerald-600 ring-2 ring-emerald-500/20 shadow-md font-black'
                      : 'bg-offwhite text-grey border-offwhite-border hover:bg-white hover:text-graphite font-bold'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`whitespace-nowrap ${estimatorType === opt.id ? 'text-graphite font-black' : 'text-grey font-bold'}`}>{opt.label}</span>
                      {estimatorType === opt.id && (
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0"></span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Deployment Scope */}
            <div>
              <label className="text-sm font-mono text-grey uppercase tracking-wider block font-bold mb-3">2. Deployment Scale</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'startup', label: 'Single Institution / Branch' },
                  { id: 'sme', label: 'Mid-Scale Business (SME)' },
                  { id: 'enterprise', label: 'Multi-Branch Enterprise' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEstimatorScale(opt.id)}
                    className={`py-3.5 px-3.5 sm:px-4 rounded-2xl text-xs sm:text-sm transition-all border text-left ${estimatorScale === opt.id
                      ? 'bg-white text-graphite border-2 border-emerald-600 ring-2 ring-emerald-500/20 shadow-md font-black'
                      : 'bg-offwhite text-grey border-offwhite-border hover:bg-white hover:text-graphite font-bold'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`whitespace-nowrap ${estimatorScale === opt.id ? 'text-graphite font-black' : 'text-grey font-bold'}`}>{opt.label}</span>
                      {estimatorScale === opt.id && (
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex-shrink-0"></span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Output Banner */}
            <div className="p-6 sm:p-7 rounded-2xl bg-offwhite border-2 border-emerald-400/80 flex flex-col sm:flex-row items-center justify-between gap-5 mt-8 shadow-xs">
              <div>
                <span className="text-xs sm:text-sm font-mono text-emerald-800 font-black uppercase">Estimated Engineering Cycle:</span>
                <div className="text-3xl sm:text-4xl font-black text-graphite tracking-tight mt-1">{getEstimateTimeline()}</div>
                <span className="text-xs sm:text-sm text-grey mt-1 block">Includes system discovery, custom UI branding, database migration & staff training.</span>
              </div>

              <button
                type="button"
                onClick={onOpenQuote}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-all flex-shrink-0 border border-emerald-500"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "The Parasight Difference: Legacy Agency vs. Parasight Dedicated Engineering" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
            Pragmatic Comparison
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-graphite tracking-tight mt-4">
            Why 150+ organizations engineer with us.
          </h2>
          <p className="mt-3 text-grey text-base sm:text-lg">
            We operate as an in-house engineering team rather than a high-overhead agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Legacy Agencies / Freelance */}
          <div className="rounded-3xl p-9 sm:p-12 bg-offwhite border border-offwhite-border opacity-90 space-y-5">
            <span className="text-xs sm:text-sm font-mono text-grey font-bold uppercase tracking-wider">Traditional Outsourcing & Freelancers</span>
            <h3 className="text-2xl sm:text-3xl font-black text-graphite">The Fragile Model</h3>
            <div className="space-y-4 pt-2 text-sm sm:text-base text-grey leading-relaxed">
              <div className="flex items-start gap-3">
                <span className="text-pine font-black text-base">✕</span>
                <span>Unpredictable contractor turnover and lost codebase knowledge.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-pine font-black text-base">✕</span>
                <span>Proprietary lock-ins with generic bloated WordPress plugins.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-pine font-black text-base">✕</span>
                <span>Slow response times when production databases or servers go down.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-pine font-black text-base">✕</span>
                <span>Hidden billing fees for every minor modification or bug fix.</span>
              </div>
            </div>
          </div>

          {/* Parasight Solutions Model */}
          <div className="spotlight-card rounded-3xl p-9 sm:p-12 bg-white border-2 border-emerald-400/80 shadow-emerald-glow/20 space-y-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-600 text-white text-xs font-mono font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
              Parasight Standard
            </div>
            <span className="text-xs sm:text-sm font-mono text-emerald-800 font-bold uppercase tracking-wider">Parasight Solutions Model</span>
            <h3 className="text-2xl sm:text-3xl font-black text-graphite">Dedicated Permanent Engineering</h3>
            <div className="space-y-4 pt-2 text-sm sm:text-base text-graphite font-medium leading-relaxed">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>100% In-House Team:</strong> Every engineer is a permanent full-time teammate based in Kalyan.</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>13+ Years Heritage:</strong> Operating stably since 2011 with long-term enterprise clients.</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Direct Founder Access:</strong> Speak directly to our technical architects, not account managers.</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Full Source Ownership:</strong> Clean code, no vendor hostage holding, and guaranteed 99.9% uptime.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Curated Selected Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
              Selected Deployments
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-graphite tracking-tight mt-4">
              Proven results across industries.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            <span>View all 15 Case Studies</span>
            <ArrowRight className="w-4 h-4 text-grey hover:text-emerald-700 transition-colors" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPortfolio.map((item, idx) => (
            <div key={idx} className="spotlight-card rounded-3xl overflow-hidden bg-white flex flex-col justify-between group border border-offwhite-border shadow-xs">
              {/* Project Website Screenshot Window */}
              {item.image && (
                <div className="relative bg-graphite border-b border-offwhite-border overflow-hidden">
                  <div className="bg-offwhite px-4 py-2.5 flex items-center justify-between border-b border-offwhite-border">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-graphite/40"></span>
                      <span className="w-3 h-3 rounded-full bg-graphite/30"></span>
                      <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    </div>
                    <span className="text-xs font-mono text-grey font-medium truncate max-w-[160px]">
                      {item.url ? item.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'production-app'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxImg(item.image)}
                      className="text-grey hover:text-graphite"
                      title="Enlarge screenshot"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-52 sm:h-56 object-cover object-top group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => setLightboxImg(item.image)}
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-7 sm:p-9 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-2xl font-black text-graphite mt-3.5 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-grey mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-offwhite-border flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    Live Production
                  </span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl transition-all shadow-xs"
                      aria-label={`Open ${item.title}`}
                    >
                      <span>Visit Live</span>
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Clean Final Conversion Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="rounded-3xl bg-pine text-offwhite p-8 sm:p-14 shadow-2xl relative overflow-hidden border border-pine-surface">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald/15 blur-3xl rounded-full pointer-events-none"></div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight relative z-10 text-white">
            Ready to engineer your next software solution?
          </h2>
          <p className="mt-4 text-cream/80 text-sm sm:text-base max-w-xl mx-auto leading-relaxed relative z-10">
            Speak directly with our technical team in Kalyan for a custom proposal, software architecture audit, or live platform demo.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 relative z-10">
            <button
              type="button"
              onClick={onOpenQuote}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 shimmer-btn border border-emerald-500"
            >
              Request Architecture Proposal
            </button>
            <Link
              to="/contact"
              className="bg-pine-surface hover:bg-pine-subtle text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full border border-pine-subtle transition-all"
            >
              View Office Coordinates
            </Link>
          </div>
        </div>
      </section>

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
                Parasight Solutions • High-Resolution Production Asset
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
