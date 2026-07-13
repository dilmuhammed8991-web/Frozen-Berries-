import React, { useState, useEffect } from 'react';
import { getTranslation } from '../translations';
import { Language, Product, OrderItem, OrderInquiry } from '../types';
import { Scale, Package, ClipboardCheck, Phone, CheckCircle2, ShoppingBag } from 'lucide-react';

interface OrderFormProps {
  currentLang: Language;
  selectedProductFromCatalog: Product | null;
  clearSelectedProduct: () => void;
  onOrderSubmitted: () => void;
}

export default function OrderForm({ currentLang, selectedProductFromCatalog, clearSelectedProduct, onOrderSubmitted }: OrderFormProps) {
  const [step, setStep] = useState(1);
  const [selectedBerries, setSelectedBerries] = useState<Record<string, boolean>>({
    raspberry: false,
    raspberry_gris: false,
    cherry: false,
    boysenberry: false
  });
  
  const [quantities, setQuantities] = useState<Record<string, number>>({
    raspberry: 5,
    raspberry_gris: 5,
    cherry: 5,
    boysenberry: 5
  });

  const [packagings, setPackagings] = useState<Record<string, string>>({
    raspberry: 'Multi-layer paper bags 25kg',
    raspberry_gris: 'Multi-layer paper bags 25kg',
    cherry: 'Corrugated boxes 10kg with PE liner',
    boysenberry: 'Cardboard partition trays 5kg'
  });

  // Contact fields
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('ru');
  const [notes, setNotes] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);

  // Handle addition of a product from the catalog
  useEffect(() => {
    if (selectedProductFromCatalog) {
      setSelectedBerries((prev) => ({
        ...prev,
        [selectedProductFromCatalog.id]: true
      }));
      setStep(1); // switch to step 1 to view selected
      const formSection = document.getElementById('order-form-container');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      clearSelectedProduct();
    }
  }, [selectedProductFromCatalog, clearSelectedProduct]);

  // Packages list based on language
  const packagingOptions: Record<string, { value: string; label: string }[]> = {
    raspberry: [
      { value: 'Multi-layer paper bags 25kg', label: currentLang === 'ru' ? 'Бумажные многослойные мешки по 25 кг' : currentLang === 'zh' ? '25公斤多层纸袋' : 'Multi-layer paper bags of 25 kg' },
      { value: 'Corrugated boxes 10kg with PE liner', label: currentLang === 'ru' ? 'Гофрокоробки по 10 кг с полиэтиленовым вкладышем' : currentLang === 'zh' ? '10公斤瓦楞纸箱（内含PE内衬）' : 'Corrugated boxes of 10 kg with PE liner' },
      { value: 'Plastic punnets 400g', label: currentLang === 'ru' ? 'Пластиковые прозрачные пинетки по 400 г' : currentLang === 'zh' ? '400克透明塑料盒' : 'Transparent plastic punnets of 400 g' }
    ],
    raspberry_gris: [
      { value: 'Multi-layer paper bags 25kg', label: currentLang === 'ru' ? 'Бумажные многослойные мешки по 25 кг' : currentLang === 'zh' ? '25公斤多层纸袋' : 'Multi-layer paper bags of 25 kg' },
      { value: 'Corrugated boxes 10kg with PE liner', label: currentLang === 'ru' ? 'Гофрокоробки по 10 кг с полиэтиленовым вкладышем' : currentLang === 'zh' ? '10公斤瓦楞纸箱（内含PE内衬）' : 'Corrugated boxes of 10 kg with PE liner' }
    ],
    cherry: [
      { value: 'Corrugated boxes 10kg with PE liner', label: currentLang === 'ru' ? 'Пятислойные гофрокоробки по 10 кг с вкладышем' : currentLang === 'zh' ? '10公斤五层瓦楞纸箱（内含蓝色防潮衬）' : '5-layer corrugated boxes of 10 kg with blue liner' },
      { value: 'Multi-layer paper bags 25kg', label: currentLang === 'ru' ? 'Бумажные мешки высокой прочности по 25 кг' : currentLang === 'zh' ? '25公斤高强度纸袋' : 'High-strength paper bags of 25 kg' }
    ],
    boysenberry: [
      { value: 'Cardboard partition trays 5kg', label: currentLang === 'ru' ? 'Картонные лотки с перегородками по 5 кг' : currentLang === 'zh' ? '5公斤纸板隔片托盘' : 'Cardboard partition trays of 5 kg' },
      { value: 'Multi-layer paper bags 25kg', label: currentLang === 'ru' ? 'Бумажные мешки по 25 кг с вкладышем' : currentLang === 'zh' ? '25公斤防护衬层纸袋' : 'Paper bags of 25 kg with protective liner' }
    ]
  };

  const countries = [
    { code: 'ru', label: currentLang === 'ru' ? 'Россия (Москва, Сибирь, Урал)' : currentLang === 'zh' ? '俄罗斯（莫斯科、西伯利亚、乌拉尔）' : 'Russia' },
    { code: 'uz', label: currentLang === 'ru' ? 'Узбекистан (Ташкент, Самарканд)' : currentLang === 'zh' ? '乌兹别克斯坦（塔什干、撒马尔罕）' : 'Uzbekistan' },
    { code: 'kz', label: currentLang === 'ru' ? 'Казахстан (Алматы, Астана)' : currentLang === 'zh' ? '哈萨克斯坦（阿拉木图、阿斯塔纳）' : 'Kazakhstan' },
    { code: 'tr', label: currentLang === 'ru' ? 'Турция (Стамбул, порты)' : currentLang === 'zh' ? '土耳其（伊斯坦布尔、各港口）' : 'Turkey' },
    { code: 'kg', label: currentLang === 'ru' ? 'Внутренний рынок Кыргызстана' : currentLang === 'zh' ? '吉尔吉斯斯坦本地销售' : 'Kyrgyzstan' }
  ];

  const handleCheckboxChange = (id: string) => {
    setSelectedBerries(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleQuantityChange = (id: string, val: number) => {
    if (val >= 1) {
      setQuantities(prev => ({
        ...prev,
        [id]: val
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Compile selected items
    const items: OrderItem[] = Object.keys(selectedBerries)
      .filter(key => selectedBerries[key])
      .map(key => ({
        productId: key,
        quantity: quantities[key] * 1000, // convert tons to kg
        packaging: packagings[key]
      }));

    if (items.length === 0) {
      alert(getTranslation('order.empty', currentLang));
      return;
    }

    const newInquiry: OrderInquiry = {
      id: 'inq-' + Math.random().toString(36).substr(2, 9),
      customerName,
      companyName,
      phone,
      email,
      country,
      items,
      notes,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    // Save to LocalStorage
    const existingInquiriesRaw = localStorage.getItem('sultanov_inquiries');
    const existingInquiries = existingInquiriesRaw ? JSON.parse(existingInquiriesRaw) : [];
    existingInquiries.unshift(newInquiry);
    localStorage.setItem('sultanov_inquiries', JSON.stringify(existingInquiries));

    // Success response
    setIsSuccess(true);
    onOrderSubmitted();
  };

  const resetForm = () => {
    setSelectedBerries({ raspberry: false, raspberry_gris: false, cherry: false, boysenberry: false });
    setCustomerName('');
    setCompanyName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setStep(1);
    setIsSuccess(false);
  };

  const hasSelectedAny = Object.values(selectedBerries).some(v => v);

  if (isSuccess) {
    return (
      <section className="bg-slate-950 py-24 text-white flex items-center justify-center min-h-[600px]" id="order-form-container">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="inline-flex p-4 rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-800/60 mb-6 animate-bounce">
            <CheckCircle2 className="h-16 w-16" />
          </div>
          <h2 className="text-3xl font-black mb-4 tracking-tight">
            {getTranslation('order.success', currentLang)}
          </h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            {getTranslation('order.success.desc', currentLang)}
          </p>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-left text-sm mb-8 space-y-2">
            <div className="flex justify-between py-1 border-b border-slate-800/50">
              <span className="text-slate-400">{currentLang === 'ru' ? 'Получатель:' : currentLang === 'zh' ? '联系人:' : 'Recipient:'}</span>
              <span className="text-white font-bold">{customerName} {companyName && `(${companyName})`}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/50">
              <span className="text-slate-400">{currentLang === 'ru' ? 'Телефон:' : currentLang === 'zh' ? '联系电话:' : 'Phone:'}</span>
              <span className="text-white font-bold">{phone}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/50">
              <span className="text-slate-400">{currentLang === 'ru' ? 'Страна поставки:' : currentLang === 'zh' ? '目的国家:' : 'Destination:'}</span>
              <span className="text-white font-bold uppercase">{country.toUpperCase()}</span>
            </div>
            <div className="pt-2">
              <span className="text-slate-400 block mb-1">{currentLang === 'ru' ? 'Рассчитанные ягоды:' : currentLang === 'zh' ? '已选浆果:' : 'Requested berries:'}</span>
              <ul className="space-y-1">
                {Object.keys(selectedBerries).filter(key => selectedBerries[key]).map(key => {
                  let nameStr = '';
                  if (key === 'raspberry') {
                    nameStr = currentLang === 'ru' ? 'Малина Экстра' : currentLang === 'zh' ? '红树莓（特级）' : 'Raspberry Extra';
                  } else if (key === 'raspberry_gris') {
                    nameStr = currentLang === 'ru' ? 'Малина Грис' : currentLang === 'zh' ? '红树莓碎（Gris）' : 'Raspberry Gris';
                  } else if (key === 'cherry') {
                    nameStr = currentLang === 'ru' ? 'Вишня' : currentLang === 'zh' ? '樱桃' : 'Cherry';
                  } else {
                    nameStr = currentLang === 'ru' ? 'Ежемалина' : currentLang === 'zh' ? '博森莓' : 'Boysenberry';
                  }
                  return (
                    <li key={key} className="text-xs text-rose-300 flex justify-between">
                      <span>• {nameStr}</span>
                      <span className="font-mono font-bold">{quantities[key]} {currentLang === 'ru' ? 'Тонн' : currentLang === 'zh' ? '吨' : 'Tons'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <button
            onClick={resetForm}
            className="px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm transition-colors cursor-pointer"
          >
            {currentLang === 'ru' ? 'Оформить другой расчет' : currentLang === 'zh' ? '重新计算需求' : 'Calculate new request'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-950 py-24 text-white" id="order">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="order-form-container">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            {getTranslation('order.title', currentLang)}
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto">
            {getTranslation('order.subtitle', currentLang)}
          </p>
        </div>

        {/* Form Container with Steps Navigation */}
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Progress Indicators Header */}
          <div className="grid grid-cols-3 border-b border-slate-800 text-center font-bold text-xs sm:text-sm">
            <button
              onClick={() => setStep(1)}
              className={`py-5 flex items-center justify-center gap-2 border-r border-slate-800 transition-colors ${
                step === 1 ? 'bg-slate-950 text-rose-500' : 'text-slate-400 hover:bg-slate-800/40'
              }`}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{getTranslation('order.step1', currentLang)}</span>
              <span className="sm:hidden">{currentLang === 'ru' ? 'Шаг 1' : currentLang === 'zh' ? '第一步' : 'Step 1'}</span>
            </button>

            <button
              onClick={() => hasSelectedAny && setStep(2)}
              disabled={!hasSelectedAny}
              className={`py-5 flex items-center justify-center gap-2 border-r border-slate-800 transition-colors ${
                !hasSelectedAny ? 'opacity-30 cursor-not-allowed' : ''
              } ${step === 2 ? 'bg-slate-950 text-rose-500' : 'text-slate-400 hover:bg-slate-800/40'}`}
            >
              <Package className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{getTranslation('order.step2', currentLang)}</span>
              <span className="sm:hidden">{currentLang === 'ru' ? 'Шаг 2' : currentLang === 'zh' ? '第二步' : 'Step 2'}</span>
            </button>

            <button
              onClick={() => hasSelectedAny && setStep(3)}
              disabled={!hasSelectedAny}
              className={`py-5 flex items-center justify-center gap-2 transition-colors ${
                !hasSelectedAny ? 'opacity-30 cursor-not-allowed' : ''
              } ${step === 3 ? 'bg-slate-950 text-rose-500' : 'text-slate-400 hover:bg-slate-800/40'}`}
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{getTranslation('order.step3', currentLang)}</span>
              <span className="sm:hidden">{currentLang === 'ru' ? 'Шаг 3' : currentLang === 'zh' ? '第三步' : 'Step 3'}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
            
            {/* STEP 1: Product Selection */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Raspberry Selector */}
                  <div
                    onClick={() => handleCheckboxChange('raspberry')}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedBerries.raspberry
                        ? 'bg-rose-950/30 border-rose-600/60 shadow-xl shadow-rose-950/5'
                        : 'bg-slate-950 border-slate-800/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-extrabold text-lg">
                        {currentLang === 'ru' ? 'Малина Экстра' : currentLang === 'zh' ? '速冻红树莓特级' : 'Raspberry Extra'}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedBerries.raspberry}
                        onChange={() => {}} // handled by div click
                        className="h-5 w-5 rounded text-rose-600 border-slate-700 bg-slate-900 focus:ring-rose-500"
                      />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      {currentLang === 'ru' 
                        ? 'Цельная красная ягода сорта Глен Ампл. Отличный цвет и форма.' 
                        : currentLang === 'zh'
                        ? 'Glen Ample 整粒红树莓。出色的色泽与完美的果实结构。'
                        : 'Whole red Glen Ample raspberry. Flawless structure.'}
                    </p>
                    <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                      {currentLang === 'ru' ? 'Минимум 5 тонн' : currentLang === 'zh' ? '最少 5 吨起' : 'Min 5 tons'}
                    </span>
                  </div>

                  {/* Raspberry Gris Selector */}
                  <div
                    onClick={() => handleCheckboxChange('raspberry_gris')}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedBerries.raspberry_gris
                        ? 'bg-rose-950/30 border-rose-600/60 shadow-xl shadow-rose-950/5'
                        : 'bg-slate-950 border-slate-800/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-extrabold text-lg">
                        {currentLang === 'ru' ? 'Малина Грис' : currentLang === 'zh' ? '速冻红树莓碎' : 'Raspberry Gris'}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedBerries.raspberry_gris}
                        onChange={() => {}} // handled by div click
                        className="h-5 w-5 rounded text-rose-600 border-slate-700 bg-slate-900 focus:ring-rose-500"
                      />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      {currentLang === 'ru' 
                        ? 'Дробленые ягоды высокого качества (класс Грис / Крошка). Отличный вкус.' 
                        : currentLang === 'zh'
                        ? '高品质速冻红树莓碎莓（Gris级/碎果）。保留果香与天然风味。'
                        : 'High-quality broken berries & crumble (Gris). Excellent fragrant taste.'}
                    </p>
                    <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                      {currentLang === 'ru' ? 'Минимум 5 тонн' : currentLang === 'zh' ? '最少 5 吨起' : 'Min 5 tons'}
                    </span>
                  </div>

                  {/* Cherry Selector */}
                  <div
                    onClick={() => handleCheckboxChange('cherry')}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedBerries.cherry
                        ? 'bg-rose-950/30 border-rose-600/60 shadow-xl shadow-rose-950/5'
                        : 'bg-slate-950 border-slate-800/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-extrabold text-lg">
                        {currentLang === 'ru' ? 'Вишня без косточки' : currentLang === 'zh' ? '去核樱桃' : 'Pitted Cherry'}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedBerries.cherry}
                        onChange={() => {}} // handled by div click
                        className="h-5 w-5 rounded text-rose-600 border-slate-700 bg-slate-900 focus:ring-rose-500"
                      />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      {currentLang === 'ru'
                        ? 'Мясистая очищенная вишня. Шоковое замораживание, экстра класс.'
                        : currentLang === 'zh'
                        ? '多肉的机械去核酸樱桃。速冻处理，特级出口品质。'
                        : 'Fleshy, mechanically pitted sour cherries. High density.'}
                    </p>
                    <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                      {currentLang === 'ru' ? 'Минимум 5 тонн' : currentLang === 'zh' ? '最少 5 吨起' : 'Min 5 tons'}
                    </span>
                  </div>

                  {/* Boysenberry Selector */}
                  <div
                    onClick={() => handleCheckboxChange('boysenberry')}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedBerries.boysenberry
                        ? 'bg-rose-950/30 border-rose-600/60 shadow-xl shadow-rose-950/5'
                        : 'bg-slate-950 border-slate-800/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-extrabold text-lg">
                        {currentLang === 'ru' ? 'Ежемалина IQF' : currentLang === 'zh' ? '速冻博森莓' : 'Boysenberry IQF'}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedBerries.boysenberry}
                        onChange={() => {}} // handled by div click
                        className="h-5 w-5 rounded text-rose-600 border-slate-700 bg-slate-900 focus:ring-rose-500"
                      />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      {currentLang === 'ru'
                        ? 'Уникальный ароматный гибрид малины и ежевики. Крупный размер плодов.'
                        : currentLang === 'zh'
                        ? '黑莓与红树莓的独特香气杂交品种。果实大、香味浓郁。'
                        : 'Premium hybrid of blackberry & raspberry. Highly aromatic.'}
                    </p>
                    <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                      {currentLang === 'ru' ? 'Минимум 3 тонны' : currentLang === 'zh' ? '最少 3 吨起' : 'Min 3 tons'}
                    </span>
                  </div>

                </div>

                {hasSelectedAny ? (
                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                    >
                      {currentLang === 'ru' ? 'Далее: Объем и упаковка' : currentLang === 'zh' ? '下一步：数量和包装' : 'Next: Volume & Packaging'}
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-950 border border-slate-800/60 p-6 rounded-2xl text-slate-400 text-center text-sm">
                    {getTranslation('order.empty', currentLang)}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Volume & Packaging Configuration */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                {Object.keys(selectedBerries).filter(key => selectedBerries[key]).map((key) => {
                  let label = '';
                  if (key === 'raspberry') {
                    label = currentLang === 'ru' ? 'Малина Экстра' : currentLang === 'zh' ? '红树莓（特级）' : 'Raspberry Extra';
                  } else if (key === 'raspberry_gris') {
                    label = currentLang === 'ru' ? 'Малина Грис (Крошка)' : currentLang === 'zh' ? '红树莓碎（Gris）' : 'Raspberry Gris';
                  } else if (key === 'cherry') {
                    label = currentLang === 'ru' ? 'Вишня' : currentLang === 'zh' ? '樱桃' : 'Cherry';
                  } else {
                    label = currentLang === 'ru' ? 'Ежемалина' : currentLang === 'zh' ? '博森莓' : 'Boysenberry';
                  }
                  return (
                    <div key={key} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-1">
                        <span className="text-xs font-mono uppercase tracking-widest text-rose-500 font-bold">
                          {currentLang === 'ru' ? 'Выбранный товар' : currentLang === 'zh' ? '已选产品' : 'Selected Berry'}
                        </span>
                        <h4 className="text-lg font-black text-white">{label}</h4>
                      </div>

                      {/* Quantity input in Tons */}
                      <div className="space-y-1.5 shrink-0">
                        <label className="text-xs text-slate-400 uppercase tracking-wider font-bold block">
                          {getTranslation('order.qty', currentLang)}
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(key, quantities[key] - 1)}
                            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-extrabold flex items-center justify-center cursor-pointer border border-slate-700"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={quantities[key]}
                            onChange={(e) => handleQuantityChange(key, parseInt(e.target.value) || 1)}
                            className="w-20 h-10 text-center bg-slate-900 border border-slate-700 rounded-lg font-mono font-bold text-white focus:outline-none focus:border-rose-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(key, quantities[key] + 1)}
                            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-extrabold flex items-center justify-center cursor-pointer border border-slate-700"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Packaging selection */}
                      <div className="space-y-1.5 flex-1 max-w-xs">
                        <label className="text-xs text-slate-400 uppercase tracking-wider font-bold block">
                          {getTranslation('order.pkg', currentLang)}
                        </label>
                        <select
                          value={packagings[key]}
                          onChange={(e) => setPackagings(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full h-10 px-3 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-rose-500 font-medium"
                        >
                          {packagingOptions[key].map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>
                  );
                })}

                <div className="flex justify-between pt-6 border-t border-slate-800/60">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold text-sm transition-colors cursor-pointer"
                  >
                    {currentLang === 'ru' ? 'Назад' : currentLang === 'zh' ? '返回' : 'Back'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
                  >
                    {currentLang === 'ru' ? 'Далее: Контакты' : currentLang === 'zh' ? '下一步：联系方式' : 'Next: Contacts'}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact & Delivery Information */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Customer Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.name', currentLang)} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={currentLang === 'ru' ? 'Александр Иванов' : currentLang === 'zh' ? '张伟' : 'John Doe'}
                      className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium"
                    />
                  </div>

                  {/* Company Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.company', currentLang)}
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={currentLang === 'ru' ? 'ООО Ягодный Импорт' : currentLang === 'zh' ? '浆果贸易进口有限公司' : 'Berry Import LLC'}
                      className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.phone', currentLang)} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (900) 123-45-67"
                      className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.email', currentLang)} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="export@berry.ru"
                      className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium"
                    />
                  </div>

                  {/* Delivery Country */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.country', currentLang)} <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full h-12 px-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium"
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {getTranslation('order.notes', currentLang)}
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={currentLang === 'ru' ? 'Укажите желаемые сроки поставки, требования к калибровке или фасовке...' : currentLang === 'zh' ? '请指定期望交货时间、定制规格要求、包装偏好等...' : 'Specify target delivery schedule, custom caliber settings, etc.'}
                      className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-rose-500 text-slate-200 text-sm font-medium resize-none"
                    />
                  </div>

                </div>

                {/* Submitting notice info */}
                <div className="flex items-center gap-3 bg-rose-950/20 border border-rose-800/40 p-4 rounded-xl text-xs text-rose-300 leading-relaxed">
                  <Phone className="h-5 w-5 shrink-0 text-rose-400" />
                  <span>
                    {currentLang === 'ru' 
                      ? 'Внимание: Это оптовый запрос. Азамат Султанов лично обработает ваши параметры и свяжется в течение 2 часов для согласования финальной цены с логистикой.'
                      : currentLang === 'zh'
                      ? '注意：此为大宗贸易询盘。阿扎马特·苏丹诺夫（Azamat Sultanov）将亲自计算物流参数，并在2小时内与您联系，确认专属报价。'
                      : 'Note: This is a wholesale request. Azamat Sultanov will personally calculate target shipping logs and contact you within 2 hours to confirm custom rates.'}
                  </span>
                </div>

                <div className="flex justify-between pt-6 border-t border-slate-800/60">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold text-sm transition-colors cursor-pointer"
                  >
                    {currentLang === 'ru' ? 'Назад' : currentLang === 'zh' ? '返回' : 'Back'}
                  </button>
                  <button
                    type="submit"
                    className="px-10 py-4 rounded-xl bg-gradient-to-r from-rose-600 via-rose-700 to-rose-600 hover:from-rose-500 hover:to-rose-600 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-rose-950/40 transition-all cursor-pointer hover:scale-[1.02] active:scale-95"
                    id="submit-order-form"
                  >
                    {getTranslation('order.submit', currentLang)}
                  </button>
                </div>

              </div>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}
