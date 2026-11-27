import React, { useEffect } from 'react';
import { X, Send, ShieldCheck, Check } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your consultation request has been received. Our team will contact you shortly.');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-graphite/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative max-w-lg w-full bg-white rounded-3xl shadow-2xl border border-offwhite-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
      >
        {/* Header Bar */}
        <div className="bg-pine text-offwhite p-6 sm:p-8 border-b border-emerald-950 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase block mb-1.5">
              Direct Architecture Callback
            </span>
            <h2 id="quote-modal-title" className="text-2xl font-black text-offwhite tracking-tight">
              Request a Technical Consultation
            </h2>
            <p className="text-sm text-emerald-200/80 mt-1">
              Direct callback from our senior technical architect in Kalyan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-pine hover:bg-emerald-900 text-offwhite transition-colors border border-emerald-800"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 bg-white">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-graphite mb-1.5 font-mono">Your Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Vikram Joshi"
              className="w-full text-sm bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-graphite mb-1.5 font-mono">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="+91 9920044336"
                className="w-full text-sm bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-mono"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-graphite mb-1.5 font-mono">Email Address</label>
              <input
                type="email"
                placeholder="vikram@enterprise.com"
                className="w-full text-sm bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-graphite mb-1.5 font-mono">Project or Product Interest</label>
            <select className="w-full text-sm bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium">
              <option>Edutech 2.0 (School & College ERP)</option>
              <option>Bill Cloud 1.6 (GST Billing & Inventory)</option>
              <option>Cloudclin 1.9 (OPD & Medical Practice)</option>
              <option>Classes Manager 2.4 (Tuitions & Coaching)</option>
              <option>Native Android App Development</option>
              <option>Custom Web & Enterprise Architecture</option>
              <option>VietTech Training & Mandarin Language</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-graphite mb-1.5 font-mono">Brief Requirements</label>
            <textarea
              rows="3"
              placeholder="Tell us about your team size, expected users, or project deadline..."
              className="w-full text-sm bg-offwhite border border-offwhite-border rounded-xl px-4 sm:px-5 py-3 text-graphite focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
            ></textarea>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-offwhite-border">
            <span className="text-xs sm:text-sm text-grey flex items-center gap-2 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Direct NDA Protected</span>
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm px-7 py-3.5 rounded-full transition-all shadow-md hover:scale-105 border border-emerald-500 group"
            >
              <span>Submit Request</span>
              <Send className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
