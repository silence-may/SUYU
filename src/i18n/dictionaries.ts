export type Dictionary = {
  brand: {
    name: string;
    slogan: string;
    location: string;
  };
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    story: string;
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
  story: {
    title: string;
    lead: string;
    xu: { label: string; copy: string };
    you: { label: string; copy: string };
    belief: string;
    promise: string;
    closing: string;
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
    email: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
    locations: string;
    copyright: string;
  };
  language: {
    label: string;
  };
};

const id: Dictionary = {
  brand: {
    name: "SUYU",
    slogan: "More Than a Journey.",
    location: "Chengdu · China",
  },
  meta: {
    title: "SUYU | Pengalaman Destinasi Premium di Tiongkok",
    description:
      "SUYU adalah merek destinasi dan concierge premium Tiongkok yang menciptakan pengalaman luar biasa bagi wisatawan global.",
    ogTitle: "SUYU | More Than a Journey.",
    ogDescription:
      "Dari Chengdu menuju Tiongkok — pengalaman destinasi dan layanan concierge yang luar biasa.",
  },
  nav: {
    story: "Cerita",
    experiences: "Pengalaman",
    journeys: "Perjalanan",
    why: "Mengapa Kami",
    contact: "Konsultasi",
    cta: "Mulai Rencana",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
  },
  hero: {
    headline: "More Than a Journey.",
    subtitle:
      "SUYU adalah merek destinasi dan concierge premium Tiongkok yang menciptakan pengalaman luar biasa bagi wisatawan global.",
    ctaPrimary: "Rancang Perjalanan",
    ctaSecondary: "Lihat Pengalaman",
    imageAlt: "Suasana Chengdu di bawah cahaya senja",
  },
  story: {
    title: "Cerita di balik SUYU.",
    lead: "Setiap perjalanan yang bermakna dimulai dengan sebuah prolog.",
    xu: {
      label: "Xu · 序",
      copy: "“Xu” adalah awal sebuah cerita — prolog dari sebuah pengalaman hidup.",
    },
    you: {
      label: "You · 游",
      copy: "“You” bukan sekadar perjalanan — melainkan eksplorasi, pertemuan, dan penemuan.",
    },
    belief:
      "SUYU percaya bahwa perjalanan sejati bukan soal menandai destinasi, melainkan membuka sebuah cerita baru.",
    promise:
      "Kami ingin menjadi gerbang pertama bagi wisatawan global untuk menjelajahi Tiongkok — menciptakan pengalaman indah yang unik bagi setiap tamu.",
    closing: "Mulai dari Chengdu, masuklah ke Tiongkok, dan buka prolog milik Anda.",
  },
  experiences: {
    title: "Tiga pengalaman yang kami jaga.",
    subtitle:
      "Bukan daftar wisata biasa — melainkan momen yang membentuk cara Anda merasakan Tiongkok.",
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
    title: "Mengapa SUYU.",
    subtitle:
      "Kami bukan agensi massal. SUYU berfokus pada pengalaman destinasi premium dan layanan concierge di Tiongkok untuk wisatawan global.",
    items: [
      {
        title: "Concierge yang memahami Anda",
        copy: "Dari preferensi hingga ritme harian — setiap detail disusun agar perjalanan terasa pribadi dan tenang.",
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
      "Konsultan SUYU akan membalas dalam satu hari kerja dengan kerangka perjalanan awal — tanpa komitmen.",
    whatsapp: "Chat via WhatsApp",
    whatsappMessage:
      "Halo SUYU, saya ingin merancang perjalanan ke Tiongkok.",
    email: "hello@suyu.travel",
    imageAlt: "Lampu jalan tradisional di kawasan bersejarah Chengdu",
  },
  footer: {
    tagline: "More Than a Journey.",
    locations: "Chengdu · China",
    copyright: "SUYU",
  },
  language: {
    label: "Bahasa",
  },
};

const en: Dictionary = {
  brand: {
    name: "SUYU",
    slogan: "More Than a Journey.",
    location: "Chengdu · China",
  },
  meta: {
    title: "SUYU | Premium China Destinations & Concierge",
    description:
      "SUYU is a premium China destination and concierge brand, creating extraordinary experiences for global travelers.",
    ogTitle: "SUYU | More Than a Journey.",
    ogDescription:
      "From Chengdu into China — premium destination experiences and concierge care for global travelers.",
  },
  nav: {
    story: "Story",
    experiences: "Experiences",
    journeys: "Journeys",
    why: "Why Us",
    contact: "Consult",
    cta: "Start Planning",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    headline: "More Than a Journey.",
    subtitle:
      "SUYU is a premium China destination and concierge brand, creating extraordinary experiences for global travelers.",
    ctaPrimary: "Design Your Journey",
    ctaSecondary: "View Experiences",
    imageAlt: "Chengdu bathed in evening light",
  },
  story: {
    title: "The story of SUYU.",
    lead: "Every meaningful journey begins with a prologue.",
    xu: {
      label: "Xu · 序",
      copy: "“Xu” is the beginning of a story — the prologue to a chapter of life.",
    },
    you: {
      label: "You · 游",
      copy: "“You” means more than travel — it means exploration, encounter, and discovery.",
    },
    belief:
      "SUYU believes that true travel is never about checking off sights, but about opening an entirely new story.",
    promise:
      "We aspire to be the first gateway for global travelers exploring China — creating one-of-a-kind experiences for every guest who arrives.",
    closing: "Begin in Chengdu. Step into China. Open the prologue that is yours.",
  },
  experiences: {
    title: "Three experiences we protect.",
    subtitle:
      "Not a checklist of sights — but the moments that shape how you feel China.",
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
    title: "Why SUYU.",
    subtitle:
      "We are not a mass-market agency. SUYU focuses on premium China destination experiences and concierge care for global travelers.",
    items: [
      {
        title: "Concierge that knows you",
        copy: "From preferences to daily rhythm — every detail is composed so your journey feels personal and unhurried.",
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
      "A SUYU consultant will reply within one business day with an initial itinerary outline — no commitment required.",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage:
      "Hello SUYU, I would like to plan a journey in China.",
    email: "hello@suyu.travel",
    imageAlt: "Traditional lanterns in a historic Chengdu street",
  },
  footer: {
    tagline: "More Than a Journey.",
    locations: "Chengdu · China",
    copyright: "SUYU",
  },
  language: {
    label: "Language",
  },
};

const zh: Dictionary = {
  brand: {
    name: "SUYU",
    slogan: "More Than a Journey.",
    location: "成都 · 中国",
  },
  meta: {
    title: "序游 SUYU | 中国高端目的地体验与礼宾",
    description:
      "序游是一个专注于中国高端目的地体验与礼宾服务的国际品牌。我们相信，旅行不仅是抵达一个地方，更是一段全新人生体验的开始。",
    ogTitle: "序游 SUYU | More Than a Journey.",
    ogDescription: "从成都开始，走进中国，开启属于你的序章。",
  },
  nav: {
    story: "品牌故事",
    experiences: "体验",
    journeys: "行程",
    why: "为何选择我们",
    contact: "咨询",
    cta: "开始规划",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  hero: {
    headline: "More Than a Journey.",
    subtitle:
      "序游，是一个专注于中国高端目的地体验与礼宾服务的国际品牌。我们相信，旅行不仅是抵达一个地方，更是一段全新人生体验的开始。",
    ctaPrimary: "定制行程",
    ctaSecondary: "查看体验",
    imageAlt: "暮色中的成都景色",
  },
  story: {
    title: "序游的故事。",
    lead: "真正的旅行，从来不是抵达，而是开始。",
    xu: {
      label: "序",
      copy: "“序”，是故事的开始，是一段人生体验的序章。",
    },
    you: {
      label: "游",
      copy: "“游”，不仅意味着旅行，更意味着探索、相遇与发现。",
    },
    belief:
      "SUYU 相信，真正的旅行从来不是打卡景点，而是开启一段全新的故事。",
    promise:
      "我们希望成为全球旅客探索中国的第一站，为每一位来到中国的客人，创造独一无二的美好体验。",
    closing: "从成都开始，走进中国，开启属于你的序章。",
  },
  experiences: {
    title: "我们精心守护的三重体验。",
    subtitle: "不是打卡清单，而是真正塑造您对中国感受的时刻。",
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
    title: "为何选择序游。",
    subtitle:
      "我们不是大众旅行社。序游专注于中国高端目的地体验与礼宾服务，为全球旅客创造非凡旅程。",
    items: [
      {
        title: "懂你的礼宾服务",
        copy: "从偏好到每日节奏——每一个细节都经过编排，让旅程私密而从容。",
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
    subtitle: "序游顾问将在一个工作日内回复初步行程框架——无需承诺。",
    whatsapp: "通过 WhatsApp 咨询",
    whatsappMessage: "您好序游，我想规划一趟中国之旅。",
    email: "hello@suyu.travel",
    imageAlt: "成都历史街区的传统灯笼",
  },
  footer: {
    tagline: "More Than a Journey.",
    locations: "成都 · 中国",
    copyright: "SUYU",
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
