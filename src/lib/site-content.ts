import type { Locale } from "@/i18n/config";

export type ContentItem = {
  title: string;
  copy: string;
  bullets?: string[];
  image?: string;
  alt?: string;
  href?: string;
};

export type ServicePageContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  introTitle: string;
  introCopy: string;
  sections: ContentItem[];
  note?: string;
  ctaTitle: string;
  ctaCopy: string;
  ctaLabel: string;
};

type SiteContent = {
  nav: {
    services: string;
    privateJourneys: string;
    health: string;
    concierge: string;
    experiences: string;
    process: string;
    faq: string;
    about: string;
    contact: string;
    cta: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primary: string;
      secondary: string;
      imageAlt: string;
    };
    intro: { eyebrow: string; title: string; copy: string };
    services: { eyebrow: string; title: string; items: ContentItem[] };
    why: { eyebrow: string; title: string; items: ContentItem[] };
    process: { eyebrow: string; title: string; items: ContentItem[]; cta: string };
    experiences: { eyebrow: string; title: string; items: ContentItem[]; cta: string };
    trust: { eyebrow: string; title: string; copy: string; items: string[] };
    faq: { eyebrow: string; title: string; items: ContentItem[]; cta: string };
    final: { eyebrow: string; title: string; copy: string; cta: string };
  };
  servicesPage: ServicePageContent;
  healthPage: ServicePageContent;
  conciergePage: ServicePageContent;
  processPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    intro: string;
    steps: ContentItem[];
    promiseTitle: string;
    promiseCopy: string;
    cta: string;
  };
  faqPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ContentItem[];
    ctaTitle: string;
    ctaCopy: string;
    cta: string;
  };
  aboutPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    whoTitle: string;
    whoCopy: string;
    missionTitle: string;
    missionCopy: string;
    chengduEyebrow: string;
    chengduTitle: string;
    chengduCopy: string;
    chengduItems: ContentItem[];
    valuesTitle: string;
    values: ContentItem[];
    closing: string;
  };
  contactForm: {
    eyebrow: string;
    title: string;
    copy: string;
    name: string;
    country: string;
    travelDate: string;
    travelers: string;
    service: string;
    message: string;
    submit: string;
    required: string;
    services: string[];
  };
};

