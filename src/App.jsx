import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import CommandPalette from './components/CommandPalette';
import ScrollToTop from './components/ScrollToTop';

// Dedicated Sub-Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import VietTechPage from './pages/VietTechPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Global Keyboard Listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-offwhite text-graphite flex flex-col selection:bg-emerald-600 selection:text-white font-sans antialiased">
        <Navbar 
          onOpenQuote={() => setIsQuoteOpen(true)} 
          onOpenCommand={() => setIsCommandOpen(true)}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuote={() => setIsQuoteOpen(true)} onOpenCommand={() => setIsCommandOpen(true)} />} />
            <Route path="/products" element={<ProductsPage onOpenQuote={() => setIsQuoteOpen(true)} />} />
            <Route path="/services" element={<ServicesPage onOpenQuote={() => setIsQuoteOpen(true)} />} />
            <Route path="/portfolio" element={<PortfolioPage onOpenQuote={() => setIsQuoteOpen(true)} />} />
            <Route path="/viettech" element={<VietTechPage onOpenQuote={() => setIsQuoteOpen(true)} />} />
            <Route path="/about" element={<AboutPage onOpenQuote={() => setIsQuoteOpen(true)} />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />

        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
        />

        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          onOpenQuote={() => setIsQuoteOpen(true)}
        />
      </div>
    </BrowserRouter>
  );
}
