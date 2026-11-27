import React, { useState } from 'react';
import { MapPin, Phone, Mail, Copy, Check, Send, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/content';

export default function ContactPage() {
  const [copiedType, setCopiedType] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-offwhite">

      {/* Header */}
      <div className="max-w-4xl">
        <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-emerald-800 uppercase bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-300">
          Direct Office Desk
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-graphite mt-5 leading-[1.12]">
          Contact Parasight Solutions.
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-grey leading-relaxed font-normal">
          Whether you need a custom software proposal, an enterprise demonstration of our cloud suites, or information on VietTech Academy, reach our Kalyan technical team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Column: Direct Coordinates */}
        <div className="lg:col-span-5 space-y-6">

          <div className="spotlight-card rounded-3xl p-7 sm:p-9 bg-white border border-offwhite-border space-y-4 hover:shadow-lg transition-all">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5 border border-emerald-900 shadow-md">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider block font-bold">Registered Office</span>
                <p className="text-base sm:text-lg font-bold text-graphite mt-1 leading-relaxed">
                  {companyInfo.address}
                </p>
                <span className="text-xs sm:text-sm font-mono text-grey mt-1.5 block">Landmark: Opposite Syndicate Bank, Khadakpada</span>
              </div>
            </div>
          </div>

          <div className="spotlight-card rounded-3xl p-7 sm:p-9 bg-white border border-offwhite-border flex items-center justify-between hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 flex-shrink-0 border border-emerald-900 shadow-md">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider block font-bold">Direct Telephone</span>
                <a href={`tel:${companyInfo.phoneClean}`} className="text-base sm:text-lg font-black text-graphite hover:text-emerald-700 mt-0.5 block font-mono">
                  {companyInfo.phone}
                </a>
                <span className="text-xs sm:text-sm text-graphite font-bold mt-1 block">Mon - Sat: 9:30 AM – 7:00 PM IST</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(companyInfo.phone, 'phone')}
              className="p-3 rounded-xl bg-offwhite hover:bg-emerald-50 text-graphite border border-offwhite-border transition-colors"
              title="Copy Phone"
            >
              {copiedType === 'phone' ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          <div className="spotlight-card rounded-3xl p-7 sm:p-9 bg-white border border-offwhite-border flex items-center justify-between hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 flex-shrink-0 border border-emerald-900 shadow-md">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-mono text-emerald-800 uppercase tracking-wider block font-bold">Official Inquiries</span>
                <a href={`mailto:${companyInfo.email}`} className="text-base sm:text-lg font-black text-graphite hover:text-emerald-700 mt-0.5 block font-mono">
                  {companyInfo.email}
                </a>
                <span className="text-xs sm:text-sm text-grey font-medium mt-1 block">Replies within 24 business hours</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(companyInfo.email, 'email')}
              className="p-3 rounded-xl bg-offwhite hover:bg-emerald-50 text-graphite border border-offwhite-border transition-colors"
              title="Copy Email"
            >
              {copiedType === 'email' ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-offwhite-border text-sm sm:text-base text-graphite flex items-center gap-4 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium text-grey leading-relaxed">Strict confidentiality and mutual NDA compliance guaranteed for all client briefs.</span>
          </div>

        </div>

        {/* Right Column: Inquiries Form */}
        <div className="lg:col-span-7">
          <div className="spotlight-card rounded-3xl p-10 sm:p-14 bg-white border border-offwhite-border shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-black text-graphite tracking-tight">Transmit Project Brief</h3>
            <p className="text-sm sm:text-base text-grey mt-2">
              Provide your details and requirement scope. Our engineering lead will review and respond.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-pine text-emerald-400 mx-auto flex items-center justify-center border border-emerald-900 shadow-lg">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-graphite">Inquiry Logged Successfully</h4>
                <p className="text-sm sm:text-base text-grey max-w-sm mx-auto leading-relaxed">
                  Thank you. Your project brief has been routed to our Kalyan engineering desk. We will contact you via email or telephone within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-emerald-700 underline pt-2 font-bold hover:text-emerald-800"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-graphite mb-2 font-mono">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kulkarni"
                      className="w-full bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-graphite mb-2 font-mono">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-graphite mb-2 font-mono">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="ramesh@organization.com"
                      className="w-full bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-graphite mb-2 font-mono">Primary Interest</label>
                    <select
                      className="w-full bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                    >
                      <option>Edutech 2.0 (School Management ERP)</option>
                      <option>Bill Cloud 1.6 (GST Billing & Stock)</option>
                      <option>Cloudclin 1.9 (OPD & Clinic EHR)</option>
                      <option>Classes Manager 2.4 (Tuitions & Coaching)</option>
                      <option>Custom Web & Enterprise Software</option>
                      <option>Native Android Mobile App Development</option>
                      <option>VietTech Academy (Tech or Mandarin Chinese)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-graphite mb-2 font-mono">Requirements or Project Timeline</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly describe your organization size, current challenges, or expected go-live date..."
                    className="w-full bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                  ></textarea>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-md hover:scale-105 border border-emerald-500 shimmer-btn transition-all disabled:opacity-50 group"
                  >
                    <span>{submitting ? 'Transmitting...' : 'Submit Inquiry'}</span>
                    <Send className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
