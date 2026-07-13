import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Process from './components/Process';
import LogisticsMap from './components/LogisticsMap';
import OrderForm from './components/OrderForm';
import AboutContact from './components/AboutContact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import ChatBot from './components/ChatBot';
import { Language, Product } from './types';

export default function App() {
  // Try to determine initial language, default to Russian ('ru')
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const stored = localStorage.getItem('sultanov_berries_lang');
    if (stored === 'ru' || stored === 'en' || stored === 'uz' || stored === 'tr' || stored === 'zh') {
      return stored as Language;
    }
    return 'ru';
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedProductIds, setAddedProductIds] = useState<string[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync language selection to localStorage
  useEffect(() => {
    localStorage.setItem('sultanov_berries_lang', currentLang);
  }, [currentLang]);

  const handleAddToInquiry = (product: Product) => {
    setSelectedProduct(product);
    if (!addedProductIds.includes(product.id)) {
      setAddedProductIds((prev) => [...prev, product.id]);
    }
  };

  const handleOrderSubmitted = () => {
    // Clear added indicator upon successful submission
    setAddedProductIds([]);
  };

  const scroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-rose-600 selection:text-white">
      {/* Navigation header */}
      <Navbar
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenOrder={() => scroll('order')}
      />

      {/* Hero presentation with stats counters */}
      <Hero
        currentLang={currentLang}
        onExploreCatalog={() => scroll('catalog')}
        onOpenCalculator={() => scroll('order')}
      />

      {/* Interactive Products Grid */}
      <Catalog
        currentLang={currentLang}
        onAddToInquiry={handleAddToInquiry}
        addedProductIds={addedProductIds}
      />

      {/* Cold Chain Process and Harvest Narrative */}
      <Process currentLang={currentLang} />

      {/* Curvaceous Regional Interactive SVG Map */}
      <LogisticsMap currentLang={currentLang} />

      {/* Wholesale Calculator & Inquiry Form */}
      <OrderForm
        currentLang={currentLang}
        selectedProductFromCatalog={selectedProduct}
        clearSelectedProduct={() => setSelectedProduct(null)}
        onOrderSubmitted={handleOrderSubmitted}
      />

      {/* About Company & Owner contact details */}
      <AboutContact currentLang={currentLang} />

      {/* Global application footer */}
      <Footer
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Private Admin Desk Modal Overlay */}
      {isAdminOpen && (
        <AdminPanel
          currentLang={currentLang}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

      {/* AI Chatbot Assistant */}
      <ChatBot currentLang={currentLang} />
    </div>
  );
}
