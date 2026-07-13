import { Language } from './types';

export const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.catalog': {
    ru: 'Каталог продукции',
    en: 'Product Catalog',
    uz: 'Mahsulotlar katalogi',
    tr: 'Ürün Kataloğu',
    zh: '产品目录'
  },
  'nav.methods': {
    ru: 'Производство',
    en: 'Production',
    uz: 'Ishlab chiqarish',
    tr: 'Üretim',
    zh: '生产工艺'
  },
  'nav.logistics': {
    ru: 'Доставка',
    en: 'Logistics',
    uz: 'Yetkazib berish',
    tr: 'Lojistik',
    zh: '运输物流'
  },
  'nav.about': {
    ru: 'О нас',
    en: 'About Us',
    uz: 'Biz haqimizda',
    tr: 'Hakkımızda',
    zh: '关于我们'
  },
  'nav.order': {
    ru: 'Оформить заказ',
    en: 'Place Order',
    uz: 'Buyurtma berish',
    tr: 'Sipariş Ver',
    zh: '下达订单'
  },
  'nav.admin': {
    ru: 'Кабинет Азамата',
    en: 'Azamat\'s Cabin',
    uz: 'Azamat Kabineti',
    tr: 'Azamat\'ın Kabini',
    zh: '阿扎马特办公室'
  },

  // Hero Section
  'hero.badge': {
    ru: 'Прямые оптовые поставки из Кыргызстана',
    en: 'Direct Wholesale Supplies from Kyrgyzstan',
    uz: 'Qirg\'izistondan to\'g\'ridan-to\'g\'ri ulgurji yetkazib berish',
    tr: 'Kırgızistan\'dan Doğrudan Toptan Tedarik',
    zh: '吉尔吉斯斯坦直发批发供应'
  },
  'hero.title': {
    ru: 'Шоковая заморозка премиальных ягод из Кадамжая',
    en: 'Shock Freezing of Premium Berries from Kadamjay',
    uz: 'Qadamjoyning premium mevalarini shok usulida muzlatish',
    tr: 'Kadamjay\'dan Premium Orman Meyvelerinin Şok Dondurulması',
    zh: '卡丹泽优质浆果单体速冻（IQF）'
  },
  'hero.subtitle': {
    ru: 'Собственное производство, строгий отбор спелых ягод от лучших местных фермеров Баткенской области и бережная логистика по СНГ и Турции.',
    en: 'Own processing production, rigorous selection of ripe berries from the best local farmers of the Batken region, and gentle logistics across the CIS and Turkey.',
    uz: 'O\'z ishlab chiqarishimiz, Batken viloyatining eng yaxshi mahalliy dehqonlaridan pishgan mevalarni qat\'iy tanlash va MDH hamda Turkiya bo\'ylab ehtiyotkor yetkazib berish.',
    tr: 'Kendi işleme tesisimiz, Batken bölgesinin en iyi yerel çiftçilerinden olgun meyvelerin titizlikle seçilmesi ve BDT ile Türkiye genelinde özenli lojistik.',
    zh: '自有加工厂，严格筛选巴特肯地区最优质本地农户的成熟浆果，在独联体和土耳其提供贴心冷链运输。'
  },
  'hero.cta.catalog': {
    ru: 'Перейти в каталог',
    en: 'Explore Catalog',
    uz: 'Katalogga o\'tish',
    tr: 'Kataloğu Keşfet',
    zh: '浏览目录'
  },
  'hero.cta.calculate': {
    ru: 'Рассчитать объем',
    en: 'Calculate Volume',
    uz: 'Hajmni hisoblash',
    tr: 'Hacim Hesapla',
    zh: '计算体积'
  },

  // Trust Badges
  'badge.freezing': {
    ru: 'Шоковая заморозка IQF',
    en: 'IQF Shock Freezing',
    uz: 'IQF shok muzlatish',
    tr: 'IQF Şok Dondurma',
    zh: 'IQF单体速冻'
  },
  'badge.freezing.desc': {
    ru: 'Сохраняем форму, вкус и 98% витаминов ягод при температуре -40°C',
    en: 'Preserving shape, flavor, and 98% of vitamins at -40°C',
    uz: 'Mevalarning shakli, ta\'mi va 98% vitaminlarini -40°C da saqlaymiz',
    tr: '-40°C\'de şekli, lezzeti ve vitaminlerin %98\'ini koruyoruz',
    zh: '在-40°C下瞬间冷冻，保持浆果外观、口感和98%的维生素'
  },
  'badge.volume': {
    ru: 'Любые объемы поставок',
    en: 'Any Supply Volumes',
    uz: 'Har qanday hajmda',
    tr: 'Her Türlü Tedarik Hacmi',
    zh: '无限量供应'
  },
  'badge.volume.desc': {
    ru: 'Несколько мощных холодильников позволяют хранить и отгружать сотни тонн',
    en: 'Multiple high-capacity cold stores allow storing and shipping hundreds of tons',
    uz: 'Bir nechta kuchli muzlatkichlar yuzlab tonna saqlash va yuklash imkonini beradi',
    tr: 'Çoklu yüksek kapasiteli soğuk depolar, yüzlerce ton depolama ve sevkiyat sağlar',
    zh: '拥有多个大容量冷库，能够存储和出运数百吨货物'
  },
  'badge.quality': {
    ru: 'Собственное производство',
    en: 'Own Processing Facility',
    uz: 'Xususiy ishlab chiqarish',
    tr: 'Kendi Üretim Tesisimiz',
    zh: '自有加工厂'
  },
  'badge.quality.desc': {
    ru: 'Тщательный ручной отбор сырья и полный контроль гигиены на линии',
    en: 'Rigorous manual sorting of raw materials and full hygiene control on the line',
    uz: 'Xomashyoni qat\'iy qo\'lda saralash va liniyada to\'liq gigiyena nazorati',
    tr: 'Hammadde titizlikle elle ayıklanır... ve hatta tam hijyen kontrolü sağlanır',
    zh: '严格的手工原料分拣及流水线全方位卫生控制'
  },

  // Catalog Section
  'catalog.title': {
    ru: 'Наш каталог продукции',
    en: 'Our Product Catalog',
    uz: 'Mahsulotlar katalogimiz',
    tr: 'Ürün Kataloğumuz',
    zh: '我们的产品目录'
  },
  'catalog.subtitle': {
    ru: 'Замороженные ягоды первого класса, подготовленные к транспортировке на дальние расстояния',
    en: 'First-class frozen berries, prepared for long-distance transport',
    uz: 'Uzoq masofalarga tashishga tayyorlangan birinchi toifali muzlatilgan mevalar',
    tr: 'Uzun mesafeli taşımacılığa uygun, birinci sınıf şoklanmış meyveler',
    zh: '专为远距离运输准备的一级冷冻浆果'
  },
  'catalog.specs': {
    ru: 'Характеристики ягоды',
    en: 'Berry Specifications',
    uz: 'Meva xususiyatlari',
    tr: 'Meyve Özellikleri',
    zh: '浆果规格'
  },
  'catalog.brix': {
    ru: 'Сахаристость (Brix)',
    en: 'Sugar Content (Brix)',
    uz: 'Shakarlilik darajasi (Brix)',
    tr: 'Şeker Oranı (Brix)',
    zh: '含糖量 (Brix)'
  },
  'catalog.moisture': {
    ru: 'Влажность',
    en: 'Moisture',
    uz: 'Namlik',
    tr: 'Nem Oranı',
    zh: '湿度'
  },
  'catalog.calibre': {
    ru: 'Калибр / Размер',
    en: 'Calibre / Size',
    uz: 'Kalibr / Hajm',
    tr: 'Kalibre / Boyut',
    zh: '口径 / 尺寸'
  },
  'catalog.freezing': {
    ru: 'Метод заморозки',
    en: 'Freezing Method',
    uz: 'Muzlatish usuli',
    tr: 'Dondurma Yöntemi',
    zh: '冷冻方式'
  },
  'catalog.packaging': {
    ru: 'Варианты упаковки',
    en: 'Packaging Options',
    uz: 'Qadoqlash turlari',
    tr: 'Ambalaj Seçenekleri',
    zh: '包装选项'
  },
  'catalog.shelfLife': {
    ru: 'Срок хранения',
    en: 'Shelf Life',
    uz: 'Yaroqlilik muddati',
    tr: 'Raf Ömrü',
    zh: '保质期'
  },
  'catalog.season': {
    ru: 'Период сбора',
    en: 'Harvest Season',
    uz: 'Hosil yig\'imi',
    tr: 'Hasat Dönemi',
    zh: '采收季节'
  },
  'catalog.add': {
    ru: 'Добавить в заказ',
    en: 'Add to Order Request',
    uz: 'Buyurtmaga qo\'shish',
    tr: 'Siparişe Ekle',
    zh: '添加到采购意向'
  },
  'catalog.added': {
    ru: 'Добавлено в калькулятор',
    en: 'Added to Calculator',
    uz: 'Kalkulyatorga qo\'shildi',
    tr: 'Hesaplayıcıya Eklendi',
    zh: '已添加到计算器'
  },

  // About & Process Section
  'about.title': {
    ru: 'Наше производство и фермерские методы',
    en: 'Our Production & Farming Practices',
    uz: 'Bizning ishlab chiqarish va dehqonchilik usullarimiz',
    tr: 'Üretimimiz ve Çiftçilik Yöntemlerimiz',
    zh: '我们的生产与种植实践'
  },
  'about.subtitle': {
    ru: 'Как мы обеспечиваем безупречное качество от куста до холодильника клиента',
    en: 'How we ensure flawless quality from the bush to the customer\'s cold store',
    uz: 'Butadan tortib mijoz muzlatgichigacha mukammal sifatni qanday ta\'minlaymiz',
    tr: 'Çalıdan müşterinin soğuk deposuna kadar kusursuz kaliteyi nasıl sağlıyoruz',
    zh: '我们如何确保从灌木丛到客户冷库的完美品质'
  },
  'process.step1': {
    ru: '1. Сбор у местных фермеров',
    en: '1. Sourcing from Local Farmers',
    uz: '1. Mahalliy fermerlardan yig\'ish',
    tr: '1. Yerel Çiftçilerden Alım',
    zh: '1. 采购自当地农户'
  },
  'process.step1.desc': {
    ru: 'Мы работаем с проверенными хозяйствами Кадамжайского района Баткенской области. Принимаем только свежесобранную утреннюю ягоду в период пика зрелости.',
    en: 'We work with verified farms in the Kadamjay district of the Batken region. We accept only freshly hand-picked morning berries during their peak ripeness.',
    uz: 'Biz Batken viloyati Qadamjoy tumanidagi ishonchli xo\'jaliklar bilan ishlaymiz. Faqat ertalab yig\'ilgan, eng pishgan yangi mevalarni qabul qilamiz.',
    tr: 'Batken bölgesinin Kadamjay ilçesindeki güvenilir çiftliklerle çalışıyoruz. Sadece hasat olgunluğunun zirvesinde, sabah taze toplanmış meyveleri alıyoruz.',
    zh: '我们与巴特肯州卡丹扎伊区的认证农户合作。仅接收在成熟巅峰期清晨手工采摘的新鲜浆果。'
  },
  'process.step2': {
    ru: '2. Тщательный отбор и калибровка',
    en: '2. Rigorous Sorting & Grading',
    uz: '2. Qat\'iy saralash va kalibrlash',
    tr: '2. Titiz Ayıklama ve Kalibrasyon',
    zh: '2. 严格的分拣与分级'
  },
  'process.step2.desc': {
    ru: 'На собственной фабрике ягода проходит двухэтапный отбор. Удаляются листья, недозрелые или поврежденные ягоды. На заморозку отправляется только калиброванный экстра-класс.',
    en: 'At our own processing facility, berries undergo a two-stage sorting process. Leaves, underripe, or damaged berries are removed. Only graded Extra-class goes to freezing.',
    uz: 'O\'z fabrikamizda mevalar ikki bosqichli saralashdan o\'tadi. Barglar, xom yoki shikastlangan mevalar olib tashlanadi. Faqat kalibrlangan ekstra-sinf muzlatishga yuboriladi.',
    tr: 'Kendi fabrikamızda meyveler iki aşamalı bir ayıklama sürecinden geçer. Yapraklar, olgunlaşmamış veya hasarlı meyveler ayrılır. Sadece kalibre edilmiş ekstra sınıf dondurulmaya gönderilir.',
    zh: '在我们的自有加工厂，浆果要经过两阶段分拣过程。去除叶子、未成熟或受损的浆果。只有合格的特级浆果才会送去冷冻。'
  },
  'process.step3': {
    ru: '3. Шоковая IQF заморозка',
    en: '3. Individual Quick Freezing (IQF)',
    uz: '3. Tezkor shok IQF muzlatish',
    tr: '3. Bireysel Hızlı Dondurma (IQF)',
    zh: '3. IQF单体速冻'
  },
  'process.step3.desc': {
    ru: 'При температуре -40°C ягоды мгновенно замерзают по отдельности, не склеиваясь в комки. Это сохраняет клеточную структуру, вкус, форму и сочность при размораживании.',
    en: 'At -40°C, berries instantly freeze individually without clumping together. This preserves cell structure, taste, shape, and juiciness upon defrosting.',
    uz: '-40°C haroratda mevalar bir-biriga yopishmasdan alohida-alohida muzlaydi. Bu esa muzdan tushirilganda hujayra tuzilishi, ta\'mi va shaklini saqlab qoladi.',
    tr: '-40°C sıcaklıkta meyveler topaklanmadan tek tek anında donar. Bu, buz çözüldüğünde hücre yapısını, tadını, şeklini ve sululuğunu korur.',
    zh: '在-40°C下，浆果能瞬间独立冷冻，不会粘连结块。这能在解冻时保持细胞结构、口感、外观和多汁。'
  },
  'process.step4': {
    ru: '4. Хранение в холодильниках',
    en: '4. Multiple Cold Storages',
    uz: '4. Muzlatgichlarda saqlash',
    tr: '4. Soğuk Depolarda Muhafaza',
    zh: '4. 多冷库储存'
  },
  'process.step4.desc': {
    ru: 'У нас несколько современных складов-холодильников в разных локациях. Мы поддерживаем стабильную температуру -18°C...-22°C и готовы обеспечить круглогодичные поставки любого объема.',
    en: 'We operate several modern cold storage warehouses across different locations. We maintain a constant temperature of -18°C...-22°C to ensure year-round supply for any volume.',
    uz: 'Bizda turli joylarda bir nechta zamonaviy muzlatkichli omborlar muzlatgichlar mavjud. Biz barqaror -18°C...-22°C haroratni ushlab turamiz va yil davomida har qanday hajmni yetkazib berishga tayyormiz.',
    tr: 'Farklı konumlarda birkaç modern soğuk hava depomuz bulunmaktadır. Sabit -18°C...-22°C sıcaklığı koruyarak yıl boyu her hacimde sevkiyat yapmaya hazırız.',
    zh: '我们在不同地点运营多个现代化冷链仓库。我们维持稳定的-18°C...-22°C温度，以确保任何数量的全年供应。'
  },

  // Logistics & Geography Section
  'logistics.title': {
    ru: 'География поставок и логистика',
    en: 'Geography of Deliveries & Logistics',
    uz: 'Yetkazib berish geografiyasi va lojistika',
    tr: 'Teslimat Coğrafyası ve Lojistik',
    zh: '交付地理与物流'
  },
  'logistics.subtitle': {
    ru: 'Постоянно экспортируем в Россию, Узбекистан, Казахстан и Турцию в специализированных авторефрижераторах',
    en: 'Regular exports to Russia, Uzbekistan, Kazakhstan, and Turkey in specialized refrigerated trucks',
    uz: 'Rossiya, O\'zbekiston, Qozog\'iston va Turkiyaga maxsus refrijerator avtomashinalarida muntazam eksport qilamiz',
    tr: 'Özel soğutmalı tırlarla Rusya, Özbekistan, Kazakistan ve Türkiye\'ye sürekli ihracat yapıyoruz',
    zh: '定期使用专业冷藏卡车出口到俄罗斯、乌兹别克斯坦、哈萨克斯坦和土耳其'
  },
  'logistics.hub': {
    ru: 'Центр производства: г. Кадамжай, Баткенская обл., Кыргызстан',
    en: 'Production Hub: Kadamjay city, Batken region, Kyrgyzstan',
    uz: 'Ishlab chiqarish markazi: Qadamjoy sh., Batken viloyati, Qirg\'iziston',
    tr: 'Üretim Merkezi: Kadamjay şehri, Batken bölgesi, Kırgızistan',
    zh: '生产中心：吉尔吉斯斯坦巴特肯州卡丹扎伊市'
  },
  'logistics.route.ru': {
    ru: 'Российская Федерация (Москва, Новосибирск, Екатеринбург)',
    en: 'Russian Federation (Moscow, Novosibirsk, Yekaterinburg)',
    uz: 'Rossiya Federatsiyasi (Moskva, Novosibirsk, Yekaterinburg)',
    tr: 'Rusya Federasyonu (Moskova, Novosibirsk, Yekaterinburg)',
    zh: '俄罗斯联邦（莫斯科、新西伯利亚、叶卡捷琳堡）'
  },
  'logistics.route.uz': {
    ru: 'Узбекистан (Ташкент, Фергана, Андижан, Самарканд)',
    en: 'Uzbekistan (Tashkent, Fergana, Andijan, Samarkand)',
    uz: 'O\'zbekiston (Toshkent, Farg\'ona, Andijon, Samarqand)',
    tr: 'Özbekistan (Taşkent, Fergana, Andican, Semerkand)',
    zh: '乌兹别克斯坦（塔什干、费尔干纳、安集延、撒马尔罕）'
  },
  'logistics.route.kz': {
    ru: 'Казахстан (Алматы, Астана, Шымкент)',
    en: 'Kazakhstan (Almaty, Astana, Shymkent)',
    uz: 'Qozog\'iston (Almati, Ostona, Shimkent)',
    tr: 'Kazakistan (Almatı, Astana, Çimkent)',
    zh: '哈萨克斯坦（阿拉木图、阿斯塔纳、奇姆肯特）'
  },
  'logistics.route.tr': {
    ru: 'Турция (Стамбул, Анкара, Анталья, порты Черного моря)',
    en: 'Turkey (Istanbul, Ankara, Antalya, Black Sea ports)',
    uz: 'Turkiya (Istanbul, Anqara, Antaliya, Qora dengiz portlari)',
    tr: 'Türkiye (İstanbul, Ankara, Antalya, Karadeniz limanları)',
    zh: '土耳其（伊斯坦布尔、安卡拉、安塔利亚、黑海港口）'
  },
  'logistics.spec.temp': {
    ru: 'Температурный режим: Строго -18°C на протяжении всего пути',
    en: 'Temperature control: Strictly -18°C throughout the entire journey',
    uz: 'Harorat rejimi: Butun yo\'l davomida qat\'iy -18°C',
    tr: 'Sıcaklık rejimi: Yol boyunca kesinlikle -18°C',
    zh: '温度控制：全程严格保持在-18°C'
  },
  'logistics.spec.docs': {
    ru: 'Документы: Полный пакет экспорта, фитосанитарные сертификаты, декларации соответствия',
    en: 'Documents: Full export package, phytosanitary certificates, declarations of conformity',
    uz: 'Hujjatlar: To\'liq eksport paketi, fitosanitariya sertifikatlari, muvofiqlik deklaratsiyalari',
    tr: 'Belgeler: Tam ihracat paketi, bitki sağlığı sertifikaları, uygunluk beyanları',
    zh: '文件资料：全套出口单证、植物检疫证书、符合性声明'
  },
  'logistics.spec.volume': {
    ru: 'Минимальный объем заказа: от 5 тонн (возможен сборный груз)',
    en: 'Minimum order: from 5 tons (consolidated shipments possible)',
    uz: 'Minimal buyurtma hajmi: 5 tonnadan (guruhli yuklar bo\'lishi mumkin)',
    tr: 'Minimum sipariş miktarı: 5 tondan itibaren (grupaj yük mümkündür)',
    zh: '最低起订量：5吨起（可拼箱发货）'
  },

  // Calculator & Order Form Section
  'order.title': {
    ru: 'Расчет объема и онлайн-заявка',
    en: 'Volume Calculation & Online Request',
    uz: 'Hajmni hisoblash va onlayn so\'rov',
    tr: 'Hacim Hesaplama ve Çevrimiçi Talep',
    zh: '体积计算与在线申请'
  },
  'order.subtitle': {
    ru: 'Выберите ягоды, укажите необходимый тоннаж и упаковку. Азамат Султанов лично свяжется с вами для обсуждения цены и графика отгрузки.',
    en: 'Select berries, specify the required tonnage and packaging. Azamat Sultanov will contact you personally to discuss pricing and shipment schedule.',
    uz: 'Mevalarni tanlang, kerakli tonnaj va qadoqni belgilang. Narx va yuklash grafigini muhokama qilish uchun Azamat Sultanov siz bilan shaxsan bog\'lanadi.',
    tr: 'Meyveleri seçin, gerekli tonajı ve ambalajı belirtin. Fiyat ve sevkiyat planını görüşmek üzere Azamat Sultanov sizinle bizzat iletişime geçecektir.',
    zh: '选择浆果，指定所需的吨数和包装。阿扎马特·苏丹诺夫将亲自与您联系，商讨价格和发货计划。'
  },
  'order.step1': {
    ru: 'Шаг 1: Выберите продукцию',
    en: 'Step 1: Select Products',
    uz: '1-qadam: Mahsulotni tanlang',
    tr: 'Adım 1: Ürünleri Seçin',
    zh: '步骤 1：选择产品'
  },
  'order.step2': {
    ru: 'Шаг 2: Укажите объем и упаковку',
    en: 'Step 2: Specify Volume & Packaging',
    uz: '2-qadam: Hajmi va qadoqni belgilang',
    tr: 'Adım 2: Hacim ve Ambalajı Belirtin',
    zh: '步骤 2：指定体积与包装'
  },
  'order.step3': {
    ru: 'Шаг 3: Контактные данные',
    en: 'Step 3: Contact Information',
    uz: '3-qadam: Aloqa ma\'lumotlari',
    tr: 'Adım 3: İletişim Bilgileri',
    zh: '步骤 3：联系方式'
  },
  'order.qty': {
    ru: 'Количество (тонн)',
    en: 'Quantity (tons)',
    uz: 'Miqdori (tonna)',
    tr: 'Miktar (ton)',
    zh: '数量 (吨)'
  },
  'order.pkg': {
    ru: 'Вид упаковки',
    en: 'Packaging Type',
    uz: 'Qadoqlash turi',
    tr: 'Ambalaj Türü',
    zh: '包装类型'
  },
  'order.name': {
    ru: 'Ваше имя',
    en: 'Your Name',
    uz: 'Sizning ismingiz',
    tr: 'Adınız',
    zh: '您的姓名'
  },
  'order.company': {
    ru: 'Название компании',
    en: 'Company Name',
    uz: 'Kompaniya nomi',
    tr: 'Şirket Adı',
    zh: '公司名称'
  },
  'order.phone': {
    ru: 'Номер телефона',
    en: 'Phone Number',
    uz: 'Telefon raqamingiz',
    tr: 'Telefon Numarası',
    zh: '电话号码'
  },
  'order.email': {
    ru: 'Электронная почта',
    en: 'Email Address',
    uz: 'Elektron pochta',
    tr: 'E-posta Adresi',
    zh: '电子邮箱'
  },
  'order.country': {
    ru: 'Страна доставки',
    en: 'Delivery Country',
    uz: 'Yetkazib berish mamlakati',
    tr: 'Teslimat Ülkesi',
    zh: '交付国家'
  },
  'order.notes': {
    ru: 'Дополнительные комментарии, требования к качеству или графику поставок',
    en: 'Additional comments, quality or delivery schedule requirements',
    uz: 'Qo\'shimcha sharhlar, sifat yoki yetkazib berish grafigiga talablar',
    tr: 'Ek yorumlar, kalite veya sevkiyat takvimi gereksinimleri',
    zh: '附加备注、品质或交付计划要求'
  },
  'order.submit': {
    ru: 'Отправить заявку Азамату',
    en: 'Send Inquiry to Azamat',
    uz: 'So\'rovni Azamatga yuborish',
    tr: 'Talebi Azamat\'a Gönder',
    zh: '向阿扎马特发送询价'
  },
  'order.success': {
    ru: 'Заявка успешно отправлена!',
    en: 'Inquiry successfully sent!',
    uz: 'So\'rov muvaffaqiyatli yuborildi!',
    tr: 'Talep başarıyla gönderildi!',
    zh: '询价单发送成功！'
  },
  'order.success.desc': {
    ru: 'Спасибо за обращение! Азамат Султанов свяжется с вами по указанному телефону или e-mail в ближайшее время.',
    en: 'Thank you for your request! Azamat Sultanov will contact you shortly via the provided phone or email.',
    uz: 'Murojaatingiz uchun tashakkur! Azamat Sultanov tez orada ko\'rsatilgan telefon yoki e-mail orqali siz bilan bog\'lanadi.',
    tr: 'Talebiniz için teşekkür ederiz! Azamat Sultanov en kısa sürede belirttiğiniz telefon veya e-posta yoluyla sizinle iletişime geçecektir.',
    zh: '感谢您的申请！阿扎马特·苏丹诺夫将很快通过提供的电话或邮箱与您联系。'
  },
  'order.empty': {
    ru: 'Вы еще не выбрали ягоды. Пожалуйста, добавьте товары из каталога или выберите их в форме ниже.',
    en: 'You haven\'t selected any berries yet. Please add products from the catalog or select them below.',
    uz: 'Siz hali mevalarni tanlamadingiz. Iltimos, katalogdan qo\'shing yoki quyida belgilang.',
    tr: 'Henüz herhangi bir meyve seçmediniz. Lütfen katalogdan ekleyin veya aşağıdan seçin.',
    zh: '您还没有选择任何浆果。请从目录中添加产品或在下方进行选择。'
  },

  // Contact Info & Footer
  'contact.title': {
    ru: 'Свяжитесь с нами напрямую',
    en: 'Contact Us Directly',
    uz: 'Biz bilan bevosita bog\'laning',
    tr: 'Doğrudan İletişime Geçin',
    zh: '直接联系我们'
  },
  'contact.owner': {
    ru: 'Руководитель предприятия',
    en: 'Head of Enterprise',
    uz: 'Korxona rahbari',
    tr: 'İşletme Sahibi',
    zh: '企业负责人'
  },
  'contact.owner.name': {
    ru: 'Азамат Султанов',
    en: 'Azamat Sultanov',
    uz: 'Azamat Sultanov',
    tr: 'Azamat Sultanov',
    zh: '阿扎马特·苏丹诺夫 (Azamat Sultanov)'
  },
  'contact.address': {
    ru: 'Адрес производства',
    en: 'Production Address',
    uz: 'Ishlab chiqarish manzili',
    tr: 'Üretim Adresi',
    zh: '生产厂址'
  },
  'contact.address.value': {
    ru: 'Кыргызстан, Баткенская область, г. Кадамжай',
    en: 'Kadamjay city, Batken region, Kyrgyzstan',
    uz: 'Qirg\'iziston, Batken viloyati, Qadamjoy sh.',
    tr: 'Kırgızistan, Batken bölgesi, Kadamjay şehri',
    zh: '吉尔吉斯斯坦巴特肯州卡丹扎伊市'
  },
  'contact.phone': {
    ru: 'Телефон / WhatsApp / Telegram',
    en: 'Phone / WhatsApp / Telegram',
    uz: 'Telefon / WhatsApp / Telegram',
    tr: 'Phone / WhatsApp / Telegram',
    zh: '电话 / WhatsApp / Telegram'
  },
  'contact.email': {
    ru: 'Электронная почта',
    en: 'Email Address',
    uz: 'Elektron pochta',
    tr: 'E-posta',
    zh: '电子邮箱'
  },
  'footer.copyright': {
    ru: '© 2026 Sultanov Frozen Berries. Все права защищены. Собственное высококачественное производство шоковой заморозки ягод в Кыргызстане.',
    en: '© 2026 Sultanov Frozen Berries. All rights reserved. Premium high-quality shock-frozen berry processing facility in Kyrgyzstan.',
    uz: '© 2026 Sultanov Frozen Berries. Barcha huquqlar himoyalangan. Qirg\'izistonda yuqori sifatli shok usulida muzlatilgan mevalar ishlab chiqarish.',
    tr: '© 2026 Sultanov Frozen Berries. Tüm hakları saklıdır. Kırgızistan\'da yüksek kaliteli şoklanmış orman meyveleri üretimi.',
    zh: '© 2026 苏丹诺夫冷冻浆果公司 (Sultanov Frozen Berries)。保留所有权利。吉尔吉斯斯坦优质高效的单体速冻（IQF）浆果加工厂。'
  },

  // Admin Section
  'admin.passcode': {
    ru: 'Введите пароль администратора',
    en: 'Enter Admin Passcode',
    uz: 'Administrator parolini kiriting',
    tr: 'Yönetici Şifresini Giriniz',
    zh: '输入管理员密码'
  },
  'admin.passcode.placeholder': {
    ru: 'По умолчанию: 1234',
    en: 'Default: 1234',
    uz: 'Odatiy: 1234',
    tr: 'Varsayılan: 1234',
    zh: '默认密码：1234'
  },
  'admin.submit': {
    ru: 'Войти',
    en: 'Enter',
    uz: 'Kirish',
    tr: 'Giriş Yap',
    zh: '登录'
  },
  'admin.incorrect': {
    ru: 'Неверный пароль',
    en: 'Incorrect password',
    uz: 'Noto\'g\'ri parol',
    tr: 'Geçersiz şifre',
    zh: '密码错误'
  },
  'admin.inquiries': {
    ru: 'Поступившие заявки от клиентов',
    en: 'Incoming Client Inquiries',
    uz: 'Mijozlardan kelgan so\'rovlar',
    tr: 'Gelen Müşteri Talepleri',
    zh: '待处理客户询价单'
  },
  'admin.no_inquiries': {
    ru: 'Заявок пока нет. Оформите тестовый заказ на главной странице!',
    en: 'No inquiries yet. Place a test order on the main page!',
    uz: 'Hozircha so\'rovlar yo\'q. Bosh sahifada test buyurtmasini bering!',
    tr: 'Henüz talep yok. Ana sayfada test siparişi verin!',
    zh: '暂无询价单。请在首页下达测试订单！'
  },
  'admin.status.new': {
    ru: 'Новая',
    en: 'New',
    uz: 'Yangi',
    tr: 'Yeni',
    zh: '新建'
  },
  'admin.status.contacted': {
    ru: 'Связались',
    en: 'Contacted',
    uz: 'Bog\'lanildi',
    tr: 'İletişime Geçildi',
    zh: '已联系'
  },
  'admin.status.completed': {
    ru: 'Выполнена',
    en: 'Completed',
    uz: 'Bajarildi',
    tr: 'Tamamlandı',
    zh: '已完成'
  },
  'admin.actions': {
    ru: 'Действия',
    en: 'Actions',
    uz: 'Harakatlar',
    tr: 'İşlemler',
    zh: '操作'
  },
  'admin.mark_contacted': {
    ru: 'Отметить "Связались"',
    en: 'Mark Contacted',
    uz: 'Bog\'lanildi deb belgilash',
    tr: 'İletişime Geçildi Olarak İşaretle',
    zh: '标记为“已联系”'
  },
  'admin.mark_completed': {
    ru: 'Отметить "Выполнена"',
    en: 'Mark Completed',
    uz: 'Bajarildi deb belgilash',
    tr: 'Tamamlandı Olarak İşaretle',
    zh: '标记为“已完成”'
  },
  'admin.delete': {
    ru: 'Удалить',
    en: 'Delete',
    uz: 'O\'chirish',
    tr: 'Sil',
    zh: '删除'
  },
  'admin.export': {
    ru: 'Экспорт в JSON',
    en: 'Export to JSON',
    uz: 'JSON eksport qilish',
    tr: 'JSON olarak dışa aktar',
    zh: '导出为 JSON'
  }
};

export const getTranslation = (key: string, lang: Language): string => {
  if (translations[key] && translations[key][lang]) {
    return translations[key][lang];
  }
  return key;
};
