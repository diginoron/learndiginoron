import { Locale } from "@/lib/i18n";

export interface LegalCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface LegalPillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue";
  agents: LegalCapabilityDetail;
  multiAgents: LegalCapabilityDetail;
  processOptimization: LegalCapabilityDetail;
  training: LegalCapabilityDetail;
  dashboards: LegalCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface LegalTranslations {
  metaTitle: string;
  metaDesc: string;
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    ctaConsultation: string;
    ctaDirectLine: string;
    phone: string;
    stats: Array<{ value: string; label: string; desc: string }>;
  };
  pillarsSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    tabLabels: {
      all: string;
      automation: string;
      agents: string;
      training: string;
    };
    axesLabels: {
      agents: string;
      multiAgents: string;
      processOptimization: string;
      training: string;
      dashboards: string;
      deliverables: string;
      impact: string;
    };
  };
  pillars: LegalPillarItem[];
  multiAgentOrchestration: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    steps: Array<{
      step: string;
      agentName: string;
      role: string;
      action: string;
    }>;
  };
  comparison: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    headers: {
      feature: string;
      traditional: string;
      diginoron: string;
    };
    rows: Array<{
      metric: string;
      traditional: string;
      diginoron: string;
    }>;
  };
  techSecurity: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    features: Array<{
      title: string;
      desc: string;
    }>;
  };
  faq: {
    badge: string;
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
}

