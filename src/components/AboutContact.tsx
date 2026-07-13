import React from 'react';
import { getTranslation } from '../translations';
import { Language } from '../types';
import { MapPin, Phone, Mail, Landmark, Users, Award, ShieldAlert } from 'lucide-react';

interface AboutContactProps {
  currentLang: Language;
}

export default function AboutContact({ currentLang }: AboutContactProps) {
  return (
    <section className="bg-slate-950 py-24 text-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">
            {currentLang === 'ru' ? 'Контакты и О Компании' : 'Contacts & About Company'}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {currentLang === 'ru' 
              ? 'Надежный партнер по поставкам шоковой заморозки ягод в СНГ и Турцию' 
              : 'Your reliable frozen berry processing partner in Central Asia and Europe'}
          </p>
        </div>

        {/* 2 Column Layout: Details and Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Company story & badges (Left, 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                {currentLang === 'ru' ? 'Баткенское качество, признанное за рубежом' : 'Batken Quality Sourced with Pride'}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {currentLang === 'ru'
                  ? 'Мы находимся в экологически чистом регионе Кыргызстана — г. Кадамжай Баткенской области. Здесь, окруженные горами Тянь-Шаня, созревают самые сладкие и ароматные ягоды благодаря обилию солнца и чистейшей талой воде. Мы бережно собираем ягоды у местных фермеров, отсекаем малейшие дефекты на собственной фабрике и подвергаем мгновенной шоковой заморозке IQF.'
                  : 'Located in the ecologically pristine mountain valleys of Kadamjay (Batken region, Kyrgyzstan). Sourced directly from local high-altitude family farms, our sweet raspberries, cherries, and boysenberries mature under intense mountain sun and are irrigated with pure glacial water. After meticulous hand-grading at our factory, they are instantly IQF frozen to capture absolute peak quality.'}
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                {currentLang === 'ru'
                  ? 'Благодаря наличию нескольких холодильных терминалов в ключевых транспортных точках области, мы гарантируем стабильные температурные условия хранения и способность подготовить практически любой требуемый объем продукции для отправки рефрижераторами.'
                  : 'Operating multiple custom high-tech cold terminals across key regional locations, we maintain a flawless cold chain, allowing us to store, process, and secure high wholesale volumes for immediate reefer dispatch.'}
              </p>
            </div>

            {/* Credibility blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col gap-2">
                <Users className="h-6 w-6 text-rose-500" />
                <h4 className="font-bold text-white text-sm">
                  {currentLang === 'ru' ? 'Поддержка фермеров' : 'Farmer Support'}
                </h4>
                <p className="text-xs text-slate-400">
                  {currentLang === 'ru' ? 'Покупаем урожай напрямую у местных хозяйств' : 'Direct fair trade with local farming communities'}
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col gap-2">
                <Award className="h-6 w-6 text-cyan-400" />
                <h4 className="font-bold text-white text-sm">
                  {currentLang === 'ru' ? 'Собственная фабрика' : 'Own Facility'}
                </h4>
                <p className="text-xs text-slate-400">
                  {currentLang === 'ru' ? 'Полный контроль стандартов качества и фасовки' : 'Strict control of sorting and packaging line'}
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col gap-2">
                <Landmark className="h-6 w-6 text-amber-500" />
                <h4 className="font-bold text-white text-sm">
                  {currentLang === 'ru' ? 'Холодильный парк' : 'Cold Storage Hubs'}
                </h4>
                <p className="text-xs text-slate-400">
                  {currentLang === 'ru' ? 'Несколько терминалов для бесперебойных отгрузок' : 'Multiple regional storage cells for any scale'}
                </p>
              </div>

            </div>

          </div>

          {/* Contact Details Card (Right, 5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
            
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-rose-500 font-bold block mb-1">
                {getTranslation('contact.owner', currentLang)}
              </span>
              <h3 className="text-2xl font-black text-white">
                {getTranslation('contact.owner.name', currentLang)}
              </h3>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
                {currentLang === 'ru' ? 'Индивидуальный Предприниматель' : 'Sole Proprietor'}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              
              {/* Address */}
              <div className="flex gap-4">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-rose-500 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold">
                    {getTranslation('contact.address', currentLang)}
                  </span>
                  <p className="text-sm font-semibold text-slate-200 leading-snug">
                    {getTranslation('contact.address.value', currentLang)}
                  </p>
                </div>
              </div>

              {/* Phone / Messenger */}
              <div className="flex gap-4">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold">
                    {getTranslation('contact.phone', currentLang)}
                  </span>
                  <p className="text-sm font-semibold text-slate-200">
                    +996 555 123 456
                  </p>
                  <span className="text-[10px] font-medium text-emerald-400 bg-emerald-950/30 border border-emerald-900/40 px-2 py-0.5 rounded mt-1 inline-block uppercase tracking-widest">
                    WhatsApp • Telegram
                  </span>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-500 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold">
                    {getTranslation('contact.email', currentLang)}
                  </span>
                  <p className="text-sm font-semibold text-slate-200 font-mono">
                    azamat.sultanov@berries.kg
                  </p>
                </div>
              </div>

            </div>

            {/* Contact call to action banner */}
            <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl flex items-center gap-3">
              <ShieldAlert className="h-5 w-5 text-cyan-400 shrink-0" />
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {currentLang === 'ru' 
                  ? 'Вы можете связаться с Азаматом напрямую через мессенджеры для согласования личного визита на наши холодильные терминалы и фабрику.' 
                  : 'Feel free to contact Azamat directly via WhatsApp/Telegram to coordinate site visits at our processing units or cold storage hubs.'}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
