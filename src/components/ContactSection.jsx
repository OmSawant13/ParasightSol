import React, { useState } from 'react';
import { MapPin, Phone, Mail, Copy, Check, Send } from 'lucide-react';
import { companyInfo } from '../data/content';

export default function ContactSection() {
  const [copiedType, setCopiedType] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.target;

    setTimeout(() => {
      setStatusMessage({
        type: 'success',
        text: `Inquiry Received! Thank you for contacting Parasight Solutions. Our solutions team will reach you at ${form.phone.value} within 24 hours.`
      });
      form.reset();
      setSubmitting(false);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-zinc-50/70 border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-700 text-xs font-mono mb-3 shadow-2xs">
                <span>Direct Office Coordinates</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
                Let’s discuss your technical roadmap.
              </h2>
              <p className="text-zinc-600 text-sm sm:text-base mt-3">
                Have a project in mind or need an enterprise demonstration of Edutech 2.0, Bill Cloud 1.6, or Cloudclin 1.9? Reach our Kalyan team directly.
              </p>
            </div>

            <div className="space-y-3.5">
              
              <div className="p-5 rounded-2xl notion-card flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center flex-shrink-0 mt-0.5 border border-zinc-200">
                  <MapPin className="w-4 h-4 text-zinc-800" />
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider font-mono">Registered Office</h4>
                  <p className="text-xs sm:text-sm text-zinc-800 font-medium mt-1 leading-relaxed">
                    {companyInfo.address}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl notion-card flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center flex-shrink-0 border border-zinc-200">
                    <Phone className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider font-mono">Direct Helpline</h4>
                    <a href={`tel:${companyInfo.phoneClean}`} className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-black mt-0.5 block">
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(companyInfo.phone, 'phone')}
                  className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-900 transition-colors"
                  title="Copy Phone Number"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-5 rounded-2xl notion-card flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center flex-shrink-0 border border-zinc-200">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider font-mono">Corporate Inquiries</h4>
                    <a href={`mailto:${companyInfo.email}`} className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-black mt-0.5 block">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(companyInfo.email, 'email')}
                  className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-900 transition-colors"
                  title="Copy Email"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="notion-card rounded-2xl p-6 sm:p-10">
              <h3 className="text-xl font-bold text-zinc-900 tracking-tight mb-2">Send a Message</h3>
              <p className="text-xs sm:text-sm text-zinc-600 mb-6">
                Fill in your details below and an engineer will respond within 24 business hours.
              </p>

              {statusMessage && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">Your Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">Mobile Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="rahul@company.com"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">Primary Interest</label>
                    <select
                      name="service"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                    >
                      <option value="Edutech 2.0 (School Management)">Edutech 2.0 (School Management)</option>
                      <option value="Bill Cloud 1.6 (Billing & GST)">Bill Cloud 1.6 (Billing & GST)</option>
                      <option value="Cloudclin 1.9 (Clinic Suite)">Cloudclin 1.9 (Clinic Suite)</option>
                      <option value="Classes Manager 2.4 (Tuitions)">Classes Manager 2.4 (Tuitions)</option>
                      <option value="Android Mobile App Development">Android Mobile App Development</option>
                      <option value="Custom Web / Software Development">Custom Web / Software Development</option>
                      <option value="VietTech Training / Mandarin Chinese">VietTech Training / Mandarin Chinese</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">Project Scope or Requirements</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    placeholder="Tell us about your organization, expected timelines, or operational requirements..."
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-black text-white font-medium text-xs px-6 py-3 rounded-full shadow-sm hover:shadow transition-all disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Transmitting...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
