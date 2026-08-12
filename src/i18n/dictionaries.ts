type JourneyStep = { label: string; title: string; copy: string };

export type Experience = {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  route: string;
  summary: string;
  alt: string;
  intro: string;
  whyThisJourney: string;
  highlights: string[];
  perfectFor: string[];
  journey: JourneyStep[];
  note?: string;
};

type ValueItem = { title: string; copy: string };
type ServiceItem = { title: string; copy: string };
type ImageCopyItem = { title: string; copy: string; image: string; alt: string };
type ConciergeItem = ImageCopyItem & { bullets: string[] };
type SignatureJourney = { title: string; subtitle: string; copy: string; duration: string; image: string; alt: string };
type ProcessStep = { title: string; copy: string };
type PrivateTravelPage = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  title: string;
  heroSubtitle: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  heroImage: string;
  heroAlt: string;
  locationLabel: string;
  heroSignature: string;
  scrollLabel: string;
  introEyebrow: string;
  introTitle: string;
  introCopy: string[];
  features: ImageCopyItem[];
  conciergeEyebrow: string;
  conciergeTitle: string;
  conciergeCopy: string[];
  conciergeNote: string;
  services: ConciergeItem[];
  journeysEyebrow: string;
  journeysTitle: string;
  journeysSubtitle: string;
  journeyCardLabel: string;
  journeys: SignatureJourney[];
  processEyebrow: string;
  processTitle: string;
  processSubtitle: string;
  stepLabel: string;
  processSteps: ProcessStep[];
  whyEyebrow: string;
  whyTitle: string;
  whySubtitle: string;
  whyItems: ImageCopyItem[];
  finalEyebrow: string;
  finalTitle: string;
  finalCopy: string;
  finalCta: string;
  finalImage: string;
  finalAlt: string;
};

export type Dictionary = {
  brand: { name: string; slogan: string; location: string };
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  nav: { experiences: string; privateTravel: string; partners: string; about: string; contact: string; cta: string; openMenu: string; closeMenu: string };
  language: { label: string };
  common: { learnMore: string; viewAll: string; backToExperiences: string; enquire: string; highlights: string; perfectFor: string; whyThisJourney: string; journeyAtGlance: string };
  hero: { eyebrow: string; headline: string; subtitle: string; ctaPrimary: string; ctaSecondary: string; imageAlt: string };
  whySuyu: { eyebrow: string; title: string; subtitle: string; items: ValueItem[] };
  experiences: { eyebrow: string; title: string; subtitle: string; items: Experience[] };
  partnerHome: { eyebrow: string; title: string; copy: string; offerTitle: string; offers: string[]; cta: string };
  chengdu: { eyebrow: string; title: string; subtitle: string; items: ValueItem[] };
  aboutHome: { eyebrow: string; title: string; paragraphs: string[]; cta: string };
  agencies: { eyebrow: string; title: string; items: ValueItem[] };
  contactHome: { eyebrow: string; title: string; subtitle: string; website: string; general: string; partnerships: string; location: string; whatsapp: string; whatsappMessage: string; cta: string; imageAlt: string };
  footer: { tagline: string; explore: string; connect: string; copyright: string };
  experiencesPage: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; subtitle: string; noteTitle: string; noteCopy: string; noteCta: string };
  experienceDetail: { eyebrow: string; overview: string; route: string; journeyIntro: string; tailoredTitle: string; tailoredCopy: string };
  partnersPage: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; subtitle: string; cta: string; introTitle: string; introCopy: string; servicesEyebrow: string; servicesTitle: string; services: ServiceItem[]; collaborationEyebrow: string; collaborationTitle: string; collaboration: ValueItem[]; closingTitle: string; closingCopy: string };
  aboutPage: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; subtitle: string; storyEyebrow: string; storyTitle: string; storyParagraphs: string[]; meaningTitle: string; meaningItems: ValueItem[]; approachEyebrow: string; approachTitle: string; approachItems: ValueItem[]; closing: string };
  contactPage: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; subtitle: string; travelerTitle: string; travelerCopy: string; partnerTitle: string; partnerCopy: string; locationTitle: string; responseNote: string };
  privateTravelPage: PrivateTravelPage;
};

