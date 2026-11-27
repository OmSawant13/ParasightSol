import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { companyInfo, products } from '../data/content';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-offwhite-border text-grey text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 shadow-md">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-base font-black text-graphite tracking-tight uppercase">
                Parasight Solutions
              </span>
            </Link>

            <p className="text-grey leading-relaxed text-sm max-w-sm">
              Engineering high-reliability cloud software, custom enterprise platforms, and native mobile apps since 2011.
            </p>

            <div className="space-y-2 text-sm text-graphite pt-2 font-mono">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-700" />
                <a href={`tel:${companyInfo.phoneClean}`} className="hover:text-emerald-700 font-bold">{companyInfo.phone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-700" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-emerald-700 font-bold">{companyInfo.email}</a>
              </div>
              <div className="flex items-start gap-2.5 pt-1 font-sans text-grey">
                <MapPin className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">310, Shreeji Solitaire, Khadakpada, Kalyan (W) - 421301</span>
              </div>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs sm:text-sm font-black text-graphite uppercase tracking-wider font-mono">Cloud Suites</h4>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p.id}>
                  <Link to="/products" className="text-grey hover:text-emerald-700 transition-colors font-medium">
                    {p.title} <span className="text-xs text-emerald-800/80 font-mono">({p.version})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs sm:text-sm font-black text-graphite uppercase tracking-wider font-mono">Company & Services</h4>
            <ul className="space-y-2.5">
              <li><Link to="/services" className="text-grey hover:text-emerald-700 transition-colors font-medium">Engineering Services (10)</Link></li>
              <li><Link to="/portfolio" className="text-grey hover:text-emerald-700 transition-colors font-medium">Client Case Studies (15)</Link></li>
              <li><Link to="/viettech" className="text-grey hover:text-emerald-700 transition-colors font-medium">VietTech Academy & Mandarin</Link></li>
              <li><Link to="/about" className="text-grey hover:text-emerald-700 transition-colors font-medium">About & 13+ Years Timeline</Link></li>
              <li><Link to="/contact" className="text-grey hover:text-emerald-700 transition-colors font-medium">Contact & Kalyan HQ</Link></li>
            </ul>
          </div>

          {/* Col 4: Top Action */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs sm:text-sm font-black text-graphite uppercase tracking-wider font-mono">Connect</h4>
            <div className="flex items-center gap-3">
              <a
                href={companyInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-offwhite hover:bg-emerald-50 border border-offwhite-border flex items-center justify-center text-graphite hover:text-emerald-700 transition-colors"
                aria-label="Parasight Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-2 text-graphite hover:text-emerald-700 text-sm font-bold transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-4 h-4 text-emerald-600" />
              </button>
            </div>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-offwhite-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-mono text-grey">
          <div>
            © 2011–2026 Parasight Solutions. All rights reserved. Registered Kalyan (W), India.
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-graphite font-bold">Production Systems Online</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
