import { Locale } from "@/lib/i18n";

export interface FinanceCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface FinancePillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue";
  agents: FinanceCapabilityDetail;
  multiAgents: FinanceCapabilityDetail;
  processOptimization: FinanceCapabilityDetail;
  training: FinanceCapabilityDetail;
  dashboards: FinanceCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface FinanceTranslations {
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
  pillars: FinancePillarItem[];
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

export const FINANCE_TRANSLATIONS: Record<Locale, FinanceTranslations> = {
  fa: {
    metaTitle: "هوشمندسازی صنعت مالی و بانکداری با هوش مصنوعی | دیجی نورون",
    metaDesc: "راهکارهای تخصصی دیجی نورون برای هوشمندسازی بانک‌ها، فین‌تک‌ها و مؤسسات مالی: اتوماسیون فرآیندهای بانکی (BPA)، ایجنت‌های مالی و مولتی‌ایجنت‌های تخصصی، آموزش هوش مصنوعی برای کادر بانکی، با امنیت کامل On-Premise و انطباق با مقررات بانک مرکزی.",
    hero: {
      badge: "دپارتمان تخصصی هوشمندسازی مالی و بانکداری دیجی نورون",
      titleStart: "مبدل کردن بانک و مؤسسه مالی به",
      titleHighlight: "یک سازمان هوشمند و داده‌محور",
      titleEnd: "با هوش مصنوعی",
      description: "دیجی نورون با طراحی ایجنت‌های تخصصی مالی، سیستم‌های مولتی‌ایجنت هماهنگ، اتوماسیون فرآیندهای بانکی (BPA) و آموزش‌های کاربردی هوش مصنوعی برای کارشناسان و مدیران بانکی، سازمان مالی شما را برای مواجهه با چالش‌های مدرن بانکداری مجهز می‌کند. از اعتبارسنجی و کشف تقلب تا پشتیبانی مشتری و انطباق مقرراتی، همه در یک اکوسیستم یکپارچه و امن.",
      ctaConsultation: "درخواست جلسه دمو و مشاوره بانکی",
      ctaDirectLine: "تماس مستقیم با دپارتمان مالی",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۸۰٪", label: "کاهش زمان فرآیندهای اداری", desc: "حذف کارهای تکراری و تمرکز بر خدمات ارزش‌افزوده" },
        { value: "۹۵٪", label: "دقت کشف تقلب و پول‌شویی", desc: "پایش لحظه‌ای تراکنش‌ها با مدل‌های یادگیری ماشین" },
        { value: "۱۰۰٪", label: "امنیت داده و حاکمیت اطلاعات", desc: "استقرار On-Premise، رمزنگاری سرتاسری، صفر نشت اطلاعات" },
        { value: "صفر", label: "وابستگی به پیمانکار خارجی", desc: "انتقال کامل سورس‌کد، پرامپت‌ها و دانش به تیم داخلی" },
      ],
    },
    pillarsSection: {
      badge: "سه رکن بنیادین خدمات دیجی نورون برای مالی و بانکداری",
      title: "خدمات تخصصی دیجی نورون در",
      titleHighlight: "هوشمندسازی صنعت مالی و بانکداری",
      subtitle: "ما راهکار را در ۵ محور یکپارچه اجرا می‌کنیم: طراحی ایجنت‌های مالی مستقل، سیستم‌های مولتی‌ایجنت تخصصی، بهینه‌سازی و اتوماسیون فرآیندهای بانکی، آموزش تخصصی کادر مالی، و داشبوردهای مدیریتی و ریسک.",
      tabLabels: {
        all: "نمایش همه خدمات",
        automation: "۱. اتوماسیون بانک و مؤسسه مالی",
        agents: "۲. ایجنت‌ها و مولتی‌ایجنت‌های مالی",
        training: "۳. آموزش هوش مصنوعی برای کادر مالی",
      },
      axesLabels: {
        agents: "طراحی ایجنت‌های مالی اختصاصی (Autonomous Financial Agents)",
        multiAgents: "سیستم‌های مولتی‌ایجنت تخصصی مالی (Financial Multi-Agent Swarms)",
        processOptimization: "بهینه‌سازی و اتوماسیون فرآیندهای بانکی (Finance BPA)",
        training: "آموزش تخصصی و توانمندسازی کادر مالی (Finance AI Training)",
        dashboards: "داشبوردهای مدیریتی، ریسک و انطباق (Risk & BI Dashboards)",
        deliverables: "خروجی‌ها و تحویل‌دادنی‌های ملموس",
        impact: "تأثیر ملموس بر عملکرد مالی (Business Impact)",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "۰۱",
        title: "اتوماسیون جامع بانک و مؤسسه مالی (Finance BPA)",
        englishTitle: "Banking & Finance Business Process Automation",
        badge: "هوشمندسازی اداری و فرآیندی",
        accentColor: "blue",
        tagline: "از گشایش حساب و اعتبارسنجی تا انطباق مقرراتی و خدماتیابی مشتری، همه خودکار",
        summary: "بانک‌ها و مؤسسات مالی با حجم بالای فرآیندهای تکراری، الزامات انطباقی سنگین، و انتظارات روزافزون مشتریان روبرو هستند. دیجی نورون با اتوماسیون هوشمند (BPA) این فرآیندها را از صفر تا صد خودکار می‌کند تا کادر مالی فقط روی تصمیم‌های ارزش‌آفرین تمرکز کنند.",
        agents: {
          title: "ایجنت‌های اتوماسیون اداری و عملیاتی",
          desc: "ایجنت‌های تخصصی برای حذف کارهای تکراری و مدیریت هوشمند شعبه و ستاد:",
          items: [
            "ایجنت گشایش و مدیریت حساب (Account Onboarding Agent): ثبت خودکار مدارک، احراز هویت دیجیتال، و بازکردن حساب با بررسی پیشگیرانه نقص مدارک.",
            "ایجنت اعتبارسنجی و رتبه‌بندی (Credit Scoring Agent): تحلیل داده‌های درآمدی، رفتاری و سابقه بازپرداخت برای تعیین سقف اعتباری و نرخ پیشنهادی.",
            "ایجنت انطباق و مبارزه با پول‌شویی (AML/KYC Compliance Agent): پایش خودکار تراکنش‌ها، شناسایی الگوهای مشکوک، و تولید گزارش‌های مقرراتی بانک مرکزی.",
          ],
        },
        multiAgents: {
          title: "تیم‌های چندعامله برای چرخه کامل خدمات مالی",
          desc: "شبکه‌ای از ایجنت‌ها که فرآیندهای چندمرحله‌ای را مدیریت می‌کنند:",
          items: [
            "ارکستراسیون ۳ جانبه تسهیلات: ایجنت پذیرش درخواست + ایجنت اعتبارسنجی + ایجنت تنظیم قرارداد برای پردازش کامل پرونده وام از ثبت تا پرداخت.",
            "تیم نظارت و انطباق (Regulatory Compliance Swarm): پایش خودکار رویه‌های بانک با مقررات بانک مرکزی، الزامات هوش تجاری مالی، و استانداردهای FATF و هشدار فوری در صورت انحراف.",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی فرآیندهای عملیاتی، مالی و بازاریابی",
          desc: "تبدیل بانک به یک سازمان کارآمد و مقیاس‌پذیر:",
          items: [
            "اتوماسیون پشتیبانی مشتری: پاسخ خودکار سوالات سپرده، تسهیلات و کارت با ایجنت‌های فارسی‌زبان و ارجاع هوشمند به کارشناس انسانی در موارد پیچیده.",
            "CRM مالی هوشمند: مدیریت کامل چرخه مشتری از جذب تا وفادارسازی، با امتیازدهی خودکار پتانسیل مشتریان و پیشنهاد محصولات متناسب.",
            "بازاریابی خدمات مالی: تولید محتوای تخصصی برای وب‌سایت، شبکه‌های اجتماعی و کمپین‌های هدفمند بر اساس سگمنت‌های مشتریان و محصولات بانک.",
          ],
        },
        training: {
          title: "آموزش کاربری ابزارهای اتوماسیون برای کادر بانکی",
          desc: "قدرت‌دهی به کارشناسان شعبه، پشتیبانی، انطباق و مدیران:",
          items: [
            "کارگاه کار با سامانه مدیریت فرآیندهای هوشمند و مانیتورینگ ایجنت‌ها.",
            "آموزش تولید سند و گزارش با هوش مصنوعی: از نامه اداری تا گزارش انطباق در چند دقیقه.",
            "اصول امنیت اطلاعات بانکی، محرمانگی داده مشتری، و کار با داشبوردهای مدیریتی.",
          ],
        },
        dashboards: {
          title: "داشبورد مدیریتی بانک (Banking Command Center)",
          desc: "نمای یکپارچه و لحظه‌ای از عملکرد کل بانک:",
          items: [
            "نمای پرنده‌نگر شعب و کانال‌ها: صف انتظار، نرخ تبدیل، رضایت مشتری در لحظه.",
            "داشبورد ریسک و انطباق: هشدارهای AML، پرونده‌های باز، وضعیت گزارش‌های مقرراتی.",
            "KPIهای بهره‌وری: زمان پردازش هر فرآیند، هزینه هر تراکنش، نرخ ریزش مشتری.",
          ],
        },
        keyDeliverables: [
          "سامانه جامع مدیریت فرآیندهای بانکی (Banking Process Management System)",
          "موتور اعتبارسنجی و رتبه‌بندی هوشمند (Intelligent Credit Scoring Engine)",
          "ماژول AML/KYC اتوماتیک مطابق مقررات بانک مرکزی",
          "CRM مالی با امتیازدهی هوشمند مشتریان و پیشنهاد محصولات",
          "داشبورد مدیریتی Real-time برای مدیران ارشد و مدیر ریسک",
        ],
        businessImpact: "کاهش ۸۰٪ زمان فرآیندهای اداری، افزایش دقت کشف تقلب تا ۹۵٪، کاهش هزینه هر تراکنش، و رعایت ۱۰۰٪ مقررات بانک مرکزی و استانداردهای FATF.",
      },
      {
        id: "agents",
        number: "۰۲",
        title: "ایجنت‌ها و مولتی‌ایجنت‌های تخصصی مالی و بانکی",
        englishTitle: "Specialized Financial AI Agents & Multi-Agent Swarms",
        badge: "هوش مصنوعی تصمیم‌گیر برای مالی",
        accentColor: "emerald",
        tagline: "کشف تقلب، تحلیل اعتباری، معاملات الگوریتمی، و مدیریت ثروت با ایجنت‌های خودمختار",
        summary: "قدرت واقعی هوش مصنوعی در صنعت مالی زمانی نمایان می‌شود که ایجنت‌های تخصصی با دانش عمیق بانکداری ایران، بازار سرمایه، و قواعد انطباقی به عنوان همکاران دیجیتال کارشناسان عمل کنند. دیجی نورون ایجنت‌هایی می‌سازد که تحلیل می‌کنند، پیش‌بینی می‌کنند، و گزارش می‌دهند.",
        agents: {
          title: "ایجنت‌های مالی تخصصی (Specialized Financial Agents)",
          desc: "هر ایجنت در یک حوزه مالی عمیق تسلط دارد و وظیفه خاصی را به طور خودکار انجام می‌دهد:",
          items: [
            "ایجنت کشف تقلب و پول‌شویی (Fraud & AML Detection Agent): تحلیل لحظه‌ای تراکنش‌ها با مدل‌های رفتاری، امتیازدهی ریسک هر تراکنش، و بلوکه‌سازی خودکار موارد مشکوک.",
            "ایجنت تحلیل اعتباری و ریسک (Credit Risk Intelligence Agent): ترکیب داده‌های داخلی بانک، اعتبارسنجی‌های رسمی و داده‌های جایگزین برای مدل‌سازی دقیق نکول.",
            "ایجنت تحلیل بازار و سرمایه (Market Intelligence Agent): پایش اخبار، اوراق بهادار، ارز و طلا با استخراج سیگنال‌های معاملاتی و هشدار ریسک بازار.",
            "ایجنت مدیریت ثروت و مشاوره (Wealth Advisory Agent): تولید سبد پیشنهادی متناسب با پروفایل ریسک هر مشتری، با بازتوازن خودکار و گزارش شفاف عملکرد.",
          ],
        },
        multiAgents: {
          title: "تیم‌های چندعامله برای سناریوهای پیچیده مالی (Financial Multi-Agent Swarms)",
          desc: "ایجنت‌های همکار که مسائل چندجانبه را به صورت تیمی حل می‌کنند:",
          items: [
            "تیم پایش یکپارچه ریسک (Enterprise Risk Swarm): ایجنت ریسک اعتباری + ایجنت ریسک بازار + ایجنت ریسک عملیاتی + ایجنت ریسک انطباق برای تولید نمای یکپارچه ریسک بانک.",
            "تیم تحقیق و نوآوری محصول (Product Innovation Swarm): ایجنت تحلیل بازار + ایجنت رفتار مشتری + ایجنت تنظیم مقررات برای طراحی و آزمون محصولات بانکی جدید.",
            "تیم بازیابی مطالبات (Collections & Recovery Swarm): ایجنت سگمنت‌سازی بدهکاران + ایجنت مذاکره خودکار + ایجنت تنظیم طرح تقسیط برای افزایش نرخ بازیابی مطالبات معوقه.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی ایجنت‌ها در گردش کار بانکی",
          desc: "قرار دادن ایجنت‌ها در قلب فرآیندهای روزمره بانک:",
          items: [
            "ترکیب با سامانه‌های مرکزی: ایجنت‌ها مستقیماً در Core Banking، سامانه انطباق، و نرم‌افزارهای دفتر مرکزی فعال می‌شوند.",
            "API دوطرفه با سامانه‌های ملی (سامانه اعتبارسنجی، شاپرک، اتاق پایا) برای استعلام و ثبت خودکار.",
            "ارکستراسیون خودکار: تخصیص وظیفه به ایجنت مناسب بر اساس نوع درخواست، اولویت، و سطح دسترسی.",
          ],
        },
        training: {
          title: "آموزش تخصصی کار با ایجنت‌های مالی برای کادر بانکی",
          desc: "برنامه‌های آموزشی هدفمند برای تسلط کارشناسان بر همکاران دیجیتال خود:",
          items: [
            "کارگاه «پرامپت‌نویسی مالی پیشرفته»: تکنیک‌های استخراج بهترین خروجی از ایجنت‌های تحلیل، گزارش‌سازی و انطباق.",
            "دوره «تصمیم‌گیری با مولتی‌ایجنت»: نحوه هدایت تیم ایجنت‌ها در پرونده‌های اعتباری و ریسک پیچیده.",
            "ماژول «اعتبارسنجی خروجی هوش مصنوعی»: روش‌های کنترل کیفیت، تشخیص خطای مدل، و مسئولیت حرفه‌ای کارشناس.",
          ],
        },
        dashboards: {
          title: "داشبورد هوش مالی و عملکرد ایجنت‌ها (Financial AI Observatory)",
          desc: "پایش شفاف عملکرد ایجنت‌ها و کیفیت خروجی‌های مالی:",
          items: [
            "متریک‌های دقت: دقت کشف تقلب، دقت امتیازدهی اعتباری، نرخ هشدارهای کاذب.",
            "داشبورد بهره‌وری کادر: زمان صرفه‌جویی‌شده، تعداد پرونده‌های پردازش‌شده، رضایت مشتری.",
            "نقشه حرارتی تخصص: کدام حوزه (اعتباری، انطباق، بازار، پشتیبانی) بیشترین استفاده از ایجنت را دارد.",
          ],
        },
        keyDeliverables: [
          "مجموعه ۱۲+ ایجنت مالی تخصصی (تقلب، اعتبار، بازار، ثروت، انطباق، پشتیبانی، وصول مطالبات)",
          "۳ تیم مولتی‌ایجنت برای ریسک یکپارچه، نوآوری محصول، و بازیابی مطالبات",
          "پایگاه دانش مالی On-Premise با RAG اختصاصی روی بخشنامه‌ها و مقررات بانکی ایران",
          "ماژول اعتبارسنجی خروجی (Hallucination Guard) برای امنیت تصمیم‌های مالی",
          "پکیج آموزشی کامل کارشناسان و مدیران برای کار با ایجنت‌ها",
        ],
        businessImpact: "کاهش ۷۰٪ زمان تحلیل اعتباری، دقت ۹۵٪ در کشف تراکنش‌های مشکوک، افزایش نرخ بازیابی مطالبات، و مزیت رقابتی منحصر به فرد در بانکداری دیجیتال.",
      },
      {
        id: "training",
        number: "۰۳",
        title: "آکادمی هوش مصنوعی برای کادر مالی و بانکی",
        englishTitle: "Finance & Banking AI Academy",
        badge: "توانمندسازی سرمایه انسانی مالی",
        accentColor: "amber",
        tagline: "آموزش کاربردی، تخصصی و مطمئن: از پرامپت‌نویسی مالی تا استقرار On-Premise در بانک",
        summary: "هوش مصنوعی جایگزین کارشناس مالی نمی‌شود، اما کارشناسانی که از هوش مصنوعی استفاده می‌کنند، جایگزین دیگران خواهند شد. آکادمی دیجی نورون برنامه‌های آموزشی اختصاصی برای کارشناسان بانک، مدیران ریسک، تیم‌های انطباق و پشتیبانی طراحی کرده که مهارت‌های عملی، اخلاقی و امنیتی را پوشش می‌دهد.",
        agents: {
          title: "ایجنت‌های آموزشی و مساعد یادگیری (Pedagogical AI Agents)",
          desc: "ایجنت‌هایی که فرآیند آموزش را شخصی‌سازی و تسریع می‌کنند:",
          items: [
            "ایجنت منتور مالی شخصی (Personal Finance AI Tutor): راهنمای ۲۴ ساعته برای پاسخ به سوالات رویه‌ای، تحلیل بخشنامه‌ها، و تمرین گزارش‌سازی.",
            "ایجنت شبیه‌سازی سناریو (Financial Case Simulation Agent): ایجاد سناریوهای واقعی اعتباری، تقلب و ریسک برای تمرین کارشناسان در محیط امن، با بازخورد فوری.",
            "ایجنت ارزیابی مهارت (Competency Assessment Agent): سنجش سطح مهارت کادر در کار با ابزارهای هوش مصنوعی و ارائه مسیر یادگیری شخصی‌سازی‌شده.",
          ],
        },
        multiAgents: {
          title: "سیستم آموزشی چندعامله برای تیم‌های مالی",
          desc: "اکوسیستم یادگیری جمعی برای بانک‌ها و مؤسسات مالی:",
          items: [
            "تیم کلاس درس هوشمند: ایجنت مربی + ایجنت همکار تمرین + ایجنت ارزیاب برای برگزاری کارگاه‌های تعاملی مجازی/حضوری.",
            "تیم انتقال دانش سازمانی: ذخیره‌سازی بهترین پرامپت‌ها، قالب‌ها و رویه‌های موفق در پایگاه دانش بانک برای استفاده همه اعضای تیم.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی آموزش در گردش کار روزمره",
          desc: "تبدیل یادگیری به عادت روزانه، نه رویداد یکباره:",
          items: [
            "Micro-learning در لحظه نیاز: ایجنت منتور در نوار کناری سامانه‌های بانکی، راهنمای کانتکست‌محور در حین کار.",
            "چالش‌های هفتگی عملی: سناریوهای شبیه‌سازی‌شده برای تمرین تیم، با امتیازدهی و گیمیفیکیشن.",
            "گواهی‌نامه تخصصی: اخذ مدرک «کارشناس هوشمندسازی‌شده» دیجی نورون معتبر برای پیشرفت شغلی.",
          ],
        },
        training: {
          title: "برنامه‌های آموزشی اصلی آکادمی مالی",
          desc: "پورتفوی دوره‌های استاندارد و سفارشی دیجی نورون برای صنعت مالی:",
          items: [
            "دوره پایه: «هوش مصنوعی برای کادر بانکی - از صفر تا Hero» (۱۶ ساعت): مبنای LLM، پرامپت‌نویسی مالی، امنیت اطلاعات، کار با ایجنت‌های تحلیل و گزارش‌سازی.",
            "دوره پیشرفته: «تصمیم‌گیری مالی با مولتی‌ایجنت» (۱۲ ساعت): طراحی تیم ایجنت برای پرونده‌های اعتباری، ریسک و انطباق پیچیده.",
            "دوره تخصصی: «امنیت، اخلاق و حاکمیت داده در بانکداری هوشمند» (۸ ساعت): On-Premise، مسئولیت حرفه‌ای، انطباق با مقررات بانک مرکزی و بانکداری الکترونیک.",
            "دوره مدیران: «استراتژی دیجیتال و AI در بانکداری» (۱۰ ساعت): ROI، مدیریت تغییر، حاکمیت داده و تحول دیجیتال.",
            "کارگاه‌های اختصاصی In-house: طراحی سفارشی بر اساس حوزه تخصصی بانک (اعتباری، انطباق، بازار، پشتیبانی).",
          ],
        },
        dashboards: {
          title: "داشبورد یادگیری و پایش مهارت کادر مالی",
          desc: "نظارت بر تسلط تیم روی ابزارهای هوش مصنوعی:",
          items: [
            "پیشرفت فردی و گروهی: ساعات یادگیری، چالش‌های تکمیل‌شده، سطح مهارت در هر ماژول.",
            "ROI آموزش: مقایسه بهره‌وری پیش و پس از دوره، زمان صرفه‌جویی‌شده در فرآیندهای واقعی.",
            "گزارش انطباق شغلی: اطمینان از رعایت اصول اخلاقی و مقررات بانکی در استفاده از هوش مصنوعی.",
          ],
        },
        keyDeliverables: [
          "پلتفرم یادگیری LMS اختصاصی بانک با محتوای بومی مالی و بانکی",
          "مجموعه ۶۰+ پرامپت تخصصی مالی تست‌شده و استانداردسازی‌شده",
          "گواهی‌نامه «کارشناس هوشمندسازی‌شده» برای هر نفر گذرنده",
          "پایگاه دانش سازمانی بانک (Financial Knowledge Base) با RAG On-Premise",
          "قرارداد پشتیبانی و آپدیت محتوای آموزشی ۱ ساله",
        ],
        businessImpact: "تسلط ۱۰۰٪ تیم روی ابزارهای هوش مصنوعی در ۳۰ روز، کاهش ۶۰٪ خطاهای ناشی از هالوسیناسیون، افزایش چشمگیر سرعت خدمات، و جایگاه پیشرو در بانکداری دیجیتال.",
      },
    ],
    multiAgentOrchestration: {
      badge: "معماری یکپارچه دیجی نورون برای مالی و بانکداری",
      title: "اکوسیستم چندعامله چگونه",
      titleHighlight: "یک درخواست پیچیده مالی را از ثبت تا تسویه مدیریت می‌کند؟",
      description: "قدرت واقعی زمانی نمایان می‌شود که ایجنت‌های تخصصی مالی، تیم‌های مولتی‌ایجنت، و اتوماسیون اداری در یک ارکستراسیون یکپارچه با هم کار کنند. دیجی نورون این اکوسیستم را برای بانک یا مؤسسه مالی شما طراحی و استقرار می‌دهد:",
      steps: [
        {
          step: "گام ۱",
          agentName: "ایجنت دریافت و دسته‌بندی درخواست",
          role: "Intake & Triage Agent",
          action: "مشخصات مشتری، نوع درخواست و مدارک را ثبت کرده، حوزه تخصصی (اعتباری، انطباق، پشتیبانی) را تشخیص داده و اولویت را تعیین می‌کند.",
        },
        {
          step: "گام ۲",
          agentName: "تیم تحلیل اعتباری و ریسک",
          role: "Credit & Risk Intelligence Swarm",
          action: "ایجنت اعتبارسنجی + ایجنت کشف تقلب + ایجنت ریسک به صورت همزمان فعال شده، امتیاز اعتباری، ریسک نکول و توصیه تصمیم را تدوین می‌کنند.",
        },
        {
          step: "گام ۳",
          agentName: "ایجنت تنظیم قرارداد و اسناد",
          role: "Contract & Document Agent",
          action: "بر اساس تصمیم تحلیل، قرارداد، ابلاغیه و اسناد بانکی را به صورت کامل، منسجم و مطابق فرم‌های مصوب تولید می‌کند.",
        },
        {
          step: "گام ۴",
          agentName: "تیم اجرا، پیگیری و انطباق",
          role: "Execution & Compliance Swarm",
          action: "ایجنت انطباق مستندات را بررسی، ایجنت پیگیری وضعیت را به‌روزرسانی و ایجنت CRM مشتری را تعیین تکلیف می‌کند. کارشناس فقط تصمیم‌های استراتژیک می‌گیرد.",
        },
        {
          step: "گام ۵",
          agentName: "ایجنت گزارش‌سازی و بهبود مستمر",
          role: "Reporting & Continuous Improvement Agent",
          action: "با تحلیل پرونده‌های موفق، گلوگاه‌های فرآیند و بازخورد مشتریان، گزارش‌های مدیریتی و پیشنهادهای بهبود تولید می‌کند.",
        },
      ],
    },
    comparison: {
      badge: "مقایسه عملکرد",
      title: "بانکداری سنتی در برابر",
      titleHighlight: "بانکداری هوشمند با دیجی نورون",
      subtitle: "تفاوت بنیادین در سرعت، دقت، امنیت و مقیاس‌پذیری با به‌کارگیری هوش مصنوعی تخصصی مالی",
      headers: {
        feature: "شاخص عملکردی",
        traditional: "رویکرد سنتی بانکی",
        diginoron: "رویکرد هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        {
          metric: "زمان بررسی پرونده اعتباری",
          traditional: "چند روز کاری بررسی دستی مدارک با ریسک غفلت از نکات کلیدی",
          diginoron: "کمتر از ۱۰ دقیقه با تحلیل خودکار مدارک، استعلام‌ها و مدل‌های اعتباری",
        },
        {
          metric: "کشف تقلب و پول‌شویی",
          traditional: "پایش نمونه‌ای و قواعد ثابت با نرخ بالای هشدار کاذب",
          diginoron: "پایش لحظه‌ای همه تراکنش‌ها با مدل‌های رفتاری و دقت ۹۵٪",
        },
        {
          metric: "انطباق مقرراتی و گزارش‌دهی",
          traditional: "تدارک دستی گزارش‌ها، ریسک تأخیر و جریمه مقرراتی",
          diginoron: "تولید خودکار گزارش‌های بانک مرکزی با کنترل کیفیت و امانت‌داری اسناد",
        },
        {
          metric: "پشتیبانی مشتری",
          traditional: "صف تلفنی و پاسخ‌های تکراری با زمان انتظار طولانی",
          diginoron: "ایجنت پاسخگوی ۲۴ ساعته با ارجاع هوشمند به کارشناس در موارد پیچیده",
        },
        {
          metric: "بازیابی مطالبات معوقه",
          traditional: "تماس‌های تکراری و یکسان برای همه بدهکاران",
          diginoron: "سگمنت‌سازی هوشمند بدهکاران و طرح تقسیط شخصی‌سازی‌شده خودکار",
        },
        {
          metric: "امنیت اطلاعات و محرمانگی مشتری",
          traditional: "دسترسی‌های پراکنده و ریسک نشت داده مشتری",
          diginoron: "استقرار ۱۰۰٪ On-Premise، رمزنگاری سرتاسری، RBAC دقیق و صفر وابستگی به کلود خارجی",
        },
        {
          metric: "آموزش و توانمندسازی کادر",
          traditional: "بدون برنامه ساختاری، یادگیری آزمون و خطا، عدم استانداردسازی مهارت",
          diginoron: "آکادمی ساختاری، گواهی‌نامه، منتور هوش مصنوعی ۲۴ ساعته، مسیر یادگیری شخصی",
        },
      ],
    },
    techSecurity: {
      badge: "حاکمیت داده و امنیت بانکی",
      title: "امنیت اطلاعات مشتریان و استقرار",
      titleHighlight: "کاملاً امن، On-Premise و بومی",
      description: "داده‌های مالی و هویتی مشتریان، حساس‌ترین دارایی یک بانک هستند. دیجی نورون با معماری Zero-Trust و استقرار بومی تضمین می‌کند که هیچ داده‌ای از حریم بانک شما خارج نخواهد شد و انطباق کامل با مقررات بانک مرکزی و بانکداری الکترونیک برقرار است.",
      features: [
        {
          title: "استقرار On-Premise و Air-Gapped",
          desc: "اجرای کامل مدل‌های زبانی بزرگ (LLM)، ایجنت‌ها و پایگاه داده برداری روی سرورهای داخلی بانک با قطع کامل دسترسی به اینترنت بیرونی. صفر نشت اطلاعات مشتریان.",
        },
        {
          title: "یکپارچگی با سامانه‌های بانکی و ملی",
          desc: "اتصال امن به Core Banking، سامانه اعتبارسنجی، شاپرک، اتاق پایا و درگاه‌های پرداخت از طریق APIهای رمزنگاری‌شده و مجوزهای رسمی.",
        },
        {
          title: "انتقال ۱۰۰٪ سورس‌کد، پرامپت‌ها و مالکیت معنوی",
          desc: "پس از استقرار و آموزش تیم، کلیه سورس‌کدها، پرامپت‌های تخصصی مالی و پایگاه دانش به بانک شما واگذار می‌شود. هیچ وابستگی دائمی به پیمانکار.",
        },
        {
          title: "انطباق با مقررات بانک مرکزی و استانداردهای بین‌المللی",
          desc: "تمام ایجنت‌ها با درک الزامات AML/KYC، استانداردهای PCI DSS، FATF و بانکداری الکترونیک ایران طراحی شده‌اند. ماژول Hallucination Guard مانع تصمیم‌گیری بر اساس داده کاذب می‌شود.",
        },
        {
          title: "کنترل سطح دسترسی مبتنی بر نقش (RBAC) دقیق",
          desc: "تفکیک دسترسی: کارشناس شعبه، مدیر ریسک، تیم انطباق، پشتیبانی و مدیر ارشد؛ هر کدام فقط به داده‌های مربوط به نقش خود دسترسی دارند.",
        },
        {
          title: "پایش مداوم سوگیری و توضیح‌پذیری (Explainable AI & Fairness Monitoring)",
          desc: "رصد عملکرد مدل‌های اعتباری و تقلب در زیرگروه‌های سنی، جغرافیایی و شغلی با گزارش‌های SHAP/LIME برای هر تصمیم. شفافیت کامل برای مدیر ریسک و انطباق.",
        },
      ],
    },
    faq: {
      badge: "پرسش‌های متداول",
      title: "پاسخ به سوالات کلیدی شما درباره هوشمندسازی مالی و بانکداری",
      items: [
        {
          q: "هوشمندسازی مالی دیجی نورون مناسب چه سازمان‌هایی است؟",
          a: "این خدمات برای بانک‌ها، بانک‌های دیجیتال، مؤسسات اعتباری، لیزینگ‌ها، شرکت‌های فین‌تک، صندوق‌های سرمایه‌گذاری و دپارتمان‌های مالی سازمان‌های بزرگ طراحی شده است. حتی تیم‌های تخصصی تک‌حوزه‌ای (اعتبارسنجی، انطباق، وصول مطالبات) می‌توانند از ایجنت‌های ما بهره‌مند شوند.",
        },
        {
          q: "آیا برای استفاده از ایجنت‌ها باید سامانه‌های فعلی بانک (Core Banking، سوفت‌های انطباق) را تغییر دهیم؟",
          a: "خیر. ایجنت‌ها به عنوان لایه هوشمند روی سامانه‌های موجود شما متصل می‌شوند. ما از طریق APIهای استاندارد، اتصال به پایگاه داده و پلاگین‌های آماده با محیط بانکی شما یکپارچه می‌شویم. نیازی به مهاجرت داده یا تغییر فرآیند اصلی نیست.",
        },
        {
          q: "آیا اطلاعات مشتریان و داده‌های مالی در اینترنت منتشر نمی‌شود؟",
          a: "به هیچ عنوان. ما به دو شیوه عمل می‌کنیم: ۱) استقرار کامل On-Premise روی سرورهای داخلی بانک با قطع دسترسی به اینترنت (Air-Gapped). ۲) نسخه هاست‌شده اختصاصی با رمزنگاری سرتاسری، NDA بین‌المللی و عدم استفاده از داده‌ها برای آموزش مدل. انتخاب با شماست.",
        },
        {
          q: "ایجنت‌های هوش مصنوعی چطور از خطا (هالوسیناسیون) در تصمیم‌های مالی جلوگیری می‌کنند؟",
          a: "ما از معماری RAG (Retrieval-Augmented Generation) با پایگاه دانش بومی بخشنامه‌ها و مقررات بانکی ایران استفاده می‌کنیم. هر تصمیم با استناد به متن دقیق مقررات تأیید می‌شود. ماژول Hallucination Guard خروجی‌ها را قبل از تحویل به کارشناس اعتبارسنجی می‌کند و هر استناد بدون منبع معتبر پرچم‌گذاری و مسیر Human-in-the-loop الزامی است.",
        },
        {
          q: "دوره پیاده‌سازی، آموزش تیم و انتقال دانش چقدر زمان می‌برد؟",
          a: "بسته به حجم سازمان و ماژول‌های انتخابی: فاز پایلوت (اتوماسیون اداری + ۳ ایجنت پایه) ۳ تا ۴ هفته. استقرار جامع بانکی (تمام ایجنت‌ها، مولتی‌ایجنت‌ها، آکادمی، داشبوردها، یکپارچگی Core Banking) ۲ تا ۴ ماه. انتقال دانش و گواهی‌نامه تیم در طول فرآیند و در پایان انجام می‌شود.",
        },
        {
          q: "چگونه می‌توانیم برای ارزیابی نیاز بانک و دریافت پیش‌نویس راهکار اقدام کنیم؟",
          a: "کافی است فرم مشاوره انتهای همین صفحه را تکمیل کنید یا با شماره مستقیم دپارتمان مالی دیجی نورون (۰۲۱۸۸۲۵۲۴۹۷) تماس بگیرید. کارشناسان ارشد ما جلسه دمو، عارضه‌یابی اولیه و ارائه پیش‌نویس پروپوزال را به صورت رایگان هماهنگ می‌کنند.",
        },
        {
          q: "آیا ایجنت‌ها با مقررات بانک مرکزی و استانداردهای AML/KYC همگام می‌مانند؟",
          a: "بله. ما خط لوله (Pipeline) خودکار به‌روزرسانی پایگاه دانش داریم که با انتشار بخشنامه‌های جدید بانک مرکزی، تغییرات را استخراج، خلاصه و در RAG مالی به‌روزرسانی می‌کند. نسخه‌گذاری (Versioning) و تاریخچه تغییرات برای ممیزی حفظ می‌شود و تیم تخصصی دیجی نورون نیز به‌روزرسانی‌های مهم را به صورت دستی تأیید و منتشر می‌کند.",
        },
      ],
    },
  },
  en: {
    metaTitle: "Banking & Finance AI Automation & Multi-Agent Systems | DigiNoron",
    metaDesc: "Specialized AI solutions for banks and financial institutions: banking process automation (BPA), autonomous financial AI agents & multi-agent swarms, AI training for banking staff, On-Premise deployment with full central bank compliance. Transform your institution with DigiNoron.",
    hero: {
      badge: "DigiNoron Finance & Banking AI Division",
      titleStart: "Transforming Banks & Financial Institutions into",
      titleHighlight: "Intelligent Data-Driven Organizations",
      titleEnd: "with Financial AI",
      description: "DigiNoron equips banks and financial institutions with specialized financial AI agents, collaborative multi-agent swarms, end-to-end banking process automation (BPA), and practical AI training for banking professionals. From credit scoring and fraud detection to customer support and regulatory compliance — all in a secure, On-Premise ecosystem with full IP transfer.",
      ctaConsultation: "Request Banking AI Demo & Roadmap",
      ctaDirectLine: "Direct Finance Inquiries",
      phone: "+61 451 410 352",
      stats: [
        { value: "80%", label: "Reduction in Administrative Time", desc: "Eliminating repetitive work, focusing on value-added services" },
        { value: "95%", label: "Fraud & AML Detection Accuracy", desc: "Real-time transaction monitoring with machine learning models" },
        { value: "100%", label: "Data Security & Sovereignty", desc: "On-Premise deployment, end-to-end encryption, zero data leaves your institution" },
        { value: "Zero", label: "Vendor Lock-in Dependency", desc: "Full source code, prompts, and knowledge transfer to your team" },
      ],
    },
    pillarsSection: {
      badge: "Three Strategic Pillars of DigiNoron Finance AI",
      title: "Specialized DigiNoron Services in",
      titleHighlight: "Banking & Finance Intelligence",
      subtitle: "We deliver a unified 5-dimensional framework across every pillar: Autonomous Financial Agents, Collaborative Multi-Agent Swarms, Banking Business Process Automation, Specialized Finance Training, and Risk & Executive BI Dashboards.",
      tabLabels: {
        all: "All Finance AI Services",
        automation: "1. Bank & Institution Automation (BPA)",
        agents: "2. Financial AI Agents & Multi-Agents",
        training: "3. AI Training for Banking Staff",
      },
      axesLabels: {
        agents: "Autonomous Specialized Financial Agents",
        multiAgents: "Collaborative Financial Multi-Agent Swarms",
        processOptimization: "Banking Business Process Automation (BPA)",
        training: "Finance AI Training & Capacity Building",
        dashboards: "Risk, Compliance & Executive BI Dashboards",
        deliverables: "Tangible Deliverables",
        impact: "Measurable Business Impact",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Comprehensive Banking Automation (Finance BPA)",
        englishTitle: "Banking & Finance Business Process Automation",
        badge: "Administrative & Process Intelligence",
        accentColor: "blue",
        tagline: "From account onboarding and credit scoring to compliance and customer service — fully automated",
        summary: "Banks and financial institutions face high volumes of repetitive processes, heavy compliance requirements, and rising customer expectations. DigiNoron automates these processes end-to-end with intelligent BPA, letting professionals focus on value-creating decisions.",
        agents: {
          title: "Administrative & Operational Automation Agents",
          desc: "Specialized agents eliminating repetitive work across branches and head office:",
          items: [
            "Account Onboarding Agent: automated document capture, digital identity verification, and account opening with proactive document deficiency checks.",
            "Credit Scoring Agent: analysis of income, behavioral, and repayment history data for credit limit and rate recommendations.",
            "AML/KYC Compliance Agent: automated transaction monitoring, suspicious pattern detection, and central bank regulatory report generation.",
          ],
        },
        multiAgents: {
          title: "Collaborative Entities for the Full Financial Service Lifecycle",
          desc: "A network of agents managing multi-stage processes collaboratively:",
          items: [
            "3-Way Loan Orchestration: Intake Agent + Credit Scoring Agent + Contract Drafting Agent for end-to-end loan processing from application to disbursement.",
            "Regulatory Compliance Swarm: automated monitoring of banking procedures against central bank regulations, financial intelligence requirements, and FATF standards with instant deviation alerts.",
          ],
        },
        processOptimization: {
          title: "Optimizing Operational, Financial & Marketing Processes",
          desc: "Transforming the bank into an efficient, scalable organization:",
          items: [
            "Customer Support Automation: agents answering deposit, loan, and card inquiries with smart escalation to human specialists for complex cases.",
            "Financial CRM Intelligence: complete customer lifecycle management from acquisition to loyalty, with automated lead scoring and product recommendations.",
            "Financial Services Marketing: specialized content generation for website, social media, and targeted campaigns based on customer segments and bank products.",
          ],
        },
        training: {
          title: "Automation Tools Training for Banking Teams",
          desc: "Empowering branch staff, support, compliance officers, and managers:",
          items: [
            "Workshop: Smart process management systems and agent monitoring.",
            "Training: AI document and report generation — from official letters to compliance reports in minutes.",
            "Principles: Banking data security, customer confidentiality, and executive dashboards.",
          ],
        },
        dashboards: {
          title: "Banking Command Center (Executive Dashboard)",
          desc: "Unified real-time view of entire bank performance:",
          items: [
            "Bird's-eye branch & channel view: queues, conversion rates, customer satisfaction in real time.",
            "Risk & Compliance Dashboard: AML alerts, open cases, regulatory report status.",
            "Productivity KPIs: process cycle time, cost per transaction, customer churn rate.",
          ],
        },
        keyDeliverables: [
          "Comprehensive Banking Process Management System",
          "Intelligent Credit Scoring Engine",
          "Automated AML/KYC Module (Central Bank Compliant)",
          "Financial CRM with Smart Customer Scoring & Product Recommendations",
          "Real-time Executive & Risk Dashboard",
        ],
        businessImpact: "80% reduction in administrative time, up to 95% fraud detection accuracy, lower cost per transaction, and 100% central bank and FATF regulatory compliance.",
      },
      {
        id: "agents",
        number: "02",
        title: "Specialized Financial AI Agents & Multi-Agent Swarms",
        englishTitle: "Specialized Financial AI Agents & Multi-Agent Swarms",
        badge: "Decision Intelligence for Finance",
        accentColor: "emerald",
        tagline: "Fraud detection, credit analysis, market intelligence, and wealth management with autonomous agents",
        summary: "The true power of AI in finance emerges when specialized agents with deep knowledge of banking, capital markets, and compliance act as digital associates. DigiNoron builds agents that analyze, predict, and report.",
        agents: {
          title: "Specialized Financial Agents",
          desc: "Each agent masters a financial domain and executes specific tasks autonomously:",
          items: [
            "Fraud & AML Detection Agent: real-time transaction analysis with behavioral models, per-transaction risk scoring, and automatic blocking of suspicious cases.",
            "Credit Risk Intelligence Agent: combining internal bank data, official credit bureaus, and alternative data for precise default modeling.",
            "Market Intelligence Agent: monitoring news, securities, FX, and gold with trading signal extraction and market risk alerts.",
            "Wealth Advisory Agent: generating risk-profile-matched portfolio recommendations with automatic rebalancing and transparent performance reports.",
          ],
        },
        multiAgents: {
          title: "Financial Multi-Agent Swarms for Complex Scenarios",
          desc: "Collaborative agents solving multi-party financial problems as a team:",
          items: [
            "Enterprise Risk Swarm: Credit Risk Agent + Market Risk Agent + Operational Risk Agent + Compliance Risk Agent for a unified bank-wide risk view.",
            "Product Innovation Swarm: Market Analysis Agent + Customer Behavior Agent + Regulatory Affairs Agent for designing and testing new banking products.",
            "Collections & Recovery Swarm: Debtor Segmentation Agent + Automated Negotiation Agent + Installment Plan Agent for higher recovery rates on non-performing loans.",
          ],
        },
        processOptimization: {
          title: "Integrating Agents into Banking Workflows",
          desc: "Embedding agents at the heart of daily banking routines:",
          items: [
            "Integration with core systems: agents operate directly in Core Banking, compliance systems, and head-office software.",
            "Two-way APIs with national systems (credit bureaus, payment switches) for automated inquiries and filings.",
            "Automated orchestration: task assignment to the right agent based on request type, priority, and access level.",
          ],
        },
        training: {
          title: "Specialized Financial AI Agent Training for Banking Staff",
          desc: "Targeted programs for mastering digital associates:",
          items: [
            "Workshop: Advanced financial prompt engineering — extracting the best output from analysis, reporting, and compliance agents.",
            "Course: Multi-agent decision making for complex credit and risk cases.",
            "Module: AI output validation — quality control, model error detection, and professional responsibility.",
          ],
        },
        dashboards: {
          title: "Financial AI Observatory",
          desc: "Transparent monitoring of agent performance and output quality:",
          items: [
            "Accuracy metrics: fraud detection precision, credit scoring accuracy, false positive rate.",
            "Staff productivity dashboard: time saved, cases processed, customer satisfaction.",
            "Expertise heat map: which domain (credit, compliance, market, support) uses agents the most.",
          ],
        },
        keyDeliverables: [
          "Suite of 12+ specialized financial agents (fraud, credit, market, wealth, compliance, support, collections)",
          "3 multi-agent swarms for enterprise risk, product innovation, and loan recovery",
          "On-Premise financial knowledge base with dedicated RAG over central bank regulations",
          "Output validation module (Hallucination Guard) for financial decision safety",
          "Complete training package for staff and managers",
        ],
        businessImpact: "70% faster credit analysis, 95% accuracy in suspicious transaction detection, higher loan recovery rates, and a unique competitive edge in digital banking.",
      },
      {
        id: "training",
        number: "03",
        title: "Finance & Banking AI Academy",
        englishTitle: "Finance & Banking AI Academy",
        badge: "Financial Human Capital Empowerment",
        accentColor: "amber",
        tagline: "Practical, specialized, and secure training: from financial prompt engineering to On-Premise deployment",
        summary: "AI will not replace finance professionals, but professionals who use AI will replace those who do not. DigiNoron Academy designs programs exclusively for banking staff, risk managers, compliance teams, and support units covering practical, ethical, and security skills.",
        agents: {
          title: "Pedagogical AI Agents",
          desc: "Agents that personalize and accelerate learning:",
          items: [
            "Personal Finance AI Tutor: 24/7 guide for procedural questions, regulation analysis, and report-writing practice.",
            "Financial Case Simulation Agent: realistic credit, fraud, and risk scenarios for safe practice with instant feedback.",
            "Competency Assessment Agent: measuring staff skill levels with AI tools and delivering personalized learning paths.",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Learning Systems for Financial Teams",
          desc: "A collective learning ecosystem for banks and financial institutions:",
          items: [
            "Smart Classroom Swarm: Tutor Agent + Practice Partner Agent + Evaluator Agent for interactive virtual/in-person workshops.",
            "Organizational Knowledge Transfer Swarm: storing the best prompts, templates, and successful procedures in the bank's knowledge base for the whole team.",
          ],
        },
        processOptimization: {
          title: "Integrating Learning into Daily Workflows",
          desc: "Turning learning into a daily habit, not a one-off event:",
          items: [
            "Micro-learning at the moment of need: tutor agent in the sidebar of banking systems with context-aware guidance.",
            "Weekly practical challenges: simulated scenarios for team practice with scoring and gamification.",
            "Professional certificate: DigiNoron's 'AI-Empowered Specialist' credential recognized for career growth.",
          ],
        },
        training: {
          title: "Core Academy Programs for Finance",
          desc: "DigiNoron's standard and custom course portfolio for the financial industry:",
          items: [
            "Foundation: 'AI for Banking Staff - Zero to Hero' (16 hours): LLM basics, financial prompt engineering, information security, analysis and reporting agents.",
            "Advanced: 'Financial Decision Making with Multi-Agents' (12 hours): designing agent teams for complex credit, risk, and compliance cases.",
            "Specialized: 'Security, Ethics & Data Governance in Smart Banking' (8 hours): On-Premise, professional responsibility, central bank and e-banking compliance.",
            "Managers: 'Digital Strategy & AI in Banking' (10 hours): ROI, change management, data governance, and digital transformation.",
            "Custom in-house workshops: tailored to the bank's specialty area (credit, compliance, markets, support).",
          ],
        },
        dashboards: {
          title: "Learning & Skill Monitoring Dashboard",
          desc: "Overseeing the team's mastery of AI tools:",
          items: [
            "Individual and group progress: learning hours, completed challenges, skill level per module.",
            "Training ROI: productivity before and after courses, time saved in real processes.",
            "Professional compliance reports: ensuring ethical and regulatory principles in AI use.",
          ],
        },
        keyDeliverables: [
          "Dedicated bank LMS platform with native financial content",
          "60+ tested and standardized specialized financial prompts",
          "'AI-Empowered Specialist' certificate for every graduate",
          "Bank organizational knowledge base (Financial Knowledge Base) with RAG On-Premise",
          "1-year support and content update contract",
        ],
        businessImpact: "100% team mastery of AI tools within 30 days, 60% fewer hallucination-driven errors, dramatically faster service, and a leading position in digital banking.",
      },
    ],
    multiAgentOrchestration: {
      badge: "DigiNoron Unified Architecture for Finance",
      title: "How the Multi-Agent Ecosystem Manages",
      titleHighlight: "a Complex Financial Request from Intake to Settlement",
      description: "The true power emerges when specialized financial agents, multi-agent swarms, and administrative automation work together in one unified orchestration. DigiNoron designs and deploys this ecosystem for your bank or financial institution:",
      steps: [
        {
          step: "Step 1",
          agentName: "Intake & Triage Agent",
          role: "Intake & Triage Agent",
          action: "Registers customer details, request type, and documents, identifies the specialty area (credit, compliance, support), and sets priority.",
        },
        {
          step: "Step 2",
          agentName: "Credit & Risk Intelligence Swarm",
          role: "Credit & Risk Intelligence Swarm",
          action: "Credit Scoring Agent + Fraud Detection Agent + Risk Agent activate simultaneously, producing the credit score, default risk, and decision recommendation.",
        },
        {
          step: "Step 3",
          agentName: "Contract & Document Agent",
          role: "Contract & Document Agent",
          action: "Based on the analysis decision, generates the contract, notices, and banking documents — complete, coherent, and per approved templates.",
        },
        {
          step: "Step 4",
          agentName: "Execution, Tracking & Compliance Swarm",
          role: "Execution & Compliance Swarm",
          action: "Compliance Agent validates documentation, Tracking Agent updates case status, and CRM Agent completes the customer record. Staff make only strategic decisions.",
        },
        {
          step: "Step 5",
          agentName: "Reporting & Continuous Improvement Agent",
          role: "Reporting & Improvement Agent",
          action: "Analyzes successful cases, process bottlenecks, and customer feedback to produce management reports and improvement proposals.",
        },
      ],
    },
    comparison: {
      badge: "Performance Comparison",
      title: "Traditional Banking vs.",
      titleHighlight: "Intelligent Banking with DigiNoron",
      subtitle: "A fundamental difference in speed, accuracy, security, and scalability with specialized financial AI",
      headers: {
        feature: "Performance Indicator",
        traditional: "Traditional Banking Approach",
        diginoron: "Intelligent Approach with DigiNoron Agents",
      },
      rows: [
        {
          metric: "Credit Case Review Time",
          traditional: "Days of manual document review with risk of missing key points",
          diginoron: "Under 10 minutes with automated document analysis, inquiries, and credit models",
        },
        {
          metric: "Fraud & Money Laundering Detection",
          traditional: "Sampling-based monitoring with static rules and high false positive rates",
          diginoron: "Real-time monitoring of all transactions with behavioral models and 95% accuracy",
        },
        {
          metric: "Regulatory Compliance & Reporting",
          traditional: "Manual report preparation with risk of delays and regulatory fines",
          diginoron: "Automated central bank report generation with quality control and document integrity",
        },
        {
          metric: "Customer Support",
          traditional: "Phone queues and repetitive answers with long wait times",
          diginoron: "24/7 answering agent with smart escalation to human specialists for complex cases",
        },
        {
          metric: "Non-Performing Loan Recovery",
          traditional: "Identical repeated calls for all debtors",
          diginoron: "Smart debtor segmentation and automated personalized installment plans",
        },
        {
          metric: "Data Security & Customer Confidentiality",
          traditional: "Scattered access rights and risk of customer data leakage",
          diginoron: "100% On-Premise deployment, end-to-end encryption, precise RBAC, zero external cloud dependency",
        },
        {
          metric: "Staff Training & Empowerment",
          traditional: "No structured program, trial-and-error learning, unstandardized skills",
          diginoron: "Structured academy, certification, 24/7 AI mentor, personalized learning paths",
        },
      ],
    },
    techSecurity: {
      badge: "Data Governance & Banking Security",
      title: "Customer Data Security &",
      titleHighlight: "Fully Secure, On-Premise and Sovereign Deployment",
      description: "Customers' financial and identity data are a bank's most sensitive assets. DigiNoron's Zero-Trust architecture and sovereign deployment guarantee that no data leaves your bank's perimeter, with full compliance with central bank regulations and e-banking standards.",
      features: [
        {
          title: "On-Premise & Air-Gapped Deployment",
          desc: "Full execution of LLMs, agents, and vector databases on the bank's internal servers with complete external internet isolation. Zero customer data leakage.",
        },
        {
          title: "Integration with Banking & National Systems",
          desc: "Secure connection to Core Banking, credit bureaus, payment switches, and payment gateways via encrypted APIs and official authorizations.",
        },
        {
          title: "100% Source Code, Prompts & IP Transfer",
          desc: "After deployment and team training, all source code, specialized financial prompts, and the knowledge base are handed over to your bank. No permanent vendor lock-in.",
        },
        {
          title: "Central Bank & International Standards Compliance",
          desc: "All agents are designed with AML/KYC requirements, PCI DSS standards, FATF, and Iranian e-banking regulations in mind. The Hallucination Guard module prevents decisions based on false data.",
        },
        {
          title: "Precise Role-Based Access Control (RBAC)",
          desc: "Access separation: branch staff, risk manager, compliance team, support, and executives — each accessing only role-relevant data.",
        },
        {
          title: "Continuous Bias & Explainability Monitoring",
          desc: "Monitoring credit and fraud model performance across age, geographic, and occupational subgroups with SHAP/LIME reports for every decision. Full transparency for risk and compliance officers.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Answers to Your Key Questions About Banking & Finance AI",
      items: [
        {
          q: "Which organizations is DigiNoron Finance AI designed for?",
          a: "These services are designed for banks, digital banks, credit institutions, leasing companies, fintechs, investment funds, and corporate finance departments. Even single-domain specialty teams (credit scoring, compliance, collections) can benefit from our agents.",
        },
        {
          q: "Do we need to replace our current systems (Core Banking, compliance software) to use the agents?",
          a: "No. The agents connect as an intelligent layer on top of your existing systems. We integrate via standard APIs, direct database connections, and ready-made plugins. No data migration or core process change is required.",
        },
        {
          q: "Will customer information and financial data be published on the internet?",
          a: "Absolutely not. We operate in two modes: 1) Full On-Premise deployment on your internal servers with internet isolation (Air-Gapped). 2) A dedicated hosted version with end-to-end encryption, international NDAs, and no use of data for model training. The choice is yours.",
        },
        {
          q: "How do AI agents prevent errors (hallucinations) in financial decisions?",
          a: "We use a RAG (Retrieval-Augmented Generation) architecture with a native knowledge base of central bank regulations. Every decision is validated against the exact regulatory text. The Hallucination Guard module validates outputs before delivery to staff, flags any citation without a valid source, and mandates Human-in-the-loop review.",
        },
        {
          q: "How long does implementation, team training, and knowledge transfer take?",
          a: "Depending on organization size and selected modules: pilot phase (administrative automation + 3 base agents) in 3-4 weeks. Full banking deployment (all agents, multi-agent swarms, academy, dashboards, Core Banking integration) in 2-4 months. Knowledge transfer and team certification happen during and at the end of the process.",
        },
        {
          q: "How can we assess our bank's needs and receive a draft solution?",
          a: "Simply complete the consultation form at the end of this page or call DigiNoron's finance department directly. Our senior experts schedule a demo session, initial diagnosis, and draft proposal free of charge.",
        },
        {
          q: "Do the agents stay in sync with central bank regulations and AML/KYC standards?",
          a: "Yes. We have an automated knowledge-base update pipeline that extracts, summarizes, and updates the financial RAG when new central bank circulars are published. Versioning and change history are kept for audit, and DigiNoron's specialist team also manually reviews and releases critical updates.",
        },
      ],
    },
  },
  ar: {
    metaTitle: "التحول الذكي للصناعة المالية والبنوك مع الذكاء الاصطناعي | ديجي نورون",
    metaDesc: "حلول متخصصة للبنوك وشركات التكنولوجيا المالية: أتمتة العمليات البنكية (BPA)، وكلاء ماليون وأنظمة وكلاء متعددة، تدريب على الذكاء الاصطناعي للكادر البنكي، نشر محلي كامل مع الامتثال لمواصفات البنك المركزي.",
    hero: {
      badge: "قطاع ديجي نورون التخصصي للتحول الذكي المالي والمصرفي",
      titleStart: "تحويل البنك والمؤسسة المالية إلى",
      titleHighlight: "منظمة ذكية معتمدة على البيانات",
      titleEnd: "مع الذكاء الاصطناعي",
      description: "تجهز ديجي نورون البنوك والمؤسسات المالية بوكلاء ماليين متخصصين، وأنظمة وكلاء متعددة متعاونة، وأتمتة شاملة للعمليات البنكية (BPA)، وتدريباً عملياً للكادر البنكي. من التقييم الائتماني وكشف الاحتيال إلى دعم العملاء والامتثال التنظيمي — كلها في نظام بيئي محلي آمن مع نقل كامل للملكية الفكرية.",
      ctaConsultation: "اطلب جلسة عرض وتجربة للحلول المصرفية",
      ctaDirectLine: "اتصال مباشر بالقطاع المالي",
      phone: "٠٢١٨٨٢٥٢٤٩٧",
      stats: [
        { value: "٨٠٪", label: "تقليل وقت العمليات الإدارية", desc: "إلغاء الأعمال المتكررة والتركيز على الخدمات ذات القيمة المضافة" },
        { value: "٩٥٪", label: "دقة كشف الاحتيال وغسيل الأموال", desc: "مراقبة لحظية للمعاملات بنماذج التعلم الآلي" },
        { value: "١٠٠٪", label: "أمن البيانات وسيادتها", desc: "نشر محلي، تشفير شامل، صفر تسريب للمعلومات" },
        { value: "صفر", label: "الاعتماد على مزود خارجي", desc: "نقل كامل للشيفرة والمحفزات والمعرفة إلى فريقك الداخلي" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز أساسية لخدمات ديجي نورون المالية والمصرفية",
      title: "خدمات ديجي نورون المتخصصة في",
      titleHighlight: "التحول الذكي للصناعة المالية والبنوك",
      subtitle: "ننفذ الحلول في خمسة محاور متكاملة: وكلاء ماليون مستقلون، أنظمة وكلاء متعددة متخصصة، أتمتة العمليات البنكية، تدريب متخصص للكادر المالي، ولوحات معلومات للمخاطر والإدارة.",
      tabLabels: {
        all: "عرض جميع الخدمات",
        automation: "١. أتمتة البنك والمؤسسة المالية",
        agents: "٢. الوكلاء الماليون وأنظمة الوكلاء المتعددة",
        training: "٣. تدريب الذكاء الاصطناعي للكادر المالي",
      },
      axesLabels: {
        agents: "وكلاء ماليون مستقلون متخصصون (Autonomous Financial Agents)",
        multiAgents: "أنظمة وكلاء متعددة مالية (Financial Multi-Agent Swarms)",
        processOptimization: "أتمتة العمليات البنكية (Finance BPA)",
        training: "التدريب المالي وبناء القدرات (Finance AI Training)",
        dashboards: "لوحات المخاطر والامتثال والإدارة (Risk & BI Dashboards)",
        deliverables: "المخرجات والتسليمات الملموسة",
        impact: "الأثر الملموس على الأداء (Business Impact)",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "٠١",
        title: "أتمتة شاملة للبنك والمؤسسة المالية (Finance BPA)",
        englishTitle: "Banking & Finance Business Process Automation",
        badge: "الذكاء الإداري والعملياتي",
        accentColor: "blue",
        tagline: "من فتح الحسابات والتقييم الائتماني إلى الامتثال وخدمة العملاء — كلها مؤتمتة",
        summary: "تواجه البنوك والمؤسسات المالية أحجاماً كبيرة من العمليات المتكررة، ومتطلبات امتثال ثقيلة، وتوقعات متزايدة للعملاء. أتمتت ديجي نورون هذه العمليات من البداية إلى النهاية بالأتمتة الذكية (BPA) ليتفرغ الكادر المالي للقرارات ذات القيمة.",
        agents: {
          title: "وكلاء الأتمتة الإدارية والتشغيلية",
          desc: "وكلاء متخصصون لإلغاء الأعمال المتكررة وإدارة الفروع والمقر الرئيسي بذكاء:",
          items: [
            "وكيل فتح الحسابات (Account Onboarding Agent): جمع آلي للمستندات، تحقق رقمي من الهوية، وفتح الحساب مع فحص استباقي لنواقص المستندات.",
            "وكيل التقييم الائتماني (Credit Scoring Agent): تحليل بيانات الدخل والسلوك وتاريخ السداد لتحديد الحد الائتماني والسعر المقترح.",
            "وكيل الامتثال ومكافحة غسيل الأموال (AML/KYC Compliance Agent): مراقبة آلية للمعاملات، اكتشاف الأنماط المشبوهة، وإنتاج تقارير تنظيمية للبنك المركزي.",
          ],
        },
        multiAgents: {
          title: "كيانات متعاونة لإدارة دورة الخدمات المالية الكاملة",
          desc: "شبكة من الوكلاء تدير العمليات متعددة المراحل:",
          items: [
            "تنسيق ثلاثي للقروض: وكيل استلام الطلبات + وكيل التقييم الائتماني + وكيل صياغة العقود لمعالجة كاملة من التسجيل إلى الصرف.",
            "سرب الامتثال التنظيمي (Regulatory Compliance Swarm): مراقبة آلية لإجراءات البنك مقابل لوائح البنك المركزي ومعايير FATF مع إنذار فوري عند الانحراف.",
          ],
        },
        processOptimization: {
          title: "تحسين العمليات التشغيلية والمالية والتسويقية",
          desc: "تحويل البنك إلى منظمة كفؤة وقابلة للتوسع:",
          items: [
            "أتمتة دعم العملاء: إجابة آلية عن استفسارات الودائع والقروض والبطاقات مع تحويل ذكي للمختصين في الحالات المعقدة.",
            "CRM مالي ذكي: إدارة كاملة لدورة حياة العميل من الجذب إلى الولاء، مع تقييم آلي لجدوى العملاء واقتراح المنتجات المناسبة.",
            "التسويق للخدمات المالية: إنتاج محتوى متخصص للموقع والشبكات الاجتماعية والحملات المستهدفة بحسب شرائح العملاء ومنتجات البنك.",
          ],
        },
        training: {
          title: "تدريب الكادر البنكي على أدوات الأتمتة",
          desc: "تمكين موظفي الفروع والدعم والامتثال والمديرين:",
          items: [
            "ورشة عمل: أنظمة إدارة العمليات الذكية ومراقبة الوكلاء.",
            "تدريب: إنتاج المستندات والتقارير بالذكاء الاصطناعي من الرسائل الرسمية إلى تقارير الامتثال في دقائق.",
            "المبادئ: أمن المعلومات البنكية، سرية بيانات العملاء، ولوحات المعلومات الإدارية.",
          ],
        },
        dashboards: {
          title: "مركز القيادة البنكية (Banking Command Center)",
          desc: "رؤية موحدة وفورية لأداء البنك كاملاً:",
          items: [
            "رؤية شاملة للفروع والقنوات: طوابق الانتظار، معدلات التحويل، رضا العملاء لحظياً.",
            "لوحة المخاطر والامتثال: إنذارات AML، القضايا المفتوحة، حالة التقارير التنظيمية.",
            "مؤشرات الإنتاجية: زمن كل عملية، تكلفة كل معاملة، معدل فقدان العملاء.",
          ],
        },
        keyDeliverables: [
          "نظام شامل لإدارة العمليات البنكية (Banking Process Management System)",
          "محرك التقييم الائتماني الذكي (Intelligent Credit Scoring Engine)",
          "وحدة AML/KYC مؤتمتة مطابقة للوائح البنك المركزي",
          "CRM مالي بتقييم ذكي للعملاء واقتراح المنتجات",
          "لوحة معلومات تنفيذية آنية لكبار المديرين ومدير المخاطر",
        ],
        businessImpact: "تقليل ٨٠٪ من وقت العمليات الإدارية، دقة كشف احتيال تصل إلى ٩٥٪، خفض تكلفة كل معاملة، وامتثال ١٠٠٪ للوائح البنك المركزي ومعايير FATF.",
      },
      {
        id: "agents",
        number: "٠٢",
        title: "الوكلاء الماليون المتخصصون وأنظمة الوكلاء المتعددة",
        englishTitle: "Specialized Financial AI Agents & Multi-Agent Swarms",
        badge: "ذكاء القرار المالي",
        accentColor: "emerald",
        tagline: "كشف الاحتيال، التحليل الائتماني، ذكاء الأسواق، وإدارة الثروات بوكلاء مستقلين",
        summary: "تظهر القوة الحقيقية للذكاء الاصطناعي في المال عندما يعمل وكلاء متخصصون بمعرفة عميقة بالأعمال المصرفية وأسواق رأس المال وقواعد الامتثال كمساعدين رقميين للكادر. تبني ديجي نورون وكلاء يحللون ويتنبأون ويقدمون التقارير.",
        agents: {
          title: "الوكلاء الماليون المتخصصون (Specialized Financial Agents)",
          desc: "يتقن كل وكيل مجالاً مالياً بعمق وينفذ مهام محددة آلياً:",
          items: [
            "وكيل كشف الاحتيال وغسيل الأموال (Fraud & AML Detection Agent): تحليل لحظي للمعاملات بنماذج سلوكية، تقييم مخاطر كل معاملة، وحجب آلي للحالات المشبوهة.",
            "وكيل ذكاء المخاطر الائتمانية (Credit Risk Intelligence Agent): دمج بيانات البنك الداخلية وشركات التقييم الائتماني والبيانات البديلة لنمذجة دقيقة للتخلف عن السداد.",
            "وكيل ذكاء الأسواق (Market Intelligence Agent): مراقبة الأخبار والأوراق المالية والعملات والذهب مع استخلاص إشارات تداول وإنذارات مخاطر السوق.",
            "وكيل إدارة الثروات (Wealth Advisory Agent): إنتاج محافظ مقترحة تناسب ملف مخاطر كل عميل، مع إعادة توازن آلية وتقارير أداء شفافة.",
          ],
        },
        multiAgents: {
          title: "أسراب الوكلاء الماليين للسيناريوهات المعقدة (Financial Multi-Agent Swarms)",
          desc: "وكلاء متعاونون يحلون المسائل متعددة الأطراف بروح الفريق:",
          items: [
            "سرب المخاطر المؤسسية الموحدة (Enterprise Risk Swarm): وكيل المخاطر الائتمانية + وكيل مخاطر السوق + وكيل المخاطر التشغيلية + وكيل مخاطر الامتثال لرؤية موحدة لمخاطر البنك.",
            "سرب ابتكار المنتجات (Product Innovation Swarm): وكيل تحليل السوق + وكيل سلوك العملاء + وكيل الشؤون التنظيمية لتصميم واختبار منتجات بنكية جديدة.",
            "سرب استرداد المتأخرات (Collections & Recovery Swarm): وكيل تجزئة المدينين + وكيل التفاوض الآلي + وكيل خطط التقسيط لرفع معدل استرداد القروض المتعثرة.",
          ],
        },
        processOptimization: {
          title: "دمج الوكلاء في سير العمل البنكي",
          desc: "وضع الوكلاء في قلب العمليات اليومية للبنك:",
          items: [
            "التكامل مع الأنظمة المركزية: يعمل الوكلاء مباشرة في Core Banking وأنظمة الامتثال وبرامج المقر الرئيسي.",
            "واجهات API ثنائية الاتجاه مع الأنظمة الوطنية (التقييم الائتماني، منصات الدفع) للاستعلام والتسجيل الآلي.",
            "تنسيق آلي: إسناد المهمة للوكيل المناسب بحسب نوع الطلب والأولوية ومستوى الصلاحية.",
          ],
        },
        training: {
          title: "تدريب متخصص على الوكلاء الماليين للكادر البنكي",
          desc: "برامج تدريبية هادفة لإتقان المساعدين الرقميين:",
          items: [
            "ورشة «هندسة المحفزات المالية المتقدمة»: تقنيات استخلاص أفضل المخرجات من وكلاء التحليل والتقارير والامتثال.",
            "دورة «اتخاذ القرار المالي بالوكلاء المتعددين»: كيفية قيادة فرق الوكلاء في القضايا الائتمانية والمخاطر المعقدة.",
            "وحدة «التحقق من مخرجات الذكاء الاصطناعي»: ضبط الجودة، اكتشاف أخطاء النماذج، والمسؤولية المهنية.",
          ],
        },
        dashboards: {
          title: "مرصد الذكاء المالي (Financial AI Observatory)",
          desc: "مراقبة شفافة لأداء الوكلاء وجودة المخرجات المالية:",
          items: [
            "مؤشرات الدقة: دقة كشف الاحتيال، دقة التقييم الائتماني، معدل الإنذارات الكاذبة.",
            "لوحة إنتاجية الكادر: الوقت الموفر، القضايا المعالجة، رضا العملاء.",
            "خريطة حرارية للتخصصات: أي مجال (ائتمان، امتثال، أسواق، دعم) يستخدم الوكلاء أكثر.",
          ],
        },
        keyDeliverables: [
          "مجموعة ١٢+ وكيل مالي متخصص (احتيال، ائتمان، أسواق، ثروات، امتثال، دعم، استرداد)",
          "٣ أسراب وكلاء متعددين للمخاطر الموحدة وابتكار المنتجات واسترداد المتأخرات",
          "قاعدة معرفة مالية محلية مع RAG مخصص على لوائح البنوك الإيرانية",
          "وحدة التحقق من المخرجات (Hallucination Guard) لسلامة القرارات المالية",
          "حزمة تدريبية كاملة للموظفين والمديرين",
        ],
        businessImpact: "تسريع التحليل الائتماني بنسبة ٧٠٪، دقة ٩٥٪ في كشف المعاملات المشبوهة، رفع معدلات استرداد المتأخرات، وميزة تنافسية فريدة في الخدمات المصرفية الرقمية.",
      },
      {
        id: "training",
        number: "٠٣",
        title: "أكاديمية الذكاء الاصطناعي للكادر المالي والمصرفي",
        englishTitle: "Finance & Banking AI Academy",
        badge: "تمكين رأس المال البشري المالي",
        accentColor: "amber",
        tagline: "تدريب عملي ومتخصص وآمن: من هندسة المحفزات المالية إلى النشر المحلي في البنك",
        summary: "لن يحل الذكاء الاصطناعي محل المتخصص المالي، لكن المتخصصين الذين يستخدمونه سيحلون محل من لا يستخدمه. صممت أكاديمية ديجي نورون برامج حصرية لموظفي البنوك ومديري المخاطر وفرق الامتثال والدعم تغطي المهارات العملية والأخلاقية والأمنية.",
        agents: {
          title: "وكلاء التعليم والمساعدة على التعلم (Pedagogical AI Agents)",
          desc: "وكلاء يخصصون ويُسرّعون عملية التعلم:",
          items: [
            "وكيل الموجه المالي الشخصي (Personal Finance AI Tutor): مرشد على مدار الساعة للأسئلة الإجرائية وتحليل اللوائح وممارسة إعداد التقارير.",
            "وكيل محاكاة السيناريوهات المالية (Financial Case Simulation Agent): سيناريوهات ائتمانية واحتيالية ومخاطر واقعية للتدريب في بيئة آمنة مع تغذية راجعة فورية.",
            "وكيل تقييم المهارات (Competency Assessment Agent): قياس مستوى مهارات الكادر مع أدوات الذكاء الاصطناعي وتقديم مسارات تعلم مخصصة.",
          ],
        },
        multiAgents: {
          title: "أنظمة تعليمية متعددة الوكلاء للفرق المالية",
          desc: "نظام بيئي للتعلم الجماعي في البنوك والمؤسسات المالية:",
          items: [
            "سرب الفصل الذكي: وكيل الموجه + وكيل شريك التمرين + وكيل المقيّم لورش عمل تفاعلية افتراضية/حضورية.",
            "سرب نقل المعرفة التنظيمية: حفظ أفضل المحفزات والقوالب والإجراءات الناجحة في قاعدة معرفة البنك لاستخدامها جميعاً.",
          ],
        },
        processOptimization: {
          title: "دمج التعلم في سير العمل اليومي",
          desc: "تحويل التعلم إلى عادة يومية لا حدثاً عابراً:",
          items: [
            "التعلم المصغر عند الحاجة: الموجه الذكي في شريط جانبي للأنظمة البنكية بإرشاد سياقي أثناء العمل.",
            "تحديات أسبوعية عملية: سيناريوهات محاكاة لتدريب الفريق مع تقييم وتلعيب.",
            "شهادة تخصصية: اعتماد «المتخصص الممكّن بالذكاء الاصطناعي» من ديجي نورون للتقدم الوظيفي.",
          ],
        },
        training: {
          title: "البرامج التدريبية الأساسية للأكاديمية المالية",
          desc: "محفظة دورات ديجي نورون القياسية والمخصصة للصناعة المالية:",
          items: [
            "دورة تأسيسية: «الذكاء الاصطناعي للكادر البنكي - من الصفر إلى البطل» (١٦ ساعة): أساسيات النماذج اللغوية، هندسة المحفزات المالية، أمن المعلومات، وكلاء التحليل والتقارير.",
            "دورة متقدمة: «القرار المالي بالوكلاء المتعددين» (١٢ ساعة): تصميم فرق وكلاء للقضايا الائتمانية والمخاطر والامتثال المعقدة.",
            "دورة تخصصية: «الأمن والأخلاق وحوكمة البيانات في الخدمات المصرفية الذكية» (٨ ساعات): النشر المحلي، المسؤولية المهنية، الامتثال للبنك المركزي والمصرفية الإلكترونية.",
            "دورة المديرين: «الاستراتيجية الرقمية والذكاء الاصطناعي في الخدمات المصرفية» (١٠ ساعات): العائد على الاستثمار، إدارة التغيير، حوكمة البيانات، والتحول الرقمي.",
            "ورش داخلية مخصصة: تصميم حسب تخصص البنك (ائتمان، امتثال، أسواق، دعم).",
          ],
        },
        dashboards: {
          title: "لوحة التعلم ومراقبة مهارات الكادر المالي",
          desc: "الإشراف على إتقان الفريق لأدوات الذكاء الاصطناعي:",
          items: [
            "التقدم الفردي والجماعي: ساعات التعلم، التحديات المكتملة، مستوى المهارة في كل وحدة.",
            "عائد التدريب: مقارنة الإنتاجية قبل الدورات وبعدها، الوقت الموفر في العمليات الحقيقية.",
            "تقارير الامتثال المهني: التأكد من مراعاة المبادئ الأخلاقية واللوائح البنكية في استخدام الذكاء الاصطناعي.",
          ],
        },
        keyDeliverables: [
          "منصة تعلم LMS مخصصة للبنك بمحتوى مالي ومصرفي أصلي",
          "مجموعة ٦٠+ محفز مالي متخصص مختبر ومعياري",
          "شهادة «المتخصص الممكّن بالذكاء الاصطناعي» لكل متخرج",
          "قاعدة معرفة تنظيمية للبنك (Financial Knowledge Base) مع RAG محلي",
          "عقد دعم وتحديث للمحتوى التدريبي لمدة سنة",
        ],
        businessImpact: "إتقان ١٠٠٪ للفريق لأدوات الذكاء الاصطناعي في ٣٠ يوماً، تقليل ٦٠٪ من أخطاء الهلوسة، تسريع ملحوظ للخدمات، ومكانة ريادية في الخدمات المصرفية الرقمية.",
      },
    ],
    multiAgentOrchestration: {
      badge: "معمارية ديجي نورون المتكاملة للمال والبنوك",
      title: "كيف يدير النظام البيئي متعدد الوكلاء",
      titleHighlight: "طلباً مالياً معقداً من الاستلام إلى التسوية؟",
      description: "تظهر القوة الحقيقية عندما يعمل الوكلاء الماليون المتخصصون وأسراب الوكلاء وأتمتة العمليات الإدارية معاً في تنسيق واحد. تصمم ديجي نورون هذا النظام وتنشره لبنكك أو مؤسستك المالية:",
      steps: [
        {
          step: "الخطوة ١",
          agentName: "وكيل الاستلام والفرز",
          role: "Intake & Triage Agent",
          action: "يسجل بيانات العميل ونوع الطلب والمستندات، ويحدد المجال التخصصي (ائتمان، امتثال، دعم)، ويضع الأولوية.",
        },
        {
          step: "الخطوة ٢",
          agentName: "سرب التحليل الائتماني والمخاطر",
          role: "Credit & Risk Intelligence Swarm",
          action: "وكيل التقييم الائتماني + وكيل كشف الاحتيال + وكيل المخاطر يُفعّلون معاً ليضعوا الدرجة الائتمانية ومخاطر التخلف وتوصية القرار.",
        },
        {
          step: "الخطوة ٣",
          agentName: "وكيل العقود والمستندات",
          role: "Contract & Document Agent",
          action: "بناءً على قرار التحليل، ينتج العقد والإشعارات والمستندات البنكية كاملة ومتسقة ووفق النماذج المعتمدة.",
        },
        {
          step: "الخطوة ٤",
          agentName: "سرب التنفيذ والمتابعة والامتثال",
          role: "Execution & Compliance Swarm",
          action: "وكيل الامتثال يدقق المستندات، وكيل المتابعة يحدّث حالة الملف، ووكيل CRM يُكمل بيانات العميل. الموظف يتخذ القرارات الاستراتيجية فقط.",
        },
        {
          step: "الخطوة ٥",
          agentName: "وكيل التقارير والتحسين المستمر",
          role: "Reporting & Improvement Agent",
          action: "يحلل الملفات الناجحة واختناقات العمليات وملاحظات العملاء لإنتاج تقارير إدارية ومقترحات تحسين.",
        },
      ],
    },
    comparison: {
      badge: "مقارنة الأداء",
      title: "الخدمات المصرفية التقليدية مقابل",
      titleHighlight: "المصرفية الذكية مع ديجي نورون",
      subtitle: "فرق جوهري في السرعة والدقة والأمان وقابلية التوسع مع الذكاء الاصطناعي المالي المتخصص",
      headers: {
        feature: "مؤشر الأداء",
        traditional: "النهج البنكي التقليدي",
        diginoron: "النهج الذكي بوكلاء ديجي نورون",
      },
      rows: [
        {
          metric: "زت مراجعة الملف الائتماني",
          traditional: "أيام من المراجعة اليدوية للمستندات مع خطر إغفال النقاط الأساسية",
          diginoron: "أقل من ١٠ دقائق بتحليل آلي للمستندات والاستعلامات والنماذج الائتمانية",
        },
        {
          metric: "كشف الاحتيال وغسيل الأموال",
          traditional: "مراقبة عينية بقواعد ثابتة ومعدل إنذارات كاذبة مرتفع",
          diginoron: "مراقبة لحظية لجميع المعاملات بنماذج سلوكية ودقة ٩٥٪",
        },
        {
          metric: "الامتثال التنظيمي والتقارير",
          traditional: "إعداد يدوي للتقارير مع خطر التأخير والغرامات التنظيمية",
          diginoron: "إنتاج آلي لتقارير البنك المركزي مع ضبط الجودة وسلامة المستندات",
        },
        {
          metric: "دعم العملاء",
          traditional: "طوابير هاتفية وإجابات متكررة بأزمنة انتظار طويلة",
          diginoron: "وكيل إجابة على مدار الساعة مع تحويل ذكي للمختصين في الحالات المعقدة",
        },
        {
          metric: "استرداد المتأخرات",
          traditional: "مكالمات متكررة وموحدة لجميع المدينين",
          diginoron: "تجزئة ذكية للمدينين وخطط تقسيط مخصصة آلية",
        },
        {
          metric: "أمن المعلومات وسرية العملاء",
          traditional: "صلاحيات مشتتة وخطر تسريب بيانات العملاء",
          diginoron: "نشر ١٠٠٪ محلي، تشفير شامل، صلاحيات RBAC دقيقة، صفر اعتماد على السحابة الخارجية",
        },
        {
          metric: "تدريب وتمكين الكادر",
          traditional: "بدون برنامج منظم، تعلم بالتجربة والخطأ، مهارات غير معيارية",
          diginoron: "أكاديمية منظمة، شهادات، موجه ذكاء اصطناعي ٢٤ ساعة، مسارات تعلم شخصية",
        },
      ],
    },
    techSecurity: {
      badge: "حوكمة البيانات والأمن البنكي",
      title: "أمن بيانات العملاء والنشر",
      titleHighlight: "آمن تماماً، محلياً وذو سيادة",
      description: "البيانات المالية والهوياتية للعملاء هي أثمن أصول البنك. تضمن معمارية ديجي نورون Zero-Trust والنشر ذو السيادة عدم خروج أي بيانات من محيط بنكك، مع امتثال كامل للوائح البنك المركزي ومعايير الخدمات المصرفية الإلكترونية.",
      features: [
        {
          title: "النشر المحلي المعزول (On-Premise و Air-Gapped)",
          desc: "تشغيل كامل للنماذج اللغوية الكبيرة والوكلاء وقواعد البيانات المتجهية على خوادم البنك الداخلية مع عزل تام عن الإنترنت الخارجي. صفر تسريب لبيانات العملاء.",
        },
        {
          title: "التكامل مع الأنظمة البنكية والوطنية",
          desc: "اتصال آمن بـ Core Banking وشركات التقييم الائتماني ومنصات الدفع والبوابات عبر واجهات API مشفرة وتصاريح رسمية.",
        },
        {
          title: "نقل ١٠٠٪ من الشيفرة والمحفزات والملكية الفكرية",
          desc: "بعد النشر وتدريب الفريق، تُسلَّم جميع الشيفرات والمحفزات المالية المتخصصة وقاعدة المعرفة إلى بنكك. لا اعتماد دائم على المزود.",
        },
        {
          title: "الامتثال للوائح البنك المركزي والمعايير الدولية",
          desc: "صممت جميع الوكلاء مع مراعاة متطلبات AML/KYC ومعايير PCI DSS وFATF والخدمات المصرفية الإلكترونية. وحدة Hallucination Guard تمنع القرارات بناءً على بيانات كاذبة.",
        },
        {
          title: "تحكم دقيق في الصلاحيات حسب الدور (RBAC)",
          desc: "فصل الصلاحيات: موظف الفرع، مدير المخاطر، فريق الامتثال، الدعم، والإدارة العليا؛ كل منهم يصل فقط لبيانات دوره.",
        },
        {
          title: "مراقبة مستمرة للتحيز وقابلية التفسير (Explainable AI & Fairness Monitoring)",
          desc: "رصد أداء نماذج الائتمان والاحتيال عبر الفئات العمرية والجغرافية والمهنية مع تقارير SHAP/LIME لكل قرار. شفافية كاملة لمديري المخاطر والامتثال.",
        },
      ],
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "إجابات على أسئلتكم الرئيسية حول التحول الذكي المالي والمصرفي",
      items: [
        {
          q: "لأي مؤسسات صممت ديجي نورون حلولها المالية؟",
          a: "صممت هذه الخدمات للبنوك والبنوك الرقمية والمؤسسات الائتمانية وشركات التأجير التمويلي وشركات التكنولوجيا المالية وصناديق الاستثمار والأقسام المالية للمؤسسات الكبيرة. حتى الفرق المتخصصة في مجال واحد (التقييم الائتماني، الامتثال، الاسترداد) تستفيد من وكلائنا.",
        },
        {
          q: "هل يجب أن نستبدل أنظمتنا الحالية (Core Banking، برامج الامتثال) لاستخدام الوكلاء؟",
          a: "لا. يتصل الوكلاء كطبقة ذكية فوق أنظمتك الحالية. نتكامل عبر واجهات API قياسية والاتصال المباشر بقاعدة البيانات والإضافات الجاهزة. لا حاجة لترحيل البيانات أو تغيير العملية الأساسية.",
        },
        {
          q: "هل تُنشر معلومات العملاء والبيانات المالية على الإنترنت؟",
          a: "إطلاقاً. نعمل بطريقتين: ١) نشر محلي كامل على خوادمكم الداخلية مع عزل الإنترنت (Air-Gapped). ٢) نسخة مستضافة مخصصة بتشفير شامل واتفاقية عدم إفصاح دولية وعدم استخدام البيانات لتدريب النماذج. القرار لكم.",
        },
        {
          q: "كيف يمنع وكلاء الذكاء الاصطناعي الأخطاء (الهلوسة) في القرارات المالية؟",
          a: "نستخدم معمارية RAG مع قاعدة معرفة محلية للوائح البنكية. يتحقق كل قرار من النص التنظيمي الدقيق. وحدة Hallucination Guard تدقق المخرجات قبل تسليمها للموظف، وتضع علامة على أي استشهاد بلا مصدر موثوق، مع إلزام المراجعة البشرية (Human-in-the-loop).",
        },
        {
          q: "كم يستغرق التنفيذ وتدريب الفريق ونقل المعرفة؟",
          a: "حسب حجم المؤسسة والوحدات المختارة: مرحلة التجربة (أتمتة إدارية + ٣ وكلاء أساسيين) ٣-٤ أسابيع. النشر البنكي الشامل (جميع الوكلاء والأسراب والأكاديمية واللوحات والتكامل مع Core Banking) ٢-٤ أشهر. يُنفذ نقل المعرفة واعتماد الفريق أثناء العملية وفي نهايتها.",
        },
        {
          q: "كيف نقيّم احتياجات بنكنا ونحصل على مسودة الحل؟",
          a: "يكفي تعبئة نموذج الاستشارة في نهاية الصفحة أو الاتصال المباشر بالقطاع المالي في ديجي نورون. يرتب خبراؤنا الكبار جلسة عرض وتشخيصاً أولياً ومسودة مقترح مجاناً.",
        },
        {
          q: "هل تبقى الوكلاء متزامنة مع لوائح البنك المركزي ومعايير AML/KYC؟",
          a: "نعم. لدينا خط أنابيب آلي لتحديث قاعدة المعرفة يستخرج ويُلخص ويحدّث RAG المالي عند صدور لوائح جديدة للبنك المركزي. تُحفظ النسخ وتاريخ التغييرات للتدقيق، ويراجع فريق ديجي نورون التخصصي التحديثات المهمة ويصدرها يدوياً أيضاً.",
        },
      ],
    },
  },
};