const en: SiteContent = {
  nav: {
    services: "Services",
    privateJourneys: "Private Journeys",
    health: "Health Concierge",
    concierge: "Travel Concierge",
    experiences: "Experiences",
    process: "How It Works",
    faq: "FAQ",
    about: "About",
    contact: "Contact",
    cta: "Plan Your Journey",
  },
  home: {
    hero: {
      eyebrow: "SUYU | China Health & Lifestyle Concierge",
      title: "Your Trusted Gateway to China",
      subtitle: "Private journeys, health experiences, and personalized concierge services designed for international guests.",
      primary: "Plan Your Journey",
      secondary: "Explore Our Services",
      imageAlt: "Chengdu skyline beneath the snow-capped mountains of Sichuan",
    },
    intro: {
      eyebrow: "Beyond Tourism",
      title: "Experience China Beyond Tourism",
      copy: "SUYU creates personalized China experiences through local expertise, thoughtful planning, and dedicated support.",
    },
    services: {
      eyebrow: "Our Services",
      title: "One trusted team for your time in China.",
      items: [
        { title: "Private China Journeys", copy: "Customized travel experiences designed around your interests, pace, and preferences.", image: "/images/siguniang-mountain.jpg", alt: "Snowy Mount Siguniang in Sichuan", href: "/private-journeys" },
        { title: "China Health Concierge", copy: "Personalized support for international guests seeking healthcare and wellness experiences in China.", image: "/images/west-china-hospital.jpg", alt: "West China Second University Hospital in Chengdu", href: "/health-concierge" },
        { title: "Personal Travel Concierge", copy: "Dedicated assistance before and during your stay in China.", image: "/images/chengdu-tianfu-airport.jpg", alt: "Chengdu Tianfu International Airport terminal", href: "/concierge" },
      ],
    },
    why: {
      eyebrow: "Why SUYU",
      title: "Local understanding. Personal care.",
      items: [
        { title: "Local China-Based Team", copy: "Based in Chengdu, providing local knowledge and on-the-ground support." },
        { title: "Trusted Local Network", copy: "Carefully selected drivers, guides, hospitality providers, and healthcare resources." },
        { title: "Personalized Service", copy: "Every journey is designed around your personal needs." },
        { title: "Continuous Support", copy: "Professional communication and assistance throughout your China experience." },
      ],
    },
    process: {
      eyebrow: "How It Works",
      title: "Clear from the first conversation.",
      items: [
        { title: "Consultation", copy: "Tell us your goals and expectations." },
        { title: "Personalized Planning", copy: "We design your private China experience." },
        { title: "Local Coordination", copy: "We arrange trusted services and support." },
        { title: "Enjoy China", copy: "Travel with confidence." },
      ],
      cta: "See How It Works",
    },
    experiences: {
      eyebrow: "Designed Experiences",
      title: "Ideas shaped around real people.",
      items: [
        { title: "Family Chengdu Discovery", copy: "Pandas, local culture, and family-friendly activities at an easy pace.", image: "/images/chengdu-panda-base.jpg", alt: "A giant panda at Chengdu Research Base" },
        { title: "Sichuan Nature Escape", copy: "Mountains, photography, and authentic local culture away from the crowds.", image: "/images/siguniang-scenic.jpg", alt: "A yak and mountain landscape in the Mount Siguniang Scenic Area" },
        { title: "Health & Wellness Journey", copy: "Health support, relaxation, and the balanced rhythm of Chengdu life.", image: "/images/chengdu-teahouse-garden.jpg", alt: "A quiet waterside teahouse garden in Chengdu" },
      ],
      cta: "Explore Designed Experiences",
    },
    trust: {
      eyebrow: "International Guest Care",
      title: "Designed for International Guests",
      copy: "From the first message to your final day in China, we make communication, coordination, and local support feel straightforward.",
      items: ["English communication", "Local China team", "Personalized planning", "Family-friendly service"],
    },
    faq: {
      eyebrow: "Common Questions",
      title: "A few useful answers before we begin.",
      items: [
        { title: "Do you provide guides and drivers?", copy: "SUYU coordinates professional local drivers and English-speaking guides through our trusted network." },
        { title: "Will the same team support us throughout the trip?", copy: "We arrange consistent local support whenever possible to provide a smoother experience." },
        { title: "Are you a travel agency?", copy: "SUYU provides private travel planning, concierge support, and local coordination services." },
      ],
      cta: "View All Questions",
    },
    final: {
      eyebrow: "Start With A Conversation",
      title: "Tell us what would make China feel effortless.",
      copy: "Share your dates, priorities, and questions. Our Chengdu team will suggest a clear next step.",
      cta: "Plan Your Journey",
    },
  },
  servicesPage: {
    metaTitle: "China Concierge Services | SUYU",
    metaDescription: "Explore SUYU private journeys, China health concierge, and personal travel concierge services for international guests.",
    eyebrow: "SUYU Services",
    title: "Personal support for a better China experience.",
    subtitle: "Travel, health, and everyday coordination brought together by one trusted local team.",
    image: "/images/chengdu-museum-modern.jpg",
    imageAlt: "The contemporary exterior of Chengdu Museum",
    introTitle: "Choose the support you need.",
    introCopy: "Every request begins with a conversation. We can lead a complete private journey or support one specific part of your time in China.",
    sections: [
      { title: "Private China Journeys", copy: "Travel designed around your interests, pace, family, and preferred level of support.", bullets: ["Personal itinerary design", "Private transportation and guides", "Hotels, dining, and local experiences"], image: "/images/qingcheng-temple-detail.jpg", alt: "Refined temple architecture at Qingcheng Mountain near Chengdu", href: "/private-journeys" },
      { title: "China Health Concierge", copy: "Practical coordination for international guests exploring healthcare and wellness services in China.", bullets: ["Appointment assistance", "Communication and translation support", "Wellness and recovery travel coordination"], image: "/images/west-china-hospital.jpg", alt: "West China Second University Hospital in Chengdu", href: "/health-concierge" },
      { title: "Personal Travel Concierge", copy: "A responsive local contact before arrival and throughout your stay.", bullets: ["Pre-arrival planning", "Real-time local assistance", "Dining, transport, and schedule support"], image: "/images/chengdu-tianfu-airport.jpg", alt: "Chengdu Tianfu International Airport terminal", href: "/concierge" },
    ],
    ctaTitle: "Not sure where to begin?",
    ctaCopy: "Tell us what brings you to China and we will recommend the most useful level of support.",
    ctaLabel: "Speak With SUYU",
  },
  healthPage: {
    metaTitle: "China Health Concierge | SUYU",
    metaDescription: "Personalized healthcare coordination, wellness experiences, and complete travel support for international guests in China.",
    eyebrow: "China Health Concierge",
    title: "Health support, coordinated with care.",
    subtitle: "Personalized healthcare and wellness support for international guests.",
    image: "/images/qingcheng-lake-temple.jpg",
    imageAlt: "A tranquil lakeside temple at Qingcheng Mountain near Chengdu",
    introTitle: "A clearer path through unfamiliar systems.",
    introCopy: "SUYU helps international guests coordinate practical details around healthcare and wellness in China. We focus on communication, logistics, and personal support, without making treatment claims.",
    sections: [
      { title: "Healthcare Coordination", copy: "We help organize the practical steps around your visit.", bullets: ["Appointment assistance", "Hospital communication support", "Translation assistance"], image: "/images/west-china-hospital.jpg", alt: "West China Second University Hospital in Chengdu" },
      { title: "Wellness Experiences", copy: "Restore balance through thoughtfully selected cultural and lifestyle experiences.", bullets: ["Traditional wellness culture", "Relaxation experiences", "Recovery journeys"], image: "/images/chengdu-teahouse-garden.jpg", alt: "A quiet waterside teahouse garden in Chengdu" },
      { title: "Complete Travel Support", copy: "We coordinate the details that make a health-focused stay more comfortable.", bullets: ["Accommodation assistance", "Private transportation", "Local concierge support"], image: "/images/chengdu-skyline-mountains.jpg", alt: "Chengdu skyline beneath the mountains of Sichuan" },
    ],
    note: "SUYU provides coordination and concierge support. Medical advice, diagnosis, and treatment are provided only by qualified healthcare professionals.",
    ctaTitle: "Discuss your needs privately.",
    ctaCopy: "Tell us the support you are looking for. We will respond with a discreet, practical next step.",
    ctaLabel: "Contact Our Concierge",
  },
  conciergePage: {
    metaTitle: "Personal Travel Concierge in China | SUYU",
    metaDescription: "Dedicated local assistance before and during your stay in China, including transport, dining, schedules, and real-time support.",
    eyebrow: "Personal Travel Concierge",
    title: "A trusted local contact, whenever you need one.",
    subtitle: "Dedicated assistance before and during your stay in China.",
    image: "/images/chengdu-tianfu-airport.jpg",
    imageAlt: "Chengdu Tianfu International Airport terminal",
    introTitle: "Less uncertainty. More time to enjoy China.",
    introCopy: "Our Chengdu-based team handles the local details, responds when plans change, and helps you make confident decisions throughout your stay.",
    sections: [
      { title: "Before You Arrive", copy: "Prepare with a local team who understands your plans and preferences.", bullets: ["Travel preparation guidance", "Hotel and transport assistance", "Dining and experience recommendations"], image: "/images/chengdu-skyline-mountains.jpg", alt: "Chengdu skyline and the mountains beyond" },
      { title: "During Your Stay", copy: "Stay connected to responsive, practical support on the ground.", bullets: ["WhatsApp and WeChat assistance", "Schedule adjustments", "Local recommendations and coordination"], image: "/images/chengdu-anshun-night-close.jpg", alt: "Anshun Bridge illuminated beside central Chengdu" },
      { title: "For Every Kind of Guest", copy: "Support adapted to the people traveling, not a fixed service script.", bullets: ["International families", "Older travelers", "Business and special-interest guests"], image: "/images/chengdu-panda-base-landscape.jpg", alt: "The landscaped grounds of Chengdu Research Base of Giant Panda Breeding" },
    ],
    ctaTitle: "Make China feel more familiar.",
    ctaCopy: "Share your travel plans and the kind of local support that would help most.",
    ctaLabel: "Plan Your Support",
  },
  processPage: {
    metaTitle: "How It Works | SUYU China Concierge",
    metaDescription: "Learn how SUYU plans and coordinates personalized China journeys and concierge support in four clear steps.",
    eyebrow: "How It Works",
    title: "Personal planning, without the complexity.",
    subtitle: "A clear four-step process keeps every decision focused on your needs.",
    imageAlt: "A clear arrival point at Chengdu Tianfu International Airport",
    intro: "You will have one clear point of contact, transparent communication, and a plan built around your actual priorities.",
    steps: [
      { title: "Consultation", copy: "Tell us your goals, dates, preferences, and concerns. We listen before making recommendations." },
      { title: "Personalized Planning", copy: "We shape the right mix of journeys, health support, and concierge services for you." },
      { title: "Local Coordination", copy: "Our China-based team confirms trusted partners, logistics, and day-to-day details." },
      { title: "Enjoy China", copy: "Arrive with confidence and stay connected to responsive local support." },
    ],
    promiseTitle: "Flexible by design.",
    promiseCopy: "Plans can evolve. We communicate clearly, adapt when practical, and keep your comfort and priorities at the center.",
    cta: "Start Your Consultation",
  },
  faqPage: {
    metaTitle: "FAQ | SUYU China Concierge",
    metaDescription: "Answers about SUYU private China journeys, health concierge support, guides, drivers, payments, and planning.",
    eyebrow: "Frequently Asked Questions",
    title: "Useful answers for planning with SUYU.",
    subtitle: "The details that help international guests understand how our service works.",
    items: [
      { title: "Do you provide guides and drivers?", copy: "Yes. SUYU coordinates professional local drivers and English-speaking guides through our trusted network." },
      { title: "Will the same team support us throughout the trip?", copy: "We arrange consistent local support whenever possible, with one SUYU contact overseeing your journey." },
      { title: "Are you a travel agency?", copy: "SUYU provides private travel planning, concierge support, and local coordination services. Where regulated services are required, we work with qualified partners." },
      { title: "Can you support families and older travelers?", copy: "Yes. We adapt pacing, transportation, accommodation, dining, and activities to the needs of each traveler." },
      { title: "What does health concierge support include?", copy: "We can assist with appointment coordination, communication, translation, accommodation, transportation, and wellness planning. We do not provide medical advice or treatment." },
      { title: "How far in advance should we contact you?", copy: "Four to eight weeks is ideal for a private journey. Health-related or peak-season requests may benefit from more time, but we will always assess what is practical." },
      { title: "Can you help outside Chengdu?", copy: "Yes. We are based in Chengdu and coordinate private experiences and trusted local support across China." },
      { title: "Which languages do you support?", copy: "We provide clear English and Chinese communication, with additional language support coordinated when available." },
    ],
    ctaTitle: "Have a more specific question?",
    ctaCopy: "Tell us what you are planning and we will give you a direct, practical answer.",
    cta: "Ask SUYU",
  },
  aboutPage: {
    metaTitle: "About SUYU | China Health & Lifestyle Concierge",
    metaDescription: "Meet SUYU, a Chengdu-based private travel and lifestyle concierge helping international guests experience China with confidence.",
    eyebrow: "About SUYU",
    title: "A trusted local partner for your China experience.",
    subtitle: "Professional coordination, warm hospitality, and a deeper understanding of life in China.",
    whoTitle: "Who We Are",
    whoCopy: "SUYU is a Chengdu-based private travel and lifestyle concierge brand helping international guests experience China with confidence.",
    missionTitle: "Our Mission",
    missionCopy: "To connect international guests with authentic Chinese experiences through personalized service and trusted local support.",
    chengduEyebrow: "Our Home",
    chengduTitle: "Why Chengdu",
    chengduCopy: "Chengdu brings together the qualities we value most: deep culture, generous hospitality, excellent food, easy access to nature, growing healthcare resources, and a calm quality of life.",
    chengduItems: [
      { title: "Culture", copy: "Living traditions and a distinctly local rhythm." },
      { title: "Food", copy: "One of China's most expressive culinary cultures." },
      { title: "Nature", copy: "A gateway to mountains, forests, and Western Sichuan." },
      { title: "Healthcare", copy: "Strong regional hospitals and wellness resources." },
      { title: "Quality Lifestyle", copy: "A city that understands balance, comfort, and time." },
    ],
    valuesTitle: "How we work",
    values: [
      { title: "Personal", copy: "Every plan begins with the person, not a template." },
      { title: "Trusted", copy: "We choose local resources carefully and communicate clearly." },
      { title: "Present", copy: "Our team stays available before and during your time in China." },
    ],
    closing: "Your trusted gateway to China.",
  },
  contactForm: {
    eyebrow: "Private Enquiry",
    title: "Tell us what you are planning.",
    copy: "Share the essentials below. We will reply with a practical next step within two working days.",
    name: "Name",
    country: "Country / region",
    travelDate: "Preferred travel date",
    travelers: "Number of travelers",
    service: "Interested service",
    message: "What support would be most useful?",
    submit: "Send Enquiry",
    required: "Required",
    services: ["Private Travel", "Health Concierge", "Family Journey", "Wellness Experience"],
  },
};

