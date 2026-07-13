import React from 'react';
import { getTranslation } from '../translations';
import { Language } from '../types';
import { Snowflake, ShieldCheck, MapPin, Sparkles, Scale } from 'lucide-react';

interface HeroProps {
  currentLang: Language;
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
}

export default function Hero({ currentLang, onExploreCatalog, onOpenCalculator }: HeroProps) {
  return (
    <div className="relative bg-slate-950 pt-28 pb-20 md:py-32 overflow-hidden" id="hero-section">
      {/* Decorative Gradient Overlays */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-600/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full filter blur-[100px] pointer-events-none" />
      
      {/* Abstract Glowing Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />

      {/* Floating Animated Frozen Crystals / Berries (Vector SVGs) */}
      <div className="absolute top-24 left-10 md:left-20 animate-bounce duration-[4s] opacity-30 hidden sm:block pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="12" fill="#E11D48" />
          <path d="M20 2 L20 10 M20 30 L20 38 M2 20 L10 20 M30 20 L38 20" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 md:right-24 animate-pulse opacity-25 hidden sm:block pointer-events-none">
        <svg width="80" height="80" viewBox="0 0 40 40" fill="none">
          <rect x="10" y="10" width="20" height="20" rx="4" transform="rotate(45 20 20)" fill="#9F1239" stroke="#0891B2" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in">
            <Sparkles className="h-4.5 w-4.5 text-rose-400" />
            <span>{getTranslation('hero.badge', currentLang)}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-[1.1] font-sans">
            <span className="bg-gradient-to-r from-rose-500 via-rose-600 to-rose-400 bg-clip-text text-transparent">
              {getTranslation('hero.title', currentLang).split(' ').slice(0, 2).join(' ')}
            </span>{' '}
            {getTranslation('hero.title', currentLang).split(' ').slice(2).join(' ')}
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            {getTranslation('hero.subtitle', currentLang)}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={onExploreCatalog}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-base shadow-xl shadow-rose-900/40 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              {getTranslation('hero.cta.catalog', currentLang)}
            </button>
            <button
              onClick={onOpenCalculator}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-base transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Scale className="h-5 w-5 text-cyan-400" />
              <span>{getTranslation('hero.cta.calculate', currentLang)}</span>
            </button>
          </div>

          {/* Real-time Business Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-10 border-t border-slate-900">
            
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800/80 p-5 rounded-2xl flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-black text-rose-500 font-mono mb-1">
                -40°C
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">
                {currentLang === 'ru' && 'Шоковый IQF'}
                {currentLang === 'en' && 'Shock IQF'}
                {currentLang === 'uz' && 'Tezkor Shok IQF'}
                {currentLang === 'tr' && 'Hızlı Şok IQF'}
              </span>
            </div>

            <div className="bg-slate-900/50 backdrop-blur border border-slate-800/80 p-5 rounded-2xl flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono mb-1">
                4+
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">
                {currentLang === 'ru' && 'Страны экспорта'}
                {currentLang === 'en' && 'Export Countries'}
                {currentLang === 'uz' && 'Eksport davlatlari'}
                {currentLang === 'tr' && 'İhracat Ülkesi'}
              </span>
            </div>

            <div className="bg-slate-900/50 backdrop-blur border border-slate-800/80 p-5 rounded-2xl flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-500 font-mono mb-1">
                100%
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">
                {currentLang === 'ru' && 'Отборные ягоды'}
                {currentLang === 'en' && 'Selected Berries'}
                {currentLang === 'uz' && 'Saralangan mevalar'}
                {currentLang === 'tr' && 'Özenle Seçilmiş'}
              </span>
            </div>

            <div className="bg-slate-900/50 backdrop-blur border border-slate-800/80 p-5 rounded-2xl flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono mb-1">
                ∞
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">
                {currentLang === 'ru' && 'Любой объем'}
                {currentLang === 'en' && 'Any Volumes'}
                {currentLang === 'uz' && 'Cheksiz hajmlar'}
                {currentLang === 'tr' && 'Sınırsız Hacim'}
              </span>
            </div>

          </div>

          {/* Quick Context Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-slate-400 text-sm">
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-3.5 py-1.5 rounded-full border border-slate-800">
              <MapPin className="h-4 w-4 text-rose-500" />
              <span>г. Кадамжай, Кыргызстан</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-3.5 py-1.5 rounded-full border border-slate-800">
              <Snowflake className="h-4 w-4 text-cyan-400" />
              <span>Шоковое замораживание IQF</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/30 px-3.5 py-1.5 rounded-full border border-slate-800">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Собственное производство</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
