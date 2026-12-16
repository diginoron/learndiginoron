import { Locale } from "@/lib/i18n";

export interface MedicalCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface MedicalPillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink";
  agents: MedicalCapabilityDetail;
  multiAgents: MedicalCapabilityDetail;
  processOptimization: MedicalCapabilityDetail;
  training: MedicalCapabilityDetail;
  dashboards: MedicalCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface MedicalTranslations {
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
  pillars: MedicalPillarItem[];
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

export const MEDICAL_TRANSLATIONS: Record<Locale, MedicalTranslations> = {
  fa: {
    metaTitle: "هوشمندسازی مطب، بیمارستان و مراکز درمانی با هوش مصنوعی | دیجی نورون",
    metaDesc: "راهکارهای تخصصی دیجی نورون برای هوشمندسازی بخش بهداشت و درمان: اتوماسیون مطب و بیمارستان، ایجنت‌های پزشکی و مولتی‌ایجنت‌های تخصصی، آموزش هوش مصنوعی برای پزشکان و کادر درمان، با امنیت کامل On-Premise و انطباق با مقررات وزارت بهداشت.",
    hero: {
      badge: "دپارتمان تخصصی هوشمندسازی سلامت دیجی نورون",
      titleStart: "مبدل کردن مراکز درمانی به",
      titleHighlight: "اکوسیستم‌های هوشمند و بیمارمحور",
      titleEnd: "با هوش مصنوعی پزشکی",
      description: "دیجی نورون با طراحی ایجنت‌های تخصصی پزشکی، سیستم‌های مولتی‌ایجنت هماهنگ، اتوماسیون فرآیندهای اداری و بالینی (BPA) و آموزش‌های کاربردی هوش مصنوعی برای پزشکان، پرستاران و مدیران بیمارستان، سازمان‌های بهداشتی شما را برای مواجهه با چالش‌های مدرن پزشکی مجهز می‌کند. از مدیریت نوبت و پرونده بیمار تا تشخیص کمک‌کننده، برنامه‌ریزی جراحی و مدیریت چرخه درآمد، همه در یک اکوسیستم یکپارچه و امن.",
      ctaConsultation: "درخواست جلسه دمو و مشاوره پزشکی",
      ctaDirectLine: "تماس مستقیم با دپارتمان سلامت",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۸۵٪", label: "کاهش زمان اداری پزشکان", desc: "حذف کارهای تکراری و تمرکز بر مراقبت از بیمار" },
        { value: "۴۰٪", label: "افزایش بهره‌وری کادر", desc: "اتوماسیون نوبت‌دهی، پرونده الکترونیک و تصویربرداری" },
        { value: "۱۰۰٪", label: "امنیت داده بیمار و HIPAA/GDPR", desc: "استقرار On-Premise، رمزنگاری سرتاسری، صفر نشت اطلاعات" },
        { value: "صفر", label: "وابستگی به پیمانکار خارجی", desc: "انتقال کامل سورس‌کد، پرامپت‌ها و دانش پزشکی به تیم داخلی" },
      ],
    },
    pillarsSection: {
      badge: "سه رکن بنیادین خدمات دیجی نورون برای سلامت",
      title: "خدمات تخصصی دیجی نورون در",
      titleHighlight: "هوشمندسازی پزشکی و بیمارستانی",
      subtitle: "ما راهکار را در ۵ محور یکپارچه اجرا می‌کنیم: طراحی ایجنت‌های پزشکی مستقل، سیستم‌های مولتی‌ایجنت تخصصی، بهینه‌سازی و اتوماسیون فرآیندهای اداری/بالینی، آموزش تخصصی کادر درمانی، و داشبوردهای مدیریتی/بالینی.",
      tabLabels: {
        all: "نمایش همه خدمات",
        automation: "۱. اتوماسیون مطب و بیمارستان",
        agents: "۲. ایجنت‌ها و مولتی‌ایجنت‌های پزشکی",
        training: "۳. آموزش هوش مصنوعی برای کادر درمان",
      },
      axesLabels: {
        agents: "طراحی ایجنت‌های پزشکی اختصاصی (Autonomous Medical Agents)",
        multiAgents: "سیستم‌های مولتی‌ایجنت تخصصی پزشکی (Clinical Multi-Agent Swarms)",
        processOptimization: "بهینه‌سازی و اتوماسیون فرآیندهای اداری/بالینی (Healthcare BPA)",
        training: "آموزش تخصصی و توانمندسازی کادر درمانی (Medical AI Training)",
        dashboards: "داشبوردهای مدیریتی و بالینی (Clinical & Admin BI Dashboards)",
        deliverables: "خروجی‌ها و تحویل‌دادنی‌های ملموس",
        impact: "تأثیر ملموس بر عملکرد درمانی (Clinical & Business Impact)",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "۰۱",
        title: "اتوماسیون جامع مطب، بیمارستان و مراکز درمانی (Healthcare BPA)",
        englishTitle: "Medical Practice & Hospital Business Process Automation",
        badge: "هوشمندسازی اداری، بالینی و مالی",
        accentColor: "indigo",
        tagline: "از مدیریت نوبت و پرونده بیمار تا چرخه درآمد (RCM)، انبار دارو و مدیریت جراحی، همه خودکار",
        summary: "موسسات درمانی با حجم بالای کارهای اداری تکراری، مدیریت نوبت‌دهی پیچیده، پرونده‌های بیمار، صورتحساب‌سازی و بستری‌های جراحی روبرو هستند. دیجی نورون با اتوماسیون هوشمند (BPA) این فرآیندها را از صفر تا صد خودکار می‌کند تا کادر درمان فقط روی مراقبت از بیمار تمرکز کنند.",
        agents: {
          title: "ایجنت‌های اتوماسیون اداری، بالینی و اجرایی",
          desc: "ایجنت‌های تخصصی برای حذف کارهای تکراری و مدیریت هوشمند مرکز درمانی:",
          items: [
            "ایجنت مدیریت هوشمند نوبت و پذیرش (Smart Scheduling & Admission Agent): نوبت‌دهی هوشمند بر اساس تخصص، اولویت بالینی، تجهیزات و زمان پزشک با بهینه‌سازی اتاق‌های عمل و پاراکلینیک.",
            "ایجنت پرونده بیمار الکترونیک هوشمند (Intelligent EHR/EMR Agent): پرونده یکپارچه بیمار با استخراج خودکار داده‌ها از PACS، LIS، آزمایشگاه، و بازیابی تاریخچه پزشکی با جستجوی معنایی.",
            "ایجنت مدیریت چرخه درآمد و صورتحساب‌سازی (RCM & Billing Automation Agent): کدگذاری خودکار ICD-10/CPT، ارسال ادعا به بیمه، پیگیری ادعاهای رد‌شده، و تسویه حساب با بیمار با انطباق مقررات وزارت بهداشت.",
            "ایجنت مدیریت انبار و دارو/مصرفی (Inventory & Pharmacy Agent): پیش‌بینی مصرف، سفارش خودکار، مدیریت انقضا، و ردیابی سریال‌نامبر برای داروهای حساس و ایمپلنت‌ها.",
          ],
        },
        multiAgents: {
          title: "موجودیت‌های همکار برای مدیریت چرخه عمر بیمار و عملیات بیمارستانی",
          desc: "شبکه‌ای از ایجنت‌ها که فرآیندهای چندمرحله‌ای را مدیریت می‌کنند:",
          items: [
            "ارکستراسیون ۴ جانبه از پذیرش تا ترخیص: ایجنت پذیرش + ایجنت پرونده بالینی + ایجنت برنامه‌ریزی درمان/جراحی + ایجنت صورتحساب‌سازی برای مدیریت کامل Episode of Care.",
            "تیم هماهنگی اتاق عمل (OR Orchestration Swarm): ایجنت برنامه‌ریزی اتاق عمل + ایجنت انبار جراحی + ایجنت تخصیص کادر + ایجنت چک‌لیست ایمنی بیمار (WHO Surgical Checklist) برای اجرای صفر خطا.",
            "موجودیت‌های مدیریت بستر و انتقال (Bed Management & Transfer Swarm): بهینه‌سازی اشغال بستر، پیش‌بینی ترخیص، و هماهنگی انتقال بین واحدها/بیمارستان‌ها.",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی فرآیندهای بالینی، مالی، و پشتیبانی",
          desc: "تبدیل مرکز درمانی به یک سازمان کارآمد، مطابق‌قوانین و بیمارمحور:",
          items: [
            "اتوماسیون تدوین گزارش‌های عمل، پاتولوژی، و رادیولوژی با قالب‌های ساختارمند و کدگذاری خودکار.",
            "CRM بیمارمحور: مدیریت کامل چرخه بیمار از مراجعه اول تا پیگیری پس از درمان، با امتیازدهی ریسک و هشدارهای پیشگیرانه.",
            "مدیریت کیفیت و ایمنی بیمار (QPS Automation): رصد خودکار رخدادهای بالینی، عفونت‌های بیمارستانی، و گزارش‌دهی به سامانه‌های وزارت بهداشت.",
            "بازاریابی پزشکی اخلاقی: تولید محتوای آموزشی برای بیمار، مدیریت اعتبار آنلاین، و جذب بیمار هدفمند بر اساس تخصص.",
          ],
        },
        training: {
          title: "آموزش کاربری ابزارهای اتوماسیون برای کادر اداری و بالینی",
          desc: "قدرت‌دهی به پذیرش، پرستاران، کدینگ، حسابداری و مدیران پزشکی:",
          items: [
            "کارگاه کار با سیستم نوبت‌دهی هوشمند و مدیریت بستر خودکار.",
            "آموزش پرونده بیمار الکترونیک هوشمند: از ثبت داده تا استخراج بینش بالینی در ثانیه‌ها.",
            "آموزش RCM و کدگذاری خودکار: کاهش رد ادعاهای بیمه و تسریع تسویه حساب.",
            "اصول امنیت اطلاعات بیمار، انطباق HIPAA/GDPR، و کار با داشبوردهای مدیریتی.",
          ],
        },
        dashboards: {
          title: "داشبورد مدیریتی و بالینی مرکز درمانی (Healthcare Command Center)",
          desc: "نمای یکپارچه و لحظه‌ای از عملکرد کل سازمان:",
          items: [
            "نمای پرنده‌نگر عملیات: نوبت‌ها، اتاق‌های عمل، بسترها، انبار، و کادر در لحظه.",
            "داشبورد مالی و RCM: درآمد، طلب‌های بیمه، ادعاهای رد‌شده، تسویه‌های بیمار، سودآوری هر تخصص/پزشک.",
            "KPIهای بالینی و ایمنی: میانگین طول بستر، نرخ عفونت، رضایت بیمار، زمان انتظار، رعایت چک‌لیست‌ها.",
            "داشبورد منبع انسانی: برنامه نوبت‌دهی کادر، اضافه کاری، مهارت‌ها و گواهینامه‌ها.",
          ],
        },
        keyDeliverables: [
          "سامانه جامع مدیریت بیمار، نوبت و بستر (Integrated Hospital Information System)",
          "موتور پرونده بیمار الکترونیک هوشمند با RAG پزشکی (Smart EHR with Medical RAG)",
          "ماژول RCM و کدگذاری خودکار ICD-10/CPT با انطباق بیمه‌های ایران",
          "سامانه مدیریت اتاق عمل و انبار جراحی (OR Management & Surgical Inventory)",
          "داشبورد مدیریتی/بالینی Real-time برای مدیر عامل، مدیر پزشکی و مدیر مالی",
        ],
        businessImpact: "کاهش ۸۵٪ زمان کارهای اداری پزشکان، افزایش ۴۰٪ بهره‌وری کادر، حذف خطای انسانی در کدگذاری و صورتحساب، رعایت ۱۰۰٪ مقررات وزارت بهداشت و استانداردهای Joint Commission، و افزایش رضایت بیمار.",
      },
      {
        id: "agents",
        number: "۰۲",
        title: "ایجنت‌ها و مولتی‌ایجنت‌های تخصصی پزشکی و بالینی",
        englishTitle: "Specialized Clinical AI Agents & Multi-Agent Swarms",
        badge: "هوش مصنوعی تصمیم‌گیر برای تشخیص، درمان و مدیریت",
        accentColor: "emerald",
        tagline: "تشخیص کمک‌کننده، برنامه‌ریزی درمان، پیش‌بینی ریسک، و مدیریت جمعیت بیمار با ایجنت‌های خودمختار",
        summary: "قدرت واقعی هوش مصنوعی در پزشکی زمانی نمایان می‌شود که ایجنت‌های تخصصی با دانش عمیق بالینی (رادیولوژی، پاتولوژی، کاردیولوژی، اونکولوژی، جراحی، اورژانس، مدیریت بیماری‌های مزمن) به عنوان همکاران دیجیتال پزشک عمل کنند. دیجی نورون ایجنت‌هایی می‌سازد که فکر می‌کنند، تحلیل می‌کنند، و پیشنهاد بالینی می‌دهند.",
        agents: {
          title: "ایجنت‌های پزشکی تخصصی (Specialized Clinical Agents)",
          desc: "هر ایجنت در یک تخصص پزشکی عمیق تسلط دارد و وظیفه خاصی را به طور خودکار انجام می‌دهد:",
          items: [
            "ایجنت تشخیص کمک‌کننده رادیولوژی (Radiology AI Copilot Agent): تحلیل خودکار MRI، CT، X-ray و سایر تصاویر پزشکی با برجسته‌سازی ناهنجاری‌ها، اندازه‌گیری و گزارش‌دهی ساختارمند (RadLex/SNOMED CT).",
            "ایجنت پاتولوژی دیجیتال و بیومارکر (Digital Pathology & Biomarker Agent): تحلیل اسلایدهای WSI، شمارش میتوز، ارزیابی HER2/Ki-67، و استخراج ویژگی‌های مورفولوژیک برای پیش‌بینی پاسخ به درمان.",
            "ایجنت پیش‌بینی ریسک و تخریب بالینی (Clinical Deterioration & Risk Predictor Agent): مدل‌سازی احتمالاتی بر اساس علامات حیاتی، آزمایشگاه، و سابقه بیمار برای پیش‌بینی ایست قلبی، آریتمی، آسیب حاد کلیه (AKI)، و پایش ۲۴ ساعته بیماران پرخطر.",
            "ایجنت برنامه‌ریزی درمان و پروتکل‌های بالینی (Treatment Planning & Protocol Agent): پیشنهاد پروتکل‌های مبتنی بر شواهد (NCCN، ESC، ADA، KDIGO) متناسب با ژنوتیپ، بیماری‌های همزمان، و ترجیحات بیمار.",
            "ایجنت مدیریت جمعیت و بیماری‌های مزمن (Population Health & Chronic Disease Agent): سگمنت‌سازی بیماران دیابتی، فشار خونی، COPD، و CKD با برنامه‌های مراقبت شخصی‌سازی‌شده و هشدار عدم انطباق.",
            "ایجنت فارماکوژنومیکس و تدوین دارو (Pharmacogenomics & Prescribing Agent): بررسی تداخل دارویی، تنظیم دوز بر اساس ژنوتیپ CYP، و پیش‌بینی عوارض جدی.",
          ],
        },
        multiAgents: {
          title: "موجودیت‌های چندعامله برای موارد پیچیده و تیم‌های درمانی (Clinical Multi-Agent Swarms)",
          desc: "ایجنت‌های همکار که موارد چندتخصصی و پیچیده را به صورت تیمی حل می‌کنند:",
          items: [
            "تیم بورد تخصصی تومور (Molecular Tumor Board Swarm): ایجنت پاتولوژی مولکولی + ایجنت رادیولوژی + ایجنت اونکولوژی + ایجنت ژنتیک برای تدوین پروتکل درمان شخصی‌سازی‌شده سرطان.",
            "تیم مدیریت نارسایی قلب و دریچه‌ها (Heart Failure & Valve Swarm): ایجنت اکوکاردیوگرافی + ایجنت کاثتراسیون + ایجنت جراح قلب + ایجنت پرستار تخصصی برای تصمیم‌گیری مشترک (Shared Decision-Making).",
            "تیم اورژانس و تروما (Emergency & Trauma Swarm): ایجنت تریاژ + ایجنت ردیولوژی اضطراری + ایجنت جراح + ایجنت هماهنگی کادر برای مدیریت هدفمند در ساعت‌های طلایی.",
            "تیم جراحی زیبایی و بازسازی (Aesthetic & Reconstructive Swarm): ایجنت تصویربرداری سه‌بعدی + ایجنت برنامه‌ریزی جراحی + ایجنت مدیریت انتظارات بیمار + ایجنت پیگیری پس از عمل.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی ایجنت‌ها در گردش کار بالینی و اداری",
          desc: "قرار دادن ایجنت‌ها در قلب فرآیندهای روزمره پزشکان و بیمارستان:",
          items: [
            "ترکیب با HIS/EHR: ایجنت‌ها مستقیماً در سامانه بیمارستان فعال شده و خروجی را در پرونده بیمار ذخیره می‌کنند.",
            "API دوطرفه با PACS، LIS، و دستگاه‌های پزشکی برای تحلیل بلادرنگ و گزارش‌دهی خودکار.",
            "ارکستراسیون مبتنی بر مسیر بالینی (Clinical Pathway Orchestration): تخصیص وظیفه به ایجنت مناسب بر اساس تشخیص، تخصص، و اولویت بالینی.",
          ],
        },
        training: {
          title: "آموزش تخصصی کار با ایجنت‌های پزشکی برای پزشکان و کادر",
          desc: "برنامه‌های آموزشی هدفمند برای تسلط کادر بر همکاران دیجیتال بالینی:",
          items: [
            "کارگاه «پرامپت‌نویسی بالینی پیشرفته»: تکنیک‌های استخراج بهترین خروجی از ایجنت‌های تشخیصی، پیش‌بینی، و برنامه‌ریزی درمان.",
            "دوره «تصمیم‌گیری بالینی با مولتی‌ایجنت»: نحوه هدایت تیم ایجنت‌ها برای موارد پیچیده چندتخصصی.",
            "ماژول «اعتبارسنجی خروجی هوش مصنوعی در پزشکی»: روش‌های کنترل کیفیت، تشخیص هالوسیناسیون بالینی، مسئولیت پزشکی، و انطباق با FDA/CE marking برای SaMD.",
            "آموزش ایمنی بیمار و AI: اصول Human-in-the-loop، سوگیری الگوریتمی، و شفافیت مدل (Explainable AI).",
          ],
        },
        dashboards: {
          title: "داشبورد هوش بالینی و عملکرد ایجنت‌ها (Clinical AI Observatory)",
          desc: "پایش شفاف عملکرد ایجنت‌ها و کیفیت خروجی‌های پزشکی:",
          items: [
            "متریک‌های دقت بالینی: حساسیت، اختصاصی‌بودن (Specificity)، AUC، PPV/NPV برای هر ایجنت تشخیصی.",
            "داشبورد تأثیر بالینی: تغییر در تصمیم پزشک، کاهش زمان تشخیص، بهبود نتایج بیمار، کاهش هزینه.",
            "نقشه حرارتی استفاده: کدام تخصص (رادیولوژی، پاتولوژی، کاردیولوژی، اونکولوژی، اورژانس) بیشترین استفاده از ایجنت را دارد.",
            "پایش بایاس و عدالت: عملکرد مدل در زیرگروه‌های سنی، جنسیتی، قومی، و اقتصادی-اجتماعی.",
          ],
        },
        keyDeliverables: [
          "مجموعه ۱۲+ ایجنت پزشکی تخصصی (رادیولوژی، پاتولوژی، کاردیولوژی، اونکولوژی، نورولوژی، آرتوپدی، جراحی، اورژانس، غدد، کلیه، کودکان، زنان)",
          "۴ تیم مولتی‌ایجنت برای بورد تومور، نارسایی قلب، اورژانس/تروما، و جراحی زیبایی",
          "پایگاه دانش پزشکی On-Premise با RAG اختصاصی روی پروتکل‌های NCCN، ESC، ADA، UpToDate، و Davies Drug Guide",
          "ماژول اعتبارسنجی خروجی (Clinical Hallucination Guard) برای ایمنی بیمار",
          "پکیج آموزشی کامل پزشکان، پرستاران، و تکنسین‌ها برای کار با ایجنت‌ها",
        ],
        businessImpact: "کاهش ۶۰٪ زمان گزارش‌دهی رادیولوژی/پاتولوژی، حساسیت ۹۵٪+ در تشخیص سرطان/سکته، امکان پذیرش موارد پیچیده‌تر با تیم کمتر، کاهش خطای پزشکی، و مزیت رقابتی منحصر به فرد در جذب بیمار و قراردادهای بیمه.",
      },
      {
        id: "training",
        number: "۰۳",
        title: "آکادمی هوش مصنوعی برای پزشکان، پرستاران و مدیران بیمارستان",
        englishTitle: "Medical AI Academy for Physicians, Nurses & Hospital Leaders",
        badge: "توانمندسازی سرمایه انسانی درمانی",
        accentColor: "amber",
        tagline: "آموزش کاربردی، تخصصی و مطمئن: از پرامپت‌نویسی بالینی تا استقرار On-Premise در بیمارستان",
        summary: "هوش مصنوعی جایگزین پزشک نمی‌شود، اما پزشکانی که از هوش مصنوعی استفاده می‌کنند، پزشکانی که استفاده نمی‌کنند را جایگزین خواهند کرد. آکادمی دیجی نورون برنامه‌های آموزشی منحصراً برای پزشکان متخصص، پزشکان عمومی، پرستاران، تکنسین‌ها، مدیران بیمارستان، و کادر اداری پزشکی طراحی کرده که مهارت‌های عملی، اخلاقی، قانونی، و امنیتی را پوشش می‌دهد.",
        agents: {
          title: "ایجنت‌های آموزشی و مساعد یادگیری پزشکی (Clinical Pedagogical AI Agents)",
          desc: "ایجنت‌هایی که فرآیند آموزش را شخصی‌سازی و تسریع می‌کنند:",
          items: [
            "ایجنت منتور بالینی شخصی (Personal Clinical AI Tutor): راهنمای ۲۴ ساعته برای پاسخ به سوالات بالینی، استخراج شواهد، و تدوین برنامه درمان در حین یادگیری.",
            "ایجنت شبیه‌سازی مورد بالینی (Clinical Case Simulation Agent): ایجاد سناریوهای بیمار واقعی برای تمرین پزشکان در محیط امن، با بازخورد فوری روی استدلال بالینی، تشخیص افتراقی، و برنامه‌ریزی درمان.",
            "ایجنت ارزیابی مهارت بالینی (Clinical Competency Assessment Agent): سنجش سطح مهارت کادر در کار با ابزارهای هوش مصنوعی و ارائه مسیر یادگیری شخصی‌سازی‌شده بر اساس تخصص و سطح تجربه.",
          ],
        },
        multiAgents: {
          title: "سیستم آموزشی چندعامله برای تیم‌های درمانی",
          desc: "اکوسیستم یادگیری جمعی برای بیمارستان‌ها، کلینیک‌های تخصصی، و شبکه‌های درمانی:",
          items: [
            "موجودیت کلاس درسی بالینی هوشمند: ایجنت مربی + ایجنت همکار تمرین + ایجنت ارزیاب برای برگزاری کارگاه‌های تعاملی مجازی/حضوری با سناریوهای واقعی بیمار.",
            "موجودیت انتقال دانش سازمانی بالینی: ذخیره‌سازی بهترین پرامپت‌ها، پروتکل‌های محلی، و استراتژی‌های موفق در پایگاه دانش بیمارستان برای استفاده همه اعضای تیم.",
          ],
        },
        processOptimization: {
          title: "یکپارچه‌سازی آموزش در گردش کار روزمره بالینی",
          desc: "تبدیل یادگیری به عادت روزانه، نه رویداد یکباره:",
          items: [
            "Micro-learning در لحظه نیاز بالینی: ایجنت منتور در نوار کناری EHR، راهنمای کانتکست‌محور در حین ویزیت بیمار.",
            "چالش‌های هفتگی بالینی: موارد شبیه‌سازی شده برای تمرین تیم، با امتیازدهی، گیمیفیکیشن، و گواهی‌نامه CME/CPD.",
            "گواهی‌نامه تخصصی: اخذ مدرک «پزشک/پرستار هوشمندسازی‌شده» دیجی نورون معتبر برای نمایش به بیمار، بیمه‌ها، و نظام پزشکی.",
            "انطباق با EduCPD نظام پزشکی و وزارت بهداشت برای امتیازهای آموزش مداوم.",
          ],
        },
        training: {
          title: "برنامه‌های آموزشی اصلی آکادمی پزشکی",
          desc: "پورتفوی دوره‌های استاندارد و سفارشی دیجی نورون برای بخش‌های مختلف درمانی:",
          items: [
            "دوره پایه: «هوش مصنوعی برای کادر درمانی - از صفر تا Hero» (۲۰ ساعت): مبنای LLM، پرامپت‌نویسی بالینی، امنیت اطلاعات بیمار، کار با ایجنت‌های تشخیصی، پیش‌بینی، و برنامه‌ریزی درمان.",
            "دوره پیشرفته پزشکان متخصص: «تصمیم‌گیری بالینی با مولتی‌ایجنت» (۱۶ ساعت): طراحی تیم ایجنت برای بورد تومور، نارسایی قلب، تروما، و موارد چندتخصصی.",
            "دوره تخصصی: «امنیت، اخلاق، قانون و حاکمیت داده در پزشکی هوشمند» (۱۲ ساعت): On-Premise، HIPAA/GDPR، مسئولیت پزشکی، هالوسیناسیون، FDA SaMD، انطباق با نظام پزشکی و وزارت بهداشت.",
            "دوره پرستاران و تکنسین‌ها: «اتوماسیون مراقبت و ایمنی بیمار با AI» (۱۲ ساعت): نوبت‌دهی، مدیریت بستر، چک‌لیست ایمنی، مدیریت دارو، و مستندسازی هوشمند.",
            "دوره مدیران بیمارستان: «استراتژی‌سازی دیجیتال و AI در سلامت» (۱۰ ساعت): ROI، مدیریت تغییر، خرید هوشمند، حاکمیت داده، و تحول دیجیتال بیمارستان.",
            "کارگاه‌های اختصاصی In-hospital: طراحی سفارشی بر اساس تخصص (رادیولوژی، پاتولوژی، کاردیولوژی، اونکولوژی، اورژانس، ICU، جراحی، اطفال، زنان، داخلی).",
          ],
        },
        dashboards: {
          title: "داشبورد یادگیری و پایش مهارت کادر درمانی",
          desc: "نظارت بر تسلط تیم روی ابزارهای هوش مصنوعی:",
          items: [
            "پیشرفت فردی و گروهی: ساعات یادگیری، چالش‌های تکمیل شده، سطح مهارت در هر ماژول، امتیاز CME/CPD.",
            "ROI آموزش: مقایسه بهره‌وری پیش و پس از دوره، زمان صرفه‌جویی شده در مراقبت از بیمار، کاهش خطا.",
            "گزارش انطباق مهنی و قانونی: اطمینان از رعایت اصول اخلاق پزشکی، قانون مجازات اسلامی، قانون حقوق بیمار، و مقررات نظام پزشکی در استفاده از هوش مصنوعی.",
          ],
        },
        keyDeliverables: [
          "پلتفرم یادگیری LMS اختصاصی بیمارستان با محتوای بومی بالینی و انطباق EduCPD",
          "مجموعه ۸۰+ پرامپت تخصصی بالینی تست‌شده و استانداردسازی‌شده (رادیولوژی، پاتولوژی، تخصص‌های بالینی، فارما، پروتکل‌ها)",
          "گواهی‌نامه «پزشک/پرستار/مدیر هوشمندسازی‌شده» برای هر کادر گذرنده",
          "پایگاه دانش سازمانی بیمارستان (Clinical Knowledge Base) با RAG On-Premise",
          "قرارداد پشتیبانی، آپدیت محتوای آموزشی، و انطباق با تغییرات مقررات ۱ ساله",
        ],
        businessImpact: "تسلط ۱۰۰٪ تیم روی ابزارهای هوش مصنوعی در ۳۰ روز، کاهش ۷۰٪ خطاهای ناشی از هالوسیناسیون، افزایش چشمگیر اعتماد بیمار به خدمات مدرن، جایگاه پیشرو در جذب کادر و قراردادهای بیمه، و انطباق کامل با استانداردهای وزارت بهداشت و Joint Commission.",
      },
    ],
    multiAgentOrchestration: {
      badge: "معماری یکپارچه دیجی نورون برای سلامت",
      title: "اکوسیستم چندعامله چگونه",
      titleHighlight: "یک بیمار پیچیده را از پذیرش تا ترخیص مدیریت می‌کند؟",
      description: "قدرت واقعی زمانی نمایان می‌شود که ایجنت‌های تخصصی پزشکی، مولتی‌ایجنت‌های تیمی، و اتوماسیون اداری/بالینی در یک ارکستراسیون یکپارچه با هم کار کنند. دیجی نورون این اکوسیستم را برای بیمارستان/مطب شما طراحی و استقرار می‌دهد:",
      steps: [
        {
          step: "گام ۱",
          agentName: "ایجنت پذیرش و تریاژ هوشمند",
          role: "Smart Admission & Triage Agent",
          action: "مشخصات بیمار، علائم، علامات حیاتی، و سابقه را ثبت کرده، اولویت بالینی (ESI/CTAS) را تعیین، و مسیر مراقبت مناسب (اورژانس، داخلی، عمل، مراقبت ویژه) را مسیریابی می‌کند.",
        },
        {
          step: "گام ۲",
          agentName: "تیم تشخیص کمک‌کننده",
          role: "Diagnostic Intelligence Swarm",
          action: "ایجنت رادیولوژی + ایجنت پاتولوژی + ایجنت آزمایشگاه + ایجنت پیش‌بینی ریسک به صورت همزمان فعال شده، ناهنجاری‌ها را شناسایی، تشخیص افتراقی را تدوین، و ریسک تخریب را محاسبه می‌کنند.",
        },
        {
          step: "گام ۳",
          agentName: "ایجنت برنامه‌ریزی درمان شخصی‌سازی‌شده",
          role: "Personalized Treatment Planning Agent",
          action: "بر اساس تشخیص، ژنوتیپ، بیماری‌های همزمان، و ترجیحات بیمار، پروتکل‌های مبتنی بر شواهد (NCCN/ESC/ADA) را تطبیق داده، تداخل دارویی را بررسی، و برنامه درمان کامل را تدوین می‌کند.",
        },
        {
          step: "گام ۴",
          agentName: "موجودیت اجرا و هماهنگی عملیات",
          role: "Care Execution & Coordination Swarm",
          action: "ایجنت برنامه‌ریزی اتاق عمل/پاراکلینیک + ایجنت انبار/دارو + ایجنت انبوه‌بندی کادر + ایجنت چک‌لیست ایمنی (WHO) اجرا می‌شوند. پرستار و پزشک فقط تصمیم‌های بالینی کلیدی می‌گیرند.",
        },
        {
          step: "گام ۵",
          agentName: "ایجنت مدیریت خروج، پیگیری و RCM",
          role: "Discharge, Follow-up & RCM Agent",
          action: "خلاصه ترخیص ساختارمند، برنامه پیگیری، نسخه الکترونیک، و کدگذاری خودکار ICD-10/CPT برای صورتحساب‌سازی بیمه تولید می‌شود. ایجنت Population Health بیمار را در برنامه مراقبت مزمن درج می‌کند.",
        },
        {
          step: "گام ۶",
          agentName: "ایجنت کیفیت، ایمنی و بهبود مداوم",
          role: "Quality, Safety & Continuous Improvement Agent",
          action: "رخدادهای بالینی، عفونت‌ها، عدم انطباق پروتکل، و رضایت بیمار پایش شده، ریشه‌یابی انجام شده، و پروتکل‌های بیمارستان به‌روزرسانی می‌شوند (Learning Health System).",
        },
      ],
    },
    comparison: {
      badge: "مقایسه عملکرد",
      title: "مراقبت‌های درمانی سنتی در برابر",
      titleHighlight: "پزشکی هوشمند با دیجی نورون",
      subtitle: "تفاوت جذری در سرعت، دقت، ایمنی بیمار، و کارایی با به‌کارگیری هوش مصنوعی تخصصی پزشکی",
      headers: {
        feature: "شاخص عملکردی",
        traditional: "رویکرد سنتی درمانی",
        diginoron: "رویکرد هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        {
          metric: "زمان گزارش‌دهی رادیولوژی/پاتولوژی",
          traditional: "ساعات تا روزها گزارش دستی با ریسک غفلت از ناهنجاری‌های ظریف",
          diginoron: "کمتر از ۵ دقیقه با تحلیل خودکار، برجسته‌سازی، و گزارش ساختارمند RadLex/SNOMED",
        },
        {
          metric: "دقت تشخیص سرطان و بیماری‌های حیاتی",
          traditional: " وابستگی به تجربه تک پزشک، نرخ حساسیت متغیر، ریسک تشخیص منفی کاذب",
          diginoron: "حساسیت ۹۵٪+ با ensemble مدل‌ها، second opinion خودکار، و کاهش خطای تشخیصی",
        },
        {
          metric: "پیش‌بینی تخریب بالینی و صفر/آرینه",
          traditional: "تشخیص دیرهنگام بر اساس علائم حیاتی دیررس و مداخله واکنشی (پس از وقوع)",
          diginoron: "پیش‌بینی ۶-۱۲ ساعته پیش از وقوع با مدل‌سازی چندمتغیره علائم حیاتی و آزمایشگاهی",
        },
        {
          metric: "برنامه‌ریزی درمان و تداخل دارویی",
          traditional: "بررسی دستی پروتکل‌ها، ریسک تداخل دارویی (polypharmacy)، عدم شخصی‌سازی",
          diginoron: "تطبیق خودکار پروتکل NCCN/ESC، بررسی تداخل CYP، تنظیم دوز فارماکوژنومیک",
        },
        {
          metric: "مدیریت نوبت، بستر و اتاق عمل",
          traditional: "تقویم دستی/اکسل، تداخل نوبت‌ها، بسترهای خالی، لغو عمل‌های ناگهانی",
          diginoron: "بهینه‌سازی ریاضی (OR-Tools/RL)، پیش‌بینی عدم مراجعه، و برنامه‌ریزی پویا",
        },
        {
          metric: "چرخه درآمد (RCM) و کدگذاری",
          traditional: "کدگذاری دستی ICD-10/CPT، نرخ انکار ادعا ۱۵-۲۵٪، تأخیر ۳۰-۹۰ روزه تسویه",
          diginoron: "کدگذاری خودکار، انکار ادعا <۵٪، تسویه ۷-۱۴ روزه، انطباق کامل بیمه‌های ایران",
        },
        {
          metric: "امنیت اطلاعات بیمار و حریم خصوصی",
          traditional: "فایل‌های محلی، فکس، ایمیل، کلود عمومی، ریسک نشت و نقض HIPAA/قانون حقوق بیمار",
          diginoron: "استقرار ۱۰۰٪ On-Premise، رمزنگاری سرتاسری، RBAC بالینی، صفر وابستگی کلود",
        },
        {
          metric: "آموزش و توانمندسازی کادر",
          traditional: "بدون برنامه ساختاری AI، یادگیری آزمون و خطا، عدم استانداردسازی مهارت دیجیتال",
          diginoron: "آکادمی ساختاری، گواهی‌نامه CME، منتور بالینی ۲۴ ساعته، مسیر یادگیری شخصی",
        },
      ],
    },
    techSecurity: {
      badge: "حاکمیت داده، ایمنی بیمار و امنیت سایبری",
      title: "امنیت اطلاعات بیمار، انطباق قانونی و استقرار",
      titleHighlight: "کاملاً امن، On-Premise، و سازگار با HIPAA/GDPR/وزارت بهداشت",
      description: "پرونده‌های بیمار، داده‌های ژنومیک، تصاویر پزشکی، و قرارات درمانی، حساس‌ترین داده‌های یک سازمان درمانی هستند. دیجی نورون با معماری Zero-Trust، استقرار بومی، و انطباق کامل با HIPAA، GDPR، قانون حقوق بیمار، قانون مجازات اسلامی، و مقررات وزارت بهداشت، تضمین می‌کند که هیچ دیتایی از حریم سازمان شما خارج نخواهد شد و ایمنی بیمار در اولویت قرار دارد.",
      features: [
        {
          title: "استقرار On-Premise و Air-Gapped",
          desc: "اجرای کامل مدل‌های زبانی بزرگ (LLM)، ایجنت‌های پزشکی، و پایگاه داده برداری روی سرورهای داخلی بیمارستان/مطب با قطع کامل دسترسی به اینترنت بیرونی. صفر نشت اطلاعات بیمار.",
        },
        {
          title: "یکپارچگی با سامانه‌های ملی سلامت (سینا، سپیدر، راهکاران، بیمه)",
          desc: "اتصال امن به سامانه سینا (SEPAS)، سپیدر، سیستم‌های بیمه (تأمین اجتماعی، خدمات درمانی، نیروهای مسلح)، و درگاه‌های پرداخت از طریق APIهای رمزنگاری‌شده و مجوزهای رسمی وزارت بهداشت.",
        },
        {
          title: "انتقال ۱۰۰٪ سورس‌کد، پرامپت‌های بالینی و مالکیت معنوی",
          desc: "پس از استقرار و آموزش تیم، کلیه سورس‌کدها، پرامپت‌های تخصصی پزشکی، مدل‌های شخصی‌سازی‌شده، و پایگاه دانش بالینی به بیمارستان/مطب شما واگذار می‌شود. هیچ وابستگی دائمی به پیمانکار.",
        },
        {
          title: "انطباق با FDA SaMD، CE MDR، و مقررات وزارت بهداشت",
          desc: "تمام ایجنت‌های تشخیصی/درمانی با درک مسئولیت پزشکی، قانون مجازات اسلامی (ماده ۴۹۵/۴۹۶)، قانون حقوق بیمار، و استانداردهای IEC 62304/ISO 14971 برای SaMD طراحی شده‌اند. ماژول Clinical Hallucination Guard مانع اقدام بر اساس پیش‌بینی‌های کاذب می‌شود.",
        },
        {
          title: "کنترل سطح دسترسی مبتنی بر نقش بالینی (Clinical RBAC) دقیق",
          desc: "تفکیک دسترسی: پزشک معالج، پزشک مشاور، پرستار، تکنسین رادیولوژی، پاتولوژیست، کدینگ، مدیر پزشکی، مدیر مالی، پذیرش — هر کدام فقط به داده‌های مربوط به نقش بالینی/اداری خود دسترسی دارند.",
        },
        {
          title: "پایش مداوم بایاس، عدالت و توضیح‌پذیری (Explainable AI & Fairness Monitoring)",
          desc: "رصد عملکرد مدل در زیرگروه‌های سنی، جنسیتی، قومی، و اقتصادی-اجتماعی. تولید گزارش‌های SHAP/LIME برای هر پیش‌بینی بالینی. شفافیت کامل برای پزشک و بیمار.",
        },
      ],
    },
    faq: {
      badge: "پرسش‌های متداول",
      title: "پاسخ به سوالات کلیدی شما درباره هوشمندسازی پزشکی و بیمارستانی",
      items: [
        {
          q: "هوشمندسازی پزشکی دیجی نورون مناسب چه سازمان‌های درمانی است؟",
          a: "این خدمات برای بیمارستان‌های عمومی و تخصصی، کلینیک‌های چندتخصصی، مراکز جراحی و زیبایی، درمانگاه‌های عمومی، شبکه‌های درمانی، و تک‌مطب‌های پزشکان متخصص/عمومی که حجم بیمار بالا دارند و به دنبال افزایش کیفیت بالینی، ایمنی بیمار، کارایی عملیاتی، و مزیت رقابتی هستند، طراحی شده است. حتی مراکز تخصصی تک‌شاخه (رادیولوژی، پاتولوژی، IVF، دیالیز، آنکولوژی) می‌توانند از ایجنت‌های تخصصی ما بهره‌مند شوند.",
        },
        {
          q: "آیا برای استفاده از ایجنت‌ها باید HIS/EHR/PACS فعلی بیمارستان را تغییر دهیم؟",
          a: "خیر. ایجنت‌ها و سیستم‌های دیجی نورون به عنوان لایه هوشمند روی سامانه‌های موجود شما متصل می‌شوند. ما از طریق APIهای استاندارد HL7/FHIR، DICOMweb، و اتصال مستقیم به دیتابیس با سامانه‌های رایج ایران (سینا، سپیدر، سپیدار، رایان، پاد، همکاران) و بین‌المللی (Epic، Cerner، Meditech) یکپارچه می‌شویم. نیازی به مهاجرت داده یا تغییر فرآیند اصلی نیست.",
        },
        {
          q: "آیا اطلاعات بیمار، تصاویر پزشکی و داده‌های ژنومیک در اینترنت منتشر نمی‌شود؟",
          a: "به هیچ عنوان. ما به دو شیوه عمل می‌کنیم: ۱) استقرار کامل On-Premise روی سرورهای داخلی بیمارستان شما با قطع دسترسی به اینترنت (Air-Gapped). ۲) نسخه هاست شده اختصاصی با رمزنگاری سرتاسری، NDA بین‌المللی، انطباق HIPAA/GDPR، و عدم استفاده از داده‌ها برای آموزش مدل. انتخاب با شماست. برای داده‌های ژنومیک و حساس، حتماً On-Premise توصیه می‌شود.",
        },
        {
          q: "ایجنت‌های هوش مصنوعی چطور از خطا (هالوسیناسیون) در تصمیم‌گیری بالینی جلوگیری می‌کنند؟",
          a: "ما از معماری RAG (Retrieval-Augmented Generation) با پایگاه دانش بومی پروتکل‌های NCCN، ESC، ADA، KDIGO، UpToDate، Davies Drug Guide، و دستورالعمل‌های وزارت بهداشت استفاده می‌کنیم. هر استدلال بالینی با استناد به متن دقیق پروتکل/دستورالعمل تأیید می‌شود. ماژول Clinical Hallucination Guard خروجی‌ها را قبل از تحویل به پزشک اعتبارسنجی می‌کند و هر استنادی که در پایگاه دانش معتبر وجود نداشته باشد را پرچم می‌زند و Human-in-the-loop الزامی است.",
        },
        {
          q: "دوره پیاده‌سازی، آموزش کادر، و انتقال دانش چقدر زمان می‌برد؟",
          a: "بسته به حجم بیمار، تعداد بستر، و ماژول‌های انتخابی: فاز پایلوت (اتوماسیون نوبت/پذیرش + ۳ ایجنت پایه تشخیصی) ۳ تا ۴ هفته. استقرار جامع بیمارستانی (تمام ایجنت‌ها، مولتی‌ایجنت‌ها، آکادمی، داشبوردها، یکپارچگی HIS/PACS) ۲ تا ۴ ماه. انتقال دانش، گواهی‌نامه کادر، و انطباق با ممیزی وزارت بهداشت در طول فرآیند و در پایان انجام می‌شود.",
        },
        {
          q: "چگونه می‌توانیم برای ارزیابی نیاز بیمارستان/مطب و دریافت پیش‌نویس راهکار اقدام کنیم؟",
          a: "کافی است فرم مشاوره انتهای همین صفحه را تکمیل نمایید یا با شماره مستقیم دپارتمان سلامت دیجی نورون (۰۲۱۸۸۲۵۲۴۹۷) تماس حاصل فرمایید. کارشناسان ارشد ما (پزشک متخصص، متخصص اطلاع‌رسانی سلامت، مهندس AI) جلسه دمو، عارضه‌یابی اولیه، و ارائه پیش‌نویس پروپوزال را به صورت رایگان هماهنگ می‌کنند.",
        },
        {
          q: "آیا ایجنت‌ها می‌توانند در موارد بین‌المللی، طب دقیق، و ژنتیک هم کار کنند؟",
          a: "بله. ایجنت‌های تخصصی طب دقیق (Precision Medicine)، فارماکوژنومیکس، مولکولار تومور بورد، و مشاوره ژنتیکی در پورتفوی ما موجود است. برای بیمارستان‌های با بیمار بین‌المللی یا همکاری‌های بین‌المللی، ما ماژول‌های چندزبانه، چندمرجعیت (NCCN/ESC/EAN/ESMO)، و انطباق با FDA/EMA را فعال می‌کنیم.",
        },
        {
          q: "چطور تضمین می‌کنید که ایجنت‌ها با پروتکل‌های به‌روز پزشکی (NCCN، ESC، ADA) همگام بمانند؟",
          a: "ما خط لوله (Pipeline) خودکار به‌روزرسانی پایگاه دانش داریم که با انتشار نسخه جدید پروتکل‌های اصلی، به طور خودکار تغییرات را استخراج، خلاصه، و در RAG پزشکی به‌روزرسانی می‌کند. نسخه‌گذاری (Versioning) و تاریخچه تغییرات برای ممیزی حفظ می‌شود. تیم پزشکی دیجی نورون نیز به‌روزرسانی‌های مهم را به صورت دستی تأیید و انتشار می‌کند.",
        },
      ],
    },
  },
  en: {
    metaTitle: "Medical Practice, Hospital & Clinic AI Automation | DigiNoron",
    metaDesc: "Specialized AI solutions for healthcare: Medical practice & hospital automation (BPA), autonomous clinical AI agents & multi-agent swarms, AI training for physicians/nurses/admin, On-Premise deployment with full HIPAA/GDPR compliance. Transform your healthcare organization with DigiNoron.",
    hero: {
      badge: "DigiNoron Healthcare AI Division",
      titleStart: "Transforming Healthcare Organizations into",
      titleHighlight: "Intelligent Patient-Centric Ecosystems",
      titleEnd: "with Clinical AI",
      description: "DigiNoron equips hospitals, clinics, surgical centers, and medical practices with specialized clinical AI agents, collaborative multi-agent swarms, end-to-end business process automation (BPA), and practical AI training for physicians, nurses, and administrators. From smart scheduling and EHR to diagnostic copilots, treatment planning, and revenue cycle management — all in a secure, On-Premise ecosystem with full IP transfer and HIPAA/GDPR compliance.",
      ctaConsultation: "Request Healthcare AI Demo & Roadmap",
      ctaDirectLine: "Direct Healthcare Inquiries",
      phone: "+61 451 410 352",
      stats: [
        { value: "85%", label: "Reduction in Physician Admin Time", desc: "Eliminating repetitive work, focusing on patient care" },
        { value: "40%", label: "Staff Productivity Increase", desc: "Automated scheduling, EHR, OR management, RCM" },
        { value: "100%", label: "Patient Data Security & HIPAA/GDPR", desc: "On-Premise deployment, end-to-end encryption, zero data leakage" },
        { value: "Zero", label: "Vendor Lock-in Dependency", desc: "Full source code, prompts, and clinical knowledge transfer to your team" },
      ],
    },
    pillarsSection: {
      badge: "Three Strategic Pillars of DigiNoron Healthcare AI",
      title: "Specialized DigiNoron Services in",
      titleHighlight: "Medical & Hospital Intelligence",
      subtitle: "We deliver a unified 5-dimensional framework across every pillar: Autonomous Clinical Agents, Collaborative Multi-Agent Swarms, Healthcare Business Process Automation, Specialized Clinical Training, and Executive/Clinical BI Dashboards.",
      tabLabels: {
        all: "All Healthcare AI Services",
        automation: "1. Practice & Hospital Automation (BPA)",
        agents: "2. Clinical AI Agents & Multi-Agents",
        training: "3. AI Training for Clinical Staff",
      },
      axesLabels: {
        agents: "Autonomous Specialized Clinical Agents",
        multiAgents: "Collaborative Clinical Multi-Agent Swarms",
        processOptimization: "Healthcare Business Process Automation (BPA)",
        training: "Clinical AI Training & Capacity Building",
        dashboards: "Clinical & Administrative BI Dashboards",
        deliverables: "Tangible Deliverables",
        impact: "Measurable Clinical & Business Impact",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Comprehensive Practice, Hospital & Clinic Automation (Healthcare BPA)",
        englishTitle: "Medical Practice & Hospital Business Process Automation",
        badge: "Administrative, Clinical & Financial Intelligence",
        accentColor: "indigo",
        tagline: "From smart scheduling and EHR to revenue cycle management, pharmacy inventory, and OR orchestration — fully automated",
        summary: "Healthcare organizations face high volumes of repetitive administrative work, complex scheduling, fragmented EHRs, billing complexities, and OR/supply chain management. DigiNoron automates these processes end-to-end with intelligent BPA, letting clinical staff focus solely on patient care.",
        agents: {
          title: "Administrative, Clinical & Operational Automation Agents",
          desc: "Specialized agents eliminating repetitive work and enabling smart healthcare operations:",
          items: [
            "Smart Scheduling & Admission Agent: Intelligent appointment booking based on specialty, clinical priority, equipment availability, and provider time with OR and ancillary service optimization.",
            "Intelligent EHR/EMR Agent: Unified patient record with automated data extraction from PACS, LIS, lab systems, and semantic search across clinical history.",
            "RCM & Billing Automation Agent: Automated ICD-10/CPT coding, insurance claim submission, denial management, and patient billing with Iran insurance regulation compliance.",
            "Inventory & Pharmacy Agent: Consumption forecasting, automated reordering, expiry management, and serial tracking for high-value implants and controlled substances.",
          ],
        },
        multiAgents: {
          title: "Collaborative Entities for Full Patient Journey & Hospital Operations",
          desc: "A network of agents managing multi-step clinical and operational workflows:",
          items: [
            "4-Way Admission-to-Discharge Orchestration: Admission Agent + Clinical EHR Agent + Treatment/Surgical Planning Agent + Billing Agent for complete Episode of Care management.",
            "OR Orchestration Swarm: OR Scheduling Agent + Surgical Inventory Agent + Staff Allocation Agent + WHO Surgical Safety Checklist Agent for zero-error surgical execution.",
            "Bed Management & Transfer Swarm: Real-time bed occupancy optimization, discharge prediction, and inter-unit/facility transfer coordination.",
          ],
        },
        processOptimization: {
          title: "Optimizing Clinical, Financial & Support Processes",
          desc: "Transforming healthcare into an efficient, compliant, patient-centric organization:",
          items: [
            "Automated operative, pathology, and radiology reporting with structured templates and auto-coding.",
            "Patient-Centric CRM: Complete patient lifecycle from first visit to post-discharge follow-up with risk scoring and proactive alerts.",
            "Quality & Patient Safety Automation (QPS): Automated adverse event detection, HAI monitoring, and Ministry of Health reporting.",
            "Ethical Clinical Marketing: Patient education content, online reputation management, and targeted specialty-based patient acquisition.",
          ],
        },
        training: {
          title: "Automation Tools Training for Administrative & Clinical Staff",
          desc: "Empowering front desk, nurses, coders, billers, and medical directors:",
          items: [
            "Workshop: Smart Scheduling System & Automated Bed Management.",
            "Training: Intelligent EHR — from data entry to clinical insight extraction in seconds.",
            "Training: RCM & Automated Coding — reducing insurance denials and accelerating reimbursement.",
            "Principles: Patient data security, HIPAA/GDPR compliance, and executive dashboard literacy.",
          ],
        },
        dashboards: {
          title: "Healthcare Command Center (Executive & Clinical Dashboard)",
          desc: "Unified real-time view of entire organization performance:",
          items: [
            "Operational Bird's-eye View: Appointments, ORs, beds, inventory, staff — all live.",
            "Financial & RCM Dashboard: Revenue, insurance receivables, denials, patient collections, profitability per specialty/provider.",
            "Clinical Quality & Safety KPIs: ALOS, infection rates, patient satisfaction, wait times, checklist compliance.",
            "Workforce Dashboard: Shift scheduling, overtime, competencies, and credential tracking.",
          ],
        },
        keyDeliverables: [
          "Integrated Hospital Information System (HIS) with Smart Scheduling & Bed Management",
          "Intelligent EHR with Clinical RAG (Retrieval-Augmented Generation)",
          "Automated RCM & ICD-10/CPT Coding Module (Iran Insurance Compliant)",
          "OR Management & Surgical Inventory System",
          "Real-time Executive/Clinical Dashboard for CEO, CMO, CFO",
        ],
        businessImpact: "85% reduction in physician admin time, 40% staff productivity increase, elimination of human coding/billing errors, 100% Ministry of Health & Joint Commission regulatory compliance, and improved patient satisfaction.",
      },
      {
        id: "agents",
        number: "02",
        title: "Specialized Clinical AI Agents & Multi-Agent Swarms",
        englishTitle: "Specialized Clinical AI Agents & Multi-Agent Swarms",
        badge: "Decision Intelligence for Diagnosis, Treatment & Management",
        accentColor: "emerald",
        tagline: "Diagnostic copilots, treatment planning, risk prediction, and population health with autonomous agents",
        summary: "The true power of AI in healthcare emerges when specialized agents with deep clinical knowledge (radiology, pathology, cardiology, oncology, surgery, emergency, chronic disease management) act as digital associates to clinicians. DigiNoron builds agents that think, analyze, and provide clinical recommendations.",
        agents: {
          title: "Specialized Clinical Agents",
          desc: "Each agent masters a clinical specialty and executes specific tasks autonomously:",
          items: [
            "Radiology AI Copilot Agent: Automated MRI, CT, X-ray analysis with finding highlighting, measurements, and structured reporting (RadLex/SNOMED CT).",
            "Digital Pathology & Biomarker Agent: WSI analysis, mitotic counting, HER2/Ki-67 scoring, morphological feature extraction for treatment response prediction.",
            "Clinical Deterioration & Risk Predictor Agent: Probabilistic modeling from vitals, labs, and history for early sepsis, AKI, cardiac arrest prediction — 24/7 patient guardian.",
            "Treatment Planning & Protocol Agent: Evidence-based protocol recommendations (NCCN, ESC, ADA, KDIGO) tailored to genotype, comorbidities, and patient preferences.",
            "Population Health & Chronic Disease Agent: Diabetic, HTN, COPD, CKD cohort segmentation with personalized care plans and non-adherence alerts.",
            "Pharmacogenomics & Prescribing Agent: Drug interaction checking, CYP-genotype dosing, and serious ADR prediction.",
          ],
        },
        multiAgents: {
          title: "Clinical Multi-Agent Swarms for Complex Cases & Care Teams",
          desc: "Collaborative agents solving complex multi-specialty cases as a team:",
          items: [
            "Molecular Tumor Board Swarm: Molecular Pathology + Radiology + Medical Oncology + Genetics agents for personalized cancer treatment protocols.",
            "Heart Failure & Valve Swarm: Echo + Cath Lab + Cardiac Surgery + Specialty Nursing agents for shared decision-making.",
            "Emergency & Trauma Swarm: Triage + Emergency Radiology + Trauma Surgery + Resource Allocation agents for golden-hour management.",
            "Aesthetic & Reconstructive Swarm: 3D Imaging + Surgical Planning + Patient Expectation Management + Post-op Follow-up agents.",
          ],
        },
        processOptimization: {
          title: "Integrating Agents into Daily Clinical & Administrative Workflows",
          desc: "Embedding agents at the heart of clinicians' and hospitals' daily routines:",
          items: [
            "HIS/EHR Integration: Agents operate directly in hospital systems, storing outputs in patient records.",
            "Two-way APIs with PACS, LIS, and medical devices for real-time analysis and automated reporting.",
            "Clinical Pathway Orchestration: Task routing to appropriate agent based on diagnosis, specialty, and clinical priority.",
          ],
        },
        training: {
          title: "Specialized Training for Clinicians on Clinical AI Agents",
          desc: "Targeted programs for clinician mastery of their digital clinical associates:",
          items: [
            "Workshop: \"Advanced Clinical Prompt Engineering\" — techniques for optimal output from diagnostic, predictive, and treatment planning agents.",
            "Course: \"Clinical Decision-Making with Multi-Agents\" — directing agent swarms for complex multi-specialty cases.",
            "Module: \"AI Output Validation in Healthcare\" — quality control, clinical hallucination detection, medical liability, FDA/CE SaMD compliance.",
            "Patient Safety & AI Training: Human-in-the-loop principles, algorithmic bias, and explainable AI (XAI).",
          ],
        },
        dashboards: {
          title: "Clinical AI Observatory (Agent Performance Dashboard)",
          desc: "Transparent monitoring of agent performance and clinical output quality:",
          items: [
            "Clinical Accuracy Metrics: Sensitivity, specificity, AUC, PPV/NPV for each diagnostic agent.",
            "Clinical Impact Dashboard: Change in physician decision, time-to-diagnosis reduction, patient outcome improvement, cost reduction.",
            "Specialty Utilization Heatmap: Which specialties (radiology, pathology, cardiology, oncology, emergency) see highest agent utilization.",
            "Bias & Fairness Monitoring: Model performance across age, sex, ethnicity, and socioeconomic subgroups.",
          ],
        },
        keyDeliverables: [
          "12+ Specialized Clinical Agents (Radiology, Pathology, Cardiology, Oncology, Neurology, Orthopedics, Surgery, Emergency, Endocrinology, Pulmonology, Pediatrics, OB/GYN)",
          "4 Multi-Agent Swarms for Tumor Board, Heart Failure, Emergency/Trauma, Aesthetic Surgery",
          "On-Premise Clinical Knowledge Base with Custom RAG on NCCN, ESC, ADA, UpToDate, Davies Drug Guide",
          "Clinical Hallucination Guard Module for Patient Safety",
          "Complete Physician, Nurse & Technologist Training Package for Agent Operations",
        ],
        businessImpact: "60% reduction in radiology/pathology reporting time, 95%+ sensitivity in cancer/stroke detection, ability to handle complex cases with smaller teams, reduced medical errors, and unique competitive advantage in patient acquisition and insurance contracts.",
      },
      {
        id: "training",
        number: "03",
        title: "Medical AI Academy for Physicians, Nurses & Hospital Leaders",
        englishTitle: "Medical AI Academy for Physicians, Nurses & Hospital Leaders",
        badge: "Healthcare Human Capital Empowerment",
        accentColor: "amber",
        tagline: "Practical, specialized, and secure training: from clinical prompt engineering to On-Premise deployment in your hospital",
        summary: "AI won't replace clinicians, but clinicians who use AI will replace those who don't. DigiNoron Academy designs programs exclusively for specialists, GPs, nurses, technologists, hospital administrators, and medical billing staff — covering practical, ethical, legal, and security skills.",
        agents: {
          title: "Clinical Pedagogical AI Agents for Accelerated Learning",
          desc: "Agents that personalize and accelerate the clinical learning journey:",
          items: [
            "Personal Clinical AI Tutor: 24/7 guide for clinical questions, evidence retrieval, and treatment planning during learning.",
            "Clinical Case Simulation Agent: Realistic patient scenarios for safe practice with instant feedback on clinical reasoning, differential diagnosis, and treatment planning.",
            "Clinical Competency Assessment Agent: Measuring staff proficiency with AI tools and delivering personalized learning paths by specialty and experience level.",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Learning System for Clinical Teams",
          desc: "Collective learning ecosystem for hospitals, specialty clinics, and health networks:",
          items: [
            "Smart Clinical Classroom Swarm: Instructor Agent + Practice Peer Agent + Evaluator Agent for interactive virtual/in-person workshops with real patient scenarios.",
            "Organizational Clinical Knowledge Transfer Swarm: Capturing best prompts, local protocols, and successful strategies in hospital knowledge base for team-wide reuse.",
          ],
        },
        processOptimization: {
          title: "Embedding Learning into Daily Clinical Workflows",
          desc: "Making learning a daily habit, not a one-time event:",
          items: [
            "Just-in-time Clinical Micro-learning: Tutor agent in EHR sidebar providing context-aware guidance during patient encounters.",
            "Weekly Clinical Challenges: Simulated cases for team practice with gamification, scoring, and CME/CPD certification.",
            "Specialized Certification: \"AI-Empowered Clinician/Manager\" credential from DigiNoron for patient, insurer, and medical council credibility.",
            "Alignment with Medical Council CPD and Ministry of Health EduCPD for continuing education credits.",
          ],
        },
        training: {
          title: "Core Medical AI Academy Programs",
          desc: "DigiNoron's standard and custom programs for healthcare sections:",
          items: [
            "Foundation: \"AI for Clinical Staff — Zero to Hero\" (20 hrs): LLM fundamentals, clinical prompt engineering, patient data security, diagnostic/predictive/treatment agents.",
            "Advanced Specialists: \"Clinical Decision-Making with Multi-Agents\" (16 hrs): Designing agent swarms for Tumor Board, Heart Failure, Trauma, multi-specialty cases.",
            "Specialized: \"Security, Ethics, Law & Data Governance in Clinical AI\" (12 hrs): On-Premise, HIPAA/GDPR, medical liability, hallucination, FDA SaMD, Medical Council/Ministry of Health compliance.",
            "Nurses & Technologists: \"Care Automation & Patient Safety with AI\" (12 hrs): Scheduling, bed management, safety checklists, medication management, smart documentation.",
            "Hospital Leaders: \"Digital & AI Strategy in Healthcare\" (10 hrs): ROI, change management, smart procurement, data governance, hospital digital transformation.",
            "Custom In-Hospital Workshops: Tailored by specialty (Radiology, Pathology, Cardiology, Oncology, Emergency, ICU, Surgery, Pediatrics, OB/GYN, Internal Medicine).",
          ],
        },
        dashboards: {
          title: "Team Learning & Clinical Skill Tracking Dashboard",
          desc: "Visibility into team mastery of AI tools:",
          items: [
            "Individual & Team Progress: Learning hours, challenges completed, skill level per module, CME/CPD credits.",
            "Training ROI: Pre/post productivity comparison, time saved in patient care, error reduction.",
            "Professional & Legal Compliance Report: Ensuring medical ethics, Islamic Penal Code (Art 495/496), Patient Rights Law, and Medical Council regulations in AI usage.",
          ],
        },
        keyDeliverables: [
          "Hospital-branded LMS with localized clinical content & EduCPD alignment",
          "80+ Battle-tested Specialized Clinical Prompts (Radiology, Pathology, Specialties, Pharma, Protocols)",
          "\"AI-Empowered Physician/Nurse/Manager\" Certification for each passing staff member",
          "Hospital Clinical Knowledge Base with On-Premise RAG",
          "1-Year Support, Content Updates & Regulatory Alignment Agreement",
        ],
        businessImpact: "100% team proficiency in 30 days, 70% reduction in hallucination errors, dramatically increased patient trust in modern services, market leadership in talent attraction and insurance contracts, full Ministry of Health & Joint Commission standards alignment.",
      },
    ],
    multiAgentOrchestration: {
      badge: "DigiNoron Unified Architecture for Healthcare",
      title: "How the Multi-Agent Ecosystem",
      titleHighlight: "Manages a Complex Patient from Admission to Discharge",
      description: "True power emerges when specialized clinical agents, multi-agent swarms, and administrative/clinical automation work in unified orchestration. DigiNoron designs and deploys this ecosystem for your hospital/clinic:",
      steps: [
        {
          step: "Step 1",
          agentName: "Smart Admission & Triage Agent",
          role: "Intake & Triage Agent",
          action: "Captures patient demographics, symptoms, vitals, and history; assigns clinical priority (ESI/CTAS) and routes to appropriate care pathway (ED, inpatient, surgery, ICU).",
        },
        {
          step: "Step 2",
          agentName: "Diagnostic Intelligence Swarm",
          role: "Diagnostic Intelligence Swarm",
          action: "Radiology Agent + Pathology Agent + Lab Agent + Risk Prediction Agent activate simultaneously to identify abnormalities, formulate differential diagnosis, and calculate deterioration risk.",
        },
        {
          step: "Step 3",
          agentName: "Personalized Treatment Planning Agent",
          role: "Treatment Planning Agent",
          action: "Based on diagnosis, genotype, comorbidities, and preferences, matches evidence-based protocols (NCCN/ESC/ADA), checks drug interactions, and formulates complete treatment plan.",
        },
        {
          step: "Step 4",
          agentName: "Care Execution & Coordination Swarm",
          role: "Care Execution & Coordination Swarm",
          action: "OR/Ancillary Scheduling + Inventory/Pharmacy + Staff Allocation + WHO Safety Checklist agents execute. Nurses and physicians only make key clinical decisions.",
        },
        {
          step: "Step 5",
          agentName: "Discharge, Follow-up & RCM Agent",
          role: "Discharge & Revenue Cycle Agent",
          action: "Generates structured discharge summary, follow-up plan, e-prescription, and automated ICD-10/CPT coding for insurance billing. Population Health agent enrolls patient in chronic care program.",
        },
        {
          step: "Step 6",
          agentName: "Quality, Safety & Continuous Improvement Agent",
          role: "Quality & Safety Agent",
          action: "Monitors adverse events, HAIs, protocol deviations, patient satisfaction; performs root cause analysis; updates hospital protocols (Learning Health System).",
        },
      ],
    },
    comparison: {
      badge: "Performance Comparison",
      title: "Traditional Healthcare vs.",
      titleHighlight: "Intelligent Healthcare with DigiNoron",
      subtitle: "Fundamental differences in speed, accuracy, patient safety, and efficiency with specialized Clinical AI",
      headers: {
        feature: "Performance Metric",
        traditional: "Traditional Healthcare",
        diginoron: "Intelligent Healthcare with DigiNoron Agents",
      },
      rows: [
        {
          metric: "Radiology/Pathology Reporting Turnaround",
          traditional: "Hours to days of manual reporting with risk of missing subtle findings",
          diginoron: "Under 5 minutes with automated analysis, highlighting, and structured RadLex/SNOMED reporting",
        },
        {
          metric: "Cancer & Critical Disease Detection Accuracy",
          traditional: "Dependent on single physician experience, variable sensitivity, risk of false negatives",
          diginoron: "95%+ sensitivity with ensemble models, automated second opinion, reduced diagnostic errors",
        },
        {
          metric: "Clinical Deterioration & Sepsis/Arrest Prediction",
          traditional: "Late detection based on tardive vital signs, reactive resuscitation",
          diginoron: "6-12 hour early prediction with multi-variable vitals and lab modeling",
        },
        {
          metric: "Treatment Planning & Drug Interactions",
          traditional: "Manual protocol review, polypharmacy interaction risk, lack of personalization",
          diginoron: "Automated NCCN/ESC protocol matching, CYP-genotype dosing, pharmacogenomic dose optimization",
        },
        {
          metric: "Scheduling, Bed & OR Management",
          traditional: "Manual calendar/Excel, scheduling conflicts, empty beds, last-minute case cancellations",
          diginoron: "Mathematical optimization (OR-Tools/RL), no-show prediction, dynamic scheduling",
        },
        {
          metric: "Revenue Cycle (RCM) & Coding",
          traditional: "Manual ICD-10/CPT coding, 15-25% denial rate, 30-90 day reimbursement delays",
          diginoron: "Automated coding, <5% denials, 7-14 day reimbursement, full Iran insurance compliance",
        },
        {
          metric: "Patient Data Security & Privacy",
          traditional: "Local files, fax, email, public cloud — data leak risk and HIPAA/Patient Rights Law violation",
          diginoron: "100% On-Premise deployment, end-to-end encryption, clinical RBAC, zero external cloud dependency",
        },
        {
          metric: "Staff Training & Digital Skill Standardization",
          traditional: "No structured AI program, trial-and-error learning, no digital skill standardization",
          diginoron: "Structured Academy, CME certification, 24/7 clinical tutor, personalized learning paths",
        },
      ],
    },
    techSecurity: {
      badge: "Data Sovereignty, Patient Safety & Cybersecurity",
      title: "Patient Data Security, Regulatory Compliance & Deployment",
      titleHighlight: "Fully Secure, On-Premise, HIPAA/GDPR/Ministry of Health Compliant",
      description: "Patient records, genomic data, medical images, and clinical decisions are the most sensitive assets of a healthcare organization. DigiNoron's Zero-Trust architecture, sovereign deployment, and full compliance with HIPAA, GDPR, Patient Rights Law, Islamic Penal Code, and Ministry of Health regulations guarantee zero data leaves your organization, with patient safety as the top priority.",
      features: [
        {
          title: "On-Premise & Air-Gapped Deployment",
          desc: "Full execution of LLMs, clinical agents, and vector databases on your hospital/clinic internal servers with complete internet disconnect. Zero patient data leakage.",
        },
        {
          title: "Integration with National Health Systems (SEPAS, Sepidar, Insurance Gateways)",
          desc: "Secure connectivity to SEPAS, Sepidar, Social Security, Health Services, Armed Forces insurance, and payment gateways via encrypted APIs with official Ministry of Health authorizations.",
        },
        {
          title: "100% Source Code, Clinical Prompts & IP Transfer",
          desc: "After deployment and team training, all source code, specialized clinical prompts, customized models, and clinical knowledge base transfer to your hospital/clinic. Zero ongoing vendor dependency.",
        },
        {
          title: "FDA SaMD, CE MDR & Ministry of Health Compliance",
          desc: "All diagnostic/therapeutic agents designed with understanding of medical liability, Islamic Penal Code (Art 495/496), Patient Rights Law, and IEC 62304/ISO 14971 for SaMD. Clinical Hallucination Guard prevents action on fabricated predictions.",
        },
        {
          title: "Granular Clinical Role-Based Access Control (Clinical RBAC)",
          desc: "Differentiated access: Attending Physician, Consultant, Nurse, Radiology Tech, Pathologist, Coder, CMO, CFO, Front Desk — each accesses only data relevant to their clinical/administrative role.",
        },
        {
          title: "Continuous Bias, Fairness & Explainability Monitoring (XAI)",
          desc: "Model performance monitoring across age, sex, ethnicity, socioeconomic subgroups. SHAP/LIME explanations for every clinical prediction. Full transparency for clinician and patient.",
        },
      ],
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "Answers to Your Key Questions About Healthcare AI",
      items: [
        {
          q: "Which healthcare organizations is DigiNoron Medical AI suitable for?",
          a: "Designed for general & specialty hospitals, multi-specialty clinics, surgical & aesthetic centers, polyclinics, health networks, and solo specialist/GP practices with high patient volumes seeking clinical quality improvement, patient safety, operational efficiency, and competitive advantage. Even single-specialty centers (radiology, pathology, IVF, dialysis, oncology) benefit from our domain-specific agents.",
        },
        {
          q: "Do we need to replace our current HIS/EHR/PACS to use the agents?",
          a: "No. DigiNoron agents integrate as an intelligent layer over your existing systems. We connect via standard HL7/FHIR APIs, DICOMweb, and direct database connections to common Iran systems (SEPAS, Sepidar, Sepidar, Rayan, Pad, Hamkaran) and international systems (Epic, Cerner, Meditech). No data migration or core process changes required.",
        },
        {
          q: "Will confidential patient data, medical images, and genomic data be exposed on the internet?",
          a: "Absolutely not. We operate in two modes: 1) Full On-Premise deployment on your internal servers with air-gapped internet disconnect. 2) Dedicated hosted version with end-to-end encryption, international NDAs, HIPAA/GDPR compliance, and no data usage for model training. You choose. For genomic and highly sensitive data, On-Premise is strongly recommended.",
        },
        {
          q: "How do AI agents prevent errors (hallucination) in clinical decision-making?",
          a: "We use RAG (Retrieval-Augmented Generation) with a local knowledge base of NCCN, ESC, ADA, KDIGO, UpToDate, Davies Drug Guide, and Ministry of Health guidelines. Every clinical reasoning is verified against exact protocol/guideline text. The Clinical Hallucination Guard module validates outputs before clinician delivery, flagging any citation not in the trusted knowledge base. Human-in-the-loop is mandatory.",
        },
        {
          q: "How long does implementation, staff training, and knowledge transfer take?",
          a: "Depends on patient volume, bed count, and modules: Pilot phase (scheduling/admission automation + 3 core diagnostic agents) 3-4 weeks. Full hospital deployment (all agents, swarms, academy, dashboards, HIS/PACS integration) 2-4 months. Knowledge transfer, staff certification, and Ministry of Health audit alignment occur throughout and at completion.",
        },
        {
          q: "How can we request a needs assessment and draft proposal for our hospital/clinic?",
          a: "Simply complete the consultation form at the bottom of this page or call DigiNoron Healthcare Division directly (+61 451 410 352). Our senior consultants (Specialist Physician, Health Informatician, AI Engineer) will arrange a free demo, initial assessment, and draft proposal at no cost.",
        },
        {
          q: "Can agents handle international cases, precision medicine, and genetics?",
          a: "Yes. Specialized agents for Precision Medicine, Pharmacogenomics, Molecular Tumor Board, and Genetic Counseling are in our portfolio. For hospitals with international patients or collaborations, we activate multilingual, multi-guideline (NCCN/ESC/EAN/ESMO), and FDA/EMA compliance modules.",
        },
        {
          q: "How do you ensure agents stay current with latest medical guidelines (NCCN, ESC, ADA)?",
          a: "We maintain an automated knowledge base update pipeline that extracts, summarizes, and updates the clinical RAG when new guideline versions are published. Versioning and change history are preserved for audit. DigiNoron's clinical team also manually reviews and releases critical updates.",
        },
      ],
    },
  },
  ar: {
    metaTitle: "أتمتة الممارسة الطبية والمستشفيات والعيادات بالذكاء الاصطناعي | ديجي نورون",
    metaDesc: "حلول الذكاء الاصطناعي المتخصصة للرعاية الصحية: أتمتة الممارسة الطبية والمستشفيات (BPA)، وكلاء الذكاء الاصطناعي السريريين المستقلين وأنظمة الوكلاء المتعددين، تدريب الأطباء/الممرضين/الإداريين على الذكاء الاصطناعي، النشر المحلي مع الامتثال الكامل لـ HIPAA/GDPR/وزارت الصحة.",
    hero: {
      badge: "قطاع ذكاء اصطناعي الرعاية الصحية - ديجي نورون",
      titleStart: "تحويل منظمات الرعاية الصحية إلى",
      titleHighlight: "أنظمة بيئية ذكية متمحورة حول المريض",
      titleEnd: "بالذكاء الاصطناعي السريري",
      description: "تجهز ديجي نورون المستشفيات والعيادات والمراكز الجراحية والممارسات الطبية بوكلاء ذكاء اصطناعي سريريين متخصصين، أسراب وكلاء متعددين متعاونة، أتمتة العمليات التجارية الشاملة (BPA)، وتدريب عملي على الذكاء الاصطناعي للأطباء والممرضين والمدراء. من الجدولة الذكية والسجل الإلكتروني الطبي إلى مساعدي التشخيص، تخطيط العلاج، وإدارة دورة الإيرادات — كلها في نظام بيئي محلي آمن مع نقل كامل للملكية الفكرية والامتثال لـ HIPAA/GDPR/وزارت الصحة.",
      ctaConsultation: "طلب عرض توضيحي وخارطة طريق للذكاء الاصطناعي الصحي",
      ctaDirectLine: "استفسارات الرعاية الصحية المباشرة",
      phone: "+61 451 410 352",
      stats: [
        { value: "٨٥٪", label: "تقليل وقت الإدارة للأطباء", desc: "إلغاء الأعمال المتكررة والتركيز على رعاية المريض" },
        { value: "٤٠٪", label: "زيادة إنتاجية الكادر", desc: "جدولة آلية، سجل إلكتروني، إدارة غرف العمليات، دورة الإيرادات" },
        { value: "١٠٠٪", label: "أمان بيانات المريض و HIPAA/GDPR", desc: "النشر المحلي، التشفير السرتاسري، صفر تسريب بيانات" },
        { value: "صفر", label: "الاعتمادية على المورد الخارجي", desc: "نقل كامل للشيفرة المصدرية، البرومبتات، والمعرفة السريرية لفريقك" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز استراتيجية لذكاء اصطناعي الرعاية الصحية في ديجي نورون",
      title: "خدمات ديجي نورون المتخصصة في",
      titleHighlight: "ذكاء الممارسة الطبية والمستشفيات",
      subtitle: "نقدم إطاراً موحداً من ٥ أبعاد عبر كل ركيزة: وكلاء سريريون مستقلون، أسراب وكلاء سريرية متعددة متعاونة، أتمتة العمليات الطبية، تدريب سريري متخصص، ولوحات معلومات تنفيذية/سريرية.",
      tabLabels: {
        all: "كل خدمات الذكاء الاصطناعي الصحي",
        automation: "١. أتمتة الممارسة والمستشفى (BPA)",
        agents: "٢. وكلاء الذكاء الاصطناعي السريريين وأنظمة الوكلاء المتعددين",
        training: "٣. تدريب الذكاء الاصطناعي للكادر السريري",
      },
      axesLabels: {
        agents: "وكلاء سريريون متخصصون مستقلون",
        multiAgents: "أسراب وكلاء سريرية متعددة متعاونة",
        processOptimization: "أتمتة العمليات التجارية للرعاية الصحية (BPA)",
        training: "بناء القدرات والتدريب على الذكاء الاصطناعي السريري",
        dashboards: "لوحات معلومات الأعمال والقرارات السريرية/الإدارية",
        deliverables: "المخرجات الملموسة",
        impact: "التأثير القابل للقياس سريرياً وتجارياً",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "١",
        title: "أتمتة شاملة للممارسة الطبية والمستشفى والعيادة (Healthcare BPA)",
        englishTitle: "Medical Practice & Hospital Business Process Automation",
        badge: "ذكاء إداري، سريري ومالي",
        accentColor: "indigo",
        tagline: "من الجدولة الذكية والسجل الإلكتروني الطبي إلى إدارة دورة الإيرادات، مخزون الصيدلية، وتنسيق غرف العمليات — كلها مؤتمتة",
        summary: "تواجه منظمات الرعاية الصحية أحجاماً كبيرة من الأعمال الإدارية المتكررة، والجدولة المعقدة، والسجلات الإلكترونية المجزأة، وتعقيدات الفوترة، وإدارة غرف العمليات/سلسلة التوريد. تقوم ديجي نورون بأتمتة هذه العمليات من النهاية للنهاية باستخدام BPA الذكي، مما يتيح للكادر السريري التركيز فقط على رعاية المريض.",
        agents: {
          title: "وكلاء أتمتة الإدارية، السريرية والعملياتية",
          desc: "وكلاء متخصصون لإلغاء العمل المتكرر وتمكين العمليات الصحية الذكية:",
          items: [
            "وكيل الجدولة والقبول الذكي: حجز مواعيد ذكي بناءً على التخصص، الأولوية السريرية، توفر المعدات، ووقت المزود مع تحسين غرف العمليات والخدمات المساندة.",
            "وكيل السجل الإلكتروني الطبي الذكي: سجل مريض موحد مع استخراج آلي للبيانات من PACS، LIS، أنظمة المختبر، والبحث الدلالي عبر التاريخ السريري.",
            "وكيل أتمتة دورة الإيرادات والفوترة: ترميز آلي ICD-10/CPT، تقديم مطالبات التأمين، إدارة الرفض، وفوترة المريض مع انطباق لوائح التأمين الإيرانية.",
            "وكيل المخزون والصيدلية: التنبؤ بالاستهلاك، إعادة الطلب الآلي، إدارة الانتهاء، والتتبع التسلسلي للغرسات عالية القيمة والمواد الخاضعة للرقابة.",
          ],
        },
        multiAgents: {
          title: "كيانات متعاونة لرحلة المريض الكاملة وعمليات المستشفى",
          desc: "شبكة من الوكلاء تدير سير العمل السريري والتشغيلي متعدد الخطوات:",
          items: [
            "تنسيق رباعي من القبول للتخريج: وكيل القبول + وكيل السجل السريري الإلكتروني + وكيل تخطيط العلاج/الجراحة + وكيل الفوترة لإدارة كاملة لحلقة الرعاية.",
            "سرب تنسيق غرف العمليات: وكيل جدولة غرفة العمليات + وكيل مخزون الجراحة + وكيل تخصيص الكادر + وكيل قائمة تحقق السلامة الجراحية (WHO) لتنفيذ جراحي بصفر أخطاء.",
            "سرب إدارة الأسرة والنقل: تحسين إشغال الأسرة في الوقت الحقيقي، توقع التخريج، وتنسيق النقل بين الوحدات/المرافق.",
          ],
        },
        processOptimization: {
          title: "تحسين العمليات السريرية، المالية والداعمة",
          desc: "تحويل الرعاية الصحية إلى منظمة كفؤة، ملتزمة، ومتمحورة حول المريض:",
          items: [
            "تقارير العمل، الباثولوجيا، والأشعة الآلية مع قوالب هيكلية وترميز آلي.",
            "CRM متمحور حول المريض: إدارة كاملة لدورة حياة المريض من الزيارة الأولى للمتابعة بعد التخريج مع تقييم المخاطر والتنبيهات الاستباقية.",
            "أتمتة الجودة وسلامة المريض (QPS): كشف الأحداث الضائرة آلياً، رصد العفونات المستشفى، والتقارير لوزارت الصحة.",
            "التسويق السريري الأخلاقي: محتوى تثقيف المريض، إدارة السمعة الإلكترونية، وجذب المرضى المستهدف حسب التخصص.",
          ],
        },
        training: {
          title: "تدريب أدوات الأتمتة للفرق الإدارية والسريرية",
          desc: "تمكين الاستقبال، الممرضين، المبرمجين، المحاسبين، والمدراء الطبيين:",
          items: [
            "ورشة: نظام الجدولة الذكي وإدارة الأسرة الآلية.",
            "تدريب: السجل الإلكتروني الطبي الذكي — من إدخال البيانات لاستخراج الرؤية السريرية في ثوانٍ.",
            "تدريب: دورة الإيرادات والترميز الآلي — تقليل رفض التأمين وتسريع التعويض.",
            "مبادئ: أمان بيانات المريض، انطباق HIPAA/GDPR، ومحوظة لوحات المعلومات التنفيذية.",
          ],
        },
        dashboards: {
          title: "مركز قيادة الرعاية الصحية (لوحة معلومات تنفيذية وسريرية)",
          desc: "نظرة موحدة آنية لأداء المنظمة بالكامل:",
          items: [
            "نظرة شاملة عملياتية: المواعيد، غرف العمليات، الأسرة، المخزون، الكادر — كلها آنية.",
            "لوحة معلومات مالية ودورة الإيرادات: الإيرادات، مستحقات التأمين، الرفض، تحصيلات المريض، الربحية لكل تخصص/مزود.",
            "مؤشرات الجودة السريرية والسلامة: متوسط مدة الإقامة، معدلات العفونة، رضا المريض، أوقات الانتظار، انطباق قوائم التحقق.",
            "لوحة معلومات الكادر: جدولة النوبات، العمل الإضافي، الكفاءات، وتتبع الاعتمادات.",
          ],
        },
        keyDeliverables: [
          "نظام معلومات مستشفى متكامل (HIS) مع جدولة ذكية وإدارة أسرة",
          "سجل إلكتروني طبي ذكي مع RAG سريري (الاسترجاع المعزز بالتوليد)",
          "وحدة دورة إيرادات آلية وترميز ICD-10/CPT (مطابق للتأمين الإيراني)",
          "نظام إدارة غرف العمليات ومخزون الجراحة",
          "لوحة معلومات تنفيذية/سريرية آنية للمدير التنفيذي، المدير الطبي، المدير المالي",
        ],
        businessImpact: "تقليل ٨٥٪ من وقت الإدارة للأطباء، زيادة ٤٠٪ في إنتاجية الكادر، إلغاء أخطاء الترميز/الفوترة البشرية، امتثال ١٠٠٪ للوائح وزارت الصحة و Joint Commission، وتحسين رضا المريض.",
      },
      {
        id: "agents",
        number: "٢",
        title: "وكلاء الذكاء الاصطناعي السريريين المتخصصين وأنظمة الوكلاء المتعددين",
        englishTitle: "Specialized Clinical AI Agents & Multi-Agent Swarms",
        badge: "ذكاء اتخاذ القرار للتشخيص، العلاج والإدارة",
        accentColor: "emerald",
        tagline: "مساعدو التشخيص، تخطيط العلاج، توقع المخاطر، والصحة السكانية بوكلاء مستقلين",
        summary: "تظهر القوة الحقيقية للذكاء الاصطناعي في الرعاية الصحية عندما يعمل وكلاء متخصصون بمعرفة سريرية عميقة (الأشعة، الباثولوجيا، القلب، الأورام، الجراحة، الطوارئ، إدارة الأمراض المزمنة) كزملاء رقميين للأطباء. تبني ديجي نورون وكلاء يفكرون، يحللون، ويقدمون توصيات سريرية.",
        agents: {
          title: "وكلاء سريريون متخصصون",
          desc: "كل وكيل يتقن تخصصاً سريرياً وينفذ مهام محددة ذاتياً:",
          items: [
            "مساعد الأشعة بالذكاء الاصطناعي: تحليل آلي للرنين، المقطعية، الأشعة السينية مع إبراز النواتج، القياسات، والتقارير الهيكلية (RadLex/SNOMED CT).",
            "وكيل الباثولوجيا الرقمية والبيوماركر: تحليل الشرائح الكاملة، حساب الانقسامات، تقييم HER2/Ki-67، استخراج السمات المورفولوجية لتوقع الاستجابة للعلاج.",
            "وكيل توقع التدهور السريري والمخاطر: نمذجة احتمالية من العلامات الحيوية، التحاليل، والتاريخ للتنبؤ المبكر بالإنتان، القصور الكلوي الحاد، paro القلبية — حارس مريض ٢٤/٧.",
            "وكيل تخطيط العلاج والبروتوكولات: توصيات البروتوكولات المبنية على الأدلة (NCCN، ESC، ADA، KDIGO) مخصصة للنمط الجيني، الأمراض المصاحبة، وتفضيلات المريض.",
            "وكيل الصحة السكانية والأمراض المزمنة: تجزئة مجموعات السكري، ضغط الدم، COPD، CKD مع خطط رعاية شخصية وتنبيهات عدم الانضباط.",
            "وكيل الفارماكوجينوميكس والوصفات: فحص تداخل الأدوية، جرعة النمط الجيني CYP، وتوقع العوارض الجانبية الخطيرة.",
          ],
        },
        multiAgents: {
          title: "أسراب وكلاء متعددين للحالات المعقدة وفرق الرعاية",
          desc: "وكلاء متعاونون يحلون الحالات متعددة التخصصات المعقدة كفريق:",
          items: [
            "سرب بورد الأورام الجزيئي: وكيل الباثولوجيا الجزيئية + الأشعة + الأورام + الوراثيات لبروتوكولات علاج السرطان الشخصية.",
            "سرب قصور القلب والصمامات: وكيل الإيكو + القسطرة + جراحة القلب + التمريض التخصصي لصنع القرار المشترك.",
            "سرب الطوارئ والصدمة: وكيل الترياج + أشعة الطوارئ + جراحة الصدمة + تخصيص الموارد للإدارة في الساعة الذهبية.",
            "سرب التجميل والترميم: وكيل التصوير ثلاثي الأبعاد + تخطيط الجراحة + إدارة توقعات المريض + المتابعة بعد العمل.",
          ],
        },
        processOptimization: {
          title: "دمج الوكلاء في سير العمل السريري والإداري اليومي",
          desc: "وضع الوكلاء في قلب روتين الأطباء والمستشفيات اليومي:",
          items: [
            "التكامل مع HIS/EHR: الوكلاء يعملون مباشرة في أنظمة المستشفى، مع تخزين المخرجات في سجلات المرضى.",
            "APIs ثنائية الاتجاه مع PACS، LIS، والأجهزة الطبية للتحليل الآني والتقارير الآلية.",
            "تنسيق المسار السريري: توجيه المهمة للوكيل المناسب بناءً على التشخيص، التخصص، والأولوية السريرية.",
          ],
        },
        training: {
          title: "تدريب متخصص للأطباء على وكلاء الذكاء الاصطناعي السريريين",
          desc: "برامج مستهدفة لإتقان الأطباء لزملائهم الرقميين السريريين:",
          items: [
            "ورشة: \"هندسة البرومبت السريرية المتقدمة\" — تقنيات للحصول على أفضل مخرجات من وكلاء التشخيص، التوقع، وتخطيط العلاج.",
            "دورة: \"صنع القرار السريري مع الوكلاء المتعددين\" — توجيه أسراب الوكلاء للحالات المعقدة متعددة التخصصات.",
            "وحدة: \"التحقق من مخرجات الذكاء الاصطناعي في الرعاية الصحية\" — ضبط الجودة، كشف الهلوسة السريرية، المسؤولية الطبية، انطباق FDA/CE لـ SaMD.",
            "تدريب سلامة المريض والذكاء الاصطناعي: مبادئ Human-in-the-loop، التحيز الخوارزمي، والذكاء الاصطناعي القابل للتفسير (XAI).",
          ],
        },
        dashboards: {
          title: "مرصد الذكاء الاصطناعي السريري (لوحة أداء الوكلاء)",
          desc: "رصد شفاف لأداء الوكلاء وجودة المخرجات السريرية:",
          items: [
            "مقاييس الدقة السريرية: الحساسية، الخصوصية، AUC، PPV/NPV لكل وكيل تشخيصي.",
            "لوحة تأثير سريري: التغيير في قرار الطبيب، تقليل وقت التشخيص، تحسين نتائج المريض، تقليل التكلفة.",
            "خريطة حرارية الاستخدام: أي التخصصات (الأشعة، الباثولوجيا، القلب، الأورام، الطوارئ) تشهد أعلى استخدام للوكلاء.",
            "رصد التحيز والعدالة: أداء النموذج في الفئات الفرعية العمرية، الجنسية، العرقية، والاجتماعية-الاقتصادية.",
          ],
        },
        keyDeliverables: [
          "١٢+ وكلاء سريريين متخصصين (أشعة، باثولوجيا، قلب، أورام، أعصاب، عظام، جراحة، طوارئ، غدد، رئة، أطفال، نساء)",
          "٤ أسراب وكلاء متعددة لبورد الأورام، قصور القلب، طوارئ/صدمة، جراحة التجميل",
          "قاعدة معرفة سريرية محلية مع RAG مخصص على NCCN، ESC، ADA، UpToDate، Davies Drug Guide",
          "وحدة حارس الهلوسة السريرية لسلامة المريض",
          "حزمة تدريب كاملة للأطباء، الممرضين، والتقنيين على تشغيل الوكلاء",
        ],
        businessImpact: "تقليل ٦٠٪ من وقت تقارير الأشعة/الباثولوجيا، حساسية ٩٥٪+ في الكشف عن السرطان/السكتة، القدرة على التعامل مع حالات معقدة بفرق أقل، تقليل الأخطاء الطبية، وميزة تنافسية فريدة في جذب المرضى وعقود التأمين.",
      },
      {
        id: "training",
        number: "٣",
        title: "أكاديمية الذكاء الاصطناعي للأطباء، الممرضين وقادة المستشفيات",
        englishTitle: "Medical AI Academy for Physicians, Nurses & Hospital Leaders",
        badge: "تمكين رأس المال البشري الصحي",
        accentColor: "amber",
        tagline: "تدريب عملي، متخصص، وآمن: من هندسة البرومبت السريرية إلى النشر المحلي في مستشفيك",
        summary: "الذكاء الاصطناعي لن يستبدل الأطباء، لكن الأطباء الذين يستخدمون الذكاء الاصطناعي سيستبدلون الذين لا يستخدمونه. تصمم أكاديمية ديجي نورون برامج حصرية للأخصائيين، الأطباء العامين، الممرضين، التقنيين، مدراء المستشفيات، وموظفي الفوترة الطبية — تغطي المهارات العملية، الأخلاقية، القانونية، والأمنية.",
        agents: {
          title: "وكلاء ذكاء اصطناعي تربوية للتعلم السريري المتسارع",
          desc: "وكلاء تخصّص وتسرّع رحلة التعلم السريري:",
          items: [
            "المعلم السريري الشخصي بالذكاء الاصطناعي: مرشد ٢٤/٧ للأسئلة السريرية، استخراج الأدلة، وتخطيط العلاج أثناء التعلم.",
            "وكيل محاكاة الحالة السريرية: سیناريوهات مريض واقعية للتمرين الآمن مع تغذية راجعة فورية على الاستدلال السريري، التشخيص التفريقي، وتخطيط العلاج.",
            "وكيل تقييم الكفاءة السريرية: قياس إتقان الكادر لأدوات الذكاء الاصطناعي وتقديم مسارات تعلم شخصية حسب التخصص والخبرة.",
          ],
        },
        multiAgents: {
          title: "نظام تعلم متعدد الوكلاء للفرق السريرية",
          desc: "نظام بيئي للتعلم الجماعي للمستشفيات، العيادات التخصصية، وشبكات الرعاية:",
          items: [
            "سرب الفصل الدراسي السريري الذكي: وكيل المعلم + وكيل زميل التمرين + وكيل المقيّم لورش عمل تفاعلية افتراضية/حضورية بسیناريوهات مريض حقيقية.",
            "سرب نقل المعرفة السريرية التنظيمي: التقاط أفضل البرومبتات، البروتوكولات المحلية، والاستراتيجيات الناجحة في قاعدة معرفة المستشفى لإعادة استخدام الفريق.",
          ],
        },
        processOptimization: {
          title: "دمج التعلم في سير العمل السريري اليومي",
          desc: "جعل التعلم عادة يومية، لا حدثاً لمرة واحدة:",
          items: [
            "التعلم الدقيق السريري في لحظة الحاجة: وكيل المعلم في الشريط الجانبي للسجل الإلكتروني، يوفر توجيهاً سياقياً أثناء مقابلة المريض.",
            "تحديات سريرية أسبوعية: حالات محاكاة لتمرين الفريق، مع نقاط، ألعاب، واعتماد CME/CPD.",
            "الشهادة التخصصية: اعتماد \"طبيب/ممرض/مدير ممكّن بالذكاء الاصطناعي\" من ديجي نورون للمصداقية أمام المريض، شركات التأمين، والمجلس الطبي.",
            "انطباق مع EduCPD المجلس الطبي ووزارت الصحة لساعات التعليم المستمر.",
          ],
        },
        training: {
          title: "برامج أكاديمية الذكاء الاصطناعي الطبية الرئيسية",
          desc: "محفظة برامج ديجي نورون القياسية والمخصصة لأقسام الرعاية الصحية المختلفة:",
          items: [
            "الأساس: \"الذكاء الاصطناعي للكادر السريري — من الصفر للبطل\" (٢٠ ساعة): أساسيات LLM، هندسة البرومبت السريرية، أمان بيانات المريض، وكلاء التشخيص، التوقع، وتخطيط العلاج.",
            "المتقدم للأخصائيين: \"صنع القرار السريري مع الوكلاء المتعددين\" (١٦ ساعة): تصميم أسراب الوكلاء لبورد الأورام، قصور القلب، الصدمة، الحالات متعددة التخصصات.",
            "التخصصي: \"الأمان، الأخلاق، القانون، وحوكمة البيانات في الذكاء الاصطناعي السريري\" (١٢ ساعة): On-Premise، HIPAA/GDPR، المسؤولية الطبية، الهلوسة، FDA SaMD، انطباق المجلس الطبي ووزارت الصحة.",
            "الممرضين والتقنيين: \"أتمتة الرعاية وسلامة المريض مع الذكاء الاصطناعي\" (١٢ ساعة): الجدولة، إدارة الأسرة، قوائم تحقق السلامة، إدارة الأدوية، التوثيق الذكي.",
            "قادة المستشفيات: \"استراتيجية الرقمنة والذكاء الاصطناعي في الرعاية الصحية\" (١٠ ساعات): ROI، إدارة التغيير، المشتريات الذكية، حوكمة البيانات، التحول الرقمي للمستشفى.",
            "ورش عمل مخصصة In-hospital: مصممة حسب التخصص (أشعة، باثولوجيا، قلب، أورام، طوارئ، ICU، جراحة، أطفال، نساء، باطنية).",
          ],
        },
        dashboards: {
          title: "لوحة معلومات التعلم وتتبع مهارات الكادر السريري",
          desc: "رؤية في إتقان الفريق لأدوات الذكاء الاصطناعي:",
          items: [
            "التقدم الفردي والجماعي: ساعات التعلم، التحديات المكتملة، مستوى المهارة في كل وحدة، وحدات CME/CPD.",
            "عائد الاستثمار في التدريب: مقارنة الإنتاجية قبل/بعد الدورة، الوقت الموفر في رعاية المريض، تقليل الأخطاء.",
            "تقرير الامتثال المهني والقانوني: ضمان الالتزام بأخلاقيات الطب، قانون العقوبات الإسلامي (مادة ٤٩٥/٤٩٦)، قانون حقوق المريض، ولوائح المجلس الطبي في استخدام الذكاء الاصطناعي.",
          ],
        },
        keyDeliverables: [
          "نظام LMS بعلامة المستشفى التجارية مع محتوى سريري محلي وانطباق EduCPD",
          "٨٠+ برومبت سريري متخصص مختبر وموحد (أشعة، باثولوجيا، تخصصات سريرية، فارما، بروتوكولات)",
          "شهادة \"طبيب/ممرض/مدير ممكّن بالذكاء الاصطناعي\" لكل كادر ناجح",
          "قاعدة معرفة سريرية تنظيمية للمستشفى (Clinical Knowledge Base) مع RAG On-Premise",
          "اتفاقية دعم، تحديثات محتوى، وانطباق تنظيمي لمدة سنة",
        ],
        businessImpact: "إتقان ١٠٠٪ للفريق لأدوات الذكاء الاصطناعي في ٣٠ يوماً، تقليل ٧٠٪ من أخطاء الهلوسة، زيادة ثقة المريض بالخدمات العصرية، ريادة السوق في جذب الكادر وعقود التأمين، وانطباق كامل مع معايير وزارت الصحة و Joint Commission.",
      },
    ],
    multiAgentOrchestration: {
      badge: "المعمارية الموحدة لديجي نورون للرعاية الصحية",
      title: "كيف يدير النظام البيئي متعدد الوكلاء",
      titleHighlight: "مريض معقد من القبول للتخريج؟",
      description: "تظهر القوة الحقيقية عندما يعمل الوكلاء السريريون المتخصصون، أسراب الوكلاء المتعددين، وأتمتة الإدارة/السريرية في تنسيق موحد. تصمم ديجي نورون وتنشر هذا النظام البيئي لمستشفيك/عيادتك:",
      steps: [
        {
          step: "الخطوة ١",
          agentName: "وكيل القبول والترياج الذكي",
          role: "Intake & Triage Agent",
          action: "يسجل بيانات المريض، الأعراض، العلامات الحيوية، والتاريخ؛ يحدد الأولوية السريرية (ESI/CTAS) ويوجه لمسار الرعاية المناسب (طوارئ، داخلي، عمليات، عناية مركزة).",
        },
        {
          step: "الخطوة ٢",
          agentName: "سرب الذكاء التشخيصي",
          role: "Diagnostic Intelligence Swarm",
          action: "وكيل الأشعة + الباثولوجيا + المختبر + توقع المخاطر يُفعّلون معاً لتحديد النواتج، صياغة التشخيص التفريقي، وحساب مخاطر التدهور.",
        },
        {
          step: "الخطوة ٣",
          agentName: "وكيل تخطيط العلاج الشخصي",
          role: "Treatment Planning Agent",
          action: "بناءً على التشخيص، النمط الجيني، الأمراض المصاحبة، والتفضيلات، يطابق البروتوكولات المبنية على الأدلة (NCCN/ESC/ADA)، يفحص تداخل الأدوية، ويصوغ خطة العلاج الكاملة.",
        },
        {
          step: "الخطوة ٤",
          agentName: "سرب التنفيذ وتنسيق الرعاية",
          role: "Care Execution & Coordination Swarm",
          action: "وكيل جدولة العمليات/الخدمات المساندة + المخزون/الصيدلية + تخصيص الكادر + قائمة تحقق السلامة (WHO) ينفذون. الممرض والطبيب يتخذان فقط القرارات السريرية الجوهرية.",
        },
        {
          step: "الخطوة ٥",
          agentName: "وكيل التخريج، المتابعة ودورة الإيرادات",
          role: "Discharge & Revenue Cycle Agent",
          action: "يولّد ملخص تخريج هيكلية، خطة متابعة، وصفة إلكترونية، وترميز آلي ICD-10/CPT للفوترة التأمينية. وكيل الصحة السكانية يسجل المريض في برنامج الرعاية المزمنة.",
        },
        {
          step: "الخطوة ٦",
          agentName: "وكيل الجودة، السلامة والتحسين المستمر",
          role: "Quality & Safety Agent",
          action: "يرصد الأحداث الضائرة، العفونات، انحرافات البروتوكول، رضا المريض؛ يجري تحليل الأسباب الجذرية؛ يحدث بروتوكولات المستشفى (نظام صحي متعلم).",
        },
      ],
    },
    comparison: {
      badge: "مقارنة الأداء",
      title: "الرعاية الصحية التقليدية مقابل",
      titleHighlight: "الرعاية الصحية الذكية مع ديجي نورون",
      subtitle: "فروقات جذرية في السرعة، الدقة، سلامة المريض، والكفاءة مع الذكاء الاصطناعي السريري المتخصص",
      headers: {
        feature: "مقياس الأداء",
        traditional: "الرعاية الصحية التقليدية",
        diginoron: "الرعاية الصحية الذكية بوكلاء ديجي نورون",
      },
      rows: [
        {
          metric: "وقت تقارير الأشعة/الباثولوجيا",
          traditional: "ساعات لأيام من التقارير اليدوية مع خطر غفلة عن النواتج الدقيقة",
          diginoron: "أقل من ٥ دقائق مع تحليل آلي، إبراز، وتقارير هيكلية RadLex/SNOMED",
        },
        {
          metric: "دقة الكشف عن السرطان والأمراض الحرجة",
          traditional: "اعتماد على تجربة الطبيب المفرد، حساسية متغيرة، خطر سلبيات كاذبة",
          diginoron: "حساسية ٩٥٪+ مع نماذج مجمعة، رأي ثاني آلي، تقليل الأخطاء التشخيصية",
        },
        {
          metric: "توقع التدهور السريري والإنتان/الparo",
          traditional: "كشف متأخر بناءً على علامات حيوية متأخرة، إنعاش تفاعلي",
          diginoron: "توقع مبكر ٦-١٢ ساعة مع نمذجة متعددة المتغيرات للعلامات الحيوية والتحاليل",
        },
        {
          metric: "تخطيط العلاج وتداخل الأدوية",
          traditional: "مراجعة يدوية للبروتوكولات، خطر تداخل الأدوية (تعدد الوصفات)، عدم تخصيص",
          diginoron: "مطابقة آلية لبروتوكول NCCN/ESC، فحص جرعة النمط الجيني CYP، تحسين جرعة فارماكوجينوميك",
        },
        {
          metric: "إدارة الجدولة، الأسرة وغرف العمليات",
          traditional: "تقويم يدوي/إكسل، تضارب المواعيد، أسرة فارغة، إلغاء عمليات مفاجئ",
          diginoron: "تحسين رياضي (OR-Tools/RL)، توقع عدم المراجعة، وجدولة ديناميكية",
        },
        {
          metric: "دورة الإيرادات (RCM) والترميز",
          traditional: "ترميز يدوي ICD-10/CPT، رفض ١٥-٢٥٪، تأخير تعويض ٣٠-٩٠ يوماً",
          diginoron: "ترميز آلي، رفض <٥٪، تعويض ٧-١٤ يوماً، انطباق كامل مع التأمين الإيراني",
        },
        {
          metric: "أمان بيانات المريض والخصوصية",
          traditional: "ملفات محلية، فاكس، إيميل، سحابة عامة — خطر تسريب وانتهاك HIPAA/قانون حقوق المريض",
          diginoron: "نشر ١٠٠٪ On-Premise، تشفير سرتاسري، RBAC سريري، صفر اعتمادية على سحابة خارجية",
        },
        {
          metric: "تدريب الكادر وتوحيد المهارات الرقمية",
          traditional: "بدون برنامج منظم للذكاء الاصطناعي، تعلم تجربة وخطأ، عدم توحيد المهارة الرقمية",
          diginoron: "أكاديمية منظمة، اعتماد CME، معلم سريري ٢٤/٧، مسار تعلم شخصي",
        },
      ],
    },
    techSecurity: {
      badge: "سيادة البيانات، سلامة المريض والأمن السيبراني",
      title: "أمان بيانات المريض، الانطباق القانوني والنشر",
      titleHighlight: "آمن تماماً، On-Premise، ومطابق لـ HIPAA/GDPR/وزارت الصحة",
      description: "سجلات المرضى، البيانات الجينومية، الصور الطبية، والقرارات السريرية هي أن حساسية أصول منظمة الرعاية الصحية. تضمن معمارية Zero-Trust، النشر ذو السيادة، والانطباق الكامل مع HIPAA، GDPR، قانون حقوق المريض، قانون العقوبات الإسلامي، ولوائح وزارت الصحة، عدم خروج أي بيانات من منظمتك، مع وضع سلامة المريض في الأولوية.",
      features: [
        {
          title: "النشر On-Premise و Air-Gapped",
          desc: "تشغيل كامل للنماذج اللغوية الكبيرة (LLM)، الوكلاء السريريين، وقواعد البيانات المتجهة على خوادم مستشفيك/عيادتك الداخلية مع قطع كامل للوصول للإنترنت الخارجي. صفر تسريب لبيانات المرضى.",
        },
        {
          title: "التكامل مع الأنظمة الصحية الوطنية (SEPAS، سيبيدار، بوابات التأمين)",
          desc: "اتصال آمن بـ SEPAS، سيبيدار، التأمين الاجتماعي، خدمات العلاج، قوات مسلحة، وبوابات الدفع عبر APIs مشفرة وتصاريح رسمية من وزارت الصحة.",
        },
        {
          title: "نقل ١٠٠٪ للشيفرة المصدرية، البرومبتات السريرية، والملكية الفكرية",
          desc: "بعد النشر وتدريب الفريق، تنقل كل الشيفرات المصدرية، البرومبتات السريرية المتخصصة، النماذج المخصصة، وقاعدة المعرفة السريرية لمستشفيك/عيادتك. صفر اعتمادية مستمرة على المورد.",
        },
        {
          title: "الانطباق مع FDA SaMD، CE MDR، ولوائح وزارت الصحة",
          desc: "صُمم كل الوكلاء التشخيصية/العلاجية بفهم المسؤولية الطبية، قانون العقوبات الإسلامي (مادة ٤٩٥/٤٩٦)، قانون حقوق المريض، والمعايير IEC 62304/ISO 14971 لـ SaMD. وحدة حارس الهلوسة السريرية تمنع العمل بناءً على تنبؤات ملفقة.",
        },
        {
          title: "تحكم الوصول القائم على الأدوار السريرية (Clinical RBAC) بدقة",
          desc: "تفكيك الوصول: الطبيب المعالج، الطبيب المستشار، الممرض، تقني الأشعة، الباثولوجي، المبرمج، المدير الطبي، المدير المالي، الاستقبال — كل منهم يصل فقط لبيانات ذات صلة بدوره السريري/الإداري.",
        },
        {
          title: "الرصد المستمر للتحيز، العدالة والتفسيرية (Explainable AI & Fairness Monitoring)",
          desc: "رصد أداء النموذج في الفئات الفرعية العمرية، الجنسية، العرقية، والاجتماعية-الاقتصادية. توليد تقارير SHAP/LIME لكل تنبؤ سريري. شفافية كاملة للطبيب والمريض.",
        },
      ],
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "إجابات على أسئلتكم الرئيسية حول الذكاء الاصطناعي في الرعاية الصحية",
      items: [
        {
          q: "لمن تناسب حلول ديجي نورون للذكاء الاصطناعي الطبي؟",
          a: "مصممة للمستشفيات العامة والتخصصية، العيادات متعددة التخصصات، مراكز الجراحة والتجميل، المراكز الصحية، الشبكات الصحية، والممارسات الفردية للأخصائيين/الأطباء العامين ذوي الحجم العالي للمرضى الساعين لتحسين الجودة السريرية، سلامة المريض، الكفاءة التشغيلية، والميزة التنافسية. حتى المراكز التخصصية أحادية التخصص (الأشعة، الباثولوجيا، أطفال الأنابيب، الغسيل الكلوي، الأورام) تستفيد من وكلائنا المتخصصين.",
        },
        {
          q: "هل نحتاج لتغيير HIS/EHR/PACS الحالي للمستشفى؟",
          a: "لا. وكلاء وأنظمة ديجي نورون تتصل كطبقة ذكية فوق أنظمةكم الحالية. نتصل عبر APIs قياسية HL7/FHIR، DICOMweb، واتصال مباشر بقاعدة البيانات مع الأنظمة الشائعة في إيران (SEPAS، سيبيدار، سپیدار، رایان، پد، همکاران) والدولية (Epic، Cerner، Meditech). لا حاجة لهجرة البيانات أو تغيير العمليات الأساسية.",
        },
        {
          q: "هل ستنكشف معلومات المرضى، الصور الطبية، والبيانات الجينومية على الإنترنت؟",
          a: "إطلاقاً. نعمل بوضعين: ١) نشر On-Premise كامل على خوادمكم الداخلية مع فصل عن الإنترنت (Air-Gapped). ٢) نسخة مستضافة مخصصة مع تشفير سرتاسري، NDAs دولية، انطباق HIPAA/GDPR، وعدم استخدام البيانات لتدريب النماذج. الخيار لكم. للبيانات الجينومية والحساسة، نوصي بشدة بـ On-Premise.",
        },
        {
          q: "كيف تمنع وكلاء الذكاء الاصطناعي الأخطاء (الهلوسة) في اتخاذ القرار السريري؟",
          a: "نستخدم معمارية RAG (الاسترجاع المعزز بالتوليد) مع قاعدة معرفة محلية لبروتوكولات NCCN، ESC، ADA، KDIGO، UpToDate، Davies Drug Guide، وتوجيهات وزارت الصحة. كل استدلال سريري يُتحقق بنص البروتوكول/التوجيه الدقيق. وحدة حارس الهلوسة السريرية تتحقق من المخرجات قبل تسليمها للطبيب، وتضع علامة على أي استشهاد غير موجود في قاعدة المعرفة المعتمدة. Human-in-the-loop إلزامي.",
        },
        {
          q: "كم يستغرق النشر، تدريب الكادر، ونقل المعرفة؟",
          a: "حسب حجم المرضى، عدد الأسرة، والوحدات المختارة: مرحلة التجربة (أتمتة الجدولة/القبول + ٣ وكلاء تشخيص أساسيين) ٣-٤ أسابيع. نشر كامل للمستشفى (كل الوكلاء، الأسراب، الأكاديمية، اللوحات، تكامل HIS/PACS) ٢-٤ أشهر. نقل المعرفة، اعتماد الكادر، وانطباق مميظة وزارت الصحة يتم أثناء العملية وفي النهاية.",
        },
        {
          q: "كيف يمكن طلب تقييم الاحتياجات ومسودة عرض لمستشفانا/عيادتنا؟",
          a: "ببساطة أكملوا نموذج الاستشارة أسفل هذه الصفحة أو اتصلوا بقسم الرعاية الصحية في ديجي نورون مباشرة (+٦١ ٤٥١ ٤١٠ ٣٥٢). مستشارونا الكبار (طبيب أخصائي، متخصص معلوماتية صحية، مهندس ذكاء اصطناعي) سينسقون عرضاً توضيحياً مجانياً، تقييماً أولياً، ومسودة عرض بدون تكلفة.",
        },
        {
          q: "هل يمكن للوكلاء التعامل مع الحالات الدولية، الطب الدقيق، والوراثيات؟",
          a: "نعم. وكلاء متخصصون في الطب الدقيق (Precision Medicine)، الفارماكوجينوميكس، بورد الأورام الجزيئي، والمشورة الوراثية في محفظتنا. للمستشفيات ذات المرضى الدوليين أو التعاونيات الدولية، نفعّل الوحدات متعددة اللغات، متعددة المرجعيات (NCCN/ESC/EAN/ESMO)، وانطباق FDA/EMA.",
        },
        {
          q: "كيف تضمنون أن الوكلاء تبقى محدثة مع أحدث البروتوكولات الطبية (NCCN، ESC، ADA)؟",
          a: "نمتلك خط أنابيب (Pipeline) تحديث آلي لقاعدة المعرفة يستخرج، يلخص، ويحدث RAG السريري عند نشر إصدارات جديدة للبروتوكولات الرئيسية. النسخ والتاريخ محفوظان للمميظة. الفريق السريري في ديجي نورون يراجع ويصدر التحديثات الحرجة يدوياً أيضاً.",
        },
      ],
    },
  },
};