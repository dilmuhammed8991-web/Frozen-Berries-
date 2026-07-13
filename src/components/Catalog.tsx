import React, { useState } from 'react';
import { getTranslation } from '../translations';
import { Language, Product } from '../types';
import { Snowflake, Layers, Clock, Calendar, Check, Leaf } from 'lucide-react';

// Real product images generated via AI Studio Build
import raspberryImg from '../assets/images/frozen_raspberry_1783197987722.jpg';
import raspberryGrisImg from '../assets/images/frozen_raspberry_gris_1783198370137.jpg';
import cherryImg from '../assets/images/frozen_cherry_1783198006831.jpg';
import boysenberryImg from '../assets/images/frozen_boysenberry_1783198023706.jpg';

interface CatalogProps {
  currentLang: Language;
  onAddToInquiry: (product: Product) => void;
  addedProductIds: string[];
}

export default function Catalog({ currentLang, onAddToInquiry, addedProductIds }: CatalogProps) {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: 'raspberry',
      name: {
        ru: 'Малина замороженная (Экстра)',
        en: 'Frozen Raspberry (Extra Grade)',
        uz: 'Muzlatilgan malina (Ekstra)',
        tr: 'Dondurulmuş Ahududu (Ekstra Kalite)',
        zh: '冷冻红浆果（特级）'
      },
      latinName: 'Rubus idaeus',
      variety: {
        ru: 'Глен Ампл, Полка, Херитейдж',
        en: 'Glen Ample, Polka, Heritage',
        uz: 'Glen Ampl, Polka, Heriteyj',
        tr: 'Glen Ample, Polka, Heritage',
        zh: '格伦安普尔、波尔卡、海瑞特'
      },
      description: {
        ru: 'Цельные, спелые ягоды малины, собранные вручную на пике зрелости. Метод индивидуальной быстрой заморозки (IQF) предотвращает деформацию и слипание, полностью сохраняя первозданную форму, сочный аромат и яркий цвет.',
        en: 'Whole, ripe red raspberries, hand-picked at peak maturity. Individual Quick Freezing (IQF) prevents deformation and clumping, perfectly preserving the original elegant shape, fragrant berry aroma, and rich crimson color.',
        uz: 'To\'liq pishgan, qo\'lda terilgan qizil malina mevalari. IQF tezkor muzlatish usuli deformatsiya va yopishishning oldini oladi, mevaning asl shakli, xushbo\'y hidi va yorqin rangini to\'liq saqlaydi.',
        tr: 'Olgunluğunun zirvesinde elle toplanmış bütün ahududular. Bireysel Hızlı Dondurma (IQF) yöntemi, meyvelerin ezilmesini ve birbirine yapışmasını önleyerek orijinal şeklini, yoğun aromasını ve canlı kırmızı rengini mükemmel şekilde korur.',
        zh: '成熟、饱满的手工采摘红浆果。采用单体速冻（IQF）技术，防止变形和粘连，完美保留浆果原有的形状、浓郁香气和鲜艳的红色。'
      },
      brix: '10° - 12°',
      moisture: '82% - 85%',
      calibre: {
        ru: '16 - 22 мм (цельные 95%+)',
        en: '16 - 22 mm (whole 95%+)',
        uz: '16 - 22 mm (butunligi 95%+)',
        tr: '16 - 22 mm (bütün oranı %95+)',
        zh: '16 - 22 毫米 (完整度 95%+)'
      },
      freezingType: {
        ru: 'Шоковая IQF, при температуре -40°C',
        en: 'IQF Shock Freezing, at -40°C',
        uz: 'Tezkor shok IQF, -40°C da',
        tr: 'Şok IQF dondurma, -40°C sıcaklıkta',
        zh: 'IQF单体速冻，零下40°C'
      },
      packaging: [
        { ru: 'Бумажные многослойные мешки по 25 кг', en: 'Multi-layer paper bags of 25 kg', uz: '25 kg lik ko\'p qatlamli qog\'oz qoplar', tr: '25 kg çok katmanlı kağıt torbalar', zh: '25公斤多层防潮纸袋' },
        { ru: 'Гофрокоробки по 10 кг с полиэтиленовым вкладышем', en: 'Corrugated boxes of 10 kg with PE liner', uz: '10 kg lik polietilen qoplamali qutilar', tr: '10 kg PE iç torbalı karton kutular', zh: '10公斤瓦楞纸箱（内衬食品级PE袋）' },
        { ru: 'Пластиковые прозрачные пинетки по 400 г', en: 'Transparent plastic punnets of 400 g', uz: '400 gr lik shaffof plastik idishlar', tr: '400 g şeffaf plastik kaplar', zh: '400克透明塑料托盘' }
      ],
      shelfLife: {
        ru: '24 месяца при температуре -18°C',
        en: '24 months at -18°C or below',
        uz: '24 oy -18°C dan past haroratda',
        tr: '-18°C ve altında 24 ay',
        zh: '-18°C或以下保存24个月'
      },
      season: {
        ru: 'Июнь — Октябрь (Летний и Осенний сбор)',
        en: 'June — October (Summer & Autumn Harvest)',
        uz: 'Iyun — Oktyabr (Yozgi va kuzgi hosil)',
        tr: 'Haziran — Ekim (Yaz ve Sonbahar Hasadı)',
        zh: '6月 — 10月 (夏秋季采收)'
      },
      color: 'rose',
      image: raspberryImg
    },
    {
      id: 'raspberry_gris',
      name: {
        ru: 'Малина замороженная (Грис / Крошка)',
        en: 'Frozen Raspberry (Gris / Crumble)',
        uz: 'Muzlatilgan malina (Gris / Krumbl)',
        tr: 'Dondurulmuş Ahududu (Gris / Kırıntı)',
        zh: '冷冻红浆果碎 (Gris/碎莓)'
      },
      latinName: 'Rubus idaeus (Gris)',
      variety: {
        ru: 'Глен Ампл, Полка, Херитейдж',
        en: 'Glen Ample, Polka, Heritage',
        uz: 'Glen Ampl, Polka, Heriteyj',
        tr: 'Glen Ample, Polka, Heritage',
        zh: '格伦安普尔、波尔卡、海瑞特'
      },
      description: {
        ru: 'Качественная замороженная малина класса Грис (крошка, дробленые ягоды). Идеально подходит для промышленной переработки: кондитерских изделий, выпечки, производства йогуртов, джемов, пюре и начинок. Полностью сохраняет великолепный вкус, цвет и сочный аромат.',
        en: 'Premium frozen raspberry Gris (crumble / broken pieces). Ideal for commercial food processing, confectionery, bakery products, yogurts, jams, purees, and fruit fillings. Completely retains excellent taste, color, and intense aroma.',
        uz: 'Gris toifasidagi yuqori sifatli muzlatilgan malina (maydalangan / bo\'laklangan mevalar). Sanoatda qayta ishlash: qandolatchilik, pishiriqlar, muzqaymoqlar, djemlar va pyurelar tayyorlash uchun juda mos keladi. Ta\'mi, rangi va xushbo\'y hidini to\'liq saqlaydi.',
        tr: 'Gris kalitesinde yüksek kaliteli dondurulmuş ahududu (kırıntı, kırık meyveler). Endüstriyel gıda işleme için idealdir: pastacılık, fırıncılık, yoğurt, reçel, püre ve dolgu üretimi. Harika lezzetini, canlı rengini ve aromasını korur.',
        zh: '高品质冷冻红浆果碎 (Gris级/碎果)。非常适合工业和食品深加工：糕点、烘焙、酸奶、果酱、果泥及馅料制作。完美保留浆果原有的极佳风味、天然色泽和浓郁香气。'
      },
      brix: '10° - 12°',
      moisture: '82% - 85%',
      calibre: {
        ru: 'Дробленые ягоды / кусочки (Грис)',
        en: 'Broken crumble / pieces (Gris)',
        uz: 'Maydalangan bo\'laklar (Gris)',
        tr: 'Kırık kırıntı / parçalar (Gris)',
        zh: '碎果 / 碎块 (Gris级)'
      },
      freezingType: {
        ru: 'Шоковая IQF, при температуре -40°C',
        en: 'IQF Shock Freezing, at -40°C',
        uz: 'Tezkor shok IQF, -40°C da',
        tr: 'Şok IQF dondurma, -40°C sıcaklıkta',
        zh: 'IQF单体速冻，零下40°C'
      },
      packaging: [
        { ru: 'Бумажные многослойные мешки по 25 кг', en: 'Multi-layer paper bags of 25 kg', uz: '25 kg lik ko\'p qatlamli qog\'oz qoplar', tr: '25 kg çok katmanlı kağıt torbalar', zh: '25公斤多层防潮纸袋' },
        { ru: 'Гофрокоробки по 10 кг с полиэтиленовым вкладышем', en: 'Corrugated boxes of 10 kg with PE liner', uz: '10 kg lik polietilen qoplamali qutilar', tr: '10 kg PE iç torbalı karton kutular', zh: '10公斤瓦楞纸箱（内衬食品级PE袋）' }
      ],
      shelfLife: {
        ru: '24 месяца при температуре -18°C',
        en: '24 months at -18°C or below',
        uz: '24 oy -18°C dan past haroratda',
        tr: '-18°C ve altında 24 ay',
        zh: '-18°C或以下保存24个月'
      },
      season: {
        ru: 'Июнь — Октябрь (Летний и Осенний сбор)',
        en: 'June — October (Summer & Autumn Harvest)',
        uz: 'Iyun — Oktyabr (Yozgi va kuzgi hosil)',
        tr: 'Haziran — Ekim (Yaz ve Sonbahar Hasadı)',
        zh: '6月 — 10月 (夏秋季采收)'
      },
      color: 'rose',
      image: raspberryGrisImg
    },
    {
      id: 'cherry',
      name: {
        ru: 'Вишня без косточки замороженная',
        en: 'Frozen Pitted Sweet Cherry',
        uz: 'Muzlatilgan danaksiz gilos / olcha',
        tr: 'Dondurulmuş Çekirdeksiz Vişne',
        zh: '冷冻去核甜樱桃'
      },
      latinName: 'Prunus cerasus',
      variety: {
        ru: 'Шпанка, Гриот Баткенский',
        en: 'Shpanka, Batken Griot',
        uz: 'Shpanka, Batken Grioti',
        tr: 'Shpanka, Batken Griot',
        zh: '施潘卡、巴特肯格里奥特'
      },
      description: {
        ru: 'Спелая мясистая вишня, аккуратно очищенная от косточки механическим путем на современном оборудовании с последующим ручным контролем качества. Сохраняет свою округлую форму, насыщенный рубиновый цвет и великолепный кисло-сладкий вкус.',
        en: 'Ripe, fleshy sour cherries, carefully pitted using modern gentle mechanical extractors followed by manual quality inspection. Retains round plump shape, deep ruby juice, and excellent sweet-tart balance.',
        uz: 'Zamonaviy uskunalar yordamida ehtiyotkorlik bilan danagidan ajratilgan va qo\'shimcha qo\'lda tekshirilgan pishgan gilos/olcha mevalari. Dumaloq shakli, to\'q yoqut rangi va nordon-shirin ta\'mini mukammal saqlaydi.',
        tr: 'Modern mekanik sistemlerle çekirdekleri özenle çıkarılmış ve ardından elle kalite kontrolü yapılmış olgun, etli vişneler. Yuvarlak formunu, yoğun yakut rengini ve harika mayhoş lezzetini mükemmel şekilde korur.',
        zh: '成熟、多肉的酸樱桃，使用现代温和的机械去核设备，随后进行人工质量检验。完美保留圆形果形、浓郁的红宝石色汁液和极佳的酸甜平衡。'
      },
      brix: '12° - 14°',
      moisture: '84% - 86%',
      calibre: {
        ru: '18 - 24 мм',
        en: '18 - 24 mm',
        uz: '18 - 24 mm',
        tr: '18 - 24 mm',
        zh: '18 - 24 毫米'
      },
      freezingType: {
        ru: 'Шоковая IQF, при температуре -40°C',
        en: 'IQF Shock Freezing, at -40°C',
        uz: 'Tezkor shok IQF, -40°C da',
        tr: 'Şok IQF dondurma, -40°C sıcaklıkta',
        zh: 'IQF单体速冻，零下40°C'
      },
      packaging: [
        { ru: 'Пятислойные гофрокоробки по 10 кг с синим вкладышем', en: '5-layer corrugated boxes of 10 kg with blue food liner', uz: '10 kg lik ko\'k qoplamali 5 qatlamli qutilar', tr: '10 kg mavi gıda poşetli 5 katmanlı karton kutular', zh: '10公斤五层瓦楞纸箱（内衬蓝色食品专用袋）' },
        { ru: 'Бумажные мешки высокой прочности по 25 кг', en: 'High-strength paper bags of 25 kg', uz: '25 kg lik yuqori mustahkamlikdagi qog\'oz qoplar', tr: '25 kg yüksek mukavemetli kağıt torbalar', zh: '25公斤高强度防潮纸袋' }
      ],
      shelfLife: {
        ru: '24 месяца при температуре -18°C',
        en: '24 months at -18°C or below',
        uz: '24 oy -18°C dan past haroratda',
        tr: '-18°C ve altında 24 ay',
        zh: '-18°C或以下保存24个月'
      },
      season: {
        ru: 'Июнь — Июль',
        en: 'June — July',
        uz: 'Iyun — Iyul',
        tr: 'Haziran — Temmuz',
        zh: '6月 — 7月'
      },
      color: 'red',
      image: cherryImg
    },
    {
      id: 'boysenberry',
      name: {
        ru: 'Ежемалина замороженная (Экстра)',
        en: 'Frozen Boysenberry / Tayberry',
        uz: 'Muzlatilgan qorag\'at-malina dumi',
        tr: 'Dondurulmuş Boysenberry (Eğri Ahududu)',
        zh: '冷冻博森莓 (特级)'
      },
      latinName: 'Rubus fruticosus × idaeus',
      variety: {
        ru: 'Бойсенберри, Тайберри',
        en: 'Boysenberry, Tayberry',
        uz: 'Boysenberri, Tayberri',
        tr: 'Boysenberry, Tayberry',
        zh: '博森莓、泰莓'
      },
      description: {
        ru: 'Уникальный гибрид малины и ежевики, отличающийся особо крупным размером плодов и изысканным ежевично-малиновым ароматом с легкой винной ноткой. Сбор производится максимально деликатно, так как ягода очень нежная. Шоковая заморозка сохраняет ее роскошную текстуру.',
        en: 'An exclusive cross-breed of raspberry and blackberry, featuring unusually large berries with an exquisite combined dark forest-berry aroma and a subtle wine undertone. Handled with absolute delicacy due to its fragile structure.',
        uz: 'Malina va qorag\'atning o\'ziga xos yirik mevali va nafis ta\'mli gibridi. Meva juda nozik bo\'lgani windowsill terish va shok muzlatish ishlari maksimal darajada ehtiyotkorlik bilan amalga oshiriladi.',
        tr: 'Ahududu ve böğürtlenin benzersiz bir melezi olan, sıra dışı büyüklükte meyvelere ve hafif şarapsı bir alt tonla nefis bir aromaya sahip özel bir meyve. Çok narin olduğu için hasadı ve şoklanması son derece hassas şekilde yapılır.',
        zh: '红浆果与黑莓的专属杂交品种，果实异常硕大，融合了精致的野生黑浆果香气和微妙的葡萄酒风味。由于其结构娇嫩，采收与冷冻过程格外轻柔。'
      },
      brix: '9° - 11°',
      moisture: '83% - 86%',
      calibre: {
        ru: '20 - 32 мм',
        en: '20 - 32 mm',
        uz: '20 - 32 mm',
        tr: '20 - 32 mm',
        zh: '20 - 32 毫米'
      },
      freezingType: {
        ru: 'Шоковая IQF, при температуре -40°C',
        en: 'IQF Shock Freezing, at -40°C',
        uz: 'Tezkor shok IQF, -40°C da',
        tr: 'Şok IQF dondurma, -40°C sıcaklıkta',
        zh: 'IQF单体速冻，零下40°C'
      },
      packaging: [
        { ru: 'Картонные лотки с перегородками по 5 кг для лучшей защиты', en: 'Cardboard partition trays of 5 kg for ultimate protection', uz: 'Maksimal himoya uchun 5 kg lik bo\'limli karton qutilar', tr: 'Maksimum koruma için 5 kg bölmeli karton tepsiler', zh: '5公斤带隔板的瓦楞托盘（提供极致保护）' },
        { ru: 'Бумажные мешки по 25 кг с вкладышем', en: 'Paper bags of 25 kg with protective liner', uz: '25 kg lik ichki qoplamali qog\'oz qoplar', tr: '25 kg iç korumalı kağıt torbalar', zh: '25公斤防潮牛皮纸袋（带内衬袋）' }
      ],
      shelfLife: {
        ru: '24 месяца при температуре -18°C',
        en: '24 months at -18°C or below',
        uz: '24 oy -18°C dan past haroratda',
        tr: '-18°C ve altında 24 ay',
        zh: '-18°C或以下保存24个月'
      },
      season: {
        ru: 'Июль — Август',
        en: 'July — August',
        uz: 'Iyul — Avgust',
        tr: 'Temmuz — Ağustos',
        zh: '7月 — 8月'
      },
      color: 'purple',
      image: boysenberryImg
    }
  ];

  return (
    <section className="bg-slate-900 py-24 border-y border-slate-800" id="catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            {getTranslation('catalog.title', currentLang)}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {getTranslation('catalog.subtitle', currentLang)}
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const isAdded = addedProductIds.includes(product.id);
            const isExpanded = selectedProduct === product.id;

            return (
              <div
                key={product.id}
                className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group transition-all duration-300 hover:border-rose-600/30 hover:shadow-rose-950/10"
                id={`product-card-${product.id}`}
              >
                
                {/* Visual Header / Premium Realistic Berry Photo */}
                <div className="h-64 relative bg-slate-950 flex items-center justify-center border-b border-slate-900 overflow-hidden">
                  
                  {/* Decorative Radial glow matching berry color */}
                  <div className={`absolute inset-0 opacity-15 bg-radial from-current to-transparent z-10 pointer-events-none ${
                    product.color === 'rose' ? 'text-rose-600' :
                    product.color === 'red' ? 'text-red-700' : 'text-purple-600'
                  }`} />

                  {/* Dark gradient overlay at the bottom for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70 z-10 pointer-events-none" />

                  {/* Gentle frost badge */}
                  <div className="absolute top-3 right-3 bg-cyan-950/80 backdrop-blur-md px-2 py-0.5 rounded-full text-[9px] font-mono tracking-widest text-cyan-400 border border-cyan-800/60 z-20 flex items-center gap-1 uppercase font-bold animate-pulse pointer-events-none">
                    <Snowflake className="h-3 w-3 text-cyan-400" />
                    <span>IQF -40°C</span>
                  </div>

                  <img 
                    src={product.image} 
                    alt={product.name[currentLang]} 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Latin Name & Sourcing Info */}
                  <div className="absolute bottom-3 left-4 bg-slate-950/80 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider text-slate-400 border border-slate-800 z-20">
                    {product.latinName}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Sourcing region and title */}
                    <div className="flex items-center gap-1 text-xs font-semibold text-rose-500 uppercase tracking-widest mb-2">
                      <Leaf className="h-3.5 w-3.5" />
                      <span>г. Кадамжай / Баткен</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight group-hover:text-rose-400 transition-colors">
                      {product.name[currentLang]}
                    </h3>

                    {/* Variety Tag */}
                    <div className="mb-4">
                      <span className="text-xs bg-slate-900 text-slate-300 px-2.5 py-1 rounded-full border border-slate-800 font-medium">
                        {currentLang === 'ru' ? 'Сорт' : 'Variety'}: {product.variety[currentLang]}
                      </span>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {product.description[currentLang]}
                    </p>
                  </div>

                  {/* Specs Summary / Toggle Button */}
                  <div>
                    <div className="border-t border-slate-900 pt-4 mt-2">
                      <button
                        onClick={() => setSelectedProduct(isExpanded ? null : product.id)}
                        className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 tracking-wider uppercase flex items-center gap-1.5 transition-colors mb-4 cursor-pointer"
                        id={`btn-specs-${product.id}`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>
                          {isExpanded 
                            ? (currentLang === 'ru' ? 'Скрыть параметры' : 'Hide specifications') 
                            : (currentLang === 'ru' ? 'Показать все характеристики' : 'View full specifications')}
                        </span>
                      </button>

                      {/* Technical specifications panel */}
                      {isExpanded && (
                        <div className="space-y-2 text-xs bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 mb-4 animate-fade-in">
                          <div className="flex justify-between py-1 border-b border-slate-800/50">
                            <span className="text-slate-400">{getTranslation('catalog.brix', currentLang)}</span>
                            <span className="text-slate-200 font-mono font-bold">{product.brix}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800/50">
                            <span className="text-slate-400">{getTranslation('catalog.moisture', currentLang)}</span>
                            <span className="text-slate-200 font-mono font-bold">{product.moisture}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800/50">
                            <span className="text-slate-400">{getTranslation('catalog.calibre', currentLang)}</span>
                            <span className="text-slate-200 font-bold">{product.calibre[currentLang]}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800/50">
                            <span className="text-slate-400">{getTranslation('catalog.freezing', currentLang)}</span>
                            <span className="text-slate-200 font-bold">{product.freezingType[currentLang]}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-800/50">
                            <span className="text-slate-400">{getTranslation('catalog.shelfLife', currentLang)}</span>
                            <span className="text-slate-200 font-bold">{product.shelfLife[currentLang]}</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span className="text-slate-400">{getTranslation('catalog.season', currentLang)}</span>
                            <span className="text-slate-200 font-bold">{product.season[currentLang]}</span>
                          </div>
                        </div>
                      )}

                      {/* Packaging options */}
                      <div className="mb-6">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                          {getTranslation('catalog.packaging', currentLang)}:
                        </span>
                        <ul className="space-y-1">
                          {product.packaging.map((pack, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                              <span className="text-cyan-400 mt-0.5">•</span>
                              <span>{pack[currentLang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => onAddToInquiry(product)}
                      className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/80 shadow-inner'
                          : 'bg-slate-800 hover:bg-rose-600 hover:text-white text-slate-200 border border-slate-700/80 hover:border-rose-500 shadow-md hover:scale-[1.02]'
                      }`}
                      id={`btn-add-to-order-${product.id}`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4.5 w-4.5 text-emerald-400" />
                          <span>{getTranslation('catalog.added', currentLang)}</span>
                        </>
                      ) : (
                        <>
                          <Snowflake className="h-4.5 w-4.5 text-cyan-400 group-hover:text-white transition-colors" />
                          <span>{getTranslation('catalog.add', currentLang)}</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