const en: Dictionary = {
  brand: { name: "SUYU", slogan: "More Than a Journey.", location: "Chengdu · China" },
  meta: {
    title: "SUYU | China Health & Lifestyle Concierge",
    description: "SUYU creates private China journeys, health experiences, and personalized concierge services for international guests.",
    ogTitle: "SUYU | China Health & Lifestyle Concierge",
    ogDescription: "Private journeys, health experiences, and trusted local concierge support in China.",
  },
  nav: { experiences: "Experiences", privateTravel: "Private Travel", partners: "For Partners", about: "About", contact: "Contact", cta: "Start Planning", openMenu: "Open menu", closeMenu: "Close menu" },
  language: { label: "Language" },
  common: { learnMore: "View experience", viewAll: "Explore all experiences", backToExperiences: "Back to experiences", enquire: "Enquire about this journey", highlights: "Experience highlights", perfectFor: "Perfect For", whyThisJourney: "Why This Journey?", journeyAtGlance: "Journey at a Glance" },
  hero: {
    eyebrow: "Premium China Experiences · Chengdu",
    headline: "Discover China Beyond Travel",
    subtitle: "Based in Chengdu, SUYU creates authentic and personalized journeys across China for global travelers and travel partners.",
    ctaPrimary: "Explore Experiences", ctaSecondary: "Partner With Us", imageAlt: "Chengdu skyline and landscape in warm evening light",
  },
  whySuyu: {
    eyebrow: "Why SUYU", title: "Local insight. Thoughtful journeys.",
    subtitle: "We combine on-the-ground knowledge with personal service to make China feel more accessible, meaningful and memorable.",
    items: [
      { title: "Local Expertise", copy: "Based in Chengdu with deep local knowledge and trusted connections." },
      { title: "Personalized Experiences", copy: "Every journey is shaped around individual interests, pace and purpose." },
      { title: "Trusted Partner", copy: "Reliable support for independent travelers and overseas travel agencies." },
      { title: "Wellness & Culture", copy: "Connecting modern China with authentic cultural and wellbeing experiences." },
    ],
  },
  experiences: {
    eyebrow: "Our Experiences", title: "Four ways to experience China more deeply.",
    subtitle: "Start with one of our signature journeys. Every route can be adapted for private travelers, families or partner groups.",
    items: [
      {
        slug: "chengdu-essence", title: "Chengdu Essence", subtitle: "The city that knows how to live.", duration: "6 Days", category: "Culture · Lifestyle", route: "Chengdu · Dujiangyan · Qingcheng Mountain",
        summary: "A first encounter with Chengdu through pandas, Sichuan flavors, ancient ingenuity and the art of slow living.", alt: "Traditional Chengdu teahouse atmosphere",
        intro: "Created for first-time visitors to Chengdu, this journey balances the city's essential sights with the unhurried rituals that define local life - tea, food, conversation and time to simply observe.",
        whyThisJourney: "Because Chengdu is more than a stop on a China itinerary. It is tea shared in a quiet courtyard, the first sight of a giant panda, mountain air at Qingcheng and a city that invites you to slow down.",
        highlights: ["Giant pandas in their Chengdu home", "Sichuan cuisine and a hands-on cooking experience", "Dujiangyan's ancient water wisdom", "Qingcheng Mountain and Chengdu's slow-living rhythm"],
        perfectFor: ["First-time visitors to Chengdu", "Food and culture lovers", "Couples and friends", "Travelers who prefer an unhurried pace"],
        journey: [
          { label: "Day 1", title: "Arrive in Chengdu", copy: "A smooth arrival, time to settle in and a welcoming introduction to Sichuan flavors." },
          { label: "Day 2", title: "Pandas & Local Chengdu", copy: "Meet Chengdu's most famous residents, then move into teahouses, historic lanes and everyday city life." },
          { label: "Day 3", title: "The Taste of Sichuan", copy: "Explore the city's food culture through local discovery and a hands-on cooking experience." },
          { label: "Day 4", title: "Dujiangyan & Qingcheng", copy: "Discover ancient engineering, Taoist landscapes and the calm of the mountains." },
          { label: "Day 5", title: "The Art of Slow Living", copy: "A softer day shaped around neighborhoods, tea, independent makers and personal interests." },
          { label: "Day 6", title: "Departure", copy: "A relaxed final morning and supported onward transfer." },
        ],
      },
      {
        slug: "panda-nature-retreat", title: "Panda Retreat", subtitle: "Where pandas meet the mountains.", duration: "7 Days", category: "Nature · Family · Wellness", route: "Chengdu · Qingcheng Mountain · Tea Country",
        summary: "A restorative Western China escape combining giant pandas, mountain air, tea traditions and a gentler rhythm of travel.", alt: "Giant panda resting in Chengdu",
        intro: "Slow down in Western China, where giant pandas, mountain air and tea traditions create a different rhythm of travel. Designed with families, couples and wellness-minded travelers in mind, every day leaves room to breathe.",
        whyThisJourney: "Because the most memorable family journeys are not rushed. This retreat brings together Chengdu's pandas, Qingcheng's mountain calm, tea-country traditions and restorative time that feels meaningful for every generation.",
        highlights: ["A thoughtful giant panda experience", "Qingcheng Mountain and Taoist calm", "Tea fields, tasting and countryside traditions", "Restorative pacing and wellness moments"],
        perfectFor: ["Malaysian families", "Couples", "Wellness travelers", "Nature lovers"],
        journey: [
          { label: "Days 1-2", title: "Chengdu & Pandas", copy: "Ease into the journey with Chengdu life and an intentional encounter with the giant panda." },
          { label: "Days 3-4", title: "Mountain Escape", copy: "Move toward Qingcheng Mountain for forest paths, Taoist atmosphere and slower days in fresh air." },
          { label: "Day 5", title: "Tea Country", copy: "Discover the landscape, craft and hospitality behind one of China's most enduring traditions." },
          { label: "Day 6", title: "Rest & Reconnect", copy: "A restorative day combining gentle wellness, local food and time together without a checklist." },
          { label: "Day 7", title: "Departure", copy: "A calm final morning and supported transfer for the journey onward." },
        ],
      },
      {
        slug: "china-heritage-journey", title: "Three Faces of China", subtitle: "From ancient empires to modern skylines.", duration: "10 Days", category: "Culture · Heritage · Modern China", route: "Chengdu → Xi'an → Shanghai",
        summary: "One essential journey through Chengdu's lifestyle, Xi'an's heritage and Shanghai's future.", alt: "A journey connecting the landscapes, heritage and skylines of China",
        intro: "Designed for first-time visitors to China, this three-city journey reveals a country in layers: the lived-in warmth of Chengdu, the imperial depth of Xi'an and the forward energy of Shanghai.",
        whyThisJourney: "Experience the three faces of China: Chengdu's lifestyle, Xi'an's heritage and Shanghai's future. Together they create a clearer, richer first understanding of the country than landmarks alone ever could.",
        highlights: ["Chengdu - local life, pandas and Sichuan flavor", "Xi'an - ancient empires and living heritage", "Shanghai - contemporary culture and future-facing design", "A seamless story across three distinct Chinese cities"],
        perfectFor: ["First-time visitors to China", "Families", "Premium travelers", "Cultural explorers"],
        journey: [
          { label: "Days 1-3", title: "Chengdu · Lifestyle", copy: "Begin with pandas, teahouses, Sichuan cuisine and the relaxed confidence of everyday Chengdu." },
          { label: "Days 4-6", title: "Xi'an · Heritage", copy: "Enter the world of ancient capitals, imperial stories and traditions that remain alive today." },
          { label: "Days 7-10", title: "Shanghai · Future", copy: "Complete the journey among historic neighborhoods, contemporary creativity and an unmistakable modern skyline." },
        ],
      },
      {
        slug: "wellness-health-experience", title: "Wellness & Health Experience", subtitle: "A considered journey toward better balance.", duration: "5 Days", category: "Wellness · Health", route: "Chengdu · Professional Care · Restorative Retreat",
        summary: "A discreet, well-supported Chengdu experience connecting premium health services, traditional wisdom and restorative living.", alt: "West China Second University Hospital in Chengdu",
        intro: "Positioned as a wellness journey rather than medical tourism, this experience brings together coordinated health screening, traditional Chinese wellbeing practices, professional consultation and time to recover at a gentler pace.",
        whyThisJourney: "Because wellbeing is not one appointment. It is understanding your health, making space to recover and returning home with a more sustainable rhythm - supported by Chengdu's professional services and deeply rooted wellness culture.",
        highlights: ["Premium health screening coordination", "Traditional Chinese medicine experience", "Wellness consultation and practical guidance", "Recovery retreat and Chengdu lifestyle"],
        perfectFor: ["Wellness-focused travelers", "Executives and busy professionals", "Couples seeking a restorative reset", "Lifestyle and wellness partner groups"],
        journey: [
          { label: "Day 1", title: "Arrival & Wellness Consultation", copy: "Settle in, clarify personal goals and confirm the flow of the experience with local support." },
          { label: "Day 2", title: "Premium Health Screening", copy: "A professionally coordinated screening experience with qualified providers and bilingual assistance where required." },
          { label: "Day 3", title: "Traditional Wisdom", copy: "Explore traditional Chinese medicine as a wellbeing practice, alongside nutrition and lifestyle guidance." },
          { label: "Day 4", title: "Recovery Retreat", copy: "Slow down with restorative surroundings, nourishing cuisine and time designed for genuine rest." },
          { label: "Day 5", title: "Chengdu Lifestyle & Departure", copy: "Integrate the experience through Chengdu's gentler rhythms before a supported departure." },
        ],
        note: "All health-related services are arranged through appropriately qualified providers and are subject to individual consultation and availability. This journey is not presented as diagnosis or treatment.",
      },
    ],
  },
  partnerHome: {
    eyebrow: "For Travel Partners", title: "Partner with SUYU",
    copy: "We work with travel agencies, tour operators and lifestyle brands to create exceptional China experiences for their clients.",
    offerTitle: "What We Offer", offers: ["Customized itineraries", "Local ground services", "Hotel arrangements", "Private transportation", "English-speaking support", "Wellness & healthcare experiences"], cta: "Become a Partner",
  },
  chengdu: {
    eyebrow: "Why Chengdu", title: "A softer landing into China.",
    subtitle: "Relaxed, characterful and deeply connected to its surroundings, Chengdu is an ideal place to begin a more personal China journey.",
    items: [
      { title: "Panda Capital", copy: "Home of the giant panda and world-leading conservation experiences." },
      { title: "Culinary Destination", copy: "A UNESCO City of Gastronomy with one of China's most distinctive food cultures." },
      { title: "Ancient Wisdom", copy: "Discover Dujiangyan, Qingcheng Mountain and living traditions shaped over centuries." },
      { title: "Gateway to Western China", copy: "The perfect starting point for Sichuan and deeper journeys across western China." },
    ],
  },
  aboutHome: { eyebrow: "About SUYU", title: "Travel that goes beyond sightseeing.", paragraphs: ["SUYU was founded to help global travelers discover a deeper and more authentic side of China.", "From culture and nature to wellness and lifestyle, we create meaningful journeys with local care at every step."], cta: "Our Story" },
  agencies: {
    eyebrow: "Built for Collaboration", title: "Why travel agencies choose SUYU",
    items: [
      { title: "Reliable Local Partner", copy: "Responsive, accountable support from our Chengdu-based team." },
      { title: "Flexible Collaboration", copy: "White-label, co-branded and custom delivery models." },
      { title: "Customized Experiences", copy: "Programs built around your audience, positioning and budget." },
      { title: "Fast Response", copy: "Clear communication and practical answers when timing matters." },
      { title: "English Communication", copy: "Smooth coordination before, during and after every journey." },
    ],
  },
  contactHome: { eyebrow: "Contact", title: "Start a conversation.", subtitle: "Planning a China journey or looking for a trusted local partner? Tell us what you have in mind.", website: "suyu.world", general: "hello@suyu.world", partnerships: "partnership@suyu.world", location: "Chengdu, China", whatsapp: "+86 152 2309 1428", whatsappMessage: "Hello SUYU, I would like to learn more about your China experiences.", cta: "Send an Email", imageAlt: "Chengdu's Jinjiang riverside at night" },
  footer: { tagline: "Authentic China experiences, designed in Chengdu.", explore: "Explore", connect: "Connect", copyright: "SUYU. All rights reserved." },
  experiencesPage: { metaTitle: "China Experiences | SUYU", metaDescription: "Explore SUYU's private culture, nature, heritage and wellness journeys across Chengdu and China.", eyebrow: "Signature Journeys", title: "China, experienced with intention.", subtitle: "Our signature routes are starting points—not fixed packages. We tailor the pace, stays and encounters to each traveler or partner brief.", noteTitle: "Looking for something different?", noteCopy: "Tell us your interests, dates and travel style. We can design a private China journey around you.", noteCta: "Create a custom journey" },
  experienceDetail: { eyebrow: "Signature Experience", overview: "The Experience", route: "Journey Route", journeyIntro: "A considered flow with room to slow down, connect and make the experience your own.", tailoredTitle: "Designed around you", tailoredCopy: "This is an experience concept rather than a fixed group itinerary. Dates, hotels, pacing, activities and destinations can be tailored for private travelers and partner groups." },
  partnersPage: {
    metaTitle: "For Travel Partners | SUYU", metaDescription: "Partner with SUYU for customized China itineraries, local ground services and English-speaking support.",
    eyebrow: "For Travel Partners", title: "Your trusted local partner in China.", subtitle: "We help travel agencies, tour operators and lifestyle brands deliver distinctive, well-supported China experiences for their clients.", cta: "Discuss a Partnership",
    introTitle: "Local delivery, shaped around your brand.", introCopy: "From an initial concept to on-the-ground coordination, SUYU works as an extension of your team. We combine regional knowledge, careful supplier selection and responsive English communication.",
    servicesEyebrow: "Service Scope", servicesTitle: "What we can arrange",
    services: [
      { title: "Customized Itineraries", copy: "Original routes designed around audience, interests, timing and budget." },
      { title: "Local Ground Services", copy: "End-to-end destination coordination and dependable in-journey support." },
      { title: "Hotels & Stays", copy: "Well-matched accommodation from character hotels to premium retreats." },
      { title: "Private Transportation", copy: "Comfortable vehicles, airport assistance and intercity logistics." },
      { title: "English-Speaking Support", copy: "Clear coordination with guides, hosts, travelers and your operations team." },
      { title: "Wellness & Healthcare", copy: "Specialist wellbeing concepts supported by appropriate local professionals." },
    ],
    collaborationEyebrow: "How We Work", collaborationTitle: "Flexible by design",
    collaboration: [
      { title: "Share Your Brief", copy: "Tell us about your clients, commercial needs and the experience you want to create." },
      { title: "Build Together", copy: "We shape the route, service level and proposal with transparent communication." },
      { title: "Deliver Locally", copy: "Our team coordinates the details in China and supports your travelers throughout." },
    ],
    closingTitle: "Let’s create a better way to experience China.", closingCopy: "Send us your agency profile, destination brief or initial idea. We will reply with the next practical step.",
  },
  aboutPage: {
    metaTitle: "About SUYU | Chengdu, China", metaDescription: "Meet SUYU, a Chengdu-based China experience and concierge company helping global travelers go beyond sightseeing.",
    eyebrow: "About SUYU", title: "A more human way to discover China.", subtitle: "We create journeys with local depth, thoughtful pacing and genuine care—beginning in Chengdu and reaching across China.",
    storyEyebrow: "Our Purpose", storyTitle: "More than a journey.", storyParagraphs: ["SUYU was founded to help global travelers discover a deeper and more authentic side of China.", "We believe the most memorable journeys are not defined by how many sights you see, but by the people, places and perspectives that stay with you.", "From culture and nature to wellness and contemporary lifestyle, we bring together meaningful experiences and dependable local support."],
    meaningTitle: "The name SUYU", meaningItems: [{ title: "序 · SU", copy: "The prologue—the beginning of a story still waiting to unfold." }, { title: "游 · YU", copy: "To travel, explore and encounter the world with curiosity." }],
    approachEyebrow: "Our Approach", approachTitle: "What guides every journey", approachItems: [{ title: "Authenticity", copy: "Real places, thoughtful hosts and experiences grounded in local life." }, { title: "Personalization", copy: "Every journey shaped around the traveler rather than a standard template." }, { title: "Care", copy: "Responsive service and attention to the details that create ease and trust." }],
    closing: "Begin in Chengdu. Discover a deeper China.",
  },
  contactPage: { metaTitle: "Contact SUYU | Plan a China Journey", metaDescription: "Contact SUYU in Chengdu for private China journeys, concierge services and travel trade partnerships.", eyebrow: "Contact SUYU", title: "Where will your China story begin?", subtitle: "Whether you are planning a private journey or developing a new product for your clients, we would be glad to hear from you.", travelerTitle: "For Travelers", travelerCopy: "Share your preferred dates, group size, interests and the kind of pace you enjoy.", partnerTitle: "For Travel Partners", partnerCopy: "Send your company profile, target audience, travel window and initial destination brief.", locationTitle: "Our Base", responseNote: "We aim to respond to new enquiries within two working days." },
  privateTravelPage: {
    metaTitle: "Private Bespoke China Travel | SUYU Travel Concierge",
    metaDescription: "SUYU creates private bespoke China journeys with dedicated travel concierge service. Discover authentic experiences, luxury travel, and personalized itineraries across China.",
    keywords: ["private China travel", "luxury China tour", "China travel concierge", "bespoke China itinerary", "private Chengdu tour", "Sichuan luxury travel"],
    eyebrow: "Private Bespoke China Travel",
    title: "Your Private Journey Through China",
    heroSubtitle: "Discover China beyond the ordinary.",
    heroDescription: "SUYU creates personalized private journeys designed around your interests, pace, and preferences — with dedicated travel concierge support from planning to completion.",
    primaryCta: "Plan Your Private Journey",
    secondaryCta: "Explore Signature Experiences",
    heroImage: "/images/siguniang-mountain.jpg",
    heroAlt: "A private journey through the snow-capped mountains of Sichuan",
    locationLabel: "Chengdu · China",
    heroSignature: "Private journeys, thoughtfully made",
    scrollLabel: "Scroll to explore",
    introEyebrow: "The SUYU Way",
    introTitle: "More Than a Trip. A Journey Crafted Around You.",
    introCopy: [
      "Every traveler has a unique story.",
      "At SUYU, we believe the best journeys are not simply planned — they are thoughtfully created.",
      "We design private China experiences that connect you with authentic culture, breathtaking landscapes, local traditions, and meaningful moments.",
    ],
    features: [
      { title: "Personalized by Design", copy: "Every itinerary is created around your interests, travel style, schedule, and expectations.", image: "/images/chengdu-skyline-mountains.jpg", alt: "Chengdu skyline and mountains, the starting point for a tailored journey" },
      { title: "Authentic Local Experiences", copy: "Discover China through hidden places, local culture, cuisine, and experiences beyond typical tourist routes.", image: "/images/chengdu-peoples-park-teahouse.jpg", alt: "An everyday teahouse experience in Chengdu People's Park" },
      { title: "Effortless Travel Experience", copy: "From transportation and accommodation to local arrangements, we take care of every detail.", image: "/images/chengdu-anshun-riverside.jpg", alt: "Anshun Bridge and a refined riverside setting in Chengdu" },
    ],
    conciergeEyebrow: "Private Travel Concierge Service",
    conciergeTitle: "Your Dedicated Travel Partner in China",
    conciergeCopy: [
      "From the first conversation to the final farewell, your SUYU travel concierge provides personalized assistance, local expertise, and seamless coordination throughout your journey.",
      "We are your connection to China — helping you travel with confidence, comfort, and ease.",
    ],
    conciergeNote: "One point of contact, from arrival to farewell",
    services: [
      {
        title: "Before Your Journey",
        copy: "We help you prepare every detail before arrival.",
        bullets: ["Customized itinerary planning", "Destination recommendations", "Hotel selection assistance", "Restaurant recommendations", "Transportation arrangements", "Travel preparation guidance"],
        image: "/images/chengdu-tianfu-airport.jpg",
        alt: "A smooth arrival through Chengdu Tianfu International Airport",
      },
      {
        title: "During Your Journey",
        copy: "Your dedicated contact provides continuous support.",
        bullets: ["WhatsApp / WeChat assistance", "Schedule adjustments", "Local recommendations", "Restaurant suggestions", "Unexpected situation support", "Real-time coordination"],
        image: "/images/chengdu-anshun-night-wide.jpg",
        alt: "Anshun Bridge illuminated above the Jinjiang River in Chengdu",
      },
      {
        title: "Beyond the Guidebook",
        copy: "Experience China through carefully selected local connections.",
        bullets: ["Hidden restaurants", "Local cultural experiences", "Traditional craftsmanship", "Photography locations", "Authentic community experiences"],
        image: "/images/qingcheng-bamboo-gate.jpg",
        alt: "A bamboo-lined mountain gate at Qingcheng Mountain near Chengdu",
      },
      {
        title: "Designed Around Your Needs",
        copy: "We carefully consider every traveler's needs.",
        bullets: ["Family-friendly arrangements", "Child-friendly activities", "Flexible schedules", "Elderly traveler support", "Dietary preferences", "Special occasions"],
        image: "/images/chengdu-panda-base-landscape.jpg",
        alt: "The landscaped grounds of Chengdu Research Base of Giant Panda Breeding",
      },
    ],
    journeysEyebrow: "Signature Private Journeys",
    journeysTitle: "A starting point for something entirely yours.",
    journeysSubtitle: "Begin with one of our signature ideas, then shape every day, stay, and experience around the people traveling.",
    journeyCardLabel: "Signature journey",
    journeys: [
      { title: "Chengdu Essence", subtitle: "Pandas, Culture & Culinary Discovery", copy: "Experience Chengdu through its iconic pandas, traditional tea culture, Sichuan cuisine, and relaxed local lifestyle.", duration: "3–5 Days", image: "/images/chengdu-panda-base.jpg", alt: "A giant panda at Chengdu Research Base" },
      { title: "Sichuan Hidden Mountains", subtitle: "A Journey Into Nature and Culture", copy: "Explore snow mountains, Tibetan culture, and breathtaking landscapes away from ordinary routes.", duration: "6–8 Days", image: "/images/siguniang-scenic.jpg", alt: "A yak and mountain landscape in the Mount Siguniang Scenic Area" },
      { title: "China Family Discovery", subtitle: "Comfortable Private Adventures for Families", copy: "A thoughtfully designed journey balancing exploration, comfort, and unforgettable family memories.", duration: "Flexible Duration", image: "/images/dujiangyan-suspension-bridge.jpg", alt: "A suspension bridge and traditional architecture in Dujiangyan near Chengdu" },
      { title: "Wellness & Medical Journey", subtitle: "Health, Recovery and Wellbeing in China", copy: "Combining professional healthcare resources with comfortable travel experiences.", duration: "Tailored Duration", image: "/images/west-china-hospital.jpg", alt: "West China Second University Hospital in Chengdu" },
    ],
    processEyebrow: "How It Works",
    processTitle: "Simple planning. Thoughtful detail.",
    processSubtitle: "A clear, personal process keeps every decision focused on what matters to you.",
    stepLabel: "Step",
    processSteps: [
      { title: "Share Your Vision", copy: "Tell us your interests, travel dates, and expectations." },
      { title: "Personal Consultation", copy: "We discuss your preferences and create your travel concept." },
      { title: "Receive Your Proposal", copy: "Get a personalized itinerary and quotation." },
      { title: "Enjoy Your Journey", copy: "Relax while SUYU manages every detail." },
    ],
    whyEyebrow: "Why Choose SUYU",
    whyTitle: "Local understanding, delivered with international care.",
    whySubtitle: "We combine deep roots in China with attentive communication, trusted partners, and a genuinely personal approach.",
    whyItems: [
      { title: "Local Expertise", copy: "Based in Chengdu, we understand China beyond the guidebooks.", image: "/images/dujiangyan-garden.jpg", alt: "A traditional garden and pavilion in Dujiangyan near Chengdu" },
      { title: "Dedicated Attention", copy: "Every journey receives personalized planning and care.", image: "/images/qingcheng-lake-temple.jpg", alt: "A tranquil lakeside temple at Qingcheng Mountain" },
      { title: "Trusted Local Network", copy: "We work with carefully selected local partners to ensure quality and reliability.", image: "/images/chengdu-museum-modern.jpg", alt: "The contemporary exterior of Chengdu Museum" },
      { title: "International Communication", copy: "Clear English communication and support throughout your journey.", image: "/images/chengdu-fog-skyline.jpg", alt: "Chengdu's contemporary skyline viewed through atmospheric morning mist" },
    ],
    finalEyebrow: "Your China Story Begins Here",
    finalTitle: "Begin Your Private China Journey",
    finalCopy: "Tell us your travel dreams, and we will create a journey designed exclusively for you.",
    finalCta: "Request Your Custom Proposal",
    finalImage: "/images/chengdu-anshun-blue-hour.jpg",
    finalAlt: "Anshun Bridge glowing over the Jinjiang River at blue hour",
  },
};

