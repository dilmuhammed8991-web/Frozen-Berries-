import React, { useState } from 'react';
import { getTranslation } from '../translations';
import { Language } from '../types';
import { Leaf, Sparkles, Snowflake, Landmark, ArrowRight, ShieldCheck } from 'lucide-react';

interface ProcessProps {
  currentLang: Language;
}

export default function Process({ currentLang }: ProcessProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: getTranslation('process.step1', currentLang),
      desc: getTranslation('process.step1.desc', currentLang),
      icon: Leaf,
      color: 'border-emerald-500 text-emerald-400 bg-emerald-950/20',
      badge: currentLang === 'ru' ? 'Бережный сбор' : currentLang === 'zh' ? '安全采收' : 'Careful Harvest'
    },
    {
      id: 1,
      title: getTranslation('process.step2', currentLang),
      desc: getTranslation('process.step2.desc', currentLang),
      icon: Sparkles,
      color: 'border-amber-500 text-amber-400 bg-amber-950/20',
      badge: currentLang === 'ru' ? 'Ручной отбор 100%' : currentLang === 'zh' ? '100%手工挑选' : '100% Manual Selection'
    },
    {
      id: 2,
      title: getTranslation('process.step3', currentLang),
      desc: getTranslation('process.step3.desc', currentLang),
      icon: Snowflake,
      color: 'border-cyan-500 text-cyan-400 bg-cyan-950/20',
      badge: currentLang === 'ru' ? 'Шок IQF -40°C' : currentLang === 'zh' ? '零下40°C速冻' : 'Shock IQF -40°C'
    },
    {
      id: 3,
      title: getTranslation('process.step4', currentLang),
      desc: getTranslation('process.step4.desc', currentLang),
      icon: Landmark,
      color: 'border-rose-500 text-rose-400 bg-rose-950/20',
      badge: currentLang === 'ru' ? 'Мульти-склады' : currentLang === 'zh' ? '智能冷库' : 'Multi-Coldstores'
    }
  ];

  return (
    <section className="bg-slate-950 py-24" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            {getTranslation('about.title', currentLang)}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {getTranslation('about.subtitle', currentLang)}
          </p>
        </div>

        {/* Process Timeline Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Timeline Navigation Sidebar (Left, 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = activeStep === idx;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 border-rose-600/60 shadow-xl shadow-rose-950/10 scale-[1.02]'
                      : 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/50 hover:border-slate-700/50 text-slate-400'
                  }`}
                  id={`process-step-btn-${idx}`}
                >
                  <div className={`p-3 rounded-xl border ${step.color} shrink-0`}>
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-wider text-rose-500 uppercase font-bold block mb-1">
                      {step.badge}
                    </span>
                    <h3 className={`text-base font-bold transition-colors ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {step.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Feature Display (Right, 7 cols) */}
          <div className="lg:col-span-7 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 min-h-[380px] flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            {/* Visual Backdrops based on active step */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-rose-600/5 rounded-full filter blur-[80px] pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-rose-500 uppercase tracking-widest mb-6">
                <ShieldCheck className="h-4 w-4 text-rose-500" />
                <span>
                  {currentLang === 'ru' && 'Стандарты Качества Султанова'}
                  {currentLang === 'en' && 'Sultanov Quality Standards'}
                  {currentLang === 'uz' && 'Sultanov Sifat Standartlari'}
                  {currentLang === 'tr' && 'Sultanov Kalite Standartları'}
                  {currentLang === 'zh' && '苏丹诺夫质量标准'}
                </span>
              </div>

              {/* Dynamic Content */}
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight">
                {steps[activeStep].title}
              </h3>
              
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                {steps[activeStep].desc}
              </p>
            </div>

            {/* Quick trust metrics related to each stage */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800/80">
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block">
                  {activeStep === 0 && (currentLang === 'ru' ? 'Сортировка при приёме' : currentLang === 'zh' ? '入库分拣' : 'In-take sorting')}
                  {activeStep === 1 && (currentLang === 'ru' ? 'Проверка калибратора' : currentLang === 'zh' ? '尺寸规格检验' : 'Sizing inspection')}
                  {activeStep === 2 && (currentLang === 'ru' ? 'Температура заморозки' : currentLang === 'zh' ? '冷冻温度' : 'Freezing temp')}
                  {activeStep === 3 && (currentLang === 'ru' ? 'Режим хранения' : currentLang === 'zh' ? '储存限值' : 'Storage limit')}
                </span>
                <span className="text-lg font-bold text-white font-mono">
                  {activeStep === 0 && '100%'}
                  {activeStep === 1 && '0.1мм'}
                  {activeStep === 2 && '-40°C IQF'}
                  {activeStep === 3 && '-18°C...-22°C'}
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wider block">
                  {activeStep === 0 && (currentLang === 'ru' ? 'Локация сбора' : currentLang === 'zh' ? '采收区域' : 'Harvest spot')}
                  {activeStep === 1 && (currentLang === 'ru' ? 'Стадия очистки' : currentLang === 'zh' ? '清洁工序' : 'Cleaning stage')}
                  {activeStep === 2 && (currentLang === 'ru' ? 'Сохранение витаминов' : currentLang === 'zh' ? '营养保留率' : 'Vitamin retention')}
                  {activeStep === 3 && (currentLang === 'ru' ? 'Доступный объем' : currentLang === 'zh' ? '供应规模' : 'Available volume')}
                </span>
                <span className="text-lg font-bold text-slate-300">
                  {activeStep === 0 && (currentLang === 'ru' ? 'Кадамжай' : currentLang === 'zh' ? '卡达姆扎伊' : 'Kadamjay')}
                  {activeStep === 1 && (currentLang === 'ru' ? '2 этапа (ОПТИКА)' : currentLang === 'zh' ? '光学智能双道' : '2-stage')}
                  {activeStep === 2 && '98.5%'}
                  {activeStep === 3 && (currentLang === 'ru' ? 'Неограничен' : currentLang === 'zh' ? '货源充沛' : 'Unlimited')}
                </span>
              </div>
            </div>

            {/* Interactive hint */}
            <div className="absolute bottom-4 right-6 flex items-center gap-1.5 text-slate-600 text-xs font-mono">
              <span>{activeStep + 1} / 4</span>
              <ArrowRight className="h-3 w-3" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
