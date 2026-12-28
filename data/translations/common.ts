import { Locale } from "@/lib/i18n";

export interface CommonTranslations {
  brand: {
    name: string;
    tagline: string;
    topBannerTagline: string;
    phoneLabel: string;
    phoneNumber: string;
    workingHours: string;
  };
  nav: {
    home: string;
    enterpriseAI: string;
    enterpriseAIDesc: string;
    businessAutomation: string;
    businessAutomationDesc: string;
    legalAI: string;
    legalAIDesc: string;
    medicalAI: string;
    medicalAIDesc: string;
    internationalTradeAI: string;
    internationalTradeAIDesc: string;
    financeAI: string;
    financeAIDesc: string;
    beautyAI: string;
    beautyAIDesc: string;
    hotelAI: string;
    hotelAIDesc: string;
    insuranceAI: string;
    insuranceAIDesc: string;
    petrochemicalAI: string;
    petrochemicalAIDesc: string;
    agricultureAI: string;
    agricultureAIDesc: string;
    corporateTraining: string;
    corporateTrainingDesc: string;
    executiveCourses: string;
    executiveCoursesDesc: string;
    kidsAndTeens: string;
    kidsAndTeensDesc: string;
    heldCourses: string;
    heldCoursesDesc: string;
    courses: string;
    tools: string;
    blog: string;
    about: string;
    contact: string;
    servicesDropdown: string;
    academyDropdown: string;
    freeConsultationBtn: string;
    viewAllCoursesBtn: string;
  };
  footer: {
    aboutDiginoron: string;
    aboutDiginoronDesc: string;
    quickLinks: string;
    servicesTitle: string;
    contactTitle: string;
    address: string;
    email: string;
    phone: string;
    workingDays: string;
    rightsReserved: string;
    disclaimer: string;
  };
  buttons: {
    readMore: string;
    viewAll: string;
    learnMore: string;
    getConsultation: string;
    requestProposal: string;
    registerNow: string;
    sendInquiry: string;
    backToHome: string;
    backToBlog: string;
    backToCourses: string;
    loading: string;
    submit: string;
  };
  language: {
    selectLanguage: string;
    currentLanguage: string;
  };
}

