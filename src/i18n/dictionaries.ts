export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    experiences: string;
    journeys: string;
    why: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
  };
  experiences: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      copy: string;
      alt: string;
    }>;
  };
  journeys: {
    title: string;
    subtitle: string;
    tablistLabel: string;
    summary: string;
    discuss: string;
    items: Array<{
      id: string;
      name: string;
      days: string;
      focus: string;
      detail: string;
    }>;
  };
  why: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      copy: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsapp: string;
    whatsappMessage: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
  };
  language: {
    label: string;
  };
};

const id: Dictionary = {
  meta: {
    title: "WestGate | Perjalanan Masuk Premium ke Chengdu",
    description:
      "WestGate merancang perjalanan masuk premium ke Chengdu untuk wisatawan Indonesia — panda, kuliner Sichuan, dan pengalaman pribadi yang tenang.",
    ogTitle: "WestGate | Chengdu untuk Anda",
    ogDescription:
      "Perjalanan masuk premium ke hati Sichuan, dirancang untuk wisatawan Indonesia.",
  },
  nav: {
    experiences: "Pengalaman",
    journeys: "Perjalanan",
    why: "Mengapa Kami",
    contact: "Konsultasi",
    cta: "Mulai Rencana",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
  },
  hero: {
    headline: "Chengdu, dirancang dengan tenang untuk Anda.",
    subtitle:
      "Perjalanan masuk premium ke Sichuan — pribadi, halus, dan siap menyambut wisatawan Indonesia.",
    ctaPrimary: "Rancang Perjalanan",
    ctaSecondary: "Lihat Pengalaman",
    imageAlt: "Suasana Chengdu di bawah cahaya senja",
  },
  experiences: {
    title: "Tiga pengalaman yang kami jaga.",
    subtitle:
      "Bukan daftar wisata biasa — melainkan momen yang membentuk cara Anda merasakan Chengdu.",
    items: [
      {
        title: "Bertemu panda di habitat tenang",
        copy: "Kunjungan pagi yang tenang ke kawasan konservasi, dengan pemandu bilingual dan ritme yang tidak terburu-buru.",
        alt: "Panda raksasa di habitat alami",
      },
      {
        title: "Meja privat untuk rasa Sichuan",
        copy: "Dari hotpot lembut hingga hidangan chef — disusun sesuai selera Anda, termasuk opsi non-pedas yang tetap autentik.",
        alt: "Hidangan Sichuan di meja makan",
      },
      {
        title: "Teh, kabut, dan langit gunung",
        copy: "Sore di rumah teh tradisional atau perjalanan singkat ke Qingcheng — suasana mistis yang selalu diingat.",
        alt: "Pemandangan pegunungan berkabut di Tiongkok",
      },
    ],
  },
  journeys: {
    title: "Pilih ritme perjalanan Anda.",
    subtitle:
      "Setiap rangkaian dapat disesuaikan — jumlah hari, tingkat aktivitas, dan selera makan. Ini hanya titik awal.",
    tablistLabel: "Pilihan perjalanan",
    summary: "Ringkasan",
    discuss: "Diskusikan rangkaian ini",
    items: [
      {
        id: "essensi",
        name: "Essensi Chengdu",
        days: "4 hari",
        focus: "Kota, kuliner, dan panda",
        detail:
          "Ringkas namun dalam: pagi bersama panda, jalanan bersejarah Kuan Zhai, serta makan malam privat dengan rasa Sichuan yang disesuaikan.",
      },
      {
        id: "pelan",
        name: "Pelan & Berarti",
        days: "6 hari",
        focus: "Teh, seni, dan desa sekitar",
        detail:
          "Lebih banyak ruang untuk diam — rumah teh, lokakarya singkat, dan jalan-jalan lembut di pinggiran kota.",
      },
      {
        id: "gunung",
        name: "Kabut Gunung",
        days: "7 hari",
        focus: "Qingcheng & Dujiangyan",
        detail:
          "Perpaduan kota dan pegunungan: warisan UNESCO, udara pegunungan, serta penginapan pilihan dengan pemandangan yang tenang.",
      },
    ],
  },
  why: {
    title: "Mengapa WestGate.",
    subtitle:
      "Kami bukan agensi massal. WestGate mengkhususkan perjalanan masuk premium ke Chengdu untuk tamu dari Indonesia.",
    items: [
      {
        title: "Bahasa Indonesia yang nyaman",
        copy: "Konsultan dan pemandu yang memahami cara Anda bertanya — tanpa kehilangan nuansa lokal Chengdu.",
      },
      {
        title: "Akses yang jarang dipublikasikan",
        copy: "Meja makan, slot kunjungan, dan akomodasi pilihan yang kami jaga melalui jaringan setempat bertahun-tahun.",
      },
      {
        title: "Satu titik kontak dari bandara sampai pulang",
        copy: "Transfer, ritme harian, cadangan cuaca, dan selera makan — semuanya diurus sebelum Anda tiba.",
      },
    ],
  },
  contact: {
    title: "Ceritakan tanggal dan preferensi Anda.",
    subtitle:
      "Konsultan WestGate akan membalas dalam satu hari kerja dengan kerangka perjalanan awal — tanpa komitmen.",
    whatsapp: "Chat via WhatsApp",
    whatsappMessage:
      "Halo WestGate, saya ingin merancang perjalanan ke Chengdu.",
    imageAlt: "Lampu jalan tradisional di kawasan bersejarah Chengdu",
  },
  footer: {
    tagline: "Perjalanan masuk premium Chengdu untuk wisatawan Indonesia.",
  },
  language: {
    label: "Bahasa",
  },
};