const zh: SiteContent = {
  nav: {
    services: "服务",
    privateJourneys: "私人旅程",
    health: "健康礼宾",
    concierge: "旅行礼宾",
    experiences: "精选体验",
    process: "服务流程",
    faq: "常见问题",
    about: "关于序游",
    contact: "联系我们",
    cta: "规划旅程",
  },
  home: {
    hero: {
      eyebrow: "序游 SUYU | 中国健康与生活方式礼宾",
      title: "值得信赖的中国之旅入口",
      subtitle: "为国际宾客提供私人旅程、健康体验与个性化礼宾服务。",
      primary: "规划我的旅程",
      secondary: "探索我们的服务",
      imageAlt: "雪山映衬下的成都城市天际线",
    },
    intro: {
      eyebrow: "不止于观光",
      title: "体验旅行之外的中国",
      copy: "序游以在地经验、用心规划和专属支持，为你创造个性化的中国体验。",
    },
    services: {
      eyebrow: "我们的服务",
      title: "在中国，一支值得信赖的团队就够了。",
      items: [
        { title: "中国私人旅程", copy: "围绕你的兴趣、节奏和偏好设计专属旅行体验。", image: "/images/siguniang-mountain.jpg", alt: "四川四姑娘山雪峰", href: "/private-journeys" },
        { title: "中国健康礼宾", copy: "为在中国寻求医疗与康养体验的国际宾客提供个性化支持。", image: "/images/west-china-hospital.jpg", alt: "成都华西第二医院", href: "/health-concierge" },
        { title: "私人旅行礼宾", copy: "从抵达前到在华期间，持续提供专属协助。", image: "/images/chengdu-tianfu-airport.jpg", alt: "成都天府国际机场航站楼", href: "/concierge" },
      ],
    },
    why: {
      eyebrow: "为什么选择序游",
      title: "在地理解，专属照顾。",
      items: [
        { title: "中国本地团队", copy: "团队常驻成都，提供真实在地经验与落地支持。" },
        { title: "可信赖的本地网络", copy: "严选司机、向导、酒店服务方与健康服务资源。" },
        { title: "个性化服务", copy: "每一段旅程都围绕你的真实需求设计。" },
        { title: "持续支持", copy: "在整个中国体验期间提供专业沟通与协助。" },
      ],
    },
    process: {
      eyebrow: "服务流程",
      title: "从第一次沟通起，就清晰安心。",
      items: [
        { title: "需求沟通", copy: "告诉我们你的目标与期待。" },
        { title: "个性化规划", copy: "我们为你设计专属中国体验。" },
        { title: "本地协调", copy: "我们安排可信赖的服务与支持。" },
        { title: "安心体验中国", copy: "从容出发，安心旅行。" },
      ],
      cta: "了解完整流程",
    },
    experiences: {
      eyebrow: "精心设计的体验",
      title: "从真实的人与需求出发。",
      items: [
        { title: "成都亲子探索", copy: "以从容节奏连接熊猫、本地文化与亲子友好活动。", image: "/images/chengdu-panda-base.jpg", alt: "成都大熊猫繁育研究基地里的大熊猫" },
        { title: "四川山野假期", copy: "远离拥挤，在群山、摄影与真实在地文化中放松。", image: "/images/siguniang-scenic.jpg", alt: "四姑娘山景区的牦牛与山景" },
        { title: "健康与康养旅程", copy: "融合健康支持、舒缓休养与成都的平衡生活方式。", image: "/images/chengdu-teahouse-garden.jpg", alt: "成都安静的水畔茶馆花园" },
      ],
      cta: "探索精选体验",
    },
    trust: {
      eyebrow: "国际宾客支持",
      title: "专为国际宾客设计",
      copy: "从第一条消息到在华旅程的最后一天，我们让沟通、协调与本地支持始终简单清晰。",
      items: ["英语沟通", "中国本地团队", "个性化规划", "亲子友好服务"],
    },
    faq: {
      eyebrow: "常见问题",
      title: "出发之前，你可能想了解这些。",
      items: [
        { title: "你们提供向导和司机吗？", copy: "序游通过可信赖的本地网络，协调专业司机与英语向导。" },
        { title: "旅程中会由同一团队持续支持吗？", copy: "在条件允许时，我们会安排一致的本地支持，并由同一位序游联系人统筹。" },
        { title: "序游是旅行社吗？", copy: "序游提供私人旅行规划、礼宾支持与本地协调服务。" },
      ],
      cta: "查看全部问题",
    },
    final: {
      eyebrow: "从一次沟通开始",
      title: "告诉我们，怎样的支持能让中国之行更轻松。",
      copy: "分享你的日期、重点和疑问，成都团队将给出清晰的下一步建议。",
      cta: "开始规划",
    },
  },
  servicesPage: {
    metaTitle: "中国礼宾服务｜序游 SUYU",
    metaDescription: "了解序游为国际宾客提供的中国私人旅程、健康礼宾与私人旅行礼宾服务。",
    eyebrow: "序游服务",
    title: "让中国体验更从容的专属支持。",
    subtitle: "由一支可信赖的本地团队，统筹旅行、健康与日常协调。",
    image: "/images/chengdu-museum-modern.jpg",
    imageAlt: "成都博物馆现代建筑外观",
    introTitle: "选择你真正需要的支持。",
    introCopy: "每项服务都从一次沟通开始。我们可以统筹完整私人旅程，也可以只协助你在华期间的某个具体环节。",
    sections: [
      { title: "中国私人旅程", copy: "围绕兴趣、节奏、同行家人与服务偏好设计旅程。", bullets: ["个性化行程设计", "私人交通与向导", "酒店、餐饮与在地体验"], image: "/images/qingcheng-temple-detail.jpg", alt: "成都近郊青城山精致的传统建筑细节", href: "/private-journeys" },
      { title: "中国健康礼宾", copy: "为在中国了解医疗与康养服务的国际宾客协调实际事项。", bullets: ["预约协助", "沟通与翻译支持", "康养及恢复旅程协调"], image: "/images/west-china-hospital.jpg", alt: "成都华西第二医院", href: "/health-concierge" },
      { title: "私人旅行礼宾", copy: "从抵达前到在华期间，始终有一位响应及时的本地联系人。", bullets: ["行前规划", "实时本地协助", "餐饮、交通与日程支持"], image: "/images/chengdu-tianfu-airport.jpg", alt: "成都天府国际机场航站楼", href: "/concierge" },
    ],
    ctaTitle: "还不确定从哪里开始？",
    ctaCopy: "告诉我们你为何来到中国，我们会建议真正有用的支持方式。",
    ctaLabel: "与序游沟通",
  },
  healthPage: {
    metaTitle: "中国健康礼宾｜序游 SUYU",
    metaDescription: "为国际宾客提供中国医疗协调、康养体验与完整旅行支持。",
    eyebrow: "中国健康礼宾",
    title: "用心协调每一项健康支持。",
    subtitle: "为国际宾客提供个性化医疗与康养支持。",
    image: "/images/qingcheng-lake-temple.jpg",
    imageAlt: "成都近郊青城山静谧的湖畔传统建筑",
    introTitle: "让陌生的体系变得清晰。",
    introCopy: "序游协助国际宾客协调在中国医疗与康养相关的实际事项。我们专注沟通、出行与个人支持，不做医疗效果承诺。",
    sections: [
      { title: "医疗协调", copy: "协助整理就访所需的实际步骤。", bullets: ["预约协助", "医院沟通支持", "翻译协助"], image: "/images/west-china-hospital.jpg", alt: "成都华西第二医院" },
      { title: "康养体验", copy: "通过精心挑选的文化与生活方式体验，找回更好的平衡。", bullets: ["传统养生文化", "舒缓放松体验", "恢复型旅程"], image: "/images/chengdu-teahouse-garden.jpg", alt: "成都安静的水畔茶馆花园" },
      { title: "完整旅行支持", copy: "协调让健康主题在华停留更舒适的各项细节。", bullets: ["住宿协助", "私人交通", "本地礼宾支持"], image: "/images/chengdu-skyline-mountains.jpg", alt: "雪山映衬下的成都城市天际线" },
    ],
    note: "序游提供协调与礼宾支持。医疗建议、诊断与治疗仅由具备资质的专业医疗人员提供。",
    ctaTitle: "私密沟通你的需求。",
    ctaCopy: "告诉我们你正在寻找的支持，我们会回复谨慎、实际的下一步建议。",
    ctaLabel: "联系健康礼宾",
  },
  conciergePage: {
    metaTitle: "中国私人旅行礼宾｜序游 SUYU",
    metaDescription: "在抵达中国前与在华期间提供专属本地协助，包括交通、餐饮、日程与实时支持。",
    eyebrow: "私人旅行礼宾",
    title: "需要时，始终有一位可信赖的本地联系人。",
    subtitle: "从抵达前到在华期间，持续提供专属协助。",
    image: "/images/chengdu-tianfu-airport.jpg",
    imageAlt: "成都天府国际机场航站楼",
    introTitle: "少一些不确定，多一些享受中国的时间。",
    introCopy: "成都本地团队为你处理细节，在计划变化时及时响应，并在整个停留期间协助你做出安心的决定。",
    sections: [
      { title: "抵达之前", copy: "由了解你的计划与偏好的本地团队协助准备。", bullets: ["行前信息支持", "酒店与交通协助", "餐饮及体验建议"], image: "/images/chengdu-skyline-mountains.jpg", alt: "雪山映衬下的成都城市天际线" },
      { title: "在华期间", copy: "随时连接响应及时、切实可行的落地支持。", bullets: ["WhatsApp 与微信协助", "日程调整", "本地建议与协调"], image: "/images/chengdu-anshun-night-close.jpg", alt: "成都中心城区夜色中的安顺廊桥" },
      { title: "适合不同宾客", copy: "围绕同行者调整支持，而不是套用固定服务脚本。", bullets: ["国际家庭", "年长旅行者", "商务与兴趣主题宾客"], image: "/images/chengdu-panda-base-landscape.jpg", alt: "成都大熊猫繁育研究基地的园林景观" },
    ],
    ctaTitle: "让中国变得更熟悉。",
    ctaCopy: "分享你的旅行安排，以及最需要哪一类本地支持。",
    ctaLabel: "规划礼宾支持",
  },
  processPage: {
    metaTitle: "服务流程｜序游中国礼宾",
    metaDescription: "了解序游如何通过四个清晰步骤规划并协调个性化中国旅程与礼宾支持。",
    eyebrow: "服务流程",
    title: "个性化规划，不必复杂。",
    subtitle: "四个清晰步骤，让每个决定都围绕你的需求。",
    imageAlt: "成都天府国际机场作为清晰从容的抵达起点",
    intro: "你将拥有一位明确的联系人、透明的沟通，以及真正围绕优先需求建立的计划。",
    steps: [
      { title: "需求沟通", copy: "告诉我们你的目标、日期、偏好与顾虑。我们先倾听，再给建议。" },
      { title: "个性化规划", copy: "为你组合合适的旅行、健康支持与礼宾服务。" },
      { title: "本地协调", copy: "中国本地团队确认可信赖的合作方、交通与日常细节。" },
      { title: "安心体验中国", copy: "从容抵达，并在旅程中持续连接及时的本地支持。" },
    ],
    promiseTitle: "灵活，是设计的一部分。",
    promiseCopy: "计划可能变化。我们保持清晰沟通，在可行范围内及时调整，始终以你的舒适与重点为中心。",
    cta: "开始需求沟通",
  },
  faqPage: {
    metaTitle: "常见问题｜序游中国礼宾",
    metaDescription: "了解序游的中国私人旅程、健康礼宾、向导司机、规划与服务方式。",
    eyebrow: "常见问题",
    title: "与序游规划前，值得了解的答案。",
    subtitle: "帮助国际宾客清晰理解我们的服务如何运作。",
    items: [
      { title: "你们提供向导和司机吗？", copy: "提供。序游通过可信赖的本地网络协调专业司机与英语向导。" },
      { title: "旅程中会由同一团队持续支持吗？", copy: "在条件允许时，我们会安排一致的本地支持，并由一位序游联系人统筹旅程。" },
      { title: "序游是旅行社吗？", copy: "序游提供私人旅行规划、礼宾支持与本地协调服务。涉及资质要求的服务时，我们与具备相应资质的合作方协作。" },
      { title: "可以支持家庭和年长旅行者吗？", copy: "可以。我们会根据每位旅行者的需要调整节奏、交通、住宿、餐饮与活动。" },
      { title: "健康礼宾包含什么？", copy: "我们可协助预约协调、沟通、翻译、住宿、交通与康养规划，但不提供医疗建议或治疗。" },
      { title: "应该提前多久联系？", copy: "私人旅程建议提前四至八周。健康相关或旺季需求最好预留更多时间，我们也会评估临近请求的可行性。" },
      { title: "成都以外也可以提供支持吗？", copy: "可以。我们立足成都，并在中国多地协调私人体验与可信赖的本地支持。" },
      { title: "可以使用哪些语言沟通？", copy: "我们提供清晰的中英文沟通，并可在条件允许时协调其他语言支持。" },
    ],
    ctaTitle: "还有更具体的问题？",
    ctaCopy: "告诉我们你正在规划什么，我们会给出直接、实际的回答。",
    cta: "向序游咨询",
  },
  aboutPage: {
    metaTitle: "关于序游｜中国健康与生活方式礼宾",
    metaDescription: "认识序游，一家立足成都、帮助国际宾客安心体验中国的私人旅行与生活方式礼宾品牌。",
    eyebrow: "关于序游",
    title: "你在中国值得信赖的本地伙伴。",
    subtitle: "专业协调、温暖待客，以及对中国生活更深入的理解。",
    whoTitle: "我们是谁",
    whoCopy: "序游是一家立足成都的私人旅行与生活方式礼宾品牌，帮助国际宾客更安心地体验中国。",
    missionTitle: "我们的使命",
    missionCopy: "通过个性化服务与可信赖的本地支持，连接国际宾客与真实的中国体验。",
    chengduEyebrow: "我们的家",
    chengduTitle: "为什么是成都",
    chengduCopy: "成都汇集了我们最看重的品质：深厚文化、热情待客、出色美食、便捷自然资源、持续发展的医疗资源与松弛有度的生活品质。",
    chengduItems: [
      { title: "文化", copy: "鲜活传统与独特的本地节奏。" },
      { title: "美食", copy: "中国最富表现力的饮食文化之一。" },
      { title: "自然", copy: "通往川西群山与森林的门户。" },
      { title: "医疗资源", copy: "坚实的区域医疗与康养资源。" },
      { title: "品质生活", copy: "一座懂得平衡、舒适与时间的城市。" },
    ],
    valuesTitle: "我们的工作方式",
    values: [
      { title: "个性化", copy: "每个计划都从人出发，而不是从模板开始。" },
      { title: "可信赖", copy: "谨慎选择本地资源，始终保持清晰沟通。" },
      { title: "持续在场", copy: "从抵达前到在华期间，团队始终保持响应。" },
    ],
    closing: "值得信赖的中国之旅入口。",
  },
  contactForm: {
    eyebrow: "专属咨询",
    title: "告诉我们你正在规划什么。",
    copy: "填写下方基本信息，我们通常会在两个工作日内回复清晰、实际的下一步建议。",
    name: "姓名",
    country: "国家或地区",
    travelDate: "意向出行日期",
    travelers: "出行人数",
    service: "感兴趣的服务",
    message: "哪一类支持对你最有帮助？",
    submit: "发送咨询",
    required: "必填",
    services: ["私人旅行", "健康礼宾", "亲子旅程", "康养体验"],
  },
};

export function getSiteContent(locale: Locale): SiteContent {
  return locale === "zh" ? zh : en;
}