const zh: Dictionary = {
  brand: { name: "序游 SUYU", slogan: "旅程之外，更见中国。", location: "中国 · 成都" },
  meta: { title: "序游 SUYU｜中国健康与生活方式礼宾", description: "序游为国际宾客打造中国私人旅程、健康体验与个性化礼宾服务。", ogTitle: "序游 SUYU｜中国健康与生活方式礼宾", ogDescription: "从成都出发，连接私人旅程、健康体验与可信赖的中国本地支持。" },
  nav: { experiences: "旅行体验", privateTravel: "私人旅行", partners: "合作伙伴", about: "关于我们", contact: "联系我们", cta: "开始规划", openMenu: "打开菜单", closeMenu: "关闭菜单" },
  language: { label: "语言" },
  common: { learnMore: "查看体验", viewAll: "浏览全部体验", backToExperiences: "返回旅行体验", enquire: "咨询这条旅程", highlights: "体验亮点", perfectFor: "适合人群", whyThisJourney: "为什么选择这段旅程？", journeyAtGlance: "行程一览" },
  hero: { eyebrow: "高品质中国旅行体验 · 成都", headline: "发现旅行之外的中国", subtitle: "序游立足成都，为全球旅行者与海外旅行合作伙伴打造真实、个性化的中国旅程。", ctaPrimary: "探索旅行体验", ctaSecondary: "与我们合作", imageAlt: "暖色夕阳下的成都城市与自然景观" },
  whySuyu: {
    eyebrow: "为什么选择序游", title: "在地洞察，用心设计。", subtitle: "我们以扎实的本地资源和细致的服务，让中国之旅更轻松、更深入，也更值得回味。",
    items: [
      { title: "深度在地经验", copy: "团队常驻成都，拥有深入的本地认知与可信赖的合作网络。" },
      { title: "个性化旅行体验", copy: "每一段旅程都围绕客人的兴趣、节奏与旅行目的量身设计。" },
      { title: "值得信赖的伙伴", copy: "为个人旅行者与海外旅行机构提供可靠、透明的本地支持。" },
      { title: "康养与文化", copy: "连接当代中国与真实的文化、生活方式及身心健康体验。" },
    ],
  },
  experiences: {
    eyebrow: "我们的旅行体验", title: "四种方式，走进更深的中国。", subtitle: "从我们的代表性旅程开始。每条路线都可为私人旅行、家庭或合作团队灵活定制。",
    items: [
      {
        slug: "chengdu-essence", title: "成都精华之旅", subtitle: "一座懂得生活的城市。", duration: "6天", category: "文化 · 生活方式", route: "成都 · 都江堰 · 青城山",
        summary: "以大熊猫、川味美食、千年智慧与慢生活，完成与成都的第一次相遇。", alt: "成都传统茶馆氛围",
        intro: "这条旅程专为第一次到访成都的客人设计，在必看体验与本地生活之间保持恰到好处的平衡：喝茶、品味、交谈，也留出时间观察一座城市真正的日常。",
        whyThisJourney: "因为成都不只是中国行程中的一站。它是安静院落里的一杯茶，是第一次看见大熊猫的惊喜，是青城山的清晨空气，也是一座提醒人们慢下来的城市。",
        highlights: ["在大熊猫故乡与国宝相遇", "川味探索与亲手烹饪体验", "都江堰延续千年的治水智慧", "青城山与成都慢生活"],
        perfectFor: ["第一次到访成都的旅行者", "美食与文化爱好者", "伴侣或好友同行", "偏爱从容节奏的旅行者"],
        journey: [
          { label: "第1天", title: "抵达成都", copy: "从容接机与入住，以一顿欢迎晚餐开启四川味觉体验。" },
          { label: "第2天", title: "熊猫与本地成都", copy: "与成都最具代表性的居民见面，再走进茶馆、老街与真实的城市日常。" },
          { label: "第3天", title: "川味的秘密", copy: "通过本地美食探索与亲手烹饪，更深入理解四川饮食文化。" },
          { label: "第4天", title: "都江堰与青城山", copy: "看见古代工程智慧，感受道教人文与山林之间的宁静。" },
          { label: "第5天", title: "慢生活的艺术", copy: "围绕社区、茶文化、独立主理人与个人兴趣，度过更松弛的一天。" },
          { label: "第6天", title: "离开成都", copy: "享受从容的最后一个上午，并获得顺畅的送行支持。" },
        ],
      },
      {
        slug: "panda-nature-retreat", title: "熊猫山野疗愈之旅", subtitle: "当熊猫遇见山林。", duration: "7天", category: "自然 · 亲子 · 康养", route: "成都 · 青城山 · 茶乡",
        summary: "把大熊猫、山间空气、茶文化与舒缓节奏相连，开启一段中国西部的疗愈假期。", alt: "在成都休息的大熊猫",
        intro: "在中国西部慢下来，让大熊猫、山间空气与茶文化重新定义旅行的节奏。旅程特别适合家庭、伴侣和关注身心状态的客人，每一天都留有自在呼吸的空间。",
        whyThisJourney: "因为真正难忘的家庭旅程不应匆忙。这段旅程把成都大熊猫、青城山的宁静、茶乡传统与适合不同年龄的疗愈时光自然连接在一起。",
        highlights: ["更从容、更有意义的大熊猫体验", "青城山与道家山林意境", "茶园、品茗与乡野传统", "兼顾亲子与身心放松的节奏"],
        perfectFor: ["马来西亚亲子家庭", "伴侣", "康养旅行者", "自然爱好者"],
        journey: [
          { label: "第1-2天", title: "成都与熊猫", copy: "先适应成都的城市节奏，再以更用心的方式认识大熊猫。" },
          { label: "第3-4天", title: "山野小住", copy: "走近青城山，在森林步道、道家氛围与清新空气中慢下来。" },
          { label: "第5天", title: "走进茶乡", copy: "从茶园、手艺到待客方式，理解一项延续千年的中国传统。" },
          { label: "第6天", title: "休息与相聚", copy: "结合温和康养、本地饮食与真正属于家人的无清单时光。" },
          { label: "第7天", title: "从容返程", copy: "享受安静的最后一个上午，并获得顺畅的送行支持。" },
        ],
      },
      {
        slug: "china-heritage-journey", title: "中国三面之旅", subtitle: "从古老帝国，到现代天际线。", duration: "10天", category: "文化 · 历史 · 当代中国", route: "成都 → 西安 → 上海",
        summary: "一段中国初访者的核心旅程：成都的生活、西安的历史、上海的未来。", alt: "连接中国山水、历史遗产与现代天际线的旅程",
        intro: "这条三城路线专为第一次来到中国的客人设计，层层呈现一个更完整的中国：成都温暖鲜活的日常、西安深厚的帝都历史，以及上海面向未来的城市能量。",
        whyThisJourney: "体验中国的三张面孔：成都的生活方式、西安的历史传承、上海的未来想象。三座城市共同带来的理解，比单独打卡地标更清晰，也更丰富。",
        highlights: ["成都：本地生活、大熊猫与川味", "西安：古老帝国与活态历史", "上海：当代文化与未来设计", "用一条连贯故事读懂三座不同的中国城市"],
        perfectFor: ["第一次到访中国的旅行者", "家庭", "高端旅行者", "文化探索者"],
        journey: [
          { label: "第1-3天", title: "成都 · 生活", copy: "从大熊猫、茶馆与川菜开始，感受成都从容而自信的日常。" },
          { label: "第4-6天", title: "西安 · 历史", copy: "走入古都、帝国故事与至今仍然鲜活的传统文化。" },
          { label: "第7-10天", title: "上海 · 未来", copy: "在历史街区、当代创意与现代天际线之间，完成对中国的第一层理解。" },
        ],
      },
      {
        slug: "wellness-health-experience", title: "身心康养体验", subtitle: "以一段旅程，找回更好的平衡。", duration: "5天", category: "康养 · 健康", route: "成都 · 专业健康服务 · 疗愈休养",
        summary: "连接高品质健康服务、传统养生智慧与疗愈生活方式的私密成都体验。", alt: "成都华西第二医院",
        intro: "这是一段康养与健康体验，而非“医疗旅游”。旅程将专业健康筛查协调、中医养生文化、健康咨询与充分休养相结合，以更从容的方式关注身体与生活节奏。",
        whyThisJourney: "因为健康不只是一次检查，而是理解身体、留出恢复空间，并带着更可持续的节奏回到日常。成都的专业服务与深厚养生文化，为这段过程提供了独特支持。",
        highlights: ["高品质健康筛查协调", "传统中医养生体验", "健康咨询与实用生活建议", "疗愈休养与成都生活方式"],
        perfectFor: ["关注身心状态的旅行者", "企业高管与繁忙专业人士", "希望共同休养的伴侣", "生活方式与康养合作团队"],
        journey: [
          { label: "第1天", title: "抵达与康养咨询", copy: "安顿身心、明确个人目标，并在本地支持下确认整体体验安排。" },
          { label: "第2天", title: "高品质健康筛查", copy: "由具备相应资质的专业机构提供筛查服务，并按需协调双语支持。" },
          { label: "第3天", title: "传统养生智慧", copy: "以身心养护的角度认识中医文化，并结合营养与生活方式建议。" },
          { label: "第4天", title: "疗愈休养", copy: "在舒适环境、滋养饮食与充足留白中，让身体真正慢下来。" },
          { label: "第5天", title: "成都生活与返程", copy: "以成都的松弛节奏整合这段体验，并获得顺畅的送行支持。" },
        ],
        note: "所有健康相关服务均由具备相应资质的专业机构提供，并需根据个人情况与实际可预约情况确认。本旅程不构成诊断或治疗。",
      },
    ],
  },
  partnerHome: { eyebrow: "面向旅行合作伙伴", title: "与序游合作", copy: "我们与旅行社、旅游运营商及生活方式品牌合作，为其客户打造出色的中国旅行体验。", offerTitle: "我们提供", offers: ["定制行程设计", "中国境内地接服务", "酒店与特色住宿安排", "私人交通服务", "英语沟通与在途支持", "康养与健康主题体验"], cta: "成为合作伙伴" },
  chengdu: {
    eyebrow: "为什么是成都", title: "从一座松弛的城市，走进中国。", subtitle: "成都从容、鲜活，也与周边山水紧密相连，是开启个性化中国旅程的理想起点。",
    items: [
      { title: "大熊猫之都", copy: "大熊猫的故乡，也是了解世界领先保护工作的独特窗口。" },
      { title: "世界美食之都", copy: "联合国教科文组织认定的美食之都，拥有中国最鲜明的饮食文化之一。" },
      { title: "千年智慧", copy: "从都江堰到青城山，感受延续数百年的工程、哲思与生活传统。" },
      { title: "中国西部之门", copy: "连接四川与中国西部，是开启更深入旅程的理想枢纽。" },
    ],
  },
  aboutHome: { eyebrow: "关于序游", title: "旅行，不止于观光。", paragraphs: ["序游创立的初心，是帮助全球旅行者发现一个更深入、更真实的中国。", "从文化、自然到康养与生活方式，我们以细致的本地服务，创造真正有意义的旅程。"], cta: "了解我们的故事" },
  agencies: {
    eyebrow: "为合作而生", title: "为什么旅行机构选择序游",
    items: [
      { title: "可靠的本地伙伴", copy: "成都本地团队提供及时、负责、可落地的支持。" },
      { title: "灵活的合作方式", copy: "支持白标、联合品牌与全定制等不同合作模式。" },
      { title: "定制化体验", copy: "围绕客户人群、品牌定位与预算设计专属项目。" },
      { title: "快速响应", copy: "在关键时间节点提供清晰沟通与实际解决方案。" },
      { title: "英语沟通", copy: "从前期规划、在途执行到行后复盘，保持顺畅协作。" },
    ],
  },
  contactHome: { eyebrow: "联系我们", title: "从一次交流开始。", subtitle: "无论你正在规划中国之旅，还是寻找可靠的本地合作伙伴，都欢迎告诉我们你的想法。", website: "suyu.world", general: "hello@suyu.world", partnerships: "partnership@suyu.world", location: "中国成都", whatsapp: "+86 152 2309 1428", whatsappMessage: "你好，序游。我想了解你们的中国旅行体验。", cta: "发送邮件", imageAlt: "成都锦江夜景" },
  footer: { tagline: "立足成都，打造真实而深入的中国旅程。", explore: "探索", connect: "联系", copyright: "序游 SUYU。保留所有权利。" },
  experiencesPage: { metaTitle: "中国旅行体验｜序游 SUYU", metaDescription: "探索序游在成都及中国各地打造的私人文化、自然、遗产与康养旅程。", eyebrow: "代表性旅程", title: "有目的地，深入体验中国。", subtitle: "我们的代表路线是灵感起点，而非固定套餐。节奏、住宿与体验均可根据旅行者或合作需求进行调整。", noteTitle: "想要不一样的旅程？", noteCopy: "告诉我们你的兴趣、日期与旅行方式，我们可以为你设计专属中国旅程。", noteCta: "定制一段旅程" },
  experienceDetail: { eyebrow: "代表性体验", overview: "体验概览", route: "行程路线", journeyIntro: "节奏经过细致设计，同时留出放慢脚步、深入交流和自由定制的空间。", tailoredTitle: "为你量身设计", tailoredCopy: "这是一套旅行体验概念，而非固定跟团行程。日期、酒店、节奏、活动与目的地均可为私人旅行者及合作团队灵活定制。" },
  partnersPage: {
    metaTitle: "旅行合作伙伴｜序游 SUYU", metaDescription: "与序游合作，获得中国定制行程、境内地接与英语沟通支持。", eyebrow: "面向旅行合作伙伴", title: "你在中国值得信赖的本地伙伴。", subtitle: "我们帮助旅行社、旅游运营商和生活方式品牌，为客户交付有辨识度、受支持的中国旅行体验。", cta: "洽谈合作",
    introTitle: "本地交付，贴合你的品牌。", introCopy: "从初步构想到中国境内执行，序游可以成为你团队的延伸。我们结合区域洞察、严选供应商与高效英语沟通，把创意变成可落地的旅程。",
    servicesEyebrow: "服务范围", servicesTitle: "我们可以为你安排",
    services: [
      { title: "定制行程设计", copy: "围绕客群、兴趣、时间和预算开发原创路线。" },
      { title: "境内地接服务", copy: "提供目的地协调与可靠的在途支持。" },
      { title: "酒店与特色住宿", copy: "从精品酒店到高品质度假空间，精准匹配需求。" },
      { title: "私人交通", copy: "安排舒适车辆、接送机与跨城交通衔接。" },
      { title: "英语沟通支持", copy: "高效连接向导、体验主理人、客人与海外运营团队。" },
      { title: "康养与健康体验", copy: "在适当的本地专业支持下设计特色康养项目。" },
    ],
    collaborationEyebrow: "合作方式", collaborationTitle: "灵活，是合作的起点",
    collaboration: [
      { title: "分享需求", copy: "告诉我们你的客户、商业需求与想要打造的体验。" },
      { title: "共同设计", copy: "我们以透明沟通共同确定路线、服务标准与方案。" },
      { title: "本地交付", copy: "序游团队在中国协调细节，并全程支持你的客人。" },
    ],
    closingTitle: "一起创造体验中国的新方式。", closingCopy: "欢迎发送机构简介、目的地需求或初步想法，我们会回复清晰、可执行的下一步建议。",
  },
  aboutPage: {
    metaTitle: "关于序游｜中国成都", metaDescription: "认识序游——一家立足成都、帮助全球旅行者超越观光、深入体验中国的旅行与礼宾服务品牌。", eyebrow: "关于序游", title: "用更有人情味的方式，发现中国。", subtitle: "我们从成都出发，以在地深度、从容节奏与真诚照顾，打造延伸至中国各地的旅程。",
    storyEyebrow: "我们的初心", storyTitle: "旅程之外，更见中国。", storyParagraphs: ["序游创立的初心，是帮助全球旅行者发现一个更深入、更真实的中国。", "我们相信，真正难忘的旅程不取决于看过多少景点，而在于那些留在心里的相遇、地方与新视角。", "从文化、自然到康养与当代生活方式，我们把有意义的体验与可靠的本地服务连接起来。"],
    meaningTitle: "序游之名", meaningItems: [{ title: "序 · SU", copy: "故事的序章，是一段尚待展开的旅程之始。" }, { title: "游 · YU", copy: "带着好奇出发、探索，并与更广阔的世界相遇。" }],
    approachEyebrow: "我们的方式", approachTitle: "贯穿每段旅程的原则", approachItems: [{ title: "真实", copy: "真实的地方、用心的主理人与扎根在地生活的体验。" }, { title: "个性化", copy: "围绕旅行者设计，而不是套用标准模板。" }, { title: "用心照顾", copy: "及时响应，并关注那些带来安心与信任的细节。" }],
    closing: "从成都出发，发现更深的中国。",
  },
  contactPage: { metaTitle: "联系序游｜规划中国旅程", metaDescription: "联系成都序游，咨询私人中国旅行、礼宾服务与旅行行业合作。", eyebrow: "联系序游", title: "你的中国故事，将从哪里开始？", subtitle: "无论你在规划私人旅程，还是为客户开发全新产品，我们都期待听见你的想法。", travelerTitle: "个人旅行咨询", travelerCopy: "请告诉我们意向日期、人数、兴趣方向与喜欢的旅行节奏。", partnerTitle: "旅行机构合作", partnerCopy: "欢迎发送公司简介、目标客群、出行时间与初步目的地需求。", locationTitle: "我们所在", responseNote: "新的咨询通常会在两个工作日内获得回复。" },
  privateTravelPage: {
    metaTitle: "私人定制中国旅行｜序游旅行礼宾",
    metaDescription: "序游以专属旅行礼宾服务，为你打造私人定制的中国旅程，连接真实体验、高品质旅行与个性化行程。",
    keywords: ["中国私人旅行", "中国高端定制游", "中国旅行礼宾", "中国定制行程", "成都私人旅行", "四川高端旅行"],
    eyebrow: "Private Bespoke China Travel · 私人定制中国旅行",
    title: "开启你的专属中国旅程",
    heroSubtitle: "发现不止于寻常的中国。",
    heroDescription: "序游围绕你的兴趣、节奏与偏好，打造个性化的中国私人旅程，并从规划到旅程结束提供专属旅行礼宾支持。",
    primaryCta: "规划我的私人旅程",
    secondaryCta: "探索精选体验",
    heroImage: "/images/siguniang-mountain.jpg",
    heroAlt: "穿行于四川雪山之间的私人旅程",
    locationLabel: "中国 · 成都",
    heroSignature: "为你深思熟虑的私人旅程",
    scrollLabel: "向下探索",
    introEyebrow: "序游的方式",
    introTitle: "不只是一次旅行。是一段为你而作的旅程。",
    introCopy: [
      "每位旅行者，都有独一无二的故事。",
      "在序游，我们相信最好的旅程不只是被规划出来，而是经过理解与思考，用心创作而成。",
      "我们设计私人中国旅行，让你与真实文化、壮阔风景、在地传统和有意义的时刻相遇。",
    ],
    features: [
      { title: "为你而设计", copy: "每份行程都围绕你的兴趣、旅行方式、时间安排与期待量身打造。", image: "/images/chengdu-skyline-mountains.jpg", alt: "雪山映衬下的成都城市天际线，为专属旅程提供灵感" },
      { title: "真实在地体验", copy: "走进隐藏目的地、地方文化与美食，发现常规观光路线之外的中国。", image: "/images/chengdu-peoples-park-teahouse.jpg", alt: "成都人民公园的日常茶馆体验" },
      { title: "从容无忧的旅程", copy: "从交通、住宿到每一项在地安排，我们替你照顾好所有细节。", image: "/images/chengdu-anshun-riverside.jpg", alt: "成都安顺廊桥与精致的锦江水岸空间" },
    ],
    conciergeEyebrow: "私人旅行礼宾服务",
    conciergeTitle: "你在中国的专属旅行伙伴",
    conciergeCopy: [
      "从第一次沟通到旅程最后的告别，序游旅行礼宾将以个性化协助、在地专业经验与顺畅协调，全程陪伴你的旅程。",
      "我们是你连接中国的桥梁，让每一次出发都更安心、舒适、从容。",
    ],
    conciergeNote: "从抵达到告别，一位专属联系人全程协助",
    services: [
      {
        title: "出发之前",
        copy: "抵达之前，我们协助你准备好每一个细节。",
        bullets: ["定制行程规划", "目的地建议", "酒店选择协助", "餐厅推荐", "交通安排", "出行准备指导"],
        image: "/images/chengdu-tianfu-airport.jpg",
        alt: "从成都天府国际机场开始的顺畅抵达",
      },
      {
        title: "旅程之中",
        copy: "你的专属联系人将持续提供及时支持。",
        bullets: ["WhatsApp / 微信协助", "行程灵活调整", "在地建议", "餐厅推荐", "突发情况支持", "实时协调"],
        image: "/images/chengdu-anshun-night-wide.jpg",
        alt: "夜色中横跨锦江的成都安顺廊桥",
      },
      {
        title: "旅行指南之外",
        copy: "通过我们严选的在地连接，深入体验真实中国。",
        bullets: ["隐藏餐厅", "在地文化体验", "传统手工艺", "摄影地点", "真实社区体验"],
        image: "/images/qingcheng-bamboo-gate.jpg",
        alt: "成都近郊青城山竹林掩映的山门",
      },
      {
        title: "围绕你的需求",
        copy: "我们认真照顾每位旅行者的不同需要。",
        bullets: ["家庭友好安排", "儿童友好活动", "灵活行程节奏", "长者出行支持", "饮食偏好", "纪念日与特别时刻"],
        image: "/images/chengdu-panda-base-landscape.jpg",
        alt: "成都大熊猫繁育研究基地的园林景观",
      },
    ],
    journeysEyebrow: "精选私人旅程",
    journeysTitle: "从一个灵感出发，成为只属于你的旅程。",
    journeysSubtitle: "选择一段精选旅程作为起点，再围绕同行的人，重新设计每一天、每一处停留与每一次体验。",
    journeyCardLabel: "精选私人旅程",
    journeys: [
      { title: "成都精粹", subtitle: "熊猫、文化与川味探索", copy: "从标志性熊猫、传统茶馆到四川美食与悠闲生活方式，多维度感受成都。", duration: "3–5 天", image: "/images/chengdu-panda-base.jpg", alt: "成都大熊猫繁育研究基地里的大熊猫" },
      { title: "川西隐秘群山", subtitle: "走进自然与文化深处", copy: "远离常规路线，探索雪山、藏地文化与令人屏息的川西风景。", duration: "6–8 天", image: "/images/siguniang-scenic.jpg", alt: "四姑娘山景区的牦牛与山景" },
      { title: "中国家庭探索", subtitle: "为家庭设计的舒适私人冒险", copy: "在探索与舒适之间取得平衡，为一家人创造难忘而从容的共同记忆。", duration: "灵活定制", image: "/images/dujiangyan-suspension-bridge.jpg", alt: "成都近郊都江堰的悬索桥与传统建筑" },
      { title: "康养与医疗之旅", subtitle: "健康、恢复与身心舒养", copy: "连接合适的专业医疗与康养资源，同时保留舒适、安心的旅行体验。", duration: "专属定制", image: "/images/west-china-hospital.jpg", alt: "成都华西第二医院" },
    ],
    processEyebrow: "如何开始",
    processTitle: "简单清晰的规划，周到细腻的执行。",
    processSubtitle: "以顺畅而私人的流程，让每一个决定都回到真正重要的你。",
    stepLabel: "步骤",
    processSteps: [
      { title: "分享你的设想", copy: "告诉我们你的兴趣、出行日期与期待。" },
      { title: "一对一沟通", copy: "我们深入了解偏好，并共同构建旅程概念。" },
      { title: "收到专属方案", copy: "获得个性化行程与报价。" },
      { title: "从容享受旅程", copy: "安心出发，由序游管理每一个细节。" },
    ],
    whyEyebrow: "为什么选择序游",
    whyTitle: "真正的在地理解，配合国际化的细致服务。",
    whySubtitle: "我们以扎根中国的深度认知、可信赖的伙伴网络、清晰沟通与真诚关注，交付每一段私人旅程。",
    whyItems: [
      { title: "在地专业经验", copy: "立足成都，我们理解旅行指南之外的中国。", image: "/images/dujiangyan-garden.jpg", alt: "成都近郊都江堰的传统园林与亭阁" },
      { title: "专属细致关注", copy: "每段旅程都会获得个性化规划与用心照顾。", image: "/images/qingcheng-lake-temple.jpg", alt: "青城山湖畔安静的传统建筑" },
      { title: "可信赖的本地网络", copy: "我们与严选在地伙伴合作，确保服务品质与可靠性。", image: "/images/chengdu-museum-modern.jpg", alt: "成都博物馆现代建筑外观" },
      { title: "国际化沟通", copy: "旅程全程提供清晰的英语沟通与支持。", image: "/images/chengdu-fog-skyline.jpg", alt: "晨雾中的成都现代城市天际线" },
    ],
    finalEyebrow: "你的中国故事，从这里开始",
    finalTitle: "开启你的私人中国旅程",
    finalCopy: "告诉我们你的旅行梦想，我们将为你创作一段专属旅程。",
    finalCta: "索取专属旅行方案",
    finalImage: "/images/chengdu-anshun-blue-hour.jpg",
    finalAlt: "蓝调时刻亮起灯光的成都安顺廊桥与锦江",
  },
};

const dictionaries = { en, zh } satisfies Record<"en" | "zh", Dictionary>;

export function getDictionary(locale: keyof typeof dictionaries): Dictionary {
  return dictionaries[locale];
}

export function getExperience(locale: keyof typeof dictionaries, slug: string) {
  return dictionaries[locale].experiences.items.find((item) => item.slug === slug);
}