export const COMMON_TRANSLATIONS: Record<Locale, CommonTranslations> = {
  en: {
    brand: {
      name: "DigiNoron",
      tagline: "Enterprise AI Transformation & Applied AI Academy",
      topBannerTagline: "Strategic AI Roadmaps, Enterprise Automation & Applied AI Academy",
      phoneLabel: "Consultation & Inquiries:",
      phoneNumber: "+61 451 410 352",
      workingHours: "Saturday to Wednesday, 8:00 - 17:00",
    },
    nav: {
      home: "Home",
      enterpriseAI: "Enterprise AI Solutions",
      enterpriseAIDesc: "Autonomous AI Agents, BPA Process Automation & Tech Transfer",
      businessAutomation: "Business AI Automation",
      businessAutomationDesc: "Industry-specific AI automation verticals, starting with legal practice",
      legalAI: "Legal Practice AI",
      legalAIDesc: "AI agents, office automation & training for lawyers and law firms",
      medicalAI: "Healthcare AI",
      medicalAIDesc: "Clinical AI agents, hospital automation & training for physicians, nurses & hospitals",
      internationalTradeAI: "International Trade AI",
      internationalTradeAIDesc: "AI Agents for Global Trade Law, Smart Marketing, Logistics & Customs, and Cross-Border Settlement",
      financeAI: "Banking & Finance AI",
      financeAIDesc: "AI agents, banking process automation & training for banks, fintechs & financial institutions",
      beautyAI: "Beauty Salon AI",
      beautyAIDesc: "AI agents, salon automation & training for beauty salons, clinics & artists",
      hotelAI: "Hospitality & Hotels AI",
      hotelAIDesc: "Direct booking & digital reception, multilingual concierge agents and staff training for hotels & guesthouses",
      insuranceAI: "Insurance Industry AI",
      insuranceAIDesc: "Automated issuance & renewal, smart claims and fraud detection, and digital training for insurers, brokers & agent networks",
      petrochemicalAI: "Petrochemical Industry AI",
      petrochemicalAIDesc: "Process & energy optimization, predictive maintenance and process safety, and digital operator training for petrochemical & refining complexes",
      agricultureAI: "Agriculture Industry AI",
      agricultureAIDesc: "Smart irrigation and greenhouse climate, crop and pest monitoring with harvest forecasting, and season-by-season farmer and cooperative training",
      corporateTraining: "Corporate AI Academy",
      corporateTrainingDesc: "Specialized in-house workshops for executives and specialists",
      executiveCourses: "Private Courses for Executives",
      executiveCoursesDesc: "Confidential AI mastery for managers & organizational leaders",
      kidsAndTeens: "Kids & Teens Academy",
      kidsAndTeensDesc: "Practical AI creativity and logic for the next generation",
      heldCourses: "Held Courses & Case Studies",
      heldCoursesDesc: "Portfolio of workshops delivered to leading industries",
      courses: "Course Catalog",
      tools: "AI Tools",
      blog: "Articles & Insights",
      about: "About Us",
      contact: "Contact & Consultation",
      servicesDropdown: "Enterprise Services",
      academyDropdown: "AI Academy",
      freeConsultationBtn: "Free Consultation",
      viewAllCoursesBtn: "View All Courses",
    },
    footer: {
      aboutDiginoron: "About DigiNoron",
      aboutDiginoronDesc: "DigiNoron is an enterprise AI innovation center specializing in customized AI Agents, Business Process Automation (BPA), technology transfer, and applied corporate training across the Middle East.",
      quickLinks: "Quick Links",
      servicesTitle: "Specialized Services",
      contactTitle: "Contact & Head Office",
      address: "Technology & AI Innovation Center (Online & On-Premise Operations)",
      email: "diginoron@gmail.com",
      phone: "+61 451 410 352",
      workingDays: "Saturday to Wednesday, 8:00 AM to 5:00 PM",
      rightsReserved: "All rights reserved for DigiNoron Enterprise AI Center (diginoron.com).",
      disclaimer: "DigiNoron operates in compliance with international technology standards, empowering modern enterprises through ethical, autonomous, and high-performance AI integration.",
    },
    buttons: {
      readMore: "Read Article",
      viewAll: "View All",
      learnMore: "Learn More",
      getConsultation: "Book Free Consultation",
      requestProposal: "Request Enterprise Proposal",
      registerNow: "Enroll in Course",
      sendInquiry: "Submit Request",
      backToHome: "Return to Home",
      backToBlog: "Return to Articles",
      backToCourses: "Return to Courses",
      loading: "Sending...",
      submit: "Send Message",
    },
    language: {
      selectLanguage: "Change Language",
      currentLanguage: "English",
    },
  },
  fa: {
    brand: {
      name: "دیجی نورون",
      tagline: "هوشمندسازی سازمانی و آموزش کاربردی هوش مصنوعی",
      topBannerTagline: "طراحی سند راهبردی، هوشمندسازی سازمانی و آکادمی هوش مصنوعی",
      phoneLabel: "مشاوره و استعلام:",
      phoneNumber: "۰۲۱۸۸۲۵۲۴۹۷",
      workingHours: "شنبه تا چهارشنبه ۸ الی ۱۷",
    },
    nav: {
      home: "صفحه اصلی",
      enterpriseAI: "هوشمندسازی سازمانی",
      enterpriseAIDesc: "طراحی ایجنت‌های سازمانی، اتوماسیون فرآیندها (BPA) و انتقال تکنولوژی",
      businessAutomation: "هوشمندسازی کسب‌وکار",
      businessAutomationDesc: "مگا‌منوی هوشمندسازی به تفکیک کسب‌وکارها؛ نخستین حوزه: وکالت",
      legalAI: "هوشمندسازی وکالت",
      legalAIDesc: "ایجنت‌های حقوقی، اتوماسیون دفتر وکالت و آموزش هوش مصنوعی برای وکلا",
      medicalAI: "هوشمندسازی سلامت",
      medicalAIDesc: "ایجنت‌های بالینی، اتوماسیون بیمارستان و آموزش هوش مصنوعی برای پزشکان، پرستاران و بیمارستان‌ها",
      internationalTradeAI: "هوشمند سازی تجارت بین‌الملل",
      internationalTradeAIDesc: "ایجنت‌های هوشمند حقوق تجارت، بازاریابی صادراتی، لجستیک و گمرک، و تسویه مالی بین‌الملل",
      financeAI: "هوشمندسازی مالی و بانکداری",
      financeAIDesc: "ایجنت‌های مالی، اتوماسیون فرآیندهای بانکی و آموزش هوش مصنوعی برای بانک‌ها، فین‌تک‌ها و مؤسسات مالی",
      beautyAI: "هوشمندسازی صنعت زیبایی",
      beautyAIDesc: "ایجنت‌های مشاور، نوبت‌دهی و پذیرش خودکار و آموزش دیجیتال برای سالن‌های زیبایی و کلینیک‌های زیبایی",
      hotelAI: "هوشمندسازی صنعت هتلداری",
      hotelAIDesc: "رزرو مستقیم و پذیرش دیجیتال، کنسیرژ چندزبانه و آموزش کادر برای هتل‌ها، بوتیک‌هتل‌ها و اقامتگاه‌ها",
      insuranceAI: "هوشمندسازی صنعت بیمه",
      insuranceAIDesc: "صدور و تمدید خودکار، رسیدگی هوشمند خسارت و کشف تقلب و آموزش دیجیتال برای شرکت‌های بیمه، کارگزاری‌ها و شبکه فروش",
      petrochemicalAI: "هوشمندسازی صنعت پتروشیمی",
      petrochemicalAIDesc: "بهینه‌سازی عملیات و انرژی، نگهداری پیش‌بینانه و ایمنی فرایند و آموزش دیجیتال اپراتور برای مجتمع‌های پتروشیمی و پالایشی",
      agricultureAI: "هوشمندسازی صنعت کشاورزی",
      agricultureAIDesc: "آبیاری هوشمند و اقلیم گلخانه، پایش محصول و آفت با پیش‌بینی برداشت و آموزش فصل‌به‌فصل کشاورزان و تعاونی‌ها",
      corporateTraining: "آموزش هوش مصنوعی سازمانی",
      corporateTrainingDesc: "دوره‌ها و کارگاه‌های تخصصی برای مدیران و کارشناسان صنایع",
      executiveCourses: "دوره‌های خصوصی مدیران",
      executiveCoursesDesc: "آموزش هوش مصنوعی ویژه مدیران و رهبران سازمان‌ها",
      kidsAndTeens: "آموزش کودکان و نوجوانان",
      kidsAndTeensDesc: "پرورش خلاقیت، تفکر الگوریتمی و سواد هوش مصنوعی نسل نو",
      heldCourses: "دوره‌های برگزار شده",
      heldCoursesDesc: "سوابق برگزاری در صنایع پتروشیمی، مراکز صنعتی، سازمان‌ها و نهادهای پیشرو...",
      courses: "کاتالوگ دوره‌ها",
      tools: "ابزارها",
      blog: "مقالات و تحلیل‌ها",
      about: "درباره ما",
      contact: "تماس و مشاوره",
      servicesDropdown: "خدمات سازمانی",
      academyDropdown: "آکادمی آموزشی",
      freeConsultationBtn: "مشاوره رایگان سازمانی",
      viewAllCoursesBtn: "مشاهده تمام دوره‌ها",
    },
    footer: {
      aboutDiginoron: "درباره دیجی نورون",
      aboutDiginoronDesc: "مرکز تخصصی هوشمندسازی سازمانی و آموزش کاربردی هوش مصنوعی. ما در دیجی نورون با طراحی ایجنت‌های اختصاصی، اتوماسیون فرآیندها (BPA) و برگزاری دوره‌های توانمندسازی شرکتی، بهره‌وری سازمان شما را ارتقا می‌دهیم.",
      quickLinks: "دسترسی سریع",
      servicesTitle: "خدمات تخصصی",
      contactTitle: "تماس با ما",
      address: "مرکز نوآوری و فناوری (ارائه خدمات حضوری، آنلاین و On-Premise)",
      email: "diginoron@gmail.com",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      workingDays: "شنبه تا چهارشنبه ۸:۰۰ الی ۱۷:۰۰",
      rightsReserved: "تمامی حقوق مادی و معنوی برای وب‌سایت دیجی نورون (diginoron.com) محفوظ است.",
      disclaimer: "محتوای دیجی نورون با بالاترین استانداردهای هوش مصنوعی تدوین شده و هدف آن جهش فناوری در بخش سازمانی و عمومی است.",
    },
    buttons: {
      readMore: "مطالعه مقاله",
      viewAll: "مشاهده همه",
      learnMore: "اطلاعات بیشتر",
      getConsultation: "دریافت مشاوره رایگان",
      requestProposal: "درخواست پروپوزال سازمانی",
      registerNow: "ثبت‌نام در دوره",
      sendInquiry: "ثبت درخواست استعلام",
      backToHome: "بازگشت به صفحه اصلی",
      backToBlog: "بازگشت به مقالات",
      backToCourses: "بازگشت به دوره‌ها",
      loading: "در حال ارسال...",
      submit: "ارسال پیام",
    },
    language: {
      selectLanguage: "انتخاب زبان",
      currentLanguage: "فارسی",
    },
  },
  ar: {
    brand: {
      name: "ديجي نورون",
      tagline: "التحول الذكي للمؤسسات وأكاديمية الذكاء الاصطناعي التطبيقي",
      topBannerTagline: "تخطيط استراتيجي، أتمتة العمليات ووكلاء الذكاء الاصطناعي للمؤسسات",
      phoneLabel: "الاستشارات والاستفسارات:",
      phoneNumber: "+61 451 410 352",
      workingHours: "السبت إلى الأربعاء ٨:٠٠ حتى ١٧:٠٠",
    },
    nav: {
      home: "الرئيسية",
      enterpriseAI: "حلول الذكاء الاصطناعي للشركات",
      enterpriseAIDesc: "وكلاء الذكاء الاصطناعي المستقلون، أتمتة BPA ونقل التكنولوجيا",
      businessAutomation: "التحول الذكي للأعمال",
      businessAutomationDesc: "قائمة ذكية للتحول الرقمي بحسب القطاعات، بدءًا بمهنة المحاماة",
      legalAI: "التحول الذكي للمحاماة",
      legalAIDesc: "وكلاء ذكاء اصطناعي، أتمتة مكتب المحاماة وتدريب للمحامين",
      medicalAI: "الرعاية الصحية الذكية",
      medicalAIDesc: "وكلاء ذكاء اصطناعي سريريون، أتمتة المستشفيات وتدريب للأطباء والممرضين والمستشفيات",
      internationalTradeAI: "التحول الذكي للتجارة الدولية",
      internationalTradeAIDesc: "وكلاء الذكاء الاصطناعي للقانون التجاري، التسويق الذكي، الجمارك، والتمويل والتسوية الدولية",
      financeAI: "التحول الذكي للمال والمصرفية",
      financeAIDesc: "وكلاء ماليون، أتمتة العمليات البنكية وتدريب للبنوك وشركات التكنولوجيا المالية والمؤسسات المالية",
      beautyAI: "التحول الذكي لصناعة التجميل",
      beautyAIDesc: "وكلاء استشاريون، حجز واستقبال آلي وتدريب رقمي للصالونات التجميلية ومراكز التجميل",
      hotelAI: "التحول الذكي لقطاع الضيافة والفنادق",
      hotelAIDesc: "حجز مباشر واستقبال رقمي، وكلاء كونسيرج متعددو اللغات وتدريب رقمي للفنادق ودور الضيافة",
      insuranceAI: "التحول الذكي لصناعة التأمين",
      insuranceAIDesc: "إصدار وتجديد آلي، معالجة مطالبات ذكية وكشف احتيال وتدريب رقمي لشركات التأمين والوسطاء وشبكات الوكلاء",
      petrochemicalAI: "التحول الذكي لصناعة البتروكيماويات",
      petrochemicalAIDesc: "تحسين العمليات والطاقة والصيانة التنبؤية وسلامة العمليات والتدريب الرقمي للمشغلين في مجمعات البتروكيماويات والتكرير",
      agricultureAI: "التحول الذكي لصناعة الزراعة",
      agricultureAIDesc: "الريّ الذكي ومناخ البيت المحمي، ومراقبة المحاصيل والآفات مع توقع الحصاد، وتدريب موسمي للمزارعين والتعاونيات",
      corporateTraining: "التدريب المؤسسي المتخصص",
      corporateTrainingDesc: "ورش عمل مخصصة للمديرين التنفيذيين والخبراء والمهندسين",
      executiveCourses: "الدورات الخاصة للمديرين",
      executiveCoursesDesc: "إتقان الذكاء الاصطناعي للقيادات والمديرين التنفيذيين",
      kidsAndTeens: "أكاديمية الأطفال واليافعين",
      kidsAndTeensDesc: "تنمية التفكير الابتكاري والبرمجة بالذكاء الاصطناعي للجيل القادم",
      heldCourses: "الدورات المنجزة والمشاريع",
      heldCoursesDesc: "سجل حافل بالتدريب في كبرى الشركات والمؤسسات الحكومية والخاصة",
      courses: "دليل الدورات التدريبية",
      tools: "الأدوات",
      blog: "المقالات والتحليلات",
      about: "من نحن",
      contact: "التواصل والاستشارة",
      servicesDropdown: "الخدمات المؤسسية",
      academyDropdown: "الأكاديمية التدريبية",
      freeConsultationBtn: "استشارة مجانية للمؤسسات",
      viewAllCoursesBtn: "عرض جميع الدورات",
    },
    footer: {
      aboutDiginoron: "عن ديجي نورون",
      aboutDiginoronDesc: "مركز ديجي نورون رائد في حلول الذكاء الاصطناعي المؤسسي، وتطوير وكلاء الذكاء الاصطناعي (AI Agents)، وأتمتة العمليات التجارية (BPA)، وتأهيل الكوادر البشرية عبر برامج تدريبية احترافية في الشرق الأوسط.",
      quickLinks: "روابط سريعة",
      servicesTitle: "الخدمات المتخصصة",
      contactTitle: "التواصل والمقر",
      address: "مركز الابتكار والتكنولوجيا المتقدمة (خدمات حضورية وافتراضية)",
      email: "diginoron@gmail.com",
      phone: "+61 451 410 352",
      workingDays: "السبت إلى الأربعاء: ٨:٠٠ ص حتى ٥:٠٠ م",
      rightsReserved: "جميع الحقوق محفوظة لمركز ديجي نورون للذكاء الاصطناعي (diginoron.com).",
      disclaimer: "نلتزم بأعلى المعايير التكنولوجية وأخلاقيات الذكاء الاصطناعي لتمكين المؤسسات من تحقيق أعلى مستويات الكفاءة والإنتاجية.",
    },
    buttons: {
      readMore: "قراءة المقال",
      viewAll: "عرض الكل",
      learnMore: "المزيد من التفاصيل",
      getConsultation: "حجز استشارة مجانية",
      requestProposal: "طلب عرض فني للمؤسسات",
      registerNow: "التسجيل في الدورة",
      sendInquiry: "إرسال الاستفسار",
      backToHome: "العودة للرئيسية",
      backToBlog: "العودة للمقالات",
      backToCourses: "العودة للدورات",
      loading: "جارٍ الإرسال...",
      submit: "إرسال الرسالة",
    },
    language: {
      selectLanguage: "تغيير اللغة",
      currentLanguage: "العربية",
    },
  },
};
