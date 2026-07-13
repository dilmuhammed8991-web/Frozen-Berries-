import React from 'react';
import Logo from './Logo';
import { Language } from '../types';
import { getTranslation } from '../translations';
import { MapPin, Globe } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  onOpenAdmin: () => void;
}

export default function Footer({ currentLang, setCurrentLang, onOpenAdmin }: FooterProps) {
  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'uz', label: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'zh', label: '中文', flag: '🇨🇳' }
  ];

  const scroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-16" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Brand/Logo Column */}
          <div className="md:col-span-4 space-y-4">
            <Logo size="sm" light={true} currentLang={currentLang} />
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              {currentLang === 'ru'
                ? 'Собственное перерабатывающее производство шоковой заморозки ягод в Кадамжае. Поставки высшего качества в СНГ и Турцию.'
                : currentLang === 'zh'
                ? '在卡达姆扎伊拥有自主的高科技速冻浆果加工生产线与冷链网络。高品质出口独联体国家与土耳其。'
                : 'Own processing production and cold storage network in Kadamjay, Kyrgyzstan. Supplying extra-grade frozen berries to Europe & CIS.'}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-rose-500 font-bold uppercase tracking-wider">
              <MapPin className="h-4 w-4" />
              <span>г. Кадамжай, Баткенская обл., Кыргызстан</span>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              {currentLang === 'ru' ? 'Навигация' : currentLang === 'zh' ? '网站导航' : 'Navigation'}
            </h4>
            <div className="flex flex-col gap-2">
              <button onClick={() => scroll('catalog')} className="text-left hover:text-white transition-colors cursor-pointer text-xs">
                {getTranslation('nav.catalog', currentLang)}
              </button>
              <button onClick={() => scroll('process')} className="text-left hover:text-white transition-colors cursor-pointer text-xs">
                {getTranslation('nav.methods', currentLang)}
              </button>
              <button onClick={() => scroll('logistics')} className="text-left hover:text-white transition-colors cursor-pointer text-xs">
                {getTranslation('nav.logistics', currentLang)}
              </button>
              <button onClick={() => scroll('about')} className="text-left hover:text-white transition-colors cursor-pointer text-xs">
                {getTranslation('nav.about', currentLang)}
              </button>
            </div>
          </div>

          {/* Quick Language Switcher Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-cyan-400" />
              <span>{currentLang === 'ru' ? 'Выбор языка' : currentLang === 'zh' ? '选择语言' : 'Select Language'}</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setCurrentLang(lang.code);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer flex items-center justify-between ${
                    currentLang === lang.code
                      ? 'bg-rose-950/20 text-rose-300 border-rose-800/60 font-bold'
                      : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <span>{lang.label}</span>
                  <span>{lang.flag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Secret / Admin Link Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">
              {currentLang === 'ru' ? 'Служебный вход' : currentLang === 'zh' ? '系统登录' : 'System Access'}
            </h4>
            <button
              onClick={onOpenAdmin}
              className="text-xs text-slate-500 hover:text-cyan-400 font-mono tracking-wider flex items-center gap-1.5 bg-slate-900/40 border border-slate-800/80 px-3 py-2 rounded-lg transition-colors w-full justify-center cursor-pointer hover:border-cyan-800/40"
              id="footer-admin-btn"
            >
              🔐 {getTranslation('nav.admin', currentLang)}
            </button>
          </div>

        </div>

        {/* Bottom Legal & Info */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-slate-600 font-medium">
          <p className="max-w-2xl leading-relaxed">
            {getTranslation('footer.copyright', currentLang)}
          </p>
          <div className="text-slate-500 font-mono">
            {currentLang === 'ru' ? 'Разработка:' : currentLang === 'zh' ? '开发单位:' : 'Built for:'} IP Sultanov A. • 2026
          </div>
        </div>

      </div>
    </footer>
  );
}