export const LEGAL_TRANSLATIONS: Record<Locale, LegalTranslations> = {
  fa: {
    metaTitle: "هوشمندسازی وکالت و دفترهای حقوقی با هوش مصنوعی | دیجی نورون",
    metaDesc: "راهکارهای تخصصی دیجی نورون برای هوشمندسازی وکالت: اتوماسیون اداری دفتر وکالت، ایجنت‌های حقوقی و مولتی‌ایجنت‌های تخصصی، آموزش هوش مصنوعی برای وکلا و مشاوران حقوقی، با امنیت کامل On-Premise.",
    hero: {
      badge: "دپارتمان تخصصی هوشمندسازی وکالت دیجی نورون",
      titleStart: "مبدل کردن دفتر وکالت به",
      titleHighlight: "یک سازمان هوشمند و خودمختار",
      titleEnd: "با هوش مصنوعی",
      description: "دیجی نورون با طراحی ایجنت‌های تخصصی حقوقی، سیستم‌های مولتی‌ایجنت هماهنگ، اتوماسیون فرآیندهای اداری (BPA) و آموزش‌های کاربردی هوش مصنوعی برای وکلا، دهکده حقوقی شما را برای مواجهه با چالش‌های مدرن مجهز می‌کند. از تحلیل قرارداد و پرونده تا بازاریابی حقوقی و مدیریت مالی، همه در یک اکوسیستم یکپارچه.",
      ctaConsultation: "درخواست جلسه دمو و مشاوره حقوقی",
      ctaDirectLine: "تماس مستقیم با دپارتمان حقوقی",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۹۰٪", label: "کاهش زمان تحلیل پرونده", desc: "استخراج نکات کلیدی و پیش‌بینی ریسک در دقیقه‌ها" },
        { value: "۳x", label: "افزایش بهره‌وری وکیل", desc: "حذف کارهای تکراری و تمرکز بر استراتژی پرونده" },
        { value: "۱۰۰٪", label: "امنیت داده و محرمانگی", desc: "استقرار On-Premise و عدم خروج اطلاعات از سازمان" },
        { value: "صفر", label: "وابستگی به پیمانکار خارجی", desc: "انتقال کامل سورس‌کد، پرامپت‌ها و دانش به تیم داخلی" },
      ],
    },
    pillarsSection: {
      badge: "سه رکن بنیادین خدمات دیجی نورون برای وکالت",
      title: "خدمات تخصصی دیجی نورون در",
      titleHighlight: "هوشمندسازی وکالت",
      subtitle: "ما راهکار را در ۵ محور یکپارچه اجرا می‌کنیم: طراحی ایجنت‌های حقوقی مستقل، سیستم‌های مولتی‌ایجنت تخصصی، بهینه‌سازی و اتوماسیون فرآیندهای اداری، آموزش تخصصی وکلا، و داشبوردهای مدیریتی.",
      tabLabels: {
        all: "نمایش همه خدمات",
        automation: "۱. اتوماسیون دفتر وکالت",
        agents: "۲. ایجنت‌ها و مولتی‌ایجنت‌های حقوقی",
        training: "۳. آموزش هوش مصنوعی برای وکلا",
      },
      axesLabels: {
        agents: "طراحی ایجنت‌های حقوقی اختصاصی (Autonomous Legal Agents)",
        multiAgents: "سیستم‌های مولتی‌ایجنت تخصصی وکالت (Legal Multi-Agent Swarms)",
        processOptimization: "بهینه‌سازی و اتوماسیون فرآیندهای اداری (Legal BPA)",
        training: "آموزش تخصصی و توانمندسازی وکلا (Legal AI Training)",
        dashboards: "داشبوردهای مدیریتی دفتر وکالت (Legal BI Dashboards)",
        deliverables: "خروجی‌ها و تحویل‌دادنی‌های ملموس",
        impact: "تأثیر ملموس بر عملکرد وکالت (Business Impact)",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "۰۱",
        title: "اتوماسیون جامع دفتر وکالت (Legal BPA)",
        englishTitle: "Law Office Business Process Automation",
        badge: "هوشمندسازی اداری و فرآیندی",
        accentColor: "indigo",
        tagline: "از مدیریت پرونده و تقویم دادگاهی تا حسابداری اعتماد و بازاریابی حقوقی، همه خودکار",
        summary: "دفترهای وکالت با حجم بالای کارهای اداری تکراری، مدیریت تقویم‌های پیچیده دادگاهی، تدارک اسناد، و حسابداری اعتماد روبرو هستند. دیجی نورون با اتوماسیون هوشمند (BPA) این فرآیندها را از صفر تا صد خودکار می‌کند تا وکلا فقط روی استراتژی و مشاوره تمرکز کنند.",
        agents: {
          title: "ایجنت‌های اتوماسیون اداری و پرونده",
          desc: "ایجنت‌های تخصصی برای حذف کارهای تکراری و مدیریت هوشمند دفتر:",
          items: [
            "ایجنت مدیریت هوشمند پرونده (Smart Case Manager Agent): ردیابی خودکار مراحل پرونده، مهلت‌ها، جلسات دادگاهی، و اعلان‌ها با هشدار پیشگیرانه از انقضای مهلت‌های قانونی.",
            "ایجنت تدارک و تولید خودکار اسناد (Document Assembly Agent): تولید پاورقی، وکالت‌نامه، عریضه، پاسخ‌نامه، و قراردادها بر اساس قالب‌های استاندارد و داده‌های مشتری در ثانیه‌ها.",
            "ایجنت تقویم و زمان‌بندی دادگاهی (Court Calendar Orchestration Agent): همگام‌سازی تقویم‌های چند وکیل، مدیریت تعارض جلسات، و بهینه‌سازی مسیر مراجعات به دادگاه‌ها.",
          ],
        },
        multiAgents: {
          title: "موجودیت‌های همکار برای مدیریت چرخه عمر پرونده",
          desc: "شبکه‌ای از ایجنت‌ها که چرخه عمر کامل پرونده را مدیریت می‌کنند:",
          items: [
            "ارکستراسیون ۳ جانبه: ایجنت دریافت پرونده + ایجنت تحقیق حقوقی + ایجنت تدارک سند برای تدوین عریضه کامل از ثبت تا استیناف.",
            "موجودیت‌های نظارت و انطباق (Compliance Swarm): پایش خودکار انطباق اقدامات وکیل با آیین‌دادرسی مدنی، کیفری، و کار و هشدار فوری در صورت انحراف.",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی فرآیندهای اداری، مالی و بازاریابی",
          desc: "تبدیل دفتر وکالت به یک سازمان کارآمد و مقیاس‌پذیر:",
          items: [
            "اتوماسیون حسابداری اعتماد (Trust Accounting Automation): ثبت خودکار واریزها، برداشت‌ها، تسویه حساب با موکلین، و گزارش‌دهی مطابق مقررات کانون وکلا.",
            "CRM حقوقی هوشمند: مدیریت کامل چرخه مشتری از استعلام اول تا تسویه پرونده، با امتیازدهی خودکار پتانسیل موکلین و پیگیری هوشمند.",
            "بازاریابی حقوقی اتوماتیک: تولید محتوای تخصصی برای وب‌سایت، لینکدین، و نشریه‌های حقوقی بر اساس تخصص و سابقه پرونده‌های وکیل.",
          ],
        },
        training: {
          title: "آموزش کاربری ابزارهای اتوماسیون برای تیم اداری",
          desc: "قدرت‌دهی به دستیاران حقوقی، منشی‌ها، و حسابداران اعتماد:",
          items: [
            "کارگاه کار با سیستم مدیریت پرونده هوشمند و تقویم خودکار دادگاهی.",
            "آموزش تولید سند با هوش مصنوعی: از قالب تا عریضه نهایی در کمتر از ۵ دقیقه.",
            "اصول امنیت اطلاعات، بایگانی دیجیتال، و کار با داشبوردهای مدیریتی دفتر.",
          ],
        },
        dashboards: {
          title: "داشبورد مدیریتی دفتر وکالت (Law Firm Command Center)",
          desc: "نمای یکپارچه و لحظه‌ای از عملکرد کل دفتر:",
          items: [
            "نمای پرنده‌نگر پرونده‌ها: فعال، در انتظار اقدام، نزدیک مهلت، بایگانی‌شده.",
            "داشبورد مالی: درآمد، مطالبات، حساب اعتماد، سودآوری هر وکیل و حوزه تخصصی.",
            "KPIهای بهره‌وری: تعداد پرونده در واحد زمان، میانگین زمان تدارک سند، نرخ موفقیت پرونده‌ها.",
          ],
        },
        keyDeliverables: [
          "سامانه جامع مدیریت پرونده و تقویم دادگاهی (Legal Case Management System)",
          "موتور تولید خودکار اسناد حقوقی (Legal Document Assembly Engine)",
          "ماژول حسابداری اعتماد اتوماتیک مطابق مقررات کانون وکلا",
          "CRM حقوقی با امتیازدهی هوشمند موکلین و پیگیری خودکار",
          "داشبورد مدیریتی Real-time برای مدیر عامل و شرکای دفتر",
        ],
        businessImpact: "کاهش ۹۰٪ زمان کارهای اداری، حذف خطای انسانی در مهلت‌های دادگاهی، افزایش ۳ برابری درآمد به ازای هر وکیل، و رعایت ۱۰۰٪ مقررات کانون وکلا.",
      },
      {
        id: "agents",
        number: "۰۲",
        title: "ایجنت‌ها و مولتی‌ایجنت‌های تخصصی حقوقی",
        englishTitle: "Specialized Legal AI Agents & Multi-Agent Swarms",
        badge: "هوش مصنوعی تصمیم‌گیر برای وکالت",
        accentColor: "emerald",
        tagline: "تحقیق حقوقی، تحلیل قرارداد، پیش‌بینی نتیجه پرونده، و بازاریابی حقوقی با ایجنت‌های خودمختار",
        summary: "قدرت واقعی هوش مصنوعی در وکالت زمانی نمایان می‌شود که ایجنت‌های تخصصی با دانش عمیق حقوق ایران، بین‌المللی، و تخصصی (تجاری، کار، مالکیت، خانواده) به عنوان همکاران دیجیتال وکیل عمل کنند. دیجی نورون ایجنت‌هایی می‌سازد که فکر می‌کنند، تحقیق می‌کنند، و سند می‌نویسند.",
        agents: {
          title: "ایجنت‌های حقوقی تخصصی (Specialized Legal Agents)",
          desc: "هر ایجنت در یک حوزه حقوقی عمیق تسلط دارد و وظیفه خاصی را به طور خودکار انجام می‌دهد:",
          items: [
            "ایجنت تحقیق و استخراج پیشینه قضایی (Legal Research & Precedent Miner Agent): جستجوی معنایی در دادنامه‌های دیوان عدالت اداری، دادگاه‌های عمومی، انقلاب، و مراجع قضایی با استخراج Ratio Decidendi و کاربرد در پرونده جاری.",
            "ایجنت تحلیل و بازبینی قرارداد (Contract Intelligence Agent): تحلیل بند به بند قراردادهای تجاری، EPC، شرکتی، مالکیت، کارگری با استخراج ریسک‌ها، مغایرت‌ها، و پیشنهاد شروط حمایتی.",
            "ایجنت پیش‌بینی نتیجه پرونده (Case Outcome Predictor Agent): مدل‌سازی احتمالاتی بر اساس سابقه قاضی، نوع دعوا، مدارک، و استدلال‌های طرفین برای پیش‌بینی درصد احتمال برد/باخت و تخمین خسارت.",
            "ایجنت بازاریابی و توسعه مشتری حقوقی (Legal Business Development Agent): شناسایی موکلین بالقوه، تحلیل نیازهای حقوقی شرکت‌ها، و تولید پیشنهادی هدفمند خدمات حقوقی.",
          ],
        },
        multiAgents: {
          title: "موجودیت‌های چندعامله برای پرونده‌های پیچیده (Legal Multi-Agent Swarms)",
          desc: "ایجنت‌های همکار که پرونده‌های چندجانبه و پیچیده را به صورت تیمی حل می‌کنند:",
          items: [
            "تیم پرونده تجاری پیچیده (Commercial Litigation Swarm): ایجنت تحقیق حقوقی + ایجنت تحلیل مالی اسناد بانکی + ایجنت تدارک عریضه + ایجنت پیش‌بینی قاضی برای تدوین استراتژی جامع دفاع/دعوی.",
            "تیم بررسی جامع پیش از معامله (M&A Due Diligence Swarm): ایجنت بررسی سهام شرکت هدف + ایجنت حقوقی قراردادها + ایجنت ریسک مالی و تحریمی + ایجنت تدارک گزارش Due Diligence برای خرید/فروش شرکت.",
            "تیم خانواده و ارث (Family & Inheritance Swarm): ایجنت محاسبه سهم ارث + ایجنت تدارک دعوی تقسیم ترکه + ایجنت میانجی‌گری و آشتی برای حل اختلافات خانوادگی بدون دعوی.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی ایجنت‌ها در گردش کار وکالت",
          desc: "قرار دادن ایجنت‌ها در قلب فرآیندهای روزمره وکیل:",
          items: [
            "ترکیب با سیستم مدیریت پرونده: ایجنت‌ها مستقیماً در نرم‌افزار دفتر فعال شده و خروجی را در پرونده مربوطه ذخیره می‌کنند.",
            "API دوطرفه با سامانه‌های قضایی (قلمداد، نظام احراز، سامانه پرونده‌های الکترونیک) برای استعلام خودکار وضعیت پرونده.",
            "ارکستراسیون خودکار: تخصیص وظیفه به ایجنت مناسب بر اساس نوع پرونده، اولویت، و مهلت.",
          ],
        },
        training: {
          title: "آموزش تخصصی کار با ایجنت‌های حقوقی برای وکلا",
          desc: "برنامه‌های آموزشی هدفمند برای تسلط وکلا بر همکاران دیجیتال خود:",
          items: [
            "کارگاه «پرامپت‌نویسی حقوقی پیشرفته»: تکنیک‌های استخراج بهترین خروجی از ایجنت‌های تحقیق، تحلیل قرارداد، و پیش‌بینی پرونده.",
            "دوره «استراتژی‌سازی پرونده با مولتی‌ایجنت»: نحوه هدایت تیم ایجنت‌ها برای پرونده‌های پیچیده چندجانبه.",
            "ماژول «اعتبارسنجی خروجی هوش مصنوعی»: روش‌های کنترل کیفیت، تشخیص هالوسیناسیون حقوقی، و مسئولیت اخلاقی وکیل.",
          ],
        },
        dashboards: {
          title: "داشبورد هوش حقوقی و عملکرد ایجنت‌ها (Legal AI Observatory)",
          desc: "پایش شفاف عملکرد ایجنت‌ها و کیفیت خروجی‌های حقوقی:",
          items: [
            "متریک‌های دقت: دقت استخراج پیشینه قضایی، دقت پیش‌بینی نتیجه، نرخ خطای هالوسیناسیون.",
            "داشبورد بهره‌وری وکیل: زمان صرفه‌جویی شده، تعداد پرونده‌های پردازش شده، رضایت موکل.",
            "نقشه حرارتی تخصص: کدام حوزه حقوقی (تجاری، کار، مالکیت، جنایی) بیشترین استفاده از ایجنت را دارد.",
          ],
        },
        keyDeliverables: [
          "مجموعه ۱۰+ ایجنت حقوقی تخصصی (تحقیق، قرارداد، پیش‌بینی، بازاریابی، خانواده، مالکیت، کار، جنایی، اداری، بین‌الملل)",
          "۳ تیم مولتی‌ایجنت برای دعاوی پیچیده، M&A، و خانواده/ارث",
          "پایگاه دانش حقوقی On-Premise با RAG اختصاصی روی دادنامه‌ها و قوانین ایران",
          "ماژول اعتبارسنجی خروجی (Hallucination Guard) برای امنیت حقوقی",
          "پکیج آموزشی کامل وکلا و دستیاران برای کار با ایجنت‌ها",
        ],
        businessImpact: "کاهش ۸۰٪ زمان تحقیق حقوقی، دقت ۹۵٪ در پیش‌بینی نتیجه پرونده‌های عادی، امکان پذیرش پرونده‌های پیچیده‌تر با تیم کمتر، و مزیت رقابتی منحصر به فرد در بازار وکالت.",
      },
      {
        id: "training",
        number: "۰۳",
        title: "آکادمی هوش مصنوعی برای وکلا و مشاوران حقوقی",
        englishTitle: "Legal AI Academy for Lawyers & Counsel",
        badge: "توانمندسازی سرمایه انسانی حقوقی",
        accentColor: "amber",
        tagline: "آموزش کاربردی، تخصصی و مطمئن: از پرامپت‌نویسی حقوقی تا استقرار On-Premise در دفتر وکالت",
        summary: "هوش مصنوعی جایگزین وکیل نمی‌شود، اما وکیلانی که از هوش مصنوعی استفاده می‌کنند، وکلای دیگر را جایگزین خواهند کرد. آکادمی دیجی نورون برنامه‌های آموزشی منحصراً برای وکلا، قاضی‌ها، مشاوران حقوقی، و تیم‌های اداری دفترها طراحی کرده که مهارت‌های عملی، اخلاقی، و امنیتی را پوشش می‌دهد.",
        agents: {
          title: "ایجنت‌های آموزشی و مساعد یادگیری (Pedagogical AI Agents)",
          desc: "ایجنت‌هایی که فرآیند آموزش را شخصی‌سازی و تسریع می‌کنند:",
          items: [
            "ایجنت منتور حقوقی شخصی (Personal Legal AI Tutor): راهنمای ۲۴ ساعته برای پاسخ به سوالات رویه‌ای، استخراج پیشینه، و تدارک سند در حین یادگیری.",
            "ایجنت شبیه‌سازی پرونده (Case Simulation Agent): ایجاد سناریوهای پرونده واقعی برای تمرین وکلا در محیط امن، با بازخورد فوری روی استدلال و تدارک سند.",
            "ایجنت ارزیابی مهارت (Competency Assessment Agent): سنجش سطح مهارت وکیل در کار با ابزارهای هوش مصنوعی و ارائه مسیر یادگیری شخصی‌سازی‌شده.",
          ],
        },
        multiAgents: {
          title: "سیستم آموزشی چندعامله برای تیم‌های حقوقی",
          desc: "اکوسیستم یادگیری جمعی برای دفترهای وکالت و مشاوره حقوقی:",
          items: [
            "موجودیت کلاس درسی هوشمند: ایجنت مربی + ایجنت همکار تمرین + ایجنت ارزیاب برای برگزاری کارگاه‌های تعاملی مجازی/حضوری.",
            "موجودیت انتقال دانش سازمانی: ذخیره‌سازی بهترین پرامپت‌ها، قالب‌ها، و استراتژی‌های موفق در پایگاه دانش دفتر برای استفاده همه اعضای تیم.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی آموزش در گردش کار روزمره",
          desc: "تبدیل یادگیری به عادت روزانه، نه رویداد یکباره:",
          items: [
            "Micro-learning در لحظه نیاز: ایجنت منتور در نوار کناری سیستم مدیریت پرونده، راهنمای کانتکست‌محور در حین کار.",
            "چالش‌های هفتگی عملی: پرونده‌های شبیه‌سازی شده برای تمرین تیم، با امتیازدهی و گیمیفیکیشن.",
            "گواهی‌نامه تخصصی: اخذ مدرک «وکیل هوشمندسازی‌شده» دیجی نورون معتبر برای نمایش به موکلین.",
          ],
        },
        training: {
          title: "برنامه‌های آموزشی اصلی آکادمی حقوقی",
          desc: "پورتفوی دوره‌های استاندارد و سفارشی دیجی نورون برای وکالت:",
          items: [
            "دوره پایه: «هوش مصنوعی برای وکلا - از صفر تا Hero» (۱۶ ساعت): مبنای LLM، پرامپت‌نویسی حقوقی، امنیت اطلاعات، کار با ایجنت‌های تحقیق و تدارک سند.",
            "دوره پیشرفته: «استراتژی‌سازی پرونده با مولتی‌ایجنت» (۱۲ ساعت): طراحی تیم ایجنت برای دعاوی پیچیده، M&A، داوری، و دعاوی بین‌المللی.",
            "دوره تخصصی: «امنیت، اخلاق و حاکمیت داده در وکالت هوشمند» (۸ ساعت): On-Premise، مسئولیت حرفه‌ای، هالوسیناسیون، و انطباق با مقررات کانون وکلا.",
            "دوره برای تیم اداری: «اتوماسیون دفتر وکالت برای دستیاران و منشی‌ها» (۸ ساعت): تولید سند، تقویم، حسابداری اعتماد، CRM.",
            "کارگاه‌های اختصاصی In-house: طراحی سفارشی بر اساس حوزه تخصصی دفتر (تجاری، مالکیت، خانواده، کار، جنایی، مالی).",
          ],
        },
        dashboards: {
          title: "داشبورد یادگیری و پایش مهارت تیم حقوقی",
          desc: "نظارت بر تسلط تیم روی ابزارهای هوش مصنوعی:",
          items: [
            "پیشرفت فردی و گروهی: ساعات یادگیری، چالش‌های تکمیل شده، سطح مهارت در هر ماژول.",
            "ROI آموزش: مقایسه بهره‌وری پیش و پس از دوره، زمان صرفه‌جویی شده در پرونده‌های واقعی.",
            "گزارش انطباق مهنی: اطمینان از رعایت اصول اخلاق وکالت در استفاده از هوش مصنوعی.",
          ],
        },
        keyDeliverables: [
          "پلتفرم یادگیری LMS اختصاصی دفتر وکالت با محتوای بومی حقوقی",
          "مجموعه ۵۰+ پرامپت تخصصی حقوقی تست‌شده و استانداردسازی‌شده",
          "گواهی‌نامه «وکیل هوشمندسازی‌شده» برای هر وکیل گذرنده",
          "پایگاه دانش سازمانی دفتر (Legal Knowledge Base) با RAG On-Premise",
          "قرارداد پشتیبانی و آپدیت محتوای آموزشی ۱ ساله",
        ],
        businessImpact: "تسلط ۱۰۰٪ تیم روی ابزارهای هوش مصنوعی در ۳۰ روز، کاهش ۷۰٪ خطاهای ناشی از هالوسیناسیون، افزایش چشمگیر اعتماد موکل به خدمات مدرن دفتر، و جایگاه پیشرو در بازار وکالت.",
      },
    ],
    multiAgentOrchestration: {
      badge: "معماری یکپارچه دیجی نورون برای وکالت",
      title: "اکوسیستم چندعامله چگونه",
      titleHighlight: "یک پرونده پیچیده را از اول تا آخر مدیریت می‌کند؟",
      description: "قدرت واقعی زمانی نمایان می‌شود که ایجنت‌های تخصصی حقوقی، مولتی‌ایجنت‌های تیمی، و اتوماسیون اداری در یک ارکستراسیون یکپارچه با هم کار کنند. دیجی نورون این اکوسیستم را برای دفتر وکالت شما طراحی و استقرار می‌دهد:",
      steps: [
        {
          step: "گام ۱",
          agentName: "ایجنت دریافت و دسته‌بندی پرونده",
          role: "Intake & Triage Agent",
          action: "مشخصات موکل، نوع دعوا، مدارک اولیه، و مهلت‌ها را ثبت کرده، حوزه تخصصی (تجاری، کار، مالکیت، ...) را تشخیص داده و اولویت پرونده را تعیین می‌کند.",
        },
        {
          step: "گام ۲",
          agentName: "تیم تحقیق و استراتژی حقوقی",
          role: "Legal Research & Strategy Swarm",
          action: "ایجنت تحقیق پیشینه قضایی + ایجنت تحلیل قرارداد/سند + ایجنت پیش‌بینی قاضی به صورت همزمان فعال شده، استدلال حقوقی، سوابق مرتبط، و استراتژی برد را تدوین می‌کنند.",
        },
        {
          step: "گام ۳",
          agentName: "ایجنت تدارک و تولید سند",
          role: "Document Assembly Agent",
          action: "بر اساس استراتژی تدوین شده، عریضه، پاسخ‌نامه، قرارداد، یا هر سند حقوقی دیگر را به صورت کامل، منسجم، و مطابق آئین‌دادرسی تولید می‌کند.",
        },
        {
          step: "گام ۴",
          agentName: "موجودیت مدیریت و پیگیری پرونده",
          role: "Case Management & Tracking Swarm",
          action: "ایجنت تقویم دادگاهی مهلت‌ها را ثبت، ایجنت حسابداری اعتماد واریزها را پیگیری، و ایجنت CRM موکل را به‌روزرسانی می‌کند. وکیل فقط تصمیم‌های استراتژیک می‌گیرد.",
        },
        {
          step: "گام ۵",
          agentName: "ایجنت بازاریابی و توسعه کسب‌وکار",
          role: "Legal Business Development Agent",
          action: "با تحلیل پرونده‌های موفق، حوزه‌های پرسود، و نیازهای بازار، پیشنهادی هدفمند برای جذب موکلین جدید و توسعه خدمات تولید می‌کند.",
        },
      ],
    },
    comparison: {
      badge: "مقایسه عملکرد",
      title: "وکالت سنتی در برابر",
      titleHighlight: "وکالت هوشمند با دیجی نورون",
      subtitle: "تفاوت جذری در سرعت، دقت، امنیت، و مقیاس‌پذیری با به‌کارگیری هوش مصنوعی تخصصی حقوقی",
      headers: {
        feature: "شاخص عملکردی",
        traditional: "رویکرد سنتی وکالت",
        diginoron: "رویکرد هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        {
          metric: "زمان تحقیق حقوقی و استخراج پیشینه",
          traditional: "ساعات تا روزها جستجوی دستی در سایت‌های قضایی با ریسک غفلت از سوابق کلیدی",
          diginoron: "کمتر از ۲ دقیقه با جستجوی معنایی RAG و استخراج خودکار Ratio Decidendi",
        },
        {
          metric: "تدارک عریضه و اسناد حقوقی پیچیده",
          traditional: "۳ تا ۷ روز کاری وکیل/دستیار با احتمال خطای تایپی، فرمت، و ارجاع",
          diginoron: "کمتر از ۵ دقیقه با موتور تدارک سند هوشمند و کنترل کیفیت خودکار",
        },
        {
          metric: "پیش‌بینی نتیجه پرونده و ریسک",
          traditional: "شهود و تجربه وکیل، بدون مدل‌سازی احتمالاتی و داده‌های قاضی",
          diginoron: "مدل‌سازی احتمالاتی بر اساس ۱۰ هزار+ دادنامه، قاضی، نوع دعوا، و مدارک",
        },
        {
          metric: "مدیریت مهلت‌های دادگاهی و تقویم",
          traditional: "تقویم دستی/اکسل، ریسک بالای انقضای مهلت و ضرر غیرقابل جبران موکل",
          diginoron: "ارکستراسیون خودکار تقویم، هشدار پیشگیرانه، و همگام‌سازی تیم چند نفره",
        },
        {
          metric: "حسابداری اعتماد و تسویه موکلین",
          traditional: "دفترچه دستی/اکسل، تاخیر در تسویه، ریسک انحراف از مقررات کانون وکلا",
          diginoron: "اتوماسیون کامل، گزارش لحظه‌ای، انطباق ۱۰۰٪ با مقررات کانون وکلا",
        },
        {
          metric: "امنیت اطلاعات و محرمانگی موکل",
          traditional: "فایل‌های محلی، ایمیل، کلود عمومی، ریسک نشت داده و نقض محرمانگی",
          diginoron: "استقرار ۱۰۰٪ On-Premise، رمزنگاری سرتاسری، صفر وابستگی به کلود خارجی",
        },
        {
          metric: "بازاریابی و توسعه مشتری حقوقی",
          traditional: "شبکه‌سازی شفاهی، تبلیغات عمومی، بدون تحلیل داده موکلین بالقوه",
          diginoron: "ایجنت توسعه کسب‌وکار: شناسایی هوشمند موکلین، پیشنهادی هدفمند، CRM حقوقی",
        },
        {
          metric: "آموزش و توانمندسازی تیم",
          traditional: "بدون برنامه ساختاری، یادگیری آزمون و خطا، عدم استانداردسازی مهارت",
          diginoron: "آکادمی ساختاری، گواهی‌نامه، منتور هوش مصنوعی ۲۴ ساعته، مسیر یادگیری شخصی",
        },
      ],
    },
    techSecurity: {
      badge: "حاکمیت داده و امنیت وکالت",
      title: "امنیت اطلاعات موکلین و استقرار",
      titleHighlight: "کاملاً امن، On-Premise و بومی",
      description: "پرونده‌ها، مدارک، استراتژی‌ها، و ارتباطات وکیل-موکل، حساس‌ترین داده‌های یک دفتر وکالت هستند. دیجی نورون با معماری Zero-Trust و استقرار بومی، تضمین می‌کند که هیچ دیتایی از حریم دفتر شما خارج نخواهد شد و انطباق کامل با قانون حفاظت از داده‌ها و مقررات کانون وکلا برقرار است.",
      features: [
        {
          title: "استقرار On-Premise و Air-Gapped",
          desc: "اجرای کامل مدل‌های زبانی بزرگ (LLM)، ایجنت‌ها، و پایگاه داده برداری روی سرورهای داخلی دفتر وکالت با قطع کامل دسترسی به اینترنت بیرونی. صفر نشت اطلاعات موکلین.",
        },
        {
          title: "یکپارچگی با سامانه‌های قضایی و کانون وکلا",
          desc: "اتصال امن به سامانه قلمداد، نظام احراز هویت، سامانه پرونده‌های الکترونیک، و پرتال کانون وکلا از طریق APIهای رمزنگاری‌شده و مجوزهای رسمی.",
        },
        {
          title: "انتقال ۱۰۰٪ سورس‌کد، پرامپت‌ها و مالکیت معنوی",
          desc: "پس از استقرار و آموزش تیم، کلیه سورس‌کدها، پرامپت‌های تخصصی حقوقی، مدل‌های شخصی‌سازی‌شده، و پایگاه دانش به دفتر وکالت شما واگذار می‌شود. هیچ وابستگی دائمی به پیمانکار.",
        },
        {
          title: "انطباق با مقررات کانون وکلا و اخلاق وکالت",
          desc: "تمام ایجنت‌ها با درک اصول محرمانگی، منع تضاد منافع، و مسئولیت مهنی وکیل طراحی شده‌اند. ماژول Hallucination Guard مانع استناد به پیشینه‌های کاذب می‌شود.",
        },
        {
          title: "کنترل سطح دسترسی مبتنی بر نقش (RBAC) دقیق",
          desc: "تفکیک دسترسی: وکیل مسئول پرونده، شریک مدیر، دستیار حقوقی، منشی، و حسابدار اعتماد - هر کدام فقط به داده‌های مربوط به نقش خود دسترسی دارند.",
        },
      ],
    },
    faq: {
      badge: "پرسش‌های متداول",
      title: "پاسخ به سوالات کلیدی شما درباره هوشمندسازی وکالت",
      items: [
        {
          q: "هوشمندسازی وکالت دیجی نورون مناسب چه دفترهای وکالتی است؟",
          a: "این خدمات برای دفترهای وکالت متوسط تا بزرگ، مشاوران حقوقی شرکت‌ها، دپارتمان‌های حقوقی سازمان‌ها، و وکلاهای مستقل که حجم پرونده بالا دارند و به دنبال افزایش بهره‌وری، امنیت اطلاعات، و مزیت رقابتی هستند، طراحی شده است. حتی وکلاهای متخصص در حوزه‌های خاص (تجاری، مالکیت، خانواده، کار، جنایی) می‌توانند از ایجنت‌های تخصصی ما بهره‌مند شوند.",
        },
        {
          q: "آیا برای استفاده از ایجنت‌ها باید نرم‌افزارهای فعلی دفتر (اکسل، ورد، سامانه پرونده) را تغییر دهیم؟",
          a: "خیر. ایجنت‌ها و سیستم‌های دیجی نورون به عنوان لایه هوشمند روی ابزارهای موجود شما متصل می‌شوند. ما از طریق API، پلاگین ورد، و اکستنشن مرورگر با محیط کار شما یکپارچه می‌شویم. نیازی به مهاجرت داده یا تغییر فرآیند اصلی نیست.",
        },
        {
          q: "آیا اطلاعات محرمانه موکلین و پرونده‌ها در اینترنت منتشر نمی‌شود؟",
          a: "به هیچ عنوان. ما به دو شیوه عمل می‌کنیم: ۱) استقرار کامل On-Premise روی سرورهای داخلی دفتر شما با قطع دسترسی به اینترنت (Air-Gapped). ۲) نسخه هاست شده با رمزنگاری سرتاسری، NDA بین‌المللی، و عدم استفاده از داده‌ها برای آموزش مدل. انتخاب با شماست.",
        },
        {
          q: "ایجنت‌های هوش مصنوعی چطور از خطا (هالوسیناسیون) در اسناد حقوقی جلوگیری می‌کنند؟",
          a: "ما از معماری RAG (Retrieval-Augmented Generation) با پایگاه دانش بومی دادنامه‌ها و قوانین ایران استفاده می‌کنیم. هر استدلال حقوقی با استناد به متن دقیق قانون/دادنامه تأیید می‌شود. ماژول Hallucination Guard خروجی‌ها را قبل از تحویل به وکیل اعتبارسنجی می‌کند و هر استنادی که در پایگاه دانش وجود نداشته باشد را پرچم می‌زند.",
        },
        {
          q: "دوره پیاده‌سازی، آموزش تیم، و انتقال دانش چقدر زمان می‌برد؟",
          a: "بسته به حجم پرونده و ماژول‌های انتخابی: فاز پایلوت (اتوماسیون اداری + ۳ ایجنت پایه) ۲ تا ۳ هفته. استقرار جامع (تمام ایجنت‌ها، مولتی‌ایجنت‌ها، آکادمی، داشبوردها) ۱ تا ۲ ماه. انتقال دانش و گواهی‌نامه تیم در طول فرآیند و در پایان انجام می‌شود.",
        },
        {
          q: "چگونه می‌توانیم برای ارزیابی نیاز دفتر و دریافت پیش‌نویس راهکار اقدام کنیم؟",
          a: "کافی است فرم مشاوره انتهای همین صفحه را تکمیل نمایید یا با شماره مستقیم دپارتمان حقوقی دیجی نورون (۰۲۱۸۸۲۵۲۴۹۷) تماس حاصل فرمایید. کارشناسان ارشد ما جلسه دمو، عارضه‌یابی اولیه، و ارائه پیش‌نویس پروپوزال را به صورت رایگان هماهنگ می‌کنند.",
        },
        {
          q: "آیا ایجنت‌ها می‌توانند در پرونده‌های بین‌المللی و دعاوی نزد مراجع بین‌المللی هم کار کنند؟",
          a: "بله. ایجنت‌های تخصصی حقوق بین‌الملل، داوری (CISG، کنوانسیون نیویورک، ICC)، و تجارت بین‌المللی در پورتفوی ما موجود است. برای دفترهای وکالت با کلاینت خارجی، ما ماژول‌های چندزبانه و چندمرجعیت را فعال می‌کنیم.",
        },
      ],
    },
  },
  en: {
    metaTitle: "Legal Practice AI Automation & Multi-Agent Systems | DigiNoron",
    metaDesc: "Specialized AI solutions for law firms: Legal office automation (BPA), autonomous legal AI agents & multi-agent swarms, AI training for lawyers, On-Premise deployment with full data sovereignty. Transform your practice with DigiNoron.",
    hero: {
      badge: "DigiNoron Legal Practice AI Division",
      titleStart: "Transforming Law Firms into",
      titleHighlight: "Autonomous Intelligent Organizations",
      titleEnd: "with Legal AI",
      description: "DigiNoron equips law firms with specialized legal AI agents, collaborative multi-agent swarms, end-to-end business process automation (BPA), and practical AI training for lawyers. From case analysis and contract review to court calendar orchestration and trust accounting — all in a secure, On-Premise ecosystem with full IP transfer.",
      ctaConsultation: "Request Legal AI Demo & Roadmap",
      ctaDirectLine: "Direct Legal Inquiries",
      phone: "+61 451 410 352",
      stats: [
        { value: "90%", label: "Reduction in Case Analysis Time", desc: "Key insights extraction and risk prediction in minutes" },
        { value: "3x", label: "Lawyer Productivity Increase", desc: "Eliminating repetitive work, focusing on case strategy" },
        { value: "100%", label: "Data Security & Confidentiality", desc: "On-Premise deployment, zero data leaves your firm" },
        { value: "Zero", label: "Vendor Lock-in Dependency", desc: "Full source code, prompts, and knowledge transfer to your team" },
      ],
    },
    pillarsSection: {
      badge: "Three Strategic Pillars of DigiNoron Legal AI",
      title: "Specialized DigiNoron Services in",
      titleHighlight: "Legal Practice Intelligence",
      subtitle: "We deliver a unified 5-dimensional framework across every pillar: Autonomous Legal Agents, Collaborative Multi-Agent Swarms, Legal Business Process Automation, Specialized Lawyer Training, and Executive BI Dashboards.",
      tabLabels: {
        all: "All Legal AI Services",
        automation: "1. Law Office Automation (BPA)",
        agents: "2. Legal AI Agents & Multi-Agents",
        training: "3. AI Training for Lawyers",
      },
      axesLabels: {
        agents: "Autonomous Specialized Legal Agents",
        multiAgents: "Collaborative Legal Multi-Agent Swarms",
        processOptimization: "Legal Business Process Automation (BPA)",
        training: "Legal AI Training & Capacity Building",
        dashboards: "Law Firm BI & Decision Dashboards",
        deliverables: "Tangible Deliverables",
        impact: "Measurable Business Impact",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Comprehensive Law Office Automation (Legal BPA)",
        englishTitle: "Law Office Business Process Automation",
        badge: "Administrative & Process Intelligence",
        accentColor: "indigo",
        tagline: "From case management and court calendars to trust accounting and legal marketing — fully automated",
        summary: "Law firms face high volumes of repetitive administrative work, complex court calendar management, document preparation, and trust accounting compliance. DigiNoron automates these processes end-to-end with intelligent BPA, letting lawyers focus solely on strategy and counsel.",
        agents: {
          title: "Administrative & Case Automation Agents",
          desc: "Specialized agents eliminating repetitive work and enabling smart office management:",
          items: [
            "Smart Case Manager Agent: Automatic tracking of case stages, deadlines, court hearings, and notifications with proactive alerts for expiring statutory deadlines.",
            "Document Assembly Agent: Automated generation of powers of attorney, petitions, responses, contracts, and legal documents from standard templates and client data in seconds.",
            "Court Calendar Orchestration Agent: Multi-lawyer calendar synchronization, hearing conflict resolution, and optimized court visit routing.",
          ],
        },
        multiAgents: {
          title: "Collaborative Entities for Full Case Lifecycle Management",
          desc: "A network of agents managing the complete case lifecycle collaboratively:",
          items: [
            "3-Way Orchestration: Case Intake Agent + Legal Research Agent + Document Assembly Agent for end-to-end petition drafting from filing to appeal.",
            "Compliance Swarm: Automated monitoring of procedural compliance with Civil Procedure Code, Criminal Procedure, and Labor Law with instant deviation alerts.",
          ],
        },
        processOptimization: {
          title: "Optimizing Administrative, Financial & Marketing Processes",
          desc: "Transforming the law firm into an efficient, scalable organization:",
          items: [
            "Trust Accounting Automation: Automated recording of deposits, withdrawals, client settlements, and Bar Association compliant reporting.",
            "Legal CRM Intelligence: Complete client lifecycle management from first inquiry to case closure, with automated lead scoring and smart follow-up.",
            "Automated Legal Marketing: Specialized content generation for website, LinkedIn, and legal publications based on lawyer expertise and case history.",
          ],
        },
        training: {
          title: "Automation Tools Training for Administrative Teams",
          desc: "Empowering legal assistants, secretaries, and trust accountants:",
          items: [
            "Workshop: Smart Case Management System & Automated Court Calendar.",
            "Training: AI Document Generation — from template to final petition in under 5 minutes.",
            "Principles: Data security, digital archiving, and working with firm management dashboards.",
          ],
        },
        dashboards: {
          title: "Law Firm Command Center (Executive Dashboard)",
          desc: "Unified real-time view of entire firm performance:",
          items: [
            "Bird's-eye case view: Active, pending action, near deadline, archived.",
            "Financial Dashboard: Revenue, receivables, trust accounts, profitability per lawyer and practice area.",
            "Productivity KPIs: Cases per time unit, average document prep time, case success rates.",
          ],
        },
        keyDeliverables: [
          "Comprehensive Legal Case Management & Court Calendar System",
          "Legal Document Assembly Engine (Automated Document Generation)",
          "Automated Trust Accounting Module (Bar Association Compliant)",
          "Legal CRM with Smart Lead Scoring & Automated Follow-up",
          "Real-time Executive Dashboard for Managing Partners",
        ],
        businessImpact: "90% reduction in administrative time, elimination of human error in court deadlines, 3x revenue per lawyer, and 100% Bar Association regulatory compliance.",
      },
      {
        id: "agents",
        number: "02",
        title: "Specialized Legal AI Agents & Multi-Agent Swarms",
        englishTitle: "Specialized Legal AI Agents & Multi-Agent Swarms",
        badge: "Decision Intelligence for Legal Practice",
        accentColor: "emerald",
        tagline: "Legal research, contract analysis, case outcome prediction, and legal marketing with autonomous agents",
        summary: "The true power of AI in law emerges when specialized agents with deep knowledge of Iranian law, international law, and practice areas (commercial, labor, property, family) act as digital associates. DigiNoron builds agents that think, research, and draft.",
        agents: {
          title: "Specialized Legal Agents",
          desc: "Each agent masters a legal domain and executes specific tasks autonomously:",
          items: [
            "Legal Research & Precedent Miner Agent: Semantic search across Administrative Justice Court, General Courts, Revolutionary Courts, and judicial references with Ratio Decidendi extraction and application to current case.",
            "Contract Intelligence Agent: Clause-by-clause analysis of commercial, EPC, corporate, property, labor contracts with risk extraction, inconsistencies, and protective clause recommendations.",
            "Case Outcome Predictor Agent: Probabilistic modeling based on judge history, case type, evidence, and party arguments to predict win/loss probability and damages estimation.",
            "Legal Business Development Agent: Prospective client identification, corporate legal need analysis, and targeted legal service proposal generation.",
          ],
        },
        multiAgents: {
          title: "Legal Multi-Agent Swarms for Complex Matters",
          desc: "Collaborative agents solving complex multi-party cases as a team:",
          items: [
            "Complex Commercial Litigation Swarm: Legal Research Agent + Financial Document Analysis Agent + Document Assembly Agent + Judge Prediction Agent for comprehensive defense/plaintiff strategy.",
            "M&A Due Diligence Swarm: Target Entity Review Agent + Contract Legal Agent + Financial & Sanctions Risk Agent + Due Diligence Report Agent for buy/sell transactions.",
            "Family & Inheritance Swarm: Inheritance Share Calculator Agent + Partition Petition Agent + Mediation/Conciliation Agent for resolving family disputes without litigation.",
          ],
        },
        processOptimization: {
          title: "Integrating Agents into Daily Legal Workflows",
          desc: "Embedding agents at the heart of lawyers' daily routines:",
          items: [
            "Integration with Case Management System: Agents operate directly in firm software, storing outputs in relevant case files.",
            "Two-way APIs with Judicial Systems (Ghalamdad, Nizam Ehraz, Electronic Case Systems) for automated case status queries.",
            "Auto-orchestration: Task routing to appropriate agent based on case type, priority, and deadline.",
          ],
        },
        training: {
          title: "Specialized Training for Lawyers on Legal AI Agents",
          desc: "Targeted programs for lawyer mastery of their digital associates:",
          items: [
            "Workshop: \"Advanced Legal Prompt Engineering\" — techniques for optimal output from research, contract analysis, and prediction agents.",
            "Course: \"Case Strategy with Multi-Agents\" — directing agent swarms for complex multi-party matters.",
            "Module: \"AI Output Validation\" — quality control, legal hallucination detection, and lawyer ethical responsibility.",
          ],
        },
        dashboards: {
          title: "Legal AI Observatory (Agent Performance Dashboard)",
          desc: "Transparent monitoring of agent performance and legal output quality:",
          items: [
            "Accuracy Metrics: Precedent extraction accuracy, prediction accuracy, hallucination error rate.",
            "Lawyer Productivity Dashboard: Time saved, cases processed, client satisfaction.",
            "Practice Area Heatmap: Which legal domains (commercial, labor, property, criminal) see highest agent utilization.",
          ],
        },
        keyDeliverables: [
          "10+ Specialized Legal Agents (Research, Contracts, Prediction, Marketing, Family, Property, Labor, Criminal, Admin, International)",
          "3 Multi-Agent Swarms for Complex Litigation, M&A, and Family/Inheritance",
          "On-Premise Legal Knowledge Base with Custom RAG on Iranian Case Law & Statutes",
          "Hallucination Guard Module for Legal Output Validation",
          "Complete Lawyer & Staff Training Package for Agent Operations",
        ],
        businessImpact: "80% reduction in legal research time, 95% accuracy in routine case outcome prediction, ability to handle complex cases with smaller teams, and unique competitive advantage in legal market.",
      },
      {
        id: "training",
        number: "03",
        title: "Legal AI Academy for Lawyers & Counsel",
        englishTitle: "Legal AI Academy for Lawyers & Counsel",
        badge: "Legal Human Capital Empowerment",
        accentColor: "amber",
        tagline: "Practical, specialized, and secure training: from legal prompt engineering to On-Premise deployment in your firm",
        summary: "AI won't replace lawyers, but lawyers who use AI will replace those who don't. DigiNoron Academy designs programs exclusively for lawyers, judges, legal counsel, and law firm admin teams — covering practical, ethical, and security skills.",
        agents: {
          title: "Pedagogical AI Agents for Accelerated Learning",
          desc: "Agents that personalize and accelerate the learning journey:",
          items: [
            "Personal Legal AI Tutor: 24/7 guide for procedural questions, precedent extraction, and document drafting during learning.",
            "Case Simulation Agent: Realistic case scenarios for safe practice with instant feedback on reasoning and drafting.",
            "Competency Assessment Agent: Measuring lawyer proficiency with AI tools and delivering personalized learning paths.",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Learning System for Legal Teams",
          desc: "Collective learning ecosystem for law firms and legal departments:",
          items: [
            "Smart Classroom Swarm: Instructor Agent + Practice Peer Agent + Evaluator Agent for interactive virtual/in-person workshops.",
            "Organizational Knowledge Transfer Swarm: Capturing best prompts, templates, and successful strategies in firm knowledge base for team-wide reuse.",
          ],
        },
        processOptimization: {
          title: "Embedding Learning into Daily Workflows",
          desc: "Making learning a daily habit, not a one-time event:",
          items: [
            "Just-in-time Micro-learning: Tutor agent in case management sidebar providing context-aware guidance during work.",
            "Weekly Practical Challenges: Simulated cases for team practice with gamification and scoring.",
            "Certification: \"AI-Empowered Lawyer\" credential from DigiNoron for client-facing credibility.",
          ],
        },
        training: {
          title: "Core Legal AI Academy Programs",
          desc: "DigiNoron's standard and custom programs for legal practice:",
          items: [
            "Foundation: \"AI for Lawyers — Zero to Hero\" (16 hrs): LLM fundamentals, legal prompt engineering, data security, research & drafting agents.",
            "Advanced: \"Case Strategy with Multi-Agents\" (12 hrs): Designing agent swarms for complex litigation, M&A, arbitration, cross-border matters.",
            "Specialized: \"Security, Ethics & Data Governance in Legal AI\" (8 hrs): On-Premise, NDAs, professional responsibility, hallucination, Bar compliance.",
            "Admin Team: \"Law Office Automation for Assistants & Secretaries\" (8 hrs): Document generation, calendar, trust accounting, CRM.",
            "Custom In-House Workshops: Tailored to firm practice areas (Commercial, Property, Family, Labor, Criminal, Financial).",
          ],
        },
        dashboards: {
          title: "Team Learning & Skill Tracking Dashboard",
          desc: "Visibility into team mastery of AI tools:",
          items: [
            "Individual & Team Progress: Learning hours, challenges completed, skill level per module.",
            "Training ROI: Pre/post productivity comparison, time saved on real cases.",
            "Professional Compliance Report: Ensuring legal ethics compliance in AI usage.",
          ],
        },
        keyDeliverables: [
          "Firm-branded LMS with localized legal content",
          "50+ Battle-tested Specialized Legal Prompts (Standardized)",
          "\"AI-Empowered Lawyer\" Certification for each passing lawyer",
          "Firm Legal Knowledge Base with On-Premise RAG",
          "1-Year Content Updates & Support Agreement",
        ],
        businessImpact: "100% team proficiency in 30 days, 70% reduction in hallucination errors, dramatically increased client trust in modern services, and market leadership positioning.",
      },
    ],
    multiAgentOrchestration: {
      badge: "DigiNoron Unified Architecture for Legal Practice",
      title: "How the Multi-Agent Ecosystem",
      titleHighlight: "Manages a Complex Case End-to-End",
      description: "True power emerges when specialized legal agents, multi-agent swarms, and administrative automation work in unified orchestration. DigiNoron designs and deploys this ecosystem for your law firm:",
      steps: [
        {
          step: "Step 1",
          agentName: "Case Intake & Triage Agent",
          role: "Intake & Triage Agent",
          action: "Captures client details, case type, initial documents, and deadlines; identifies practice area (commercial, labor, property, etc.) and assigns case priority.",
        },
        {
          step: "Step 2",
          agentName: "Legal Research & Strategy Swarm",
          role: "Legal Research & Strategy Swarm",
          action: "Precedent Miner Agent + Contract Analysis Agent + Judge Prediction Agent activate simultaneously to build legal reasoning, extract binding precedents, and formulate winning strategy.",
        },
        {
          step: "Step 3",
          agentName: "Document Assembly Agent",
          role: "Document Assembly Agent",
          action: "Generates complete, coherent, procedurally-compliant petitions, responses, contracts, or any legal document based on the formulated strategy.",
        },
        {
          step: "Step 4",
          agentName: "Case Management & Tracking Swarm",
          role: "Case Management & Tracking Swarm",
          action: "Court Calendar Agent logs deadlines, Trust Accounting Agent tracks deposits, CRM Agent updates client records. Lawyer only makes strategic decisions.",
        },
        {
          step: "Step 5",
          agentName: "Legal Business Development Agent",
          role: "Legal Business Development Agent",
          action: "Analyzes successful cases, profitable practice areas, and market needs to generate targeted proposals for new client acquisition and service expansion.",
        },
      ],
    },
    comparison: {
      badge: "Performance Comparison",
      title: "Traditional Law Practice vs.",
      titleHighlight: "Intelligent Legal Practice with DigiNoron",
      subtitle: "Fundamental differences in speed, accuracy, security, and scalability with specialized Legal AI",
      headers: {
        feature: "Performance Metric",
        traditional: "Traditional Law Practice",
        diginoron: "Intelligent Practice with DigiNoron Agents",
      },
      rows: [
        {
          metric: "Legal Research & Precedent Extraction Time",
          traditional: "Hours to days of manual search on judicial portals with risk of missing key precedents",
          diginoron: "Under 2 minutes with semantic RAG search and automatic Ratio Decidendi extraction",
        },
        {
          metric: "Complex Legal Document Preparation",
          traditional: "3-7 business days by lawyer/assistant with typo, formatting, and citation error risk",
          diginoron: "Under 5 minutes with Smart Document Assembly Engine and automated quality control",
        },
        {
          metric: "Case Outcome Prediction & Risk Assessment",
          traditional: "Lawyer intuition and experience, no probabilistic modeling or judge analytics",
          diginoron: "Probabilistic modeling based on 10,000+ judgments, judge history, case type, and evidence",
        },
        {
          metric: "Court Deadline & Calendar Management",
          traditional: "Manual calendar/Excel, high risk of missed deadlines and irreversible client harm",
          diginoron: "Automated orchestration, proactive alerts, multi-lawyer team synchronization",
        },
        {
          metric: "Trust Accounting & Client Settlement",
          traditional: "Manual ledger/Excel, delayed settlements, Bar Association compliance risk",
          diginoron: "Full automation, real-time reporting, 100% Bar Association regulatory compliance",
        },
        {
          metric: "Client Data Security & Confidentiality",
          traditional: "Local files, email, public cloud — data leak risk and breach of attorney-client privilege",
          diginoron: "100% On-Premise deployment, end-to-end encryption, zero external cloud dependency",
        },
        {
          metric: "Legal Marketing & Business Development",
          traditional: "Word-of-mouth, generic advertising, no data-driven prospective client analysis",
          diginoron: "Business Development Agent: smart client identification, targeted proposals, Legal CRM",
        },
        {
          metric: "Team Training & Skill Standardization",
          traditional: "No structured program, trial-and-error learning, no skill standardization",
          diginoron: "Structured Academy, certification, 24/7 AI tutor, personalized learning paths",
        },
      ],
    },
    techSecurity: {
      badge: "Data Sovereignty & Legal Practice Security",
      title: "Client Data Security & Deployment",
      titleHighlight: "Fully Secure, On-Premise & Sovereign",
      description: "Case files, documents, strategies, and attorney-client communications are the most sensitive assets of a law firm. DigiNoron's Zero-Trust architecture and sovereign deployment guarantee zero data leaves your firm, with full compliance with data protection laws and Bar Association regulations.",
      features: [
        {
          title: "On-Premise & Air-Gapped Deployment",
          desc: "Full execution of LLMs, agents, and vector databases on your firm's internal servers with complete internet disconnect. Zero client data leakage.",
        },
        {
          title: "Integration with Judicial Systems & Bar Association",
          desc: "Secure connectivity to Ghalamdad, Nizam Ehraz, Electronic Case Systems, and Bar Association portal via encrypted APIs with official authorizations.",
        },
        {
          title: "100% Source Code, Prompts & IP Transfer",
          desc: "After deployment and team training, all source code, specialized legal prompts, customized models, and knowledge base transfer to your firm. Zero ongoing vendor dependency.",
        },
        {
          title: "Bar Association & Legal Ethics Compliance",
          desc: "All agents designed with understanding of attorney-client privilege, conflict of interest rules, and professional responsibility. Hallucination Guard prevents citation of fabricated precedents.",
        },
        {
          title: "Granular Role-Based Access Control (RBAC)",
          desc: "Differentiated access: Responsible Lawyer, Managing Partner, Legal Assistant, Secretary, Trust Accountant — each accesses only data relevant to their role.",
        },
      ],
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "Answers to Your Key Questions About Legal Practice AI",
      items: [
        {
          q: "Which law firms is DigiNoron Legal AI suitable for?",
          a: "Designed for mid-to-large law firms, corporate legal counsel, organizational legal departments, and solo practitioners with high caseloads seeking productivity gains, data security, and competitive advantage. Even specialists in specific areas (commercial, property, family, labor, criminal) benefit from our domain-specific agents.",
        },
        {
          q: "Do we need to replace our current software (Excel, Word, case management systems)?",
          a: "No. DigiNoron agents integrate as an intelligent layer over your existing tools. We connect via API, Word plugins, and browser extensions to your work environment. No data migration or core process changes required.",
        },
        {
          q: "Will confidential client and case data be exposed on the internet?",
          a: "Absolutely not. We operate in two modes: 1) Full On-Premise deployment on your internal servers with air-gapped internet disconnect. 2) Hosted version with end-to-end encryption, international NDAs, and no data usage for model training. You choose.",
        },
        {
          q: "How do AI agents prevent errors (hallucination) in legal documents?",
          a: "We use RAG (Retrieval-Augmented Generation) with a local knowledge base of Iranian judgments and statutes. Every legal reasoning is verified against exact statute/judgment text. The Hallucination Guard module validates outputs before lawyer delivery, flagging any citation not in the knowledge base.",
        },
        {
          q: "How long does implementation, team training, and knowledge transfer take?",
          a: "Depends on caseload and modules: Pilot phase (admin automation + 3 core agents) 2-3 weeks. Full deployment (all agents, swarms, academy, dashboards) 1-2 months. Knowledge transfer and certification occur throughout and at completion.",
        },
        {
          q: "How can we request a needs assessment and draft proposal for our firm?",
          a: "Simply complete the consultation form at the bottom of this page or call DigiNoron Legal Division directly (+61 451 410 352). Our senior consultants will arrange a free demo, initial assessment, and draft proposal at no cost.",
        },
        {
          q: "Can agents handle international matters and foreign jurisdictions?",
          a: "Yes. Specialized agents for international law, conventions (CISG, New York Convention, ICC), and cross-border commerce are in our portfolio. For firms with international clients, we activate multilingual and multi-jurisdiction modules.",
        },
      ],
    },
  },
  ar: {
    metaTitle: "أتمتة ممارسة المحاماة والوكلاء المتعددون بالذكاء الاصطناعي | ديجي نورون",
    metaDesc: "حلول الذكاء الاصطناعي المتخصصة لمكاتب المحاماة: أتمتة المكتب القانوني (BPA)، وكلاء الذكاء الاصطناعي القانونيين المستقلون وأنظمة الوكلاء المتعددين، تدريب المحامين على الذكاء الاصطناعي، النشر المحلي مع سيادة كاملة للبيانات.",
    hero: {
      badge: "قطاع ذكاء اصطناعي ممارسة المحاماة - ديجي نورون",
      titleStart: "تحويل مكاتب المحاماة إلى",
      titleHighlight: "منظمات ذكية ذاتية الاستقلالية",
      titleEnd: "بالذكاء الاصطناعي القانوني",
      description: "تجهز ديجي نورون مكاتب المحاماة بوكلاء ذكاء اصطناعي قانونيين متخصصين، أسراب وكلاء متعددين متعاونة، أتمتة العمليات التجارية الشاملة (BPA)، وتدريب عملي على الذكاء الاصطناعي للمحامين. من تحليل القضايا ومراجعة العقود إلى تنسيق تقويم المحاكم والحسابات الائتمانية — كلها في نظام بيئي محلي آمن مع نقل كامل للملكية الفكرية.",
      ctaConsultation: "طلب عرض توضيحي وخارطة طريق للمحاماة الذكية",
      ctaDirectLine: "استفسارات قانونية مباشرة",
      phone: "+61 451 410 352",
      stats: [
        { value: "٩٠٪", label: "تقليل وقت تحليل القضايا", desc: "استخراج الأفكار الرئيسية وتوقع المخاطر في دقائق" },
        { value: "٣x", label: "زيادة إنتاجية المحامي", desc: "إلغاء الأعمال المتكررة والتركيز على استراتيجية القضية" },
        { value: "١٠٠٪", label: "أمان البيانات والسرية", desc: "النشر المحلي، صفر بيانات تغادر مكتبك" },
        { value: "صفر", label: "الاعتمادية على المورد الخارجي", desc: "نقل كامل للشيفرة المصدرية، البرومبتات، والمعرفة لفريقك" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز استراتيجية لذكاء اصطناعي المحاماة في ديجي نورون",
      title: "خدمات ديجي نورون المتخصصة في",
      titleHighlight: "ذكاء ممارسة المحاماة",
      subtitle: "نقدم إطاراً موحداً من ٥ أبعاد عبر كل ركيزة: وكلاء قانونيين مستقلين، أسراب وكلاء متعددين متعاونة، أتمتة العمليات القانونية، تدريب متخصص للمحامين، ولوحات معلومات تنفيذية.",
      tabLabels: {
        all: "كل خدمات المحاماة الذكية",
        automation: "١. أتمتة مكتب المحاماة (BPA)",
        agents: "٢. وكلاء الذكاء الاصطناعي القانونيين وأنظمة الوكلاء المتعددين",
        training: "٣. تدريب الذكاء الاصطناعي للمحامين",
      },
      axesLabels: {
        agents: "وكلاء قانونيين متخصصين مستقلين",
        multiAgents: "أسراب وكلاء قانونيين متعددين متعاونة",
        processOptimization: "أتمتة العمليات التجارية للمحاماة (BPA)",
        training: "بناء القدرات والتدريب على الذكاء الاصطناعي القانوني",
        dashboards: "لوحات معلومات الأعمال والقرارات للمكاتب القانونية",
        deliverables: "المخرجات الملموسة",
        impact: "التأثير القابل للقياس على الأعمال",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "١",
        title: "أتمتة شاملة لمكتب المحاماة (Legal BPA)",
        englishTitle: "Law Office Business Process Automation",
        badge: "ذكاء إداري وعملياتي",
        accentColor: "indigo",
        tagline: "من إدارة القضايا وتقويم المحاكم إلى الحسابات الائتمانية والتسويق القانوني — كلها مؤتمتة",
        summary: "تواجه مكاتب المحاماة أحجاماً كبيرة من الأعمال الإدارية المتكررة، وإدارة تقويم المحاكم المعقدة، وإعداد الوثائق، والامتثال للحسابات الائتمانية. تقوم ديجي نورون بأتمتة هذه العمليات من النهاية للنهاية باستخدام BPA الذكي، مما يتيح للمحامين التركيز فقط على الاستراتيجية والمشورة.",
        agents: {
          title: "وكلاء أتمتة القضايا والإدارة",
          desc: "وكلاء متخصصون لإلغاء العمل المتكرر وتمكين الإدارة الذكية للمكتب:",
          items: [
            "وكيل إدارة القضايا الذكي: تتبع تلقائي لمراحل القضية، المواعيد النهائية، جلسات المحكمة، والإشعارات مع تنبيهات استباقية لانتهاء المواعيد القانونية.",
            "وكيل تجميع الوثائق: توليد تلقائي للوكالات، العرائض، الردود، العقود، والوثائق القانونية من قوالب قياسية وبيانات العميل في ثوانٍ.",
            "وكيل تنسيق تقويم المحاكم: مزامنة تقويمات عدة محامين، حل تعارض الجلسات، وتحسين مسارات زيارة المحاكم.",
          ],
        },
        multiAgents: {
          title: "كيانات متعاونة لإدارة دورة حياة القضية الكاملة",
          desc: "شبكة من الوكلاء تدير دورة حياة القضية الكاملة بشكل تعاوني:",
          items: [
            "تنسيق ثلاثي: وكيل استقبال القضية + وكيل البحث القانوني + وكيل تجميع الوثائق لصياغة العريضة من الإيداع للاستئناف.",
            "سرب الامتثال: رصد آلي للامتثال الإجرائي لقانون المرافعات المدنية، قانون الإجراءات الجنائية، وقانون العمل مع تنبيهات فورية عند أي انحراف.",
          ],
        },
        processOptimization: {
          title: "تحسين العمليات الإدارية، المالية والتسويقية",
          desc: "تحويل مكتب المحاماة إلى منظمة كفؤة وقابلة للتوسع:",
          items: [
            "أتمتة الحسابات الائتمانية: تسجيل آلي للودائع، السحوبات، تسويات العملاء، والتقارير المطابقة لنقابة المحامين.",
            "CRM قانوني ذكي: إدارة كاملة لدورة حياة العميل من الاستفسار الأول لإغلاق القضية، مع تقييم آلي للعملاء المحتملين ومتابعة ذكية.",
            "التسويق القانوني الآلي: توليد محتوى متخصص للموقع، لينكد إن، والمنشورات القانونية بناءً على خبرة المحامي وتاريخ القضايا.",
          ],
        },
        training: {
          title: "تدريب أدوات الأتمتة للفرق الإدارية",
          desc: "تمكين المساعدين القانونيين، الأمناء، ومحاسبي الحسابات الائتمانية:",
          items: [
            "ورشة: نظام إدارة القضايا الذكي وتقويم المحاكم الآلي.",
            "تدريب: توليد الوثائق بالذكاء الاصطناعي — من القالب للعريضة النهائية في أقل من ٥ دقائق.",
            "مبادئ: أمان البيانات، الأرشفة الرقمية، والعمل مع لوحات معلومات إدارة المكتب.",
          ],
        },
        dashboards: {
          title: "مركز قيادة مكتب المحاماة (لوحة معلومات تنفيذية)",
          desc: "نظرة موحدة آنية لأداء المكتب بالكامل:",
          items: [
            "نظرة شاملة للقضايا: نشطة، بانتظار إجراء، قريبة من الموعد النهائي، مؤرشفة.",
            "لوحة معلومات مالية: الإيرادات، المستحقات، الحسابات الائتمانية، الربحية لكل محامي ومجال ممارسة.",
            "مؤشرات إنتاجية: قضايا لكل وحدة زمنية، متوسط وقت إعداد الوثيقة، نسب نجاح القضايا.",
          ],
        },
        keyDeliverables: [
          "نظام شامل لإدارة القضايا وتقويم المحاكم القانوني",
          "محرك تجميع الوثائق القانونية (توليد آلي للوثائق)",
          "وحدة حسابات ائتمانية آلية مطابقة لنقابة المحامين",
          "CRM قانوني مع تقييم ذكي للعملاء المحتملين ومتابعة آلية",
          "لوحة معلومات تنفيذية آنية للشركاء المديرين",
        ],
        businessImpact: "تقليل ٩٠٪ من الوقت الإداري، إلغاء الخطأ البشري في المواعيد القضائية، زيادة ٣ أضعاف في الإيرادات لكل محامي، وامتثال ١٠٠٪ للوائح نقابة المحامين.",
      },
      {
        id: "agents",
        number: "٢",
        title: "وكلاء الذكاء الاصطناعي القانونيين المتخصصين وأنظمة الوكلاء المتعددين",
        englishTitle: "Specialized Legal AI Agents & Multi-Agent Swarms",
        badge: "ذكاء اتخاذ القرار للممارسة القانونية",
        accentColor: "emerald",
        tagline: "البحث القانوني، تحليل العقود، توقع نتائج القضايا، والتسويق القانوني بوكلاء مستقلين",
        summary: "تظهر القوة الحقيقية للذكاء الاصطناعي في القانون عندما يعمل وكلاء متخصصون بمعرفة عميقة بالقانون الإيراني، القانون الدولي، ومجالات الممارسة (تجاري، عمالي، عقاري، أسري) كزملاء رقميين للمحامي. تبني ديجي نورون وكلاء يفكرون، يبحثون، ويصيغون.",
        agents: {
          title: "وكلاء قانونيين متخصصين",
          desc: "كل وكيل يتقن مجالاً قانونياً وينفذ مهام محددة ذاتياً:",
          items: [
            "وكيل البحث القانوني واستخراج السوابق: بحث دلالي في محكمة العدل الإدارية، المحاكم العامة، محاكم الثورة، والمراجع القضائية مع استخراج Ratio Decidendi وتطبيقه على القضية الحالية.",
            "وكيل ذكاء العقود: تحليل بند ببند للعقود التجارية، EPC، الشركات، العقارية، العمالية مع استخراج المخاطر، التناقضات، وتوصيات البنود الحمائية.",
            "وكيل توقع نتائج القضية: نمذجة احتمالية بناءً على تاريخ القاضي، نوع القضية، الأدلة، وحجج الأطراف لتوقع احتمالية الربح/الخسارة وتقدير التعويضات.",
            "وكيل تطوير الأعمال القانوني: تحديد العملاء المحتملين، تحليل احتياجات الشركات القانونية، وتوليد عروض خدمات قانونية مستهدفة.",
          ],
        },
        multiAgents: {
          title: "أسراب وكلاء متعددين للقضايا المعقدة",
          desc: "وكلاء متعاونون يحلون القضايا المعقدة متعددة الأطراف كفريق:",
          items: [
            "سرب التقاضي التجاري المعقد: وكيل البحث القانوني + وكيل تحليل الوثائق المالية + وكيل تجميع الوثائق + وكيل توقع القاضي لاستراتيجية دفاع/مدعي شاملة.",
            "سرب العناية الواجبة للاندماج والاستحواذ: وكيل مراجعة الكيان المستهدف + وكيل العقود القانوني + وكيل المخاطر المالية والتحريمية + وكيل تقرير العناية الواجبة لعمليات الشراء/البيع.",
            "سرب الأسرة والميراث: وكيل حساب حصص الميراث + وكيل عريضة القسمة + وكيل الوساطة والصلح لحل النزاعات الأسرية دون تقاضي.",
          ],
        },
        processOptimization: {
          title: "دمج الوكلاء في سير العمل القانوني اليومي",
          desc: "وضع الوكلاء في قلب روتين المحامين اليومي:",
          items: [
            "التكامل مع نظام إدارة القضايا: الوكلاء يعملون مباشرة في برمجيات المكتب، مع تخزين المخرجات في ملفات القضايا ذات الصلة.",
            "APIs ثنائية الاتجاه مع الأنظمة القضائية (قلمداد، نظام الإحraz، أنظمة القضايا الإلكترونية) لاستعلامات آلية لحالة القضية.",
            "تنسيق آلي: توجيه المهمة للوكيل المناسب بناءً على نوع القضية، الأولوية، والموعد النهائي.",
          ],
        },
        training: {
          title: "تدريب متخصص للمحامين على وكلاء الذكاء الاصطناعي القانونيين",
          desc: "برامج مستهدفة لإتقان المحامين لزملائهم الرقميين:",
          items: [
            "ورشة: \"هندسة البرومبت القانونية المتقدمة\" — تقنيات للحصول على أفضل مخرجات من وكلاء البحث، تحليل العقود، والتوقع.",
            "دورة: \"استراتيجية القضية مع الوكلاء المتعددين\" — توجيه أسراب الوكلاء للقضايا المعقدة متعددة الأطراف.",
            "وحدة: \"التحقق من مخرجات الذكاء الاصطناعي\" — ضبط الجودة، كشف الهلوسة القانونية، والمسؤولية الأخلاقية للمحامي.",
          ],
        },
        dashboards: {
          title: "مرصد الذكاء الاصطناعي القانوني (لوحة أداء الوكلاء)",
          desc: "رصد شفاف لأداء الوكلاء وجودة المخرجات القانونية:",
          items: [
            "مقاييس الدقة: دقة استخراج السوابق، دقة التوقع، معدل خطأ الهلوسة.",
            "لوحة إنتاجية المحامي: الوقت الموفر، القضايا المعالجة، رضا العميل.",
            "خريطة حرارية للممارسة: أي المجالات القانونية (تجاري، عمالي، عقاري، جنائي) تشهد أعلى استخدام للوكلاء.",
          ],
        },
        keyDeliverables: [
          "١٠+ وكلاء قانونيين متخصصين (بحث، عقود، توقع، تسويق، أسرة، عقاري، عمالي، جنائي، إداري، دولي)",
          "٣ أسراب وكلاء متعددين للتقاضي المعقد، الاندماج والاستحواذ، والأسرة/الميراث",
          "قاعدة معرفة قانونية محلية مع RAG مخصص على السوابق والقوانين الإيرانية",
          "وحدة حارس الهلوسة لتحقق مخرجات القانون",
          "حزمة تدريب كاملة للمحامين والموظفين على تشغيل الوكلاء",
        ],
        businessImpact: "تقليل ٨٠٪ من وقت البحث القانوني، دقة ٩٥٪ في توقع نتائج القضايا الروتينية، القدرة على التعامل مع قضايا معقدة بفرق أصغر، وميزة تنافسية فريدة في سوق المحاماة.",
      },
      {
        id: "training",
        number: "٣",
        title: "أكاديمية الذكاء الاصطناعي للمحامين والمستشارين القانونيين",
        englishTitle: "Legal AI Academy for Lawyers & Counsel",
        badge: "تمكين رأس المال البشري القانوني",
        accentColor: "amber",
        tagline: "تدريب عملي، متخصص، وآمن: من هندسة البرومبت القانونية إلى النشر المحلي في مكتبك",
        summary: "الذكاء الاصطناعي لن يستبدل المحامي، لكن المحامين الذين يستخدمون الذكاء الاصطناعي سيستبدلون الذين لا يستخدمونه. تصمم أكاديمية ديجي نورون برامج حصرية للمحامين، القضاة، المستشارين القانونيين، وفرق إدارة المكاتب — تغطي المهارات العملية، الأخلاقية، والأمنية.",
        agents: {
          title: "وكلاء ذكاء اصطناعي تربوية للتعلم المتسارع",
          desc: "وكلاء تخصّص وتسرّع رحلة التعلم:",
          items: [
            "المعلم القانوني الشخصي بالذكاء الاصطناعي: مرشد ٢٤/٧ للأسئلة الإجرائية، استخراج السوابق، وصياغة الوثائق أثناء التعلم.",
            "وكيل محاكاة القضية: سيناريوهات قضايا واقعية للتمرين الآمن مع تغذية راجعة فورية على الاستدلال والصياغة.",
            "وكيل تقييم الكفاءة: قياس إتقان المحامي لأدوات الذكاء الاصطناعي وتقديم مسارات تعلم شخصية.",
          ],
        },
        multiAgents: {
          title: "نظام تعلم متعدد الوكلاء للفرق القانونية",
          desc: "نظام بيئي للتعلم الجماعي للمكاتب القانونية وأقسام القانون:",
          items: [
            "سرب الفصل الدراسي الذكي: وكيل المعلم + وكيل زميل التمرين + وكيل المقيّم لورش عمل تفاعلية افتراضية/حضورية.",
            "سرب نقل المعرفة التنظيمي: التقاط أفضل البرومبتات، القوالب، والاستراتيجيات الناجحة في قاعدة معرفة المكتب لإعادة استخدام الفريق.",
          ],
        },
        processOptimization: {
          title: "دمج التعلم في سير العمل اليومي",
          desc: "جعل التعلم عادة يومية، لا حدثاً لمرة واحدة:",
          items: [
            "التعلم الدقيق في لحظة الحاجة: وكيل المعلم في الشريط الجانبي لنظام إدارة القضايا، يوفر توجيهًا سياقيًّا أثناء العمل.",
            "تحديات عملية أسبوعية: قضايا محاكاة لتمرين الفريق، مع نقاط وألعاب.",
            "الشهادة: اعتماد \"محامٍ ممكّن بالذكاء الاصطناعي\" من ديجي نورون للمصداقية أمام العملاء.",
          ],
        },
        training: {
          title: "برامج أكاديمية المحاماة الذكية الرئيسية",
          desc: "محفظة برامج ديجي نورون القياسية والمخصصة للممارسة القانونية:",
          items: [
            "الأساس: \"الذكاء الاصطناعي للمحامين — من الصفر للبطل\" (١٦ ساعة): أساسيات LLM، هندسة البرومبت القانونية، أمان البيانات، وكلاء البحث والصياغة.",
            "المتقدم: \"استراتيجية القضية مع الوكلاء المتعددين\" (١٢ ساعة): تصميم أسراب الوكلاء للتقاضي المعقد، الاندماج والاستحواذ، التحكيم، المسائل العابرة للحدود.",
            "التخصصي: \"الأمان، الأخلاق، وحوكمة البيانات في الذكاء الاصطناعي القانوني\" (٨ ساعات): On-Premise، اتفاقيات عدم الإفصاح، المسؤولية المهنية، الهلوسة، امتثال نقابة المحامين.",
            "فريق الإدارة: \"أتمتة مكتب المحاماة للمساعدين والأمناء\" (٨ ساعات): توليد الوثائق، التقويم، الحسابات الائتمانية، CRM.",
            "ورش عمل مخصصة In-house: مصممة حسب مجالات ممارسة المكتب (تجاري، عقاري، أسري، عمالي، جنائي، مالي).",
          ],
        },
        dashboards: {
          title: "لوحة معلومات التعلم وتتبع مهارات الفريق القانوني",
          desc: "رؤية في إتقان الفريق لأدوات الذكاء الاصطناعي:",
          items: [
            "التقدم الفردي والجماعي: ساعات التعلم، التحديات المكتملة، مستوى المهارة في كل وحدة.",
            "عائد الاستثمار في التدريب: مقارنة الإنتاجية قبل/بعد الدورة، الوقت الموفر في القضايا الحقيقية.",
            "تقرير الامتثال المهني: ضمان الالتزام بأخلاقيات المحاماة في استخدام الذكاء الاصطناعي.",
          ],
        },
        keyDeliverables: [
          "نظام LMS بعلامة المكتب التجارية مع محتوى قانوني محلي",
          "٥٠+ برومبت قانوني متخصص مختبر وموحد",
          "شهادة \"محامٍ ممكّن بالذكاء الاصطناعي\" لكل محامٍ ناجح",
          "قاعدة معرفة تنظيمية للمكتب (Legal Knowledge Base) مع RAG On-Premise",
          "اتفاقية دعم وتحديثات محتوى تدريبي لمدة سنة",
        ],
        businessImpact: "إتقان ١٠٠٪ للفريق لأدوات الذكاء الاصطناعي في ٣٠ يوماً، تقليل ٧٠٪ من أخطاء الهلوسة، زيادة ثقة العملاء بالخدمات العصرية، وريادة السوق في المحاماة.",
      },
    ],
    multiAgentOrchestration: {
      badge: "المعمارية الموحدة لديجي نورون للمحاماة",
      title: "كيف يدير النظام البيئي متعدد الوكلاء",
      titleHighlight: "قضية معقدة من البداية للنهاية؟",
      description: "تظهر القوة الحقيقية عندما يعمل الوكلاء القانونيون المتخصصون، أسراب الوكلاء المتعددين، وأتمتة الإدارة في تنسيق موحد. تصمم ديجي نورون وتنشر هذا النظام البيئي لمكتب محاميتك:",
      steps: [
        {
          step: "الخطوة ١",
          agentName: "وكيل استقبال وتصنيف القضية",
          role: "Intake & Triage Agent",
          action: "يسجل بيانات العميل، نوع القضية، الوثائق الأولية، والمواعيد النهائية؛ يحدد مجال الممارسة (تجاري، عمالي، عقاري، ...) ويعين أولوية القضية.",
        },
        {
          step: "الخطوة ٢",
          agentName: "سرب البحث القانوني والاستراتيجية",
          role: "Legal Research & Strategy Swarm",
          action: "وكيل استخراج السوابق + وكيل تحليل العقود + وكيل توقع القاضي يُفعّلون معاً لبناء الاستدلال القانوني، استخراج السوابق الملزمة، وصياغة استراتيجية الربح.",
        },
        {
          step: "الخطوة ٣",
          agentName: "وكيل تجميع وصياغة الوثائق",
          role: "Document Assembly Agent",
          action: "يولّد عريضة، رد، عقد، أو أي وثيقة قانونية كاملة، متماسكة، ومطابقة إجرائياً بناءً على الاستراتيجية المصاغة.",
        },
        {
          step: "الخطوة ٤",
          agentName: "سرب إدارة وتتبع القضية",
          role: "Case Management & Tracking Swarm",
          action: "وكيل تقويم المحكمة يسجل المواعيد، وكيل الحسابات الائتمانية يتتبع الودائع، وكيل CRM يحدث سجلات العميل. المحامي يتخذ فقط القرارات الاستراتيجية.",
        },
        {
          step: "الخطوة ٥",
          agentName: "وكيل تطوير الأعمال القانوني",
          role: "Legal Business Development Agent",
          action: "بتحليل القضايا الناجحة، مجالات الممارسة المربحة، واحتياجات السوق، يولد عروضاً مستهدفة لاستقطاب عملاء جدد وتوسيع الخدمات.",
        },
      ],
    },
    comparison: {
      badge: "مقارنة الأداء",
      title: "ممارسة المحاماة التقليدية مقابل",
      titleHighlight: "الممارسة القانونية الذكية مع ديجي نورون",
      subtitle: "فروقات جذرية في السرعة، الدقة، الأمان، والقابلية للتوسع مع الذكاء الاصطناعي القانوني المتخصص",
      headers: {
        feature: "مقياس الأداء",
        traditional: "ممارسة المحاماة التقليدية",
        diginoron: "الممارسة الذكية بوكلاء ديجي نورون",
      },
      rows: [
        {
          metric: "وقت البحث القانوني واستخراج السوابق",
          traditional: "ساعات لأيام من البحث اليدوي في البوابات القضائية مع خطر غفلة عن سوابق مفتاحية",
          diginoron: "أقل من دقيقتين مع بحث دلالي RAG واستخراج آلي لـ Ratio Decidendi",
        },
        {
          metric: "إعداد الوثائق القانونية المعقدة",
          traditional: "٣ إلى ٧ أيام عمل من المحامي/المساعد مع خطر أخطاء مطبعية، تنسيق، واستشهاد",
          diginoron: "أقل من ٥ دقائق مع محرك تجميع الوثائق الذكي وضبط جودة آلي",
        },
        {
          metric: "توقع نتيجة القضية وتقييم المخاطر",
          traditional: "حدس المحامي وخبرته، دون نمذجة احتمالية أو تحليلات القاضي",
          diginoron: "نمذجة احتمالية بناءً على ١٠٠٠٠+ حكم، تاريخ القاضي، نوع القضية، والأدلة",
        },
        {
          metric: "إدارة المواعيد القضائية والتقويم",
          traditional: "تقويم يدوي/إكسل، خطر عالي لتفويت المواعيد وضرر لا يعوض للعميل",
          diginoron: "تنسيق آلي، تنبيهات استباقية، مزامنة فريق متعدد المحامين",
        },
        {
          metric: "الحسابات الائتمانية وتسوية العملاء",
          traditional: "دفتر أستاذ يدوي/إكسل، تأخير في التسوية، خطر عدم امتثال نقابة المحامين",
          diginoron: "أتمتة كاملة، تقارير آنية، امتثال ١٠٠٪ للوائح نقابة المحامين",
        },
        {
          metric: "أمان بيانات العميل والسرية",
          traditional: "ملفات محلية، إيميل، سحابة عامة — خطر تسريب بيانات وانتهاك سرية المحامي-العميل",
          diginoron: "نشر ١٠٠٪ On-Premise، تشفير سرتاسري، صفر اعتمادية على سحابة خارجية",
        },
        {
          metric: "التسويق القانوني وتطوير الأعمال",
          traditional: "الشفاهية، إعلانات عامة، دون تحليل بيانات للعملاء المحتملين",
          diginoron: "وكيل تطوير الأعمال: تحديد ذكي للعملاء، عروض مستهدفة، CRM قانوني",
        },
        {
          metric: "تدريب الفريق وتوحيد المهارات",
          traditional: "بدون برنامج منظم، تعلم تجربة وخطأ، عدم توحيد المهارة",
          diginoron: "أكاديمية منظمة، اعتماد، معلم ذكاء اصطناعي ٢٤/٧، مسار تعلم شخصي",
        },
      ],
    },
    techSecurity: {
      badge: "سيادة البيانات وأمان الممارسة القانونية",
      title: "أمان بيانات العملاء والنشر",
      titleHighlight: "آمن تماماً، On-Premise وذي سيادة",
      description: "ملفات القضايا، الوثائق، الاستراتيجيات، واتصالات المحامي-العميل هي أن حساسية أصول مكتب المحاماة. تضمن معمارية Zero-Trust والنشر ذي السيادة في ديجي نورون عدم خروج أي بيانات من مكتبك، مع امتثال كامل لقوانين حماية البيانات ولوائح نقابة المحامين.",
      features: [
        {
          title: "النشر On-Premise و Air-Gapped",
          desc: "تشغيل كامل للنماذج اللغوية الكبيرة (LLM)، الوكلاء، وقواعد البيانات المتجهة على خوادم مكتبك الداخلية مع قطع كامل للوصول للإنترنت الخارجي. صفر تسريب لبيانات العملاء.",
        },
        {
          title: "التكامل مع الأنظمة القضائية ونقابة المحامين",
          desc: "اتصال آمن بقلمداد، نظام الإحraz، أنظمة القضايا الإلكترونية، وبوابة نقابة المحامين عبر APIs مشفرة وتصاريح رسمية.",
        },
        {
          title: "نقل ١٠٠٪ للشيفرة المصدرية، البرومبتات، والملكية الفكرية",
          desc: "بعد النشر وتدريب الفريق، تنقل كل الشيفرات المصدرية، البرومبتات القانونية المتخصصة، النماذج المخصصة، وقاعدة المعرفة لمكتب محاميتك. صفر اعتمادية مستمرة على المورد.",
        },
        {
          title: "الامتثال للوائح نقابة المحامين وأخلاقيات المحاماة",
          desc: "صُمم كل الوكلاء بفهم لواجب السرية، منع تضارب المصالح، والمسؤولية المهنية للمحامي. وحدة حارس الهلوسة تمنع الاستشهاد بسوابق ملفقة.",
        },
        {
          title: "تحكم الوصول القائم على الأدوار (RBAC) بدقة",
          desc: "تفكيك الوصول: المحامي المسؤول، الشريك المدير، المساعد القانوني، الأمين، محاسب الحسابات الائتمانية — كل منهم يصل فقط لبيانات ذات صلة بدوره.",
        },
      ],
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "إجابات على أسئلتكم الرئيسية حول الذكاء الاصطناعي في ممارسة المحاماة",
      items: [
        {
          q: "لمن تناسب حلول ديجي نورون للمحاماة الذكية؟",
          a: "مصممة للمكاتب المتوسطة والكبيرة، المستشارين القانونيين للشركات، الأقسام القانونية في المؤسسات، والمحامين المستقلين ذوي الحجم العالي للقضايا الساعين لزيادة الإنتاجية، أمان البيانات، والميزة التنافسية. حتى المتخصصين في مجالات معينة (تجاري، عقاري، أسري، عمالي، جنائي) يستفيدون من وكلائنا المتخصصين.",
        },
        {
          q: "هل نحتاج لتغيير برامجنا الحالية (إكسل، وورد، نظام القضايا)؟",
          a: "لا. وكلاء وأنظمة ديجي نورون تتصل كطبقة ذكية فوق أدواتكم الحالية. نتصل عبر API، إضافات وورد، وإضافات المتصفح ببيئة عملكم. لا حاجة لهجرة البيانات أو تغيير العمليات الأساسية.",
        },
        {
          q: "هل ستنكشف معلومات العملاء والقضايا السرية على الإنترنت؟",
          a: "إطلاقاً. نعمل بوضعين: ١) نشر On-Premise كامل على خوادمكم الداخلية مع فصل عن الإنترنت (Air-Gapped). ٢) نسخة مستضافة مع تشفير سرتاسري، NDAs دولية، وعدم استخدام البيانات لتدريب النماذج. الخيار لكم.",
        },
        {
          q: "كيف تمنع وكلاء الذكاء الاصطناعي الأخطاء (الهلوسة) في الوثائق القانونية؟",
          a: "نستخدم معمارية RAG (الاسترجاع المعزز بالتوليد) مع قاعدة معرفة محلية للأحكام والقوانين الإيرانية. كل استدلال قانوني يُتحقق بنص القانون/الحكم الدقيق. وحدة حارس الهلوسة تتحقق من المخرجات قبل تسليمها للمحامي، وتضع علامة على أي استشهاد غير موجود في قاعدة المعرفة.",
        },
        {
          q: "كم يستغرق النشر، تدريب الفريق، ونقل المعرفة؟",
          a: "حسب حجم القضايا والوحدات المختارة: مرحلة التجربة (أتمتة إدارية + ٣ وكلاء أساسيين) ٢-٣ أسابيع. نشر كامل (كل الوكلاء، الأسراب، الأكاديمية، اللوحات) ١-٢ شهر. نقل المعرفة والاعتماد يتم أثناء العملية وفي النهاية.",
        },
        {
          q: "كيف يمكن طلب تقييم الاحتياجات ومسودة عرض لمكتبنا؟",
          a: "ببساطة أكملوا نموذج الاستشارة أسفل هذه الصفحة أو اتصلوا بقسم المحاماة في ديجي نورون مباشرة (+٦١ ٤٥١ ٤١٠ ٣٥٢). مستشارونا الكبار سينسقون عرضاً توضيحياً مجانياً، تقييماً أولياً، ومسودة عرض بدون تكلفة.",
        },
        {
          q: "هل يمكن للوكلاء التعامل مع المسائل الدولية والمحاكم الأجنبية؟",
          a: "نعم. وكلاء متخصصون في القانون الدولي، الاتفاقيات (CISG، اتفاقية نيويورك، ICC)، والتجارة العابرة للحدود في محفظتنا. للمكاتب ذات العملاء الدوليين، نفعّل الوحدات متعددة اللغات والمرجعيات.",
        },
      ],
    },
  },
};