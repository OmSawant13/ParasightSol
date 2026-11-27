import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Layers, ArrowRight, Menu, X, Phone, Search } from 'lucide-react';
import { companyInfo } from '../data/content';

export default function Navbar({ onOpenQuote, onOpenCommand }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/portfolio' },
    { name: 'VietTech Academy', path: '/viettech' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const getLinkClass = ({ isActive }) =>
    `nav-link-item relative px-5 py-2.5 rounded-full text-[15px] sm:text-[16px] font-bold ${
      isActive ? 'active' : 'inactive'
    }`;

  return (
    <>
      {/* Floating Animated Island Header */}
      <div className="sticky top-4 sm:top-5 z-40 px-3 sm:px-6 w-full max-w-[1520px] mx-auto transition-all">
        <header className="rounded-full bg-white/95 backdrop-blur-2xl border border-offwhite-border shadow-[0_10px_35px_rgba(5,46,36,0.06)] hover:shadow-[0_16px_40px_rgba(5,150,105,0.15)] px-6 sm:px-8 h-22 sm:h-24 flex items-center justify-between transition-all">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link to="/" className="flex items-center gap-3.5 group focus:outline-none">
              <div className="w-12 h-12 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 shadow-[0_4px_16px_rgba(5,46,36,0.25)] group-hover:scale-105 group-hover:rotate-3 transition-transform border border-emerald-900">
                <Layers className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-graphite uppercase group-hover:text-black transition-colors leading-none">
                  Parasight
                </span>
                <span className="text-xs font-mono tracking-widest text-grey font-bold uppercase mt-1">
                  Solutions
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-offwhite-muted/80 p-2 rounded-full border border-offwhite-border shadow-2xs">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={getLinkClass}>
                <span className="nav-text">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right Action Area: Phone + Proposal CTA */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Direct Phone Dial */}
            <a
              href={`tel:${companyInfo.phoneClean}`}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold text-graphite hover:text-black bg-offwhite hover:bg-offwhite-muted border border-offwhite-border px-4 py-2.5 rounded-full transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>{companyInfo.phone}</span>
            </a>

            {/* Proposal CTA - Luminous Emerald with White Arrow */}
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base px-6 py-3 rounded-full transition-all shadow-[0_4px_16px_rgba(5,150,105,0.25)] hover:shadow-emerald-glow hover:scale-[1.03] shimmer-btn group border border-emerald-500"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Right Controls: Search Icon + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenCommand}
              className="p-2.5 rounded-full bg-offwhite border border-offwhite-border text-graphite hover:text-black"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-full bg-offwhite border border-offwhite-border text-graphite hover:text-black"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-graphite/60 backdrop-blur-md transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div className="relative w-80 max-w-[85vw] bg-white border-l border-offwhite-border p-6 flex flex-col h-full z-10 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-5 border-b border-offwhite-border">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-pine flex items-center justify-center text-emerald-400 border border-emerald-900 shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-graphite text-base uppercase tracking-tight">Parasight</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-offwhite text-grey hover:text-graphite"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-6 text-sm font-semibold text-graphite">
              <NavLink to="/" end onClick={() => setMobileMenuOpen(false)} className={getLinkClass}>
                <span className="nav-text">Overview (Home)</span>
              </NavLink>
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={getLinkClass}
                >
                  <span className="nav-text">{item.name}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-offwhite-border space-y-3">
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenCommand(); }}
                className="w-full flex items-center justify-center gap-2 bg-offwhite border border-offwhite-border text-graphite font-semibold text-xs py-3 rounded-full"
              >
                <Search className="w-4 h-4 text-grey" />
                <span>Search Anything (⌘K)</span>
              </button>

              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenQuote(); }}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-full shadow-md"
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <a
                href={`tel:${companyInfo.phoneClean}`}
                className="flex items-center justify-center gap-2 text-xs font-mono font-bold text-grey py-1"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
