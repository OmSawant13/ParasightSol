import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  CornerDownLeft,
  GraduationCap,
  Receipt,
  Stethoscope,
  BookOpen,
  Smartphone,
  Languages,
  Phone,
  Mail,
  Globe,
  X,
  Code2,
  Calendar,
  Layers
} from 'lucide-react';
import { companyInfo } from '../data/content';

export default function CommandPalette({ isOpen, onClose, onOpenQuote }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const commandItems = [
    {
      id: 'edutech',
      title: 'Edutech 2.0 (School & College ERP)',
      category: 'Flagship Platform',
      icon: <GraduationCap className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/products'); onClose(); }
    },
    {
      id: 'billcloud',
      title: 'Bill Cloud 1.6 (GST Invoicing & Inventory)',
      category: 'Flagship Platform',
      icon: <Receipt className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/products'); onClose(); }
    },
    {
      id: 'cloudclin',
      title: 'CloudClin 1.9 (OPD & Medical Practice)',
      category: 'Flagship Platform',
      icon: <Stethoscope className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/products'); onClose(); }
    },
    {
      id: 'classesmanager',
      title: 'ClassesManager 2.4 (Coaching Automation)',
      category: 'Flagship Platform',
      icon: <BookOpen className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/products'); onClose(); }
    },
    {
      id: 'services',
      title: 'Explore 10 Engineering Services',
      category: 'Navigation',
      icon: <Code2 className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/services'); onClose(); }
    },
    {
      id: 'mobile',
      title: 'Native Android Mobile Ecosystem',
      category: 'Services',
      icon: <Smartphone className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/services'); onClose(); }
    },
    {
      id: 'portfolio',
      title: 'View 15+ Verified Client Deployments',
      category: 'Case Studies',
      icon: <Globe className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/portfolio'); onClose(); }
    },
    {
      id: 'viettech',
      title: 'VietTech Academy (Software & Mandarin Chinese)',
      category: 'Education Division',
      icon: <Languages className="w-4 h-4 text-graphite" />,
      action: () => { navigate('/viettech'); onClose(); }
    },
    {
      id: 'quote',
      title: 'Request Technical Proposal & Live Demo',
      category: 'Action',
      icon: <Calendar className="w-4 h-4 text-graphite" />,
      action: () => { onClose(); onOpenQuote(); }
    },
    {
      id: 'call',
      title: `Call Kalyan Desk (${companyInfo.phone})`,
      category: 'Contact',
      icon: <Phone className="w-4 h-4 text-graphite" />,
      action: () => { window.location.href = `tel:${companyInfo.phoneClean}`; onClose(); }
    },
    {
      id: 'email',
      title: `Email Technical Team (${companyInfo.email})`,
      category: 'Contact',
      icon: <Mail className="w-4 h-4 text-graphite" />,
      action: () => { window.location.href = `mailto:${companyInfo.email}`; onClose(); }
    }
  ];

  const filtered = query.trim() === ''
    ? commandItems
    : commandItems.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-graphite/60 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-offwhite-border overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-offwhite-border bg-offwhite/90">
          <Search className="w-5 h-5 text-emerald-700 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. Edutech, GST, Mobile, Work, Contact)..."
            className="w-full bg-transparent text-base text-graphite placeholder-grey focus:outline-none font-medium px-2"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-grey hover:text-graphite hover:bg-offwhite-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-1.5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-grey text-sm">
              No matching systems or commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={item.id}
                onClick={item.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl cursor-pointer transition-all ${selectedIndex === idx
                  ? 'bg-emerald-50 text-graphite border border-emerald-400 shadow-sm font-bold'
                  : 'text-graphite hover:bg-offwhite border border-transparent'
                  }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-xl bg-white border border-offwhite-border shadow-xs flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold">{item.title}</div>
                    <div className="text-xs font-mono text-emerald-800 uppercase tracking-wider font-semibold">{item.category}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedIndex === idx && (
                    <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-white bg-emerald-600 border border-emerald-500 px-2.5 py-1 rounded-lg shadow-xs">
                      <span>Jump</span>
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <ArrowRight className="w-4 h-4 text-emerald-700" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="bg-offwhite px-5 py-3 border-t border-offwhite-border flex items-center justify-between text-xs sm:text-sm font-mono text-grey">
          <div className="flex items-center gap-4">
            <span><kbd className="bg-white border border-offwhite-border px-2 py-0.5 rounded shadow-xs font-bold text-graphite">↑</kbd> <kbd className="bg-white border border-offwhite-border px-2 py-0.5 rounded shadow-xs font-bold text-graphite">↓</kbd> Navigate</span>
            <span><kbd className="bg-white border border-offwhite-border px-2 py-0.5 rounded shadow-xs font-bold text-graphite">↵</kbd> Select</span>
            <span><kbd className="bg-white border border-offwhite-border px-2 py-0.5 rounded shadow-xs font-bold text-graphite">esc</kbd> Close</span>
          </div>
          <span className="text-emerald-800 font-bold">Parasight Spotlight</span>
        </div>
      </div>
    </div>
  );
}
