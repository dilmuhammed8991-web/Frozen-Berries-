import React, { useState } from 'react';
import Logo from './Logo';
import { Language } from '../types';
import { getTranslation } from '../translations';
import { Globe, Menu, X, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  onOpenAdmin: () => void;
  onOpenOrder: () => void;
}

export default function Navbar({ currentLang, setCurrentLang, onOpenAdmin, onOpenOrder }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'uz', label: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'zh', label: '中文', flag: '🇨🇳' }
  ];

  const scroll = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentLanguageObj = languages.find(l => l.code === currentLang) || languages[0];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white" id="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo size="sm" light={true} currentLang={currentLang} />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scroll('catalog')}
              className="text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-sm"
              id="nav-link-catalog"
            >
              {getTranslation('nav.catalog', currentLang)}
            </button>
            <button
              onClick={() => scroll('process')}
              className="text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-sm"
              id="nav-link-methods"
            >
              {getTranslation('nav.methods', currentLang)}
            </button>
            <button
              onClick={() => scroll('logistics')}
              className="text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-sm"
              id="nav-link-logistics"
            >
              {getTranslation('nav.logistics', currentLang)}
            </button>
            <button
              onClick={() => scroll('about')}
              className="text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-sm"
              id="nav-link-about"
            >
              {getTranslation('nav.about', currentLang)}
            </button>
          </div>

          {/* Language Selector & CTA Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors text-sm font-medium cursor-pointer"
                id="language-dropdown-btn"
              >
                <Globe className="h-4 w-4 text-cyan-400" />
                <span>{currentLanguageObj.flag} {currentLanguageObj.code.toUpperCase()}</span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex items-center justify-between w-full px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        currentLang === lang.code
                          ? 'bg-rose-900/30 text-rose-300 font-semibold'
                          : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      <span>{lang.label}</span>
                      <span>{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Portal Toggle */}
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-cyan-400 border border-slate-700 transition-colors cursor-pointer"
              title={getTranslation('nav.admin', currentLang)}
              id="navbar-admin-btn"
            >
              <ShieldAlert className="h-4 w-4" />
            </button>

            {/* Order CTA */}
            <button
              onClick={onOpenOrder}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-semibold shadow-lg shadow-rose-900/20 text-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              id="navbar-order-btn"
            >
              {getTranslation('nav.order', currentLang)}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Quick Language Toggle */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold border border-slate-700"
              >
                <span>{currentLanguageObj.flag}</span>
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className="flex items-center justify-between w-full px-3 py-2 text-left text-xs hover:bg-slate-700 text-slate-300 hover:text-white"
                    >
                      <span>{lang.label}</span>
                      <span>{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Toggle Mobile */}
            <button
              onClick={onOpenAdmin}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400"
            >
              <ShieldAlert className="h-4 w-4" />
            </button>

            {/* Menu Open/Close */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 pt-2 pb-6 space-y-3" id="mobile-menu-links">
          <button
            onClick={() => scroll('catalog')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            {getTranslation('nav.catalog', currentLang)}
          </button>
          <button
            onClick={() => scroll('process')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            {getTranslation('nav.methods', currentLang)}
          </button>
          <button
            onClick={() => scroll('logistics')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            {getTranslation('nav.logistics', currentLang)}
          </button>
          <button
            onClick={() => scroll('about')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            {getTranslation('nav.about', currentLang)}
          </button>
          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenOrder();
              }}
              className="flex justify-center items-center w-full px-4 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-bold"
            >
              {getTranslation('nav.order', currentLang)}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