const en: Dictionary = {
  meta: {
    title: "WestGate | Premium Inbound Journeys to Chengdu",
    description:
      "WestGate designs premium inbound journeys to Chengdu for Indonesian travelers — pandas, Sichuan cuisine, and quietly personal experiences.",
    ogTitle: "WestGate | Chengdu, Made for You",
    ogDescription:
      "Premium inbound travel into the heart of Sichuan, crafted for Indonesian guests.",
  },
  nav: {
    experiences: "Experiences",
    journeys: "Journeys",
    why: "Why Us",
    contact: "Consult",
    cta: "Start Planning",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    headline: "Chengdu, composed quietly for you.",
    subtitle:
      "A premium inbound journey into Sichuan — personal, refined, and ready for Indonesian travelers.",
    ctaPrimary: "Design Your Journey",
    ctaSecondary: "View Experiences",
    imageAlt: "Chengdu bathed in evening light",
  },
  experiences: {
    title: "Three experiences we protect.",
    subtitle:
      "Not a checklist of sights — but the moments that shape how you feel Chengdu.",
    items: [
      {
        title: "Meet pandas in a calm habitat",
        copy: "A quiet morning visit to the conservation park, with bilingual guides and an unhurried pace.",
        alt: "Giant panda in a natural habitat",
      },
      {
        title: "A private table for Sichuan flavors",
        copy: "From gentle hotpot to chef menus — arranged to your taste, including authentic non-spicy options.",
        alt: "Sichuan dishes on a dining table",
      },
      {
        title: "Tea, mist, and mountain sky",
        copy: "An afternoon in a traditional teahouse or a short journey to Qingcheng — an atmosphere you will keep.",
        alt: "Misty mountain landscape in China",
      },
    ],
  },
  journeys: {
    title: "Choose the rhythm of your stay.",
    subtitle:
      "Every itinerary can be tailored — days, pace, and appetite. These are simply starting points.",
    tablistLabel: "Journey options",
    summary: "Overview",
    discuss: "Discuss this itinerary",
    items: [
      {
        id: "essensi",
        name: "Chengdu Essence",
        days: "4 days",
        focus: "City, cuisine, and pandas",
        detail:
          "Concise yet deep: a morning with pandas, the historic lanes of Kuan Zhai, and a private Sichuan dinner tuned to your palate.",
      },
      {
        id: "pelan",
        name: "Slow & Meaningful",
        days: "6 days",
        focus: "Tea, craft, and nearby villages",
        detail:
          "More room to linger — teahouses, a brief workshop, and gentle walks on the city’s edge.",
      },
      {
        id: "gunung",
        name: "Mountain Mist",
        days: "7 days",
        focus: "Qingcheng & Dujiangyan",
        detail:
          "City and mountains together: UNESCO heritage, mountain air, and chosen stays with quiet views.",
      },
    ],
  },
  why: {
    title: "Why WestGate.",
    subtitle:
      "We are not a mass-market agency. WestGate specializes in premium inbound journeys to Chengdu for guests from Indonesia.",
    items: [
      {
        title: "Comfortable Indonesian language support",
        copy: "Consultants and guides who understand how you ask — without losing Chengdu’s local nuance.",
      },
      {
        title: "Access rarely published",
        copy: "Tables, visit slots, and selected stays we maintain through a long-standing local network.",
      },
      {
        title: "One point of contact from airport to departure",
        copy: "Transfers, daily rhythm, weather backups, and dining preferences — all arranged before you arrive.",
      },
    ],
  },
  contact: {
    title: "Tell us your dates and preferences.",
    subtitle:
      "A WestGate consultant will reply within one business day with an initial itinerary outline — no commitment required.",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage:
      "Hello WestGate, I would like to plan a journey to Chengdu.",
    imageAlt: "Traditional lanterns in a historic Chengdu street",
  },
  footer: {
    tagline: "Premium Chengdu inbound journeys for Indonesian travelers.",
  },
  language: {
    label: "Language",
  },
};

const zh: Dictionary = {
  meta: {
    title: "WestGate | 成都高端入境游",
    description:
      "WestGate 为印尼旅客定制成都高端入境旅程——大熊猫、川味美食与从容私密的体验。",
    ogTitle: "WestGate | 为您定制的成都",
    ogDescription: "深入四川之心的高端入境旅程，专为印尼旅客而设。",
  },
  nav: {
    experiences: "体验",
    journeys: "行程",
    why: "为何选择我们",
    contact: "咨询",
    cta: "开始规划",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  hero: {
    headline: "成都，为您从容呈现。",
    subtitle: "四川高端入境旅程——私密、细致，专为印尼旅客准备。",
    ctaPrimary: "定制行程",
    ctaSecondary: "查看体验",
    imageAlt: "暮色中的成都景色",
  },
  experiences: {
    title: "我们精心守护的三重体验。",
    subtitle: "不是打卡清单，而是真正塑造您对成都感受的时刻。",
    items: [
      {
        title: "在静谧栖息地遇见大熊猫",
        copy: "清晨造访保护区，双语导游陪同，节奏从容不迫。",
        alt: "栖息地中的大熊猫",
      },
      {
        title: "专属席位品味川味",
        copy: "从清淡火锅到主厨菜单——按您的口味安排，亦可保留正宗风味的不辣选择。",
        alt: "餐桌上的四川佳肴",
      },
      {
        title: "一盏茶，一片山中云雾",
        copy: "传统茶馆的午后，或青城山的短途之旅——留下难以忘怀的氛围。",
        alt: "中国云雾缭绕的山景",
      },
    ],
  },
  journeys: {
    title: "选择属于您的旅程节奏。",
    subtitle: "天数、行程强度与餐饮口味均可调整。以下只是起点。",
    tablistLabel: "行程选择",
    summary: "概览",
    discuss: "讨论此行程",
    items: [
      {
        id: "essensi",
        name: "成都精粹",
        days: "4 天",
        focus: "城市、美食与熊猫",
        detail:
          "精炼而深入：清晨与熊猫共处，漫步宽窄巷子，再以契合口味的川味私宴收尾。",
      },
      {
        id: "pelan",
        name: "慢享与意味",
        days: "6 天",
        focus: "茶、手工艺与近郊",
        detail: "留出更多停顿——茶馆、短暂工坊体验，以及城郊的轻缓漫步。",
      },
      {
        id: "gunung",
        name: "山间云雾",
        days: "7 天",
        focus: "青城山与都江堰",
        detail: "城市与山野交织：世界遗产、山间清气，以及视野宁静的精选住宿。",
      },
    ],
  },
  why: {
    title: "为何选择 WestGate。",
    subtitle:
      "我们不是大众旅行社。WestGate 专注为印尼客人提供成都高端入境旅程。",
    items: [
      {
        title: "安心的印尼语沟通",
        copy: "顾问与导游理解您的表达方式——同时保留成都本地的细腻气息。",
      },
      {
        title: "鲜少公开的本地资源",
        copy: "餐位、参观时段与精选住宿，依托我们多年积累的本地网络。",
      },
      {
        title: "从机场到返程的一站式对接",
        copy: "接送、每日节奏、天气预案与餐饮偏好——在您抵达之前全部安排妥当。",
      },
    ],
  },
  contact: {
    title: "告诉我们您的日期与偏好。",
    subtitle: "WestGate 顾问将在一个工作日内回复初步行程框架——无需承诺。",
    whatsapp: "通过 WhatsApp 咨询",
    whatsappMessage: "您好 WestGate，我想规划一趟成都之旅。",
    imageAlt: "成都历史街区的传统灯笼",
  },
  footer: {
    tagline: "面向印尼旅客的成都高端入境旅程。",
  },
  language: {
    label: "语言",
  },
};

const dictionaries: Record<"id" | "en" | "zh", Dictionary> = {
  id,
  en,
  zh,
};

export function getDictionary(locale: "id" | "en" | "zh"): Dictionary {
  return dictionaries[locale];
}
