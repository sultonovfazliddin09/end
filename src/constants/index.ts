export const LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "uz", name: "O'zbekcha", flag: "🇺🇿" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
];

export const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/tours", key: "tours" },
  { href: "/orders", key: "orders", protected: true },
  { href: "/contact", key: "contact" },
];

export const SOCIAL_LINKS = [
  { name: "Twitter", icon: "Twitter", url: "https://twitter.com/wowtravels" },
  {
    name: "Facebook",
    icon: "Facebook",
    url: "https://facebook.com/wowtravels",
  },
  {
    name: "Instagram",
    icon: "Instagram",
    url: "https://instagram.com/wowtravels",
  },
  { name: "Youtube", icon: "Youtube", url: "https://youtube.com/wowtravels" },
];

export const TELEGRAM_BOT_TOKEN = "YOUR_BOT_TOKEN";
export const TELEGRAM_CHAT_ID = "YOUR_CHAT_ID";

export const UZBEKISTAN_REGIONS = [
  {
    id: "1",
    title: {
      en: "Samarkand - The Pearl of the East",
      uz: "Samarqand - Sharq Gavhari",
      ru: "Самарканд - Жемчужина Востока",
      tr: "Semerkant - Doğunun İncisi",
    },
    description: {
      en: "Discover the ancient city of Samarkand with its magnificent Registan Square and rich Silk Road heritage.",
      uz: "Qadimiy Samarqand shahrining Go'zal Registon maydoni va boy Ipak yo'li merosini kashf eting.",
      ru: "Откройте для себя древний город Самарканд с его великолепной площадью Регистан и богатым наследием Шелкового пути.",
      tr: "Muhteşem Registan Meydanı ve zengin İpek Yolu mirasıyla antik Semerkant şehrini keşfedin.",
    },
    price: 250,
    duration: 3,
    maxPeople: 15,
    image:
      "https://media.istockphoto.com/id/1008382328/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F-%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D1%8C-%D1%80%D0%B5%D0%B4%D0%B6%D0%B8%D1%81%D1%82%D0%B0%D0%BD-%D0%B2-%D1%81%D0%B0%D0%BC%D0%B0%D1%80%D0%BA%D0%B5%D0%BD%D0%B4%D0%B5-%D1%83%D0%B7%D0%B1%D0%B5%D0%BA%D0%B8%D1%81%D1%82%D0%B0%D0%BD.jpg?s=612x612&w=0&k=20&c=rnYDXnD0oYT097cDQntM_FTAcQpHnKwsadR6RAGhMrM=",
    location: {
      en: "Samarkand Region",
      uz: "Samarqand viloyati",
      ru: "Самаркандская область",
      tr: "Semerkant Bölgesi",
    },
    highlights: {
      en: [
        "Registan Square",
        "Bibi-Khanym Mosque",
        "Shah-i-Zinda Complex",
        "Gur-e-Amir Mausoleum",
      ],
      uz: [
        "Registon maydoni",
        "Bibi Xonim masjidi",
        "Shohizinda majmuasi",
        "Gur Amir maqbarasi",
      ],
      ru: [
        "Площадь Регистан",
        "Мечеть Биби-Ханым",
        "Комплекс Шахи-Зинда",
        "Мавзолей Гур-Эмир",
      ],
      tr: [
        "Registan Meydanı",
        "Bibi-Hanım Camii",
        "Şahizinda Kompleksi",
        "Gur-i Emir Türbesi",
      ],
    },
    included: {
      en: ["Professional guide", "Transport", "Entrance fees", "Lunch"],
      uz: ["Professional gid", "Transport", "Kirish to'lovlari", "Tushlik"],
      ru: ["Профессиональный гид", "Транспорт", "Входные билеты", "Обед"],
      tr: ["Profesyonel rehber", "Ulaşım", "Giriş ücretleri", "Öğle yemeği"],
    },
  },
  {
    id: "2",
    title: {
      en: "Bukhara - The Living Museum",
      uz: "Buxoro - Tirik muzey",
      ru: "Бухара - Живой музей",
      tr: "Buhara - Yaşayan Müze",
    },
    description: {
      en: "Experience the medieval atmosphere of Bukhara, a UNESCO World Heritage site with over 140 architectural monuments.",
      uz: "140 dan ortiq me'moriy yodgorlik bo'lgan UNESCO Jahon merosi ro'yxatidagi Buxoroning o'rta asr atmosferasini his qiling.",
      ru: "Окунитесь в средневековую атмосферу Бухары, объекта всемирного наследия ЮНЕСКО с более чем 140 архитектурными памятниками.",
      tr: "140'tan fazla mimari anıtı bulunan UNESCO Dünya Mirası Buhara'nın ortaçağ atmosferini yaşayın.",
    },
    price: 220,
    duration: 2,
    maxPeople: 12,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdDOsy7V8wwnMp61KCqzWBF4yJKxFtzzgmBQ&s",
    location: {
      en: "Bukhara Region",
      uz: "Buxoro viloyati",
      ru: "Бухарская область",
      tr: "Buhara Bölgesi",
    },
    highlights: {
      en: ["Ark Fortress", "Poi Kalyan Complex", "Lyab-i-Hauz", "Chor Minor"],
      uz: ["Ark qal'asi", "Po-i-Kalon majmuasi", "Lyabi hauz", "Chor Minor"],
      ru: ["Крепость Арк", "Комплекс Пои-Калян", "Лаби-Хауз", "Чор-Минор"],
      tr: ["Ark Kalesi", "Poi Kalyan Kompleksi", "Lyab-i Hauz", "Çor Minor"],
    },
    included: {
      en: [
        "Expert guide",
        "Air-conditioned transport",
        "All entrance tickets",
        "Traditional lunch",
      ],
      uz: [
        "Ekspert gid",
        "Konditsioner bilan transport",
        "Barcha kirish chiptalar",
        "An'anaviy tushlik",
      ],
      ru: [
        "Гид-эксперт",
        "Транспорт с кондиционером",
        "Все входные билеты",
        "Традиционный обед",
      ],
      tr: [
        "Uzman rehber",
        "Klimalı ulaşım",
        "Tüm giriş biletleri",
        "Geleneksel öğle yemeği",
      ],
    },
  },
  {
    id: "3",
    title: {
      en: "Khiva - Open-Air Museum",
      uz: "Xiva - Ochiq havo muzeyi",
      ru: "Хива - Музей под открытым небом",
      tr: "Hive - Açık Hava Müzesi",
    },
    description: {
      en: "Step back in time in Khiva's Ichan Kala, a perfectly preserved medieval city within ancient walls.",
      uz: "Qadimiy devorlar ichidagi mukammal saqlanib qolgan o'rta asr shahri Xivaning Ichan Qal'asida vaqtga qaytib boring.",
      ru: "Окунитесь в прошлое в Ичан-Кале Хивы, идеально сохранившемся средневековом городе в древних стенах.",
      tr: "Antik surlar içinde mükemmel korunmuş ortaçağ şehri Hive'nin İçan Kala'sında zamanda geriye yolculuk yapın.",
    },
    price: 280,
    duration: 3,
    maxPeople: 10,
    image:
      "https://media.istockphoto.com/id/2153568302/photo/the-architecture-of-itchan-kala-the-walled-city-of-khiva-city-uzbekistan-unesco-world-heritage.jpg?s=612x612&w=0&k=20&c=2Ds_B2rROo-LzXKPUcNCO7AosawjRohS8ZGg752uXqg=",
    location: {
      en: "Khorezm Region",
      uz: "Xorazm viloyati",
      ru: "Хорезмская область",
      tr: "Harezm Bölgesi",
    },
    highlights: {
      en: [
        "Ichan Kala",
        "Kalta Minor Minaret",
        "Kukhna Ark",
        "Islam Khoja Complex",
      ],
      uz: [
        "Ichan Qal'a",
        "Kalta Minor minorasi",
        "Kuxna Ark",
        "Islom Xo'ja majmuasi",
      ],
      ru: [
        "Ичан-Кала",
        "Минарет Калта-Минор",
        "Кухна-Арк",
        "Комплекс Ислам-Ходжи",
      ],
      tr: [
        "İçan Kala",
        "Kalta Minor Minaresi",
        "Kuhna Ark",
        "İslam Hoca Kompleksi",
      ],
    },
    included: {
      en: [
        "Local guide",
        "Comfortable vehicle",
        "Museum entries",
        "Authentic dinner",
      ],
      uz: [
        "Mahalliy gid",
        "Qulay transport",
        "Muzey kirimlari",
        "Asl kechki ovqat",
      ],
      ru: [
        "Местный гид",
        "Удобный транспорт",
        "Входы в музеи",
        "Аутентичный ужин",
      ],
      tr: [
        "Yerel rehber",
        "Rahat araç",
        "Müze girişleri",
        "Otantik akşam yemeği",
      ],
    },
  },
  {
    id: "4",
    title: {
      en: "Tashkent - Modern Capital",
      uz: "Toshkent - Zamonaviy poytaxt",
      ru: "Ташкент - Современная столица",
      tr: "Taşkent - Modern Başkent",
    },
    description: {
      en: "Explore Uzbekistan's vibrant capital, where Soviet architecture meets modern development and ancient traditions.",
      uz: "Sovet me'morchiligi zamonaviy rivojlanish va qadimiy an'analar bilan uchrashgan O'zbekistonning jonli poytaxtini kashf eting.",
      ru: "Исследуйте яркую столицу Узбекистана, где советская архитектура встречается с современным развитием и древними традициями.",
      tr: "Sovyet mimarisinin modern gelişim ve antik geleneklerle buluştuğu Özbekistan'ın canlı başkenti Taşkent'i keşfedin.",
    },
    price: 180,
    duration: 2,
    maxPeople: 20,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFP2-cTe_GkNvyKPFjGnPK3NSLdMM2ebJawQ&s",
    location: {
      en: "Tashkent City",
      uz: "Toshkent shahri",
      ru: "город Ташкент",
      tr: "Taşkent Şehri",
    },
    highlights: {
      en: [
        "Independence Square",
        "Chorsu Bazaar",
        "Metro stations",
        "Minor Mosque",
      ],
      uz: [
        "Mustaqillik maydoni",
        "Chorsu bozori",
        "Metro stansiyalari",
        "Minor masjidi",
      ],
      ru: [
        "Площадь Независимости",
        "Базар Чорсу",
        "Станции метро",
        "Мечеть Минор",
      ],
      tr: [
        "Bağımsızlık Meydanı",
        "Çorsu Pazarı",
        "Metro istasyonları",
        "Minor Camii",
      ],
    },
    included: {
      en: ["City guide", "Metro tickets", "Market tour", "Modern lunch"],
      uz: [
        "Shahar gidi",
        "Metro chiptalari",
        "Bozor safari",
        "Zamonaviy tushlik",
      ],
      ru: [
        "Городской гид",
        "Билеты на метро",
        "Экскурсия по рынку",
        "Современный обед",
      ],
      tr: [
        "Şehir rehberi",
        "Metro biletleri",
        "Pazar turu",
        "Modern öğle yemeği",
      ],
    },
  },
  {
    id: "5",
    title: {
      en: "Fergana Valley - Silk Heritage",
      uz: "Farg'ona vodiysi - Ipak merosi",
      ru: "Ферганская долина - Шелковое наследие",
      tr: "Fergana Vadisi - İpek Mirası",
    },
    description: {
      en: "Discover the heart of Central Asian silk production and traditional crafts in the fertile Fergana Valley.",
      uz: "Unumdor Farg'ona vodiysida Markaziy Osiyoning ipak ishlab chiqarish markazi va an'anaviy hunarmandchiligini kashf eting.",
      ru: "Откройте для себя сердце центральноазиатского производства шелка и традиционных ремесел в плодородной Ферганской долине.",
      tr: "Verimli Fergana Vadisi'nde Orta Asya ipek üretiminin ve geleneksel el sanatlarının kalbini keşfedin.",
    },
    price: 200,
    duration: 3,
    maxPeople: 16,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdQDRoBvySVVJc8gGrQV-KDr_d-FuPOJkaCA&s",
    location: {
      en: "Fergana Region",
      uz: "Farg'ona viloyati",
      ru: "Ферганская область",
      tr: "Fergana Bölgesi",
    },
    highlights: {
      en: [
        "Silk workshops",
        "Traditional pottery",
        "Local markets",
        "Kokand Palace",
      ],
      uz: [
        "Ipak ustaxonalari",
        "An'anaviy kulolchilik",
        "Mahalliy bozorlar",
        "Qo'qon saroyi",
      ],
      ru: [
        "Шелковые мастерские",
        "Традиционная керамика",
        "Местные рынки",
        "Кокандский дворец",
      ],
      tr: [
        "İpek atölyeleri",
        "Geleneksel çömlek",
        "Yerel pazarlar",
        "Hokand Sarayı",
      ],
    },
    included: {
      en: [
        "Craft expert",
        "Workshop visits",
        "Cultural sites",
        "Regional cuisine",
      ],
      uz: [
        "Hunarmandchilik eksprti",
        "Ustaxona tashrifi",
        "Madaniy joylar",
        "Mintaqaviy taom",
      ],
      ru: [
        "Эксперт по ремеслам",
        "Посещение мастерских",
        "Культурные места",
        "Региональная кухня",
      ],
      tr: [
        "El sanatları uzmanı",
        "Atölye ziyaretleri",
        "Kültürel siteler",
        "Bölgesel mutfak",
      ],
    },
  },
  {
    id: "6",
    title: {
      en: "Nurata - Sacred Mountains",
      uz: "Nurata - Muqaddas tog'lar",
      ru: "Нурата - Священные горы",
      tr: "Nurata - Kutsal Dağlar",
    },
    description: {
      en: "Experience spiritual journey to Nurata's sacred springs and ancient petroglyphs in the Kyzylkum desert.",
      uz: "Qizilqum cho'lida Nurataning muqaddas buloqlari va qadimiy tosh rasmlariga ma'naviy sayohatni boshdan kechiring.",
      ru: "Испытайте духовное путешествие к священным источникам Нураты и древним петроглифам в пустыне Кызылкум.",
      tr: "Kızılkum çölünde Nurata'nın kutsal kaynaklarına ve antik petrogliflerine ruhani yolculuk yapın.",
    },
    price: 190,
    duration: 2,
    maxPeople: 14,
    image:
      "https://navai.uzedu.uz/uploads/media/55db357e-3318-8eb2-22df-43c7c60dc716.jpg",
    location: {
      en: "Navoi Region",
      uz: "Navoiy viloyati",
      ru: "Навоийская область",
      tr: "Navoi Bölgesi",
    },
    highlights: {
      en: [
        "Sacred springs",
        "Ancient petroglyphs",
        "Desert landscape",
        "Local pilgrimage",
      ],
      uz: [
        "Muqaddas bulоqlar",
        "Qadimiy tosh rasmlar",
        "Cho'l manzarasi",
        "Mahalliy ziyorat",
      ],
      ru: [
        "Священные источники",
        "Древние петроглифы",
        "Пустынный пейзаж",
        "Местное паломничество",
      ],
      tr: [
        "Kutsal kaynaklar",
        "Antik petroglifler",
        "Çöl manzarası",
        "Yerel hac",
      ],
    },
    included: {
      en: [
        "Spiritual guide",
        "Desert transport",
        "Sacred sites",
        "Meditation session",
      ],
      uz: [
        "Ma'naviy gid",
        "Cho'l transporti",
        "Muqaddas joylar",
        "Meditatsiya sessiyasi",
      ],
      ru: [
        "Духовный гид",
        "Пустынный транспорт",
        "Священные места",
        "Сессия медитации",
      ],
      tr: [
        "Ruhani rehber",
        "Çöl ulaşımı",
        "Kutsal siteler",
        "Meditasyon seansı",
      ],
    },
  },
  {
    id: "7",
    title: {
      en: "Termez - Buddhism Heritage",
      uz: "Termiz - Buddizm merosi",
      ru: "Термез - Наследие буддизма",
      tr: "Termez - Budizm Mirası",
    },
    description: {
      en: "Uncover the Buddhist heritage of ancient Termez, gateway to Afghanistan and crossroads of civilizations.",
      uz: "Afg'onistonga darvoza va tsivilizatsiyalar chorrahasi bo'lgan qadimiy Termizning buddist merosini oching.",
      ru: "Откройте буддийское наследие древнего Термеза, ворот в Афганистан и перекрестка цивилизаций.",
      tr: "Afganistan'a giriş kapısı ve medeniyetlerin kavşağı antik Termez'in Budist mirasını keşfedin.",
    },
    price: 210,
    duration: 2,
    maxPeople: 12,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbiJggFCHuTmDBH9s0j8HztJq8xsXkmdB38w&s",
    location: {
      en: "Surkhandarya Region",
      uz: "Surxondaryo viloyati",
      ru: "Сурхандарьинская область",
      tr: "Sürhandiya Bölgesi",
    },
    highlights: {
      en: [
        "Fayaztepa Buddhist site",
        "Termez Archaeological Museum",
        "Sultan Saodat Complex",
        "Amur Darya river",
      ],
      uz: [
        "Fayaztepa buddist maskani",
        "Termiz arxeologiya muzeyi",
        "Sulton Saodat majmuasi",
        "Amudaryo",
      ],
      ru: [
        "Буддийский комплекс Фаяз-тепе",
        "Термезский археологический музей",
        "Комплекс Султан-Саодат",
        "Река Амударья",
      ],
      tr: [
        "Fayaztepa Budist sitesi",
        "Termez Arkeoloji Müzesi",
        "Sultan Saodat Kompleksi",
        "Ceyhun Nehri",
      ],
    },
    included: {
      en: [
        "Archaeological guide",
        "Museum tickets",
        "Historical sites",
        "Border region lunch",
      ],
      uz: [
        "Arxeologiya gidi",
        "Muzey chiptalari",
        "Tarixiy joylar",
        "Chegara mintaqasi tushlik",
      ],
      ru: [
        "Гид-археолог",
        "Билеты в музей",
        "Исторические места",
        "Обед в приграничном регионе",
      ],
      tr: [
        "Arkeoloji rehber",
        "Müze biletleri",
        "Tarihi siteler",
        "Sınır bölgesi öğle yemeği",
      ],
    },
  },
  {
    id: "8",
    title: {
      en: "Jizzakh - Nature & History",
      uz: "Jizzax - Tabiat va tarix",
      ru: "Джизак - Природа и история",
      tr: "Cizak - Doğa ve Tarih",
    },
    description: {
      en: "Combine natural beauty with historical exploration in Jizzakh region, featuring mountains and ancient sites.",
      uz: "Jizzax viloyatida tog'lar va qadimiy joylarni o'z ichiga olgan tabiiy go'zallik va tarixiy tadqiqotlarni birlashtiring.",
      ru: "Сочетайте природную красоту с историческими исследованиями в Джизакской области с горами и древними памятниками.",
      tr: "Cizak bölgesinde dağlar ve antik siteler içeren doğal güzellik ile tarihi keşfi birleştirin.",
    },
    price: 170,
    duration: 2,
    maxPeople: 18,
    image:
      "https://s2.wklcdn.com/image_121/3644133/75205433/49239458.700x525.jpg",
    location: {
      en: "Jizzakh Region",
      uz: "Jizzax viloyati",
      ru: "Джизакская область",
      tr: "Cizak Bölgesi",
    },
    highlights: {
      en: [
        "Mountain landscapes",
        "Historical monuments",
        "Natural springs",
        "Traditional villages",
      ],
      uz: [
        "Tog' manzaralari",
        "Tarixiy yodgorliklar",
        "Tabiiy bulоqlar",
        "An'anaviy qishloqlar",
      ],
      ru: [
        "Горные пейзажи",
        "Исторические памятники",
        "Природные источники",
        "Традиционные села",
      ],
      tr: [
        "Dağ manzaraları",
        "Tarihi anıtlar",
        "Doğal kaynaklar",
        "Geleneksel köyler",
      ],
    },
    included: {
      en: [
        "Mountain guide",
        "Nature walks",
        "Historical tours",
        "Village lunch",
      ],
      uz: ["Tog' gidi", "Tabiat yurishi", "Tarixiy turlar", "Qishloq tushlik"],
      ru: [
        "Горный гид",
        "Природные прогулки",
        "Исторические туры",
        "Деревенский обед",
      ],
      tr: [
        "Dağ rehberi",
        "Doğa yürüyüşleri",
        "Tarihi turlar",
        "Köy öğle yemeği",
      ],
    },
  },
  {
    id: "9",
    title: {
      en: "Namangan - Craft Center",
      uz: "Namangan - Hunarmandchilik markazi",
      ru: "Наманган - Центр ремесел",
      tr: "Nemangan - El Sanatları Merkezi",
    },
    description: {
      en: "Discover traditional Uzbek crafts and manufacturing in Namangan, known for textiles and local industries.",
      uz: "To'qimachilik va mahalliy sanoat bilan tanilgan Namanganda an'anaviy o'zbek hunarmandchiligi va ishlab chiqarishni kashf eting.",
      ru: "Откройте для себя традиционные узбекские ремесла и производство в Намангане, известном текстилем и местными отраслями.",
      tr: "Tekstil ve yerel endüstriler ile tanınan Nemangan'da geleneksel Özbek el sanatlarını ve üretimini keşfedin.",
    },
    price: 160,
    duration: 2,
    maxPeople: 16,
    image:
      "https://people-travels.com/storage/images/iSqSPXH8uJvDOxkXtf0kfQr9pwkewmv4NCv3308o.webp",
    location: {
      en: "Namangan Region",
      uz: "Namangan viloyati",
      ru: "Наманганская область",
      tr: "Nemangan Bölgesi",
    },
    highlights: {
      en: [
        "Textile workshops",
        "Local crafts",
        "Industrial tours",
        "Artisan meetings",
      ],
      uz: [
        "To'qimachilik ustaxonalari",
        "Mahalliy hunarmandchilik",
        "Sanoat turlari",
        "Hunarmandlar uchrashuvi",
      ],
      ru: [
        "Текстильные мастерские",
        "Местные ремесла",
        "Промышленные туры",
        "Встречи с ремесленниками",
      ],
      tr: [
        "Tekstil atölyeleri",
        "Yerel el sanatları",
        "Endüstri turları",
        "Zanaatkâr buluşmaları",
      ],
    },
    included: {
      en: [
        "Industry guide",
        "Workshop visits",
        "Craft demonstrations",
        "Factory lunch",
      ],
      uz: [
        "Sanoat gidi",
        "Ustaxona tashrifi",
        "Hunarmandchilik namoyishlari",
        "Fabrika tushlik",
      ],
      ru: [
        "Промышленный гид",
        "Посещение мастерских",
        "Демонстрации ремесел",
        "Заводской обед",
      ],
      tr: [
        "Endüstri rehberi",
        "Atölye ziyaretleri",
        "El sanatları gösterileri",
        "Fabrika öğle yemeği",
      ],
    },
  },
  {
    id: "10",
    title: {
      en: "Andijan - Babur's Birthplace",
      uz: "Andijon - Boburning vatan joyi",
      ru: "Андижан - Родина Бабура",
      tr: "Andican - Babür'ün Doğum Yeri",
    },
    description: {
      en: "Visit the birthplace of Zahiriddin Muhammad Babur, founder of the Mughal Empire in India.",
      uz: "Hindistondagi Bobur imperiyasi asoschisi Zahiriddin Muhammad Boburning tug'ilgan joyiga tashrif buyuring.",
      ru: "Посетите родину Захириддина Мухаммада Бабура, основателя империи Великих Моголов в Индии.",
      tr: "Hindistan'daki Babür İmparatorluğu'nun kurucusu Zahiriddin Muhammed Babür'ün doğum yerini ziyaret edin.",
    },
    price: 150,
    duration: 1,
    maxPeople: 20,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoTE0mmnOmmqx-Y3Xhj_Y74uhm8zK7VGUlRQ&s",
    location: {
      en: "Andijan Region",
      uz: "Andijon viloyati",
      ru: "Андижанская область",
      tr: "Andican Bölgesi",
    },
    highlights: {
      en: [
        "Babur Literary Museum",
        "Historical sites",
        "Local bazaars",
        "Cultural center",
      ],
      uz: [
        "Bobur adabiyot muzeyi",
        "Tarixiy joylar",
        "Mahalliy bozorlar",
        "Madaniy markaz",
      ],
      ru: [
        "Литературный музей Бабура",
        "Исторические места",
        "Местные базары",
        "Культурный центр",
      ],
      tr: [
        "Babür Edebiyat Müzesi",
        "Tarihi siteler",
        "Yerel pazarlar",
        "Kültür merkezi",
      ],
    },
    included: {
      en: ["Historical guide", "Museum entry", "City tour", "Traditional meal"],
      uz: ["Tarixiy gid", "Muzey kirimi", "Shahar safari", "An'anaviy taom"],
      ru: [
        "Исторический гид",
        "Вход в музей",
        "Городской тур",
        "Традиционная еда",
      ],
      tr: ["Tarihi rehber", "Müze girişi", "Şehir turu", "Geleneksel yemek"],
    },
  },
  {
    id: "11",
    title: {
      en: "Kashkadarya - Ancient Civilizations",
      uz: "Qashqadaryo - Qadimiy tsivilizatsiyalar",
      ru: "Кашкадарья - Древние цивилизации",
      tr: "Kaşkaderya - Antik Medeniyetler",
    },
    description: {
      en: "Explore ancient settlements and archaeological treasures in the Kashkadarya region, cradle of early civilizations.",
      uz: "Qadimiy tsivilizatsiyalar beshigi bo'lgan Qashqadaryo viloyatidagi qadimiy aholi punktlari va arxeologik xazinalarni kashf eting.",
      ru: "Исследуйте древние поселения и археологические сокровища в Кашкадарьинской области, колыбели ранних цивилизаций.",
      tr: "Erken medeniyetlerin beşiği Kaşkaderya bölgesindeki antik yerleşimler ve arkeolojik hazineleri keşfedin.",
    },
    price: 195,
    duration: 3,
    maxPeople: 14,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdhdK-r8v3aQ8yJVWo5oXr4VeqZV_1dGy2ag&s",
    location: {
      en: "Kashkadarya Region",
      uz: "Qashqadaryo viloyati",
      ru: "Кашкадарьинская область",
      tr: "Kaşkaderya Bölgesi",
    },
    highlights: {
      en: [
        "Archaeological sites",
        "Ancient ruins",
        "Local museums",
        "Historical research",
      ],
      uz: [
        "Arxeologik joylar",
        "Qadimiy xarobalar",
        "Mahalliy muzeylar",
        "Tarixiy tadqiqotlar",
      ],
      ru: [
        "Археологические места",
        "Древние руины",
        "Местные музеи",
        "Исторические исследования",
      ],
      tr: [
        "Arkeolojik siteler",
        "Antik kalıntılar",
        "Yerel müzeler",
        "Tarihi araştırma",
      ],
    },
    included: {
      en: [
        "Archaeology expert",
        "Site visits",
        "Museum tours",
        "Research lunch",
      ],
      uz: [
        "Arxeologiya eksperti",
        "Sayt tashrifi",
        "Muzey turlari",
        "Tadqiqot tushlik",
      ],
      ru: [
        "Эксперт-археолог",
        "Посещение мест",
        "Музейные туры",
        "Исследовательский обед",
      ],
      tr: [
        "Arkeoloji uzmanı",
        "Alan ziyaretleri",
        "Müze turları",
        "Araştırma öğle yemeği",
      ],
    },
  },
  {
    id: "12",
    title: {
      en: "Karakalpakstan - Aral Sea Region",
      uz: "Qoraqalpog'iston - Orol dengizi mintaqasi",
      ru: "Каракalpakstан - Регион Аральского моря",
      tr: "Karakalpakistan - Aral Denizi Bölgesi",
    },
    description: {
      en: "Witness the ecological transformation of the Aral Sea region and learn about Karakalpak culture and traditions.",
      uz: "Orol dengizi mintaqasining ekologik o'zgarishlariga guvoh bo'ling va qoraqalpoq madaniyati va an'analari haqida bilib oling.",
      ru: "Станьте свидетелем экологической трансформации региона Аральского моря и изучите каракалпакскую культуру и традиции.",
      tr: "Aral Denizi bölgesinin ekolojik dönüşümüne tanık olun ve Karakalpak kültürü ve gelenekleri hakkında bilgi edinin.",
    },
    price: 300,
    duration: 4,
    maxPeople: 8,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJFvawjSA-t8qvxOf9mfnWwAdb8bhJPwjRTg&s",
    location: {
      en: "Republic of Karakalpakstan",
      uz: "Qoraqalpog'iston Respublikasi",
      ru: "Республика Каракалпакстан",
      tr: "Karakalpakistan Cumhuriyeti",
    },
    highlights: {
      en: [
        "Aral Sea basin",
        "Ship graveyard",
        "Savitsky Museum",
        "Karakalpak culture",
      ],
      uz: [
        "Orol dengizi havzasi",
        "Kemalar qabristoni",
        "Savitskiy muzeyi",
        "Qoraqalpoq madaniyati",
      ],
      ru: [
        "Бассейн Аральского моря",
        "Кладбище кораблей",
        "Музей Савицкого",
        "Каракалпакская культура",
      ],
      tr: [
        "Aral Denizi havzası",
        "Gemi mezarlığı",
        "Savitsky Müzesi",
        "Karakalpak kültürü",
      ],
    },
    included: {
      en: [
        "Environmental guide",
        "Desert transport",
        "Cultural sites",
        "Local cuisine",
      ],
      uz: [
        "Ekologik gid",
        "Cho'l transporti",
        "Madaniy joylar",
        "Mahalliy oshpazlik",
      ],
      ru: [
        "Экологический гид",
        "Пустынный транспорт",
        "Культурные места",
        "Местная кухня",
      ],
      tr: ["Çevre rehberi", "Çöl ulaşımı", "Kültürel siteler", "Yerel mutfak"],
    },
  },
];
