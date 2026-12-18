import { Locale } from "@/lib/i18n";

export interface HotelCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface HotelPillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink";
  agents: HotelCapabilityDetail;
  multiAgents: HotelCapabilityDetail;
  processOptimization: HotelCapabilityDetail;
  training: HotelCapabilityDetail;
  dashboards: HotelCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface HotelTranslations {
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
  pillars: HotelPillarItem[];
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

export const HOTEL_TRANSLATIONS: Record<Locale, HotelTranslations> = {
  fa: {
    metaTitle: "هوش مصنوعی برای هتل، اقامتگاه و صنعت هتلداری | دیجی نورون",
    metaDesc: "هتل خود را با دیجی نورون هوشمند کنید: رزرو و پذیرش خودکار بدون واسطه، کنسیرژ مجازی چندزبانه، هماهنگی خانه‌داری و تعمیرات، مدیریت درآمد و آموزش دیجیتال کادر هتل. استقرار امن On-Premise و واگذاری کامل سورس‌کد.",
    hero: {
      badge: "دپارتمان هوشمندسازی صنعت هتلداری دیجی نورون",
      titleStart: "هتل شما،",
      titleHighlight: "یک مهمان‌دار دیجیتال شبانه‌روزی",
      titleEnd: "که هیچ درخواستی را از دست نمی‌دهد",
      description: "مهمان ساعت دو بامداد ایتالیا دربارهٔ اتاق می‌پرسد؛ کسی باید جواب بدهد. دیجی نورون برای هتل‌ها، بوتیک‌هتل‌ها و اقامتگاه‌ها هوش مصنوعی می‌سازد: رزرو مستقیم بدون کمیسیون واسطه‌ها، کنسیرژ مجازی که به چند زبان جواب می‌دهد، برنامهٔ نظافتی که با آمدن و رفتن مهمان هماهنگ می‌شود و پیگیری امتیاز نظرات تا مهمان دوباره انتخاب‌تان کند. همه‌چیز روی سرور خودتان، با مالکیت کامل دادهٔ مهمان‌ها.",
      ctaConsultation: "جلسهٔ دموی رایگان برای هتل من",
      ctaDirectLine: "خط ویژهٔ صنعت هتلداری",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۲۴/۷", label: "پذیرش و رزرو بی‌وقفه", desc: "میز پذیرش دیجیتال هیچ شیفت‌تعویضی ندارد؛ درخواست مهمان در هر ساعتی جواب می‌گیرد" },
        { value: "۶۰ ثانیه", label: "چک‌این بدون صف لابی", desc: "احراز هویت، انتخاب طبقه و دریافت کلید دیجیتال قبل از رسیدن مهمان انجام شده است" },
        { value: "+۲۰٪", label: "رزرو مستقیم بیشتر", desc: "وب‌سایت و ربات رزرو، مهمان را از سایهٔ واسطه‌ها بیرون می‌آورد و کمیسیون را حذف می‌کند" },
        { value: "۱۰۰٪", label: "مالکیت دادهٔ مهمان", desc: "پروندهٔ اقامت و ترجیحات مهمان روی سرور هتل شما می‌ماند؛ نه در پلتفرمی بیرونی" },
      ],
    },
    pillarsSection: {
      badge: "سه ستون راهکار دیجی نورون برای هتل‌ها و اقامتگاه‌ها",
      title: "هوش مصنوعی، دقیقاً برای",
      titleHighlight: "چرخهٔ شبانه‌روزی مهمان‌داری",
      subtitle: "تجربهٔ اقامت از یک کلیک روی سایت شروع می‌شود و با یادگاریِ یک اقامت خوب تمام نمی‌شود. ما همان زنجیره را هوشمند می‌کنیم: رزرو مستقیم، پذیرش بدون صف، کنسیرژ چندزبانه، خانه‌داری هماهنگ و مدیریتی که با عدد تصمیم می‌گیرد.",
      tabLabels: {
        all: "دیدن همهٔ راهکارهای هتل",
        automation: "۱. رزرو مستقیم و میز پذیرش هوشمند",
        agents: "۲. کنسیرژ هوشمند و بازگردانی مهمان",
        training: "۳. خانه‌داری، تعمیرات و آکادمی کادر",
      },
      axesLabels: {
        agents: "ایجنت‌های مخصوص هتلداری (Hotel Agents)",
        multiAgents: "تیم‌های چندعامله (Multi-Agent Swarms)",
        processOptimization: "اتوماسیون عملیات هتل (Hotel BPA)",
        training: "آموزش و همراهی کادر (Hotel AI Training)",
        dashboards: "تابلوی فرماندهی مدیر هتل (Owner Dashboards)",
        deliverables: "چیزهایی که تحویل می‌گیرید",
        impact: "اثرش روی کسب‌وکار شما",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "۰۱",
        title: "رزرو مستقیم، میز پذیرش و مدیریت اشغال، بدون کمیسیون واسطه",
        englishTitle: "Hotel Front Desk & Booking Automation",
        badge: "پذیرش هوشمند",
        accentColor: "cyan",
        tagline: "از استعلام ساعت دو بامداد تا کلید دیجیتال؛ همه‌چیز خودکار و در حافظهٔ هتل",
        summary: "در یک هتل، هر ساعت از شبانه‌روز مشتری دارد؛ فقط بعضی ساعتی‌ها صدای تلفن را نمی‌شنوند. ما چرخهٔ رزرو و پذیرش را به سیستمی هوشمند تبدیل می‌کنیم که همیشه بیدار است: استعلام قیمت و خالی‌بودن اتاق‌ها بلافاصله جواب می‌گیرد، رزرو ثبت می‌شود، پیش‌پرداخت و تاییدیه خودکار می‌رود و برنامهٔ پذیرش مهمان قبل از ورودش آماده است.",
        agents: {
          title: "ایجنت‌های رزرو و پذیرش دیجیتال",
          desc: "دستیارهایی که پشت تلفن، وب‌سایت و پیام‌رسان‌ها می‌نشینند و خسته نمی‌شوند:",
          items: [
            "ایجنت رزرو مستقیم (Booking Agent): نمایش اتاق‌های خالی با نرخ‌های هر فصل، ثبت رزرو با پیش‌پرداخت، و پیشنهاد اتاق جایگزین یا تاریخ نزدیک در صورت تکمیل ظرفیت.",
            "ایجنت مدیریت نرخ و اشغال (Rate & Occupancy Agent): مقایسهٔ نرخ‌های فصل، پیشنهاد تخفیف هدفمند برای روزهای کم‌سفر، و هشدار زمانی که اتاق خالی می‌ماند و رقیب پُر می‌شود.",
            "ایجنت چک‌این و چک‌اوت (Check-in Agent): ارسال فرم ورود قبل از سفر، احراز هویت دیجیتال، انتخاب طبقه و امکانات، و تسویهٔ خودکار هنگام خروج.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین لابی، اتاق‌ها و پشتیبانی",
          desc: "تیمی از ایجنت‌ها که کل هتل را هماهنگ نگه می‌دارد:",
          items: [
            "تیم برنامهٔ شب‌ها: ایجنت رزرو + ایجنت خانه‌داری + ایجنت تعمیرات تا هیچ مهمانی با اتاق نیمه‌آماده مواجه نشود و تعمیرات قبل از رسیدن مهمان تمام شده باشد.",
            "تیم مدیریت لغو و دیرکرد: اگر پرواز مهمان تأخیر داشت یا رزرو لغو شد، ایجنت‌ها اتاق را آزاد می‌کنند، در لیست انتظار پیشنهاد می‌کنند و جریمه‌ها را طبق سیاست هتل محاسبه می‌کنند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کارهای پشت‌صحنهٔ هتل",
          desc: "برای اینکه انرژی کادر صرف مهمان شود، نه برگه و دفتر:",
          items: [
            "پروندهٔ دیجیتال مهمان: ترجیح طبقه و بالش، حساسیت‌های غذایی، سابقهٔ اقامت و نظرهای قبلی در یک نگاه — برای هر بار که مهمان برمی‌گردد.",
            "برنامهٔ هوشمند خانه‌داری: اولویت‌بندی اتاق‌ها بر اساس چک‌اوت و چک‌این روز، نه حدس و دفترچه.",
            "ثبت درخواست‌ها و خرابی‌ها: هر درخواست (توالت اضافه، تهویه، تخت جفت‌کف) بلافاصله به تیم مربوطه می‌رسد و تا حل‌شدن پیگیری می‌شود.",
          ],
        },
        training: {
          title: "آموزش کادر برای کار با سیستم هوشمند",
          desc: "لابی، خانه‌داری و مدیریت باید به سیستم اعتماد کنند، نه از آن بترسند:",
          items: [
            "کارگاه کوتاه برای میز پذیرش: کار با ایجنت رزرو، مدیریت لیست انتظار و ارجاع موارد خاص به انسان.",
            "راهنمای خانه‌داری و فنی: دیدن برنامهٔ نظافت، ثبت خرابی‌ها و تایید اتاق آماده در سیستم.",
            "پروتکل‌های سادهٔ امنیت: کدام اطلاعات مهمان را می‌شود با کدام نقش دید.",
          ],
        },
        dashboards: {
          title: "تابلوی فرماندهی برای مدیر هتل",
          desc: "وضعیت هتل را مثل تابلوی پرواز فرودگاه زنده ببینید:",
          items: [
            "امشب: چند اتاق پُر، چند اتاق خالی، میانگین نرخ امشب، مهمان‌های فردا.",
            "رزروهای مستقیم در مقابل واسطه‌ها؛ چند کمیسیون این هفته پس‌انداز شد.",
            "درخواست‌های باز مهمان و خرابی‌های در انتظار؛ قبل از اینکه مهمان سر لابی اعتراض کند.",
          ],
        },
        keyDeliverables: [
          "موتور رزرو مستقیم روی وب‌سایت و پیام‌رسان‌ها (بدون کمیسیون واسطه)",
          "پذیرش و چک‌این دیجیتال با پروندهٔ ترجیحات مهمان",
          "برنامهٔ هوشمند خانه‌داری و ماژول تعمیرات",
          "ماژول مدیریت نرخ، اشغال و پیش‌پرداخت",
          "تابلوی مدیریتی زنده برای مدیر هتل",
        ],
        businessImpact: "رزرو شبانه‌روزی بدون استخدام نیروی اضافه برای لابی، اتاق‌های خالی که پیش از رقیب پُر می‌شوند، حذف کمیسیون بخشی از رزروها، و پایان دفترچه‌نویسی آخر شب.",
      },
      {
        id: "agents",
        number: "۰۲",
        title: "کنسیرژ مجازی چندزبانه و مهمانی که سال بعد هم برمی‌گردد",
        englishTitle: "AI Concierge & Guest Loyalty",
        badge: "کنسیرژ و بازگردانی مهمان",
        accentColor: "blue",
        tagline: "مهمان قبل از سفر جوابش را می‌گیرد؛ بعد از اقامت، یاد هتل شما می‌افتد",
        summary: "کنسیرژ خوب چیزی بین راهنمای محلی و دوستِ باحوصله است. ایجنت‌های ما همان نقش را دیجیتال بازی می‌کنند: قبل از سفر دربارهٔ ترانسفر فرودگاه و رستوران‌های نزدیک می‌پرسند، در طول اقامت درخواست‌های اتاق را حل می‌کنند و بعد از رفتن، از مهمان نظر می‌گیرند و برای سفر بعدی پیشنهاد می‌دهند. به فارسی، انگلیسی و عربی؛ بدون خستگی.",
        agents: {
          title: "ایجنت‌های کنسیرژ و پیشنهاددهنده",
          desc: "هر ایجنت یک تخصص دارد و همان را عالی انجام می‌دهد:",
          items: [
            "کنسیرژ مجازی (Virtual Concierge): پاسخ چندزبانه به سوال‌های مسیر، رستوران، جاذبه‌ها و خدمات هتل؛ با امکان رزرو مستقیم سرویس‌ها (تور، ترانسفر، اسپا) داخل گفتگو.",
            "ایجنت سرویس اتاق (Room Service Agent): ثبت سفارش غذا و خدمات، هماهنگی با آشپزخانه، و اعلام زمان دقیق تحویل به مهمان.",
            "ایجنت پیشنهاد آپ‌سل (Upsell Agent): پیشنهاد اتاق با ویو بهتر، چک‌این زودتر یا بستهٔ ورود، در لحظهٔ درست و با قیمت منصفانه.",
          ],
        },
        multiAgents: {
          title: "تیم بازگردانی مهمان و مدیریت امتیازها",
          desc: "ایجنت‌هایی که مهمان امروزی را مهمان همیشگی می‌کنند:",
          items: [
            "تیم بازگشت مهمان: ایجنت سگمنت‌بندی + ایجنت پیشنهاد + ایجنت پیام تا مهمانی که فصل مناسب سفرش رسیده، پیشنهاد شخصی‌سازی‌شده دریافت کند.",
            "تیم مدیریت نظرات: درخواست نظر بعد از اقامت، تشخیص مهمان ناراضی قبل از ثبت نظر عمومی، و هدایت او به مدیر هتل برای حل فوری.",
            "تیم مناسبت‌ها: تولد، سالگرد ازدواج و مناسبت‌های فصلی؛ پیشنهاد مناسب در لحظهٔ درست ارسال می‌شود.",
          ],
        },
        processOptimization: {
          title: "اتصال هوش مصنوعی به کار روزمرهٔ هتل",
          desc: "ایجنت‌ها باید جایی کار کنند که مهمان و کادر زندگی می‌کنند:",
          items: [
            "اتصال به پیام‌رسان‌ها: واتساپ، تلگرام و پیام داخل وب‌سایت؛ مهمان اپ جدیدی نصب نمی‌کند.",
            "پروندهٔ مهمان در لحظهٔ پذیرش: پذیرش، ترجیحات و سابقهٔ اقامت قبلی را می‌بیند و خوش‌آمد شخصی می‌گوید.",
            "سینک با حسابداری: هر سرویس ثبت‌شده بلافاصله در فاکتور اقامت و تسویهٔ پایانی می‌نشیند.",
          ],
        },
        training: {
          title: "تسلط کادر بر همکاران دیجیتال",
          desc: "برنامه‌های کوتاه و کاربردی، متناسب با کار هتل:",
          items: [
            "کارگاه پذیرش هوشمند: مدیریت رزرو و گفتگو با مهمان در کنار ایجنت‌ها.",
            "کارگاه کنسیرژ: تنظیم پایگاه دانش محلی (رستوران‌ها، جاذبه‌ها، رویدادها) برای پاسخ‌های دقیق‌تر.",
            "ماژول حرفه‌ای‌گری: مرزهای پاسخ هوش مصنوعی، الزام ارجاع موارد خاص به انسان، و رازداری مهمان.",
          ],
        },
        dashboards: {
          title: "پایش هوش و وفاداری مهمان‌ها",
          desc: "بفهمید هوش مصنوعی واقعاً چه می‌آورد:",
          items: [
            "نرخ بازگشت مهمان قبل و بعد از راه‌اندازی باشگاه هوشمند.",
            "امتیاز نظرات روند گرفته و هشدارهای زودهنگام نارضایتی.",
            "سهم زبان‌های مختلف در مکالمات؛ تا کادر را متناسب با مهمان‌های واقعی آموزش دهید.",
          ],
        },
        keyDeliverables: [
          "پکیج کنسیرژ مجازی چندزبانه (فارسی، انگلیسی، عربی و قابل توسعه)",
          "ایجنت سرویس اتاق با اتصال به آشپزخانه و پشتیبانی",
          "موتور باشگاه مهمانان با پیام‌های شخصی‌سازی‌شده",
          "چرخهٔ مدیریت نظرات با هشدار زودهنگام نارضایتی",
          "بستهٔ آموزشی کوتاه برای لابی، خانه‌داری و مدیریت",
        ],
        businessImpact: "پاسخ فوری چندزبانه بدون استخدام کنسیرژ شبانه، افزایش رزرو مستقیم و بازگشت مهمان، و کشف زودهنگام مهمان ناراضی قبل از نظر عمومی.",
      },
      {
        id: "training",
        number: "۰۳",
        title: "آکادمی دیجیتال هتل: از میز لابی تا انبار مواد مصرفی",
        englishTitle: "Hotel AI Academy & Operations",
        badge: "عملیات و آموزش",
        accentColor: "amber",
        tagline: "از پذیرش تا خانه‌داری؛ هر نقش، مسیر یادگیری و ابزار خودش را دارد",
        summary: "هوش مصنوعی جای هیچ‌کس در هتل را نمی‌گیرد؛ اما هتلی که کادرش بلد باشد با آن کار کند، سریع‌تر و باحوصله‌تر از بقیه جواب می‌دهد. ما برای هر نقش یک مسیر کوتاه و عملی داریم: لابی با ایجنت‌ها هماهنگ می‌شود، خانه‌داری برنامه را در سیستم می‌بیند و مدیر هتل با عدد تصمیم می‌گیرد.",
        agents: {
          title: "مربی‌های هوشمند کادر هتل",
          desc: "ایجنت‌هایی که یاد دادن را شبیه بازی می‌کنند:",
          items: [
            "مربی لابی (Front Desk Coach): شبیه‌سازی تماس و پیام مهمان برای تمرین بدون ریسک، با بازخورد فوری.",
            "مربی خانه‌داری (Housekeeping Coach): آموزش اولویت‌بندی اتاق‌ها و ثبت وضعیت در سیستم، سناریو به سناریو.",
            "مربی محتوا (Content Coach): کمک به ساخت عکس و ویدیو از اتاق‌ها و امکانات برای وب‌سایت و شبکه‌های اجتماعی.",
          ],
        },
        multiAgents: {
          title: "نظام یادگیری تیمی",
          desc: "دانش روی میز یک نفر نمی‌ماند، بین همه می‌چرخد:",
          items: [
            "کتابخانهٔ تیمی: بهترین پاسخ‌ها، سناریوهای موفق و راه‌حل‌های خرابی‌های تکراری در پایگاه دانش هتل ذخیره و برای همه قابل استفاده می‌شود.",
            "کارگاه‌های هفتگی کوتاه: سناریوی هفته (مثلاً مهمان عجول در ساعات اوج) و تمرین گروهی با امتیاز.",
          ],
        },
        processOptimization: {
          title: "یادگیری داخل کار، نه بیرون از کار",
          desc: "آموزشی که با شیفت رقابت نمی‌کند:",
          items: [
            "راهنمای در لحظه: ایجنت کنار همان ابزاری که کادر با آن کار می‌کند، قدم به قدم راهنمایی می‌دهد.",
            "چک‌لیست هوشمند: هر نقش کارهای روزانه‌اش را در سیستم تیک می‌زند؛ سرکشی دستی حذف می‌شود.",
            "گواهی پایان دوره: برای هر عضو تیمی که مسیر نقش خودش را کامل کند.",
          ],
        },
        training: {
          title: "دوره‌های اصلی آکادمی هتل",
          desc: "کوتاه، تمرکزمحور و بدون اصطلاحات سنگین:",
          items: [
            "مبانی هوش مصنوعی برای هتلداری (۶ ساعت): چیستی، کاربردهای واقعی، و مرزهای آن.",
            "پذیرش و مهمان‌داری هوشمند (۸ ساعت): کار با ایجنت رزرو، کنسیرژ و باشگاه مهمانان.",
            "عملیات و خانه‌داری با سیستم هوشمند (۶ ساعت): برنامهٔ نظافت، تعمیرات و انبار مواد مصرفی.",
            "کارگاه ویژهٔ مدیران (۴ ساعت): خواندن تابلوی مدیریتی، سنجش بازگشت سرمایه و برنامهٔ رشد.",
            "دوره‌های حضوری/آنلاین اختصاصی: بسته به اندازه و نوع هتل شما.",
          ],
        },
        dashboards: {
          title: "گزارش رشد تیم",
          desc: "ببینید یادگیری کجا به کار می‌رسد:",
          items: [
            "پیشرفت هر عضو تیم در مسیر نقش خودش.",
            "میان‌برهای واقعی: چه زمانی صرفه‌جویی‌شده در کار روزانه بعد از هر ماژول.",
            "نتیجهٔ نهایی: امتیاز نظرات مهمان و سرعت پاسخگویی قبل و بعد از آموزش.",
          ],
        },
        keyDeliverables: [
          "مسیر یادگیری جداگانه برای لابی، خانه‌داری، فنی و مدیریت",
          "کتابخانهٔ تیمی سناریوها و پاسخ‌های موفق",
          "گواهی پایان دوره برای هر عضو تیم",
          "کارگاه‌های هفتگی کوتاه با محتوای بومی هتلداری",
          "پشتیبانی و به‌روزرسانی محتوای آموزشی یک‌ساله",
        ],
        businessImpact: "کادر آماده در چند هفته، وابستگی کمتر به افراد خاص در لابی و خانه‌داری، و کیفیت یکسان خدمت در همهٔ شیفت‌ها.",
      },
    ],
    multiAgentOrchestration: {
      badge: "هماهنگی کامل، از استعلام اول تا اقامت بعدی",
      title: "یک مهمان وارد می‌شود؛",
      titleHighlight: "ایجنت‌ها پشت صحنه چه می‌کنند؟",
      description: "هر استعلام، رزرو و اقامت در هتل شما یک زنجیره است. ببینید وقتی همهٔ حلقه‌ها هوشمند باشند، سفر یک مهمان از پیام اول تا بازگشت بعدی چطور پیش می‌رود:",
      steps: [
        {
          step: "گام ۱",
          agentName: "ایجنت استعلام و پاسخ",
          role: "First Contact Agent",
          action: "استعلام مهمان در هر ساعت و به چند زبان جواب می‌گیرد؛ قیمت‌ها، اتاق‌های خالی و امکانات بی‌درنگ پاسخ داده می‌شود و درخواست رزرو ثبت می‌شود.",
        },
        {
          step: "گام ۲",
          agentName: "ایجنت رزرو و پذیرش",
          role: "Scheduling Agent",
          action: "اتاق مناسب با بهترین نرخ پیشنهاد می‌شود، پیش‌پرداخت و تاییدیه خودکار ارسال می‌شود و چک‌این دیجیتال قبل از سفر آماده می‌شود.",
        },
        {
          step: "گام ۳",
          agentName: "کنسیرژ هوشمند",
          role: "Virtual Concierge Agent",
          action: "قبل از سفر، ترانسفر فرودگاه، سرویس‌ها و خواسته‌های خاص (تخت جفت‌کف، طبقهٔ آرام، حساسیت غذایی) پرسیده و در پروندهٔ اقامت ثبت می‌شود.",
        },
        {
          step: "گام ۴",
          agentName: "ایجنت روز اقامت",
          role: "Stay Day Agent",
          action: "برنامهٔ خانه‌داری بر اساس چک‌اوت‌ها تنظیم می‌شود، درخواست‌های مهمان به تیم مربوطه می‌رسد و هر سفارش تا تحویل پیگیری می‌شود.",
        },
        {
          step: "گام ۵",
          agentName: "ایجنت خداحافظی و وفاداری",
          role: "Return & Loyalty Agent",
          action: "تسویهٔ خودکار چک‌اوت، درخواست نظر، ثبت امتیاز در پروندهٔ مهمان، و پیشنهاد اقامت بعدی در فصل مناسب.",
        },
      ],
    },
    comparison: {
      badge: "مقایسهٔ واقعی",
      title: "هتلداری سنتی با",
      titleHighlight: "هتلداری هوشمند دیجی نورون",
      subtitle: "همان هتل، همان مهمان‌ها؛ اما با تیمی که خسته نمی‌شود",
      headers: {
        feature: "موقعیت روزمره",
        traditional: "هتل سنتی",
        diginoron: "هتل هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        {
          metric: "استعلام ساعت ۲ بامداد از طرف دیگر دنیا",
          traditional: "تلفن بی‌جواب؛ مهمان سراغ هتل بعدی می‌رود",
          diginoron: "ایجنت به زبان خود مهمان جواب می‌دهد و رزرو را می‌بندد",
        },
        {
          metric: "رزرو از واسطه‌های آنلاین",
          traditional: "کمیسیون قابل توجه از هر شب اقامت خارج می‌شود",
          diginoron: "کانال رزرو مستقیم روی وب‌سایت و پیام‌رسان‌ها، بدون کمیسیون",
        },
        {
          metric: "صف لابی در ساعات اوج چک‌این",
          traditional: "انتظار طولانی و کارکنان درگیر فرم و کپی مدارک",
          diginoron: "چک‌این دیجیتال از قبل انجام شده؛ مهمان فقط کلید می‌گیرد",
        },
        {
          metric: "برنامهٔ خانه‌داری",
          traditional: "بر اساس حدس و دفترچه؛ بعضی اتاق‌ها دیر آماده می‌شوند",
          diginoron: "اولویت‌بندی خودکار بر اساس چک‌اوت و چک‌این همان روز",
        },
        {
          metric: "مهمان ناراضی",
          traditional: "اولین جای ابراز ناراحتی، سایت‌های نظردهی است",
          diginoron: "ایجنت نارضایتی را در گفتگو می‌گیرد و فوراً به مدیر می‌رساند",
        },
        {
          metric: "مهمانی که سال گذشته اقامت داشت",
          traditional: "کسی یادش نیست؛ از اول مثل غریبه برخورد می‌شود",
          diginoron: "پروندهٔ ترجیحات باز می‌شود و خوش‌آمد شخصی گفته می‌شود",
        },
        {
          metric: "دادهٔ مهمان‌های هتل",
          traditional: "در سیستم‌های ابری واسطه‌ها؛ با رفتن آن‌ها، داده هم می‌رود",
          diginoron: "روی سرور خودتان؛ مالکیت و کنترل کامل با هتل شما",
        },
      ],
    },
    techSecurity: {
      badge: "دادهٔ مهمان، اعتبار هتل",
      title: "امنیت و مالکیت",
      titleHighlight: "داده‌ها روی سرور خودتان",
      description: "پروندهٔ اقامت، مدارک هویتی و ترجیحات مهمان‌ها، دارایی هتل شماست. ما معماری را طوری می‌سازیم که این دارایی داخل مرزهای هتل بماند، دسترسی‌ها شفاف باشد و حتی بعد از پایان همکاری، هیچ وابستگی به ما نماند.",
      features: [
        {
          title: "میزبانی روی سرور خودتان (On-Premise)",
          desc: "کل سیستم، از رزرو تا پروندهٔ مهمان، روی سرور داخل هتل یا سرور ابری اختصاصی خودتان اجرا می‌شود؛ داده‌ای که می‌ماند، مال شماست.",
        },
        {
          title: "دسترسی بر اساس نقش",
          desc: "لابی، خانه‌داری، آشپزخانه و مدیریت هر کدام دید خودشان را دارند؛ مدارک و ترجیحات مهمان برای همه باز نیست.",
        },
        {
          title: "واگذاری کامل کد و دانش",
          desc: "در پایان پروژه، سورس‌کد، تنظیمات و پایگاه دانش به هتل شما منتقل می‌شود؛ بدون قفل اشتراک ماهانهٔ اجباری.",
        },
        {
          title: "حریم خصوصی مهمان",
          desc: "مدارک هویتی و اطلاعات اقامت با حداقل دسترسی نگهداری می‌شود و پاسخ‌های ایجنت هیچ دادهٔ خصوصی‌ای را افشا نمی‌کند.",
        },
        {
          title: "پشتیبان‌گیری و بازیابی",
          desc: "نسخهٔ پشتیبان منظم از رزروها و پرونده‌ها؛ اگر اتفاقی افتاد، هتل فردا صبح مثل دیروز سرپاست.",
        },
        {
          title: "شفافیت پاسخ‌های هوش مصنوعی",
          desc: "پاسخ‌های ایجنت‌ها قابل بازبینی است؛ پاسخ‌های حساس قبل از ارسال به تایید انسان می‌رسند.",
        },
      ],
    },
    faq: {
      badge: "سوال‌هایی که مدیران هتل می‌پرسند",
      title: "پاسخ کوتاه و روشن",
      items: [
        {
          q: "هتل من کوچک است یا بوتیک؛ اصلاً به این سیستم‌ها می‌خورد؟",
          a: "بله؛ هتل‌ها و اقامتگاه‌های کوچک و متوسط بیشترین سود را می‌برند، چون جای استخدام نیروی اضافه برای لابی و خانه‌داری را می‌بندند و رزرو مستقیم جایگزین بخشی از کمیسیون واسطه‌ها می‌شود. از پکیج پایه (رزرو + پاسخگویی) شروع کنید و مرحله‌به‌مرحله اضافه کنید.",
        },
        {
          q: "مهمان‌های ما به چند زبان حرف می‌زنند؛ سیستم همه را جواب می‌دهد؟",
          a: "ایجنت‌ها با تنظیم ما، فارسی، انگلیسی و عربی را پوشش می‌دهند و به سایر زبان‌ها هم قابل توسعه‌اند. سوال‌های خارج از حوزهٔ آموزش به انسان ارجاع می‌شود.",
        },
        {
          q: "با سیستم‌های فعلی هتل (PMS یا نرم‌افزار حسابداری) وصل می‌شود؟",
          a: "بله؛ طراحی به‌گونه‌ای است که با PMS و حسابداری موجود شما هماهنگ شود یا اگر سیستم ندارید، ماژول‌های داخلی خودمان را ارائه کنیم. در جلسهٔ دمو وضعیت فعلی هتل شما را بررسی می‌کنیم.",
        },
        {
          q: "مهمان باید اپ خاصی نصب کند؟",
          a: "نه. ایجنت‌ها همان‌جا که مهمان هستید پاسخ می‌دهند: وب‌سایت هتل، واتساپ، تلگرام یا پیام داخل سایت. چک‌این دیجیتال هم از طریق لینک شخصی انجام می‌شود.",
        },
        {
          q: "دادهٔ مهمان‌ها کجا ذخیره می‌شود؟",
          a: "روی سرور خودتان؛ یا سرور داخل هتل، یا سرور ابری اختصاصی به نام هتل. مدارک هویتی با حداقل دسترسی نگهداری می‌شود و در پایان، مالکیت کامل با شماست.",
        },
        {
          q: "راه‌اندازی چقدر طول می‌کشد و کادر ما باید چه کند؟",
          a: "پکیج پایه (رزرو مستقیم، پاسخگویی چندزبانه، برنامهٔ خانه‌داری) معمولاً در دو تا چهار هفته فعال می‌شود. از کادر فقط چند ساعت برای آموزش و تعریف اتاق‌ها و سرویس‌ها وقت می‌گیریم؛ بقیهٔ کار با ما است.",
        },
        {
          q: "چطور شروع کنیم و قیمت را از کجا بگیریم؟",
          a: "فرم انتهای همین صفحه را پر کنید یا با خط ویژهٔ صنعت هتلداری (۰۲۱۸۸۲۵۲۴۹۷) تماس بگیرید. جلسهٔ دمو و برآورد اولیه برای هتل شما رایگان است و بعد از دیدن وضعیت واقعی، پیشنهاد دقیق می‌دهیم.",
        },
      ],
    },
  },
  en: {
    metaTitle: "AI for Hotels, Guesthouses & Hospitality | DigiNoron",
    metaDesc: "Make your hotel intelligent with DigiNoron: commission-free direct booking, multilingual virtual concierge, housekeeping coordination, revenue management and digital training for hotel staff. Secure On-Premise deployment with full source-code handover.",
    hero: {
      badge: "DigiNoron Hospitality AI Division",
      titleStart: "Your hotel, powered by",
      titleHighlight: "a round-the-clock digital host",
      titleEnd: "that never misses a request",
      description: "A guest in another timezone asks about a room at 2 AM; someone has to answer. DigiNoron builds AI for hotels, boutique stays and guesthouses: commission-free direct booking, a multilingual virtual concierge, housekeeping schedules that sync with arrivals and departures, and review follow-up until guests choose you again. Everything on your own servers, with full data ownership.",
      ctaConsultation: "Book a Free Demo for My Hotel",
      ctaDirectLine: "Hospitality Hotline",
      phone: "+61 451 410 352",
      stats: [
        { value: "24/7", label: "Always-On Front Desk", desc: "The digital front desk never changes shift; guest requests get answered at any hour" },
        { value: "60 sec", label: "Queue-Free Check-In", desc: "Identity, floor selection and digital key are settled before the guest arrives" },
        { value: "+20%", label: "More Direct Bookings", desc: "Your website and booking bot pull guests out from under intermediaries and drop the commission" },
        { value: "100%", label: "Guest Data Ownership", desc: "Stay records and preferences stay on your own servers; no third-party platform owns them" },
      ],
    },
    pillarsSection: {
      badge: "Three Pillars of DigiNoron for Hotels & Guesthouses",
      title: "AI Built for the",
      titleHighlight: "24-Hour Cycle of Hospitality",
      subtitle: "The guest experience starts with one click on your website and doesn't end at checkout. We make that whole chain intelligent: direct booking, queue-free check-in, a multilingual concierge, coordinated housekeeping, and management that decides by the numbers.",
      tabLabels: {
        all: "View All Hotel Solutions",
        automation: "1. Direct Booking & Smart Front Desk",
        agents: "2. AI Concierge & Guest Win-Back",
        training: "3. Housekeeping, Maintenance & Staff Academy",
      },
      axesLabels: {
        agents: "Purpose-Built Hotel Agents",
        multiAgents: "Multi-Agent Swarms",
        processOptimization: "Hotel Business Process Automation (BPA)",
        training: "Hotel AI Training & Coaching",
        dashboards: "Owner Dashboards",
        deliverables: "What You Receive",
        impact: "Impact on Your Business",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Direct Booking, Front Desk & Occupancy Management Without Middleman Commissions",
        englishTitle: "Hotel Front Desk & Booking Automation",
        badge: "Smart Front Desk",
        accentColor: "cyan",
        tagline: "From a 2 AM inquiry to a digital key — automated and remembered",
        summary: "A hotel has customers at every hour of the day; some hours just don't hear the phone. We turn the booking and check-in cycle into an intelligent system that never sleeps: rate and availability inquiries get instant answers, bookings are logged with automatic prepayment and confirmation, and the arrival plan is ready before the guest walks in.",
        agents: {
          title: "Digital Booking & Reception Agents",
          desc: "Assistants that sit behind the phone, website and messaging apps without tiring:",
          items: [
            "Booking Agent: shows available rooms with seasonal rates, logs bookings with prepayment, and suggests alternative rooms or nearby dates when full.",
            "Rate & Occupancy Agent: compares seasonal rates, proposes targeted discounts for low-travel days, and alerts when a room sits empty while the competitor fills up.",
            "Check-in Agent: sends arrival forms before travel, verifies identity digitally, takes floor and amenity preferences, and settles the bill automatically at checkout.",
          ],
        },
        multiAgents: {
          title: "Coordination Across Lobby, Rooms & Support",
          desc: "An agent team that keeps the whole hotel in sync:",
          items: [
            "Night-Ready Swarm: booking agent + housekeeping agent + maintenance agent so no guest meets a half-prepared room and repairs finish before arrival.",
            "Cancellation & Delay Swarm: when a flight is late or a booking is cancelled, agents release the room, offer it to the waitlist, and calculate penalties per hotel policy.",
          ],
        },
        processOptimization: {
          title: "Simplifying the Back-of-House Work",
          desc: "So staff spend their energy on guests, not paperwork:",
          items: [
            "Digital guest file: floor and pillow preferences, dietary restrictions, stay history and past reviews — one glance every return visit.",
            "Smart housekeeping schedule: rooms prioritized by today's check-outs and check-ins, not guesswork.",
            "Request & defect logging: every request (extra towels, AC issue, twin beds) reaches the right team instantly and is followed until resolved.",
          ],
        },
        training: {
          title: "Team Training for the Smart System",
          desc: "Lobby, housekeeping and management should trust the system, not fear it:",
          items: [
            "Short workshop for the front desk: working with the booking agent, waitlist management, and referring special cases to humans.",
            "Housekeeping & maintenance guide: viewing the cleaning plan, logging defects, and confirming a room is ready.",
            "Simple security protocols: who can see which guest data, by role.",
          ],
        },
        dashboards: {
          title: "The Hotel Manager's Command Board",
          desc: "See your hotel's live pulse like an airport departures board:",
          items: [
            "Tonight: occupied rooms, empty rooms, average rate, tomorrow's arrivals.",
            "Direct bookings vs. intermediaries; how much commission was saved this week.",
            "Open guest requests and pending repairs — before a guest complains in the lobby.",
          ],
        },
        keyDeliverables: [
          "Direct booking engine on your website and messaging apps (commission-free)",
          "Digital check-in with a guest preference file",
          "Smart housekeeping schedule and maintenance module",
          "Rate, occupancy and prepayment module",
          "Live management dashboard for the hotel manager",
        ],
        businessImpact: "Round-the-clock booking without extra lobby hires, rooms that fill before the competitor's do, commissions removed from part of your bookings, and no more end-of-night notebooks.",
      },
      {
        id: "agents",
        number: "02",
        title: "A Multilingual Virtual Concierge — and Guests Who Come Back Next Year",
        englishTitle: "AI Concierge & Guest Loyalty",
        badge: "Concierge & Retention",
        accentColor: "blue",
        tagline: "Guests get answers before they travel, and remember your hotel after they leave",
        summary: "A good concierge is part local guide, part patient friend. Our agents play that role digitally: before the trip they answer about airport transfers and nearby restaurants, during the stay they resolve room requests, and after departure they collect feedback and propose the next stay. In Persian, English and Arabic — without tiring.",
        agents: {
          title: "Concierge & Recommendation Agents",
          desc: "Each agent masters one specialty and delivers it brilliantly:",
          items: [
            "Virtual Concierge: multilingual answers about directions, restaurants, attractions and hotel services, with in-chat booking of transfers, tours and spa services.",
            "Room Service Agent: logs food and service orders, coordinates with the kitchen, and tells the guest the exact delivery time.",
            "Upsell Agent: offers a better-view room, early check-in or an arrival package at the right moment and a fair price.",
          ],
        },
        multiAgents: {
          title: "Guest Win-Back & Review Swarms",
          desc: "Agents that turn this year's guest into a regular:",
          items: [
            "Guest Win-Back Swarm: segmentation agent + offer agent + messaging agent so guests whose travel season has arrived get a personalized offer.",
            "Review Swarm: post-stay feedback requests, spotting unhappy guests before they post publicly, and routing them to the manager for a fast fix.",
            "Occasions Swarm: birthdays, anniversaries and seasonal events; the right offer goes out at the right moment.",
          ],
        },
        processOptimization: {
          title: "Weaving AI into the Hotel's Daily Flow",
          desc: "Agents must work where guests and staff already live:",
          items: [
            "Messaging-native: WhatsApp, Telegram and website chat — guests install nothing new.",
            "Guest file at check-in: the desk sees preferences and past stays and greets the guest personally.",
            "Sync with billing: every logged service flows straight into the stay invoice and final settlement.",
          ],
        },
        training: {
          title: "Team Mastery of Digital Colleagues",
          desc: "Short, practical programs matched to hotel work:",
          items: [
            "Smart front-desk workshop: handling bookings and guest conversations alongside agents.",
            "Concierge workshop: tuning the local knowledge base (restaurants, attractions, events) for sharper answers.",
            "Professionalism module: the limits of AI answers, mandatory human referral for special cases, and guest confidentiality.",
          ],
        },
        dashboards: {
          title: "Intelligence & Loyalty Monitoring",
          desc: "See what the AI actually delivers:",
          items: [
            "Guest return rate before and after the smart loyalty launch.",
            "Review-score trends with early dissatisfaction alerts.",
            "Language mix in conversations, so staff training matches your real guests.",
          ],
        },
        keyDeliverables: [
          "Multilingual virtual concierge package (Persian, English, Arabic, extensible)",
          "Room service agent connected to kitchen and support",
          "Smart guest club engine with personalized messaging",
          "Review management cycle with early dissatisfaction alerts",
          "Short training package for lobby, housekeeping and management",
        ],
        businessImpact: "Instant multilingual answers without hiring a night concierge, more direct bookings and returning guests, and early detection of unhappy guests before a public review.",
      },
      {
        id: "training",
        number: "03",
        title: "The Hotel Digital Academy: From the Front Desk to the Supply Room",
        englishTitle: "Hotel AI Academy & Operations",
        badge: "Operations & Training",
        accentColor: "amber",
        tagline: "From lobby to housekeeping: every role gets its own learning path and tools",
        summary: "AI will not take anyone's job in your hotel, but a hotel whose staff master it answers faster and more thoughtfully than the rest. We have a short, hands-on path for every role: the lobby syncs with agents, housekeeping sees the plan in the system, and the manager decides by the numbers.",
        agents: {
          title: "Smart Hotel Trainers",
          desc: "Agents that make learning feel like play:",
          items: [
            "Front Desk Coach: simulates guest calls and messages for risk-free practice with instant feedback.",
            "Housekeeping Coach: teaches room prioritization and system logging, scenario by scenario.",
            "Content Coach: helps produce photos and videos of rooms and amenities for the website and social media.",
          ],
        },
        multiAgents: {
          title: "Team-Based Learning System",
          desc: "Knowledge shouldn't sit on one person's desk — it should circulate:",
          items: [
            "Team library: the best answers, successful scenarios and recurring-issue fixes are stored in the hotel's knowledge base, usable by everyone.",
            "Short weekly workshops: a scenario of the week (e.g., a rushed guest at peak hours) with group practice and scoring.",
          ],
        },
        processOptimization: {
          title: "Learning Inside the Work, Not Outside It",
          desc: "Training that doesn't compete with shifts:",
          items: [
            "In-the-moment guidance: the agent coaches step by step next to the tool staff are already using.",
            "Smart checklists: each role ticks off daily tasks in the system — manual supervision disappears.",
            "Completion certificates: for every team member who finishes their role path.",
          ],
        },
        training: {
          title: "Core Academy Courses for Hotels",
          desc: "Short, focused, and jargon-free:",
          items: [
            "AI Basics for Hospitality (6 hours): what it is, real applications, and its limits.",
            "Smart Front Desk & Guest Care (8 hours): working with the booking, concierge and loyalty agents.",
            "Operations & Housekeeping with the Smart System (6 hours): cleaning plans, maintenance and consumables.",
            "Manager Workshop (4 hours): reading the command board, measuring ROI, and planning growth.",
            "Custom in-person/online workshops: tailored to your hotel's size and type.",
          ],
        },
        dashboards: {
          title: "Team Growth Reporting",
          desc: "See where learning turns into results:",
          items: [
            "Each member's progress along their role path.",
            "Real shortcuts: hours saved in daily work after each module.",
            "The end result: guest review scores and response speed before vs. after training.",
          ],
        },
        keyDeliverables: [
          "Separate learning paths for lobby, housekeeping, maintenance and management",
          "Team library of successful scenarios and answers",
          "Completion certificate for every team member",
          "Short weekly workshops with native hospitality content",
          "One-year support and training content updates",
        ],
        businessImpact: "A ready team within weeks, less dependence on specific people at the desk and in housekeeping, and consistent service quality across every shift.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Full Coordination, From First Inquiry to the Next Stay",
      title: "A Guest Walks In —",
      titleHighlight: "What Do the Agents Do Behind the Scenes?",
      description: "Every inquiry, booking and stay in your hotel is a chain. See how a guest's journey runs when every link is intelligent, from the first message to the next visit:",
      steps: [
        {
          step: "Step 1",
          agentName: "Inquiry & Answer Agent",
          role: "First Contact Agent",
          action: "The guest's inquiry is answered at any hour and in several languages; rates, availability and amenities get instant replies and booking requests are logged.",
        },
        {
          step: "Step 2",
          agentName: "Booking & Check-in Agent",
          role: "Scheduling Agent",
          action: "The right room at the best rate is proposed, prepayment and confirmation go out automatically, and digital check-in is ready before travel.",
        },
        {
          step: "Step 3",
          agentName: "Virtual Concierge",
          role: "Virtual Concierge Agent",
          action: "Before the trip, it asks about airport transfer, services and special requests (twin beds, a quiet floor, dietary needs) and logs them in the stay file.",
        },
        {
          step: "Step 4",
          agentName: "Stay Day Agent",
          role: "Stay Day Agent",
          action: "Housekeeping is scheduled around check-outs, guest requests reach the right team, and every order is followed until delivered.",
        },
        {
          step: "Step 5",
          agentName: "Farewell & Loyalty Agent",
          role: "Return & Loyalty Agent",
          action: "Automatic checkout settlement, feedback collection, score logging in the guest file, and a next-stay offer in the right season.",
        },
      ],
    },
    comparison: {
      badge: "A Real Comparison",
      title: "Traditional Hospitality vs.",
      titleHighlight: "DigiNoron's Smart Hospitality",
      subtitle: "Same hotel, same guests — with a team that never gets tired",
      headers: {
        feature: "Everyday Situation",
        traditional: "Traditional Hotel",
        diginoron: "Smart Hotel with DigiNoron Agents",
      },
      rows: [
        {
          metric: "A 2 AM inquiry from the other side of the world",
          traditional: "Unanswered phone; the guest moves on to the next hotel",
          diginoron: "The agent answers in the guest's own language and closes the booking",
        },
        {
          metric: "Bookings via online intermediaries",
          traditional: "A hefty commission leaves with every night of stay",
          diginoron: "A direct booking channel on your website and messaging apps, commission-free",
        },
        {
          metric: "Lobby lines at peak check-in hours",
          traditional: "Long waits while staff wrestle with forms and photocopies",
          diginoron: "Digital check-in is already done; the guest just takes the key",
        },
        {
          metric: "The housekeeping schedule",
          traditional: "Based on guesswork and notebooks; some rooms are ready late",
          diginoron: "Prioritized automatically by today's check-outs and check-ins",
        },
        {
          metric: "An unhappy guest",
          traditional: "The first place they vent is a public review site",
          diginoron: "The agent catches the dissatisfaction in conversation and alerts the manager instantly",
        },
        {
          metric: "A guest who stayed last year",
          traditional: "Nobody remembers; they're treated like a stranger again",
          diginoron: "The preference file opens and the greeting is personal",
        },
        {
          metric: "Your hotel's guest data",
          traditional: "On intermediaries' cloud systems; when they leave, the data leaves too",
          diginoron: "On your own servers; full ownership and control stay with you",
        },
      ],
    },
    techSecurity: {
      badge: "Guest Data Is the Hotel's Reputation",
      title: "Security & Ownership of",
      titleHighlight: "Data on Your Own Servers",
      description: "Stay records, identity documents and guest preferences are your hotel's assets. We design the architecture so those assets stay inside your perimeter, access stays transparent, and even after our engagement ends, you owe nothing to any platform.",
      features: [
        {
          title: "On-Premise Hosting on Your Own Server",
          desc: "The entire system, from booking to guest files, runs on a server inside the hotel or your own dedicated cloud instance; the data that stays is yours.",
        },
        {
          title: "Role-Based Access",
          desc: "Lobby, housekeeping, kitchen and management each get their own view; documents and preferences are not open to everyone.",
        },
        {
          title: "Full Code & Knowledge Handover",
          desc: "At project end, source code, configurations and the knowledge base transfer to your hotel — no forced monthly subscription lock-in.",
        },
        {
          title: "Guest Privacy",
          desc: "Identity documents and stay data are kept with minimum-access rules, and agent answers never leak private data.",
        },
        {
          title: "Backup & Recovery",
          desc: "Regular backups of bookings and guest files; if anything happens, your hotel opens tomorrow morning like nothing happened.",
        },
        {
          title: "Transparent AI Responses",
          desc: "Agent replies are reviewable; sensitive responses pass through human approval before sending.",
        },
      ],
    },
    faq: {
      badge: "Questions Hotel Managers Ask",
      title: "Short, Clear Answers",
      items: [
        {
          q: "My hotel is small or boutique. Do these systems even fit me?",
          a: "Yes — small and mid-size hotels and guesthouses often benefit most: these tools close the gap of hiring extra lobby and housekeeping staff, and direct booking replaces part of intermediary commissions. Start with the base package (booking + answering) and add more step by step.",
        },
        {
          q: "Our guests speak several languages. Does the system answer all of them?",
          a: "Configured agents cover Persian, English and Arabic, and can be extended to other languages. Questions outside the trained domain are referred to a human.",
        },
        {
          q: "Will it connect to our existing PMS or accounting software?",
          a: "Yes — the design syncs with your existing PMS and accounting, or if you have none, we offer our own internal modules. We review your hotel's current setup in the demo session.",
        },
        {
          q: "Do guests need to install an app?",
          a: "No. Agents answer exactly where your guests already are: the hotel website, WhatsApp, Telegram or on-site chat. Digital check-in also happens via a personal link.",
        },
        {
          q: "Where is our guest data stored?",
          a: "On your own servers — either a machine inside the hotel or a dedicated cloud instance named after your hotel. Identity documents are kept with minimum-access rules, and ownership is fully yours at the end.",
        },
        {
          q: "How long does setup take, and what does our team need to do?",
          a: "The base package (direct booking, multilingual answering, housekeeping scheduling) usually goes live in two to four weeks. We need just a few hours of your team's time for training and defining rooms and services; the rest is on us.",
        },
        {
          q: "How do we start, and where do we get pricing?",
          a: "Fill in the form at the end of this page or call the Hospitality Hotline. The demo session and initial estimate for your hotel are free; we give a precise proposal after seeing your real situation.",
        },
      ],
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي للفنادق وصناعة الضيافة | ديجي نورون",
    metaDesc: "اجعل فندقك ذكياً مع ديجي نورون: حجز مباشر بلا وسطاء، كونسيرج افتراضي متعدد اللغات، تنسيق التدبير الفندقي، إدارة الإيرادات، وتدريب رقمي لكادر الفندق. نشر محلي آمن مع نقل كامل للشيفرة.",
    hero: {
      badge: "قطاع ديجي نورون للتحول الذكي في صناعة الضيافة",
      titleStart: "فندقك،",
      titleHighlight: "مضيف رقمي على مدار الساعة",
      titleEnd: "لا يفوّت أي طلب",
      description: "ضيف في منطقة زمنية أخرى يسأل عن غرفة في الثانية فجراً؛ لا بد من أحد يجيب. تبني ديجي نورون للفنادق والفنادق البوتيك ونُزل الضيافة ذكاءً اصطناعياً: حجز مباشر بلا عمولات الوسطاء، كونسيرج افتراضي يجيب بعدة لغات، جدول تدبير يتزامن مع الوصول والمغادرة، ومتابعة التقييمات حتى يعيد الضيف اختيارك. كل شيء على خوادمك الخاصة بملكية كاملة لبيانات الضيوف.",
      ctaConsultation: "اطلب عرضاً مجانياً لفندقي",
      ctaDirectLine: "الخط المباشر لصناعة الضيافة",
      phone: "٠٢١٨٨٢٥٢٤٩٧",
      stats: [
        { value: "٢٤/٧", label: "استقبال بلا توقف", desc: "مكتب الاستقبال الرقمي لا يتبدل وردية؛ يُجاب طلب الضيف في أي ساعة" },
        { value: "٦٠ ثانية", label: "تسجيل وصول بلا طوابير", desc: "التحقق من الهوية واختيار الطابق والمفتاح الرقمي يُنجز قبل وصول الضيف" },
        { value: "+٢٠٪", label: "حجز مباشر أكثر", desc: "موقعك وروبوت الحجز يُخرجان الضيف من ظل الوسطاء ويحذفان العمولة" },
        { value: "١٠٠٪", label: "ملكية بيانات الضيوف", desc: "ملفات الإقامة والتفضيلات تبقى على خوادم فندقك؛ لا منصة خارجية تملكها" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز من ديجي نورون للفنادق ونُزل الضيافة",
      title: "ذكاء اصطناعي مصمم للإيقاع الليلي النهاري",
      titleHighlight: "لصناعة الضيافة الحقيقية",
      subtitle: "تجربة الإقامة تبدأ بنقرة على موقعك ولا تنتهي عند المغادرة. نجعل السلسلة كلها ذكية: حجز مباشر، تسجيل وصول بلا طابور، كونسيرج متعدد اللغات، تدبير منسق، وإدارة تقرر بالأرقام.",
      tabLabels: {
        all: "عرض جميع حلول الفنادق",
        automation: "١. الحجز المباشر ومكتب الاستقبال الذكي",
        agents: "٢. الكونسيرج الذكي واستعادة الضيوف",
        training: "٣. التدبير الفندقي والصيانة وأكاديمية الكادر",
      },
      axesLabels: {
        agents: "وكلاء فندقيون متخصصون (Hotel Agents)",
        multiAgents: "أسراب وكلاء متعددة (Multi-Agent Swarms)",
        processOptimization: "أتمتة عمليات الفندق (Hotel BPA)",
        training: "تدريب ومرافقة الكادر (Hotel AI Training)",
        dashboards: "لوحة قيادة مدير الفندق (Owner Dashboards)",
        deliverables: "ما تستلمه",
        impact: "أثره على عملك",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "٠١",
        title: "الحجز المباشر ومكتب الاستقبال وإدارة الإشغال دون عمولات الوسطاء",
        englishTitle: "Hotel Front Desk & Booking Automation",
        badge: "استقبال ذكي",
        accentColor: "cyan",
        tagline: "من استفسار الثانية فجراً إلى المفتاح الرقمي؛ كل شيء آلي ومحفوظ",
        summary: "الفندق لديه عملاء في كل ساعة؛ بعض الساعات فقط لا تسمع الهاتف. نحول دورة الحجز والاستقبال إلى نظام ذكي لا ينام: استفسارات الأسعار والغرف المتاحة تُجاب فوراً، تُسجل الحجوزات مع دفعة مسبقة وتأكيد آلي، وتصبح خطة استقبال الضيف جاهزة قبل وصوله.",
        agents: {
          title: "وكلاء الحجز والاستقبال الرقمي",
          desc: "مساعدون يجلسون خلف الهاتف والموقع وتطبيقات المراسلة دون تعب:",
          items: [
            "وكيل الحجز المباشر (Booking Agent): يعرض الغرف المتاحة بأسعار كل موسم، يسجل الحجز مع الدفعة المسبقة، ويقترح غرفة بديلة أو تاريخاً قريباً عند الامتلاء.",
            "وكيل الأسعار والإشغال (Rate & Occupancy Agent): يقارن أسعار المواسم، يقترح خصومات موجهة لأيام قلة السفر، وينبه عندما تبقى غرفة فارغة والمنافس يمتلئ.",
            "وكيل تسجيل الوصول (Check-in Agent): يرسل نموذج الوصول قبل السفر، يتحقق من الهوية رقمياً، يسجل تفضيلات الطابق والمرافق، ويُسوي الحساب آلياً عند المغادرة.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين اللوبي والغرف والدعم",
          desc: "فريق من الوكلاء يحفظ الفندق كله متزامناً:",
          items: [
            "فريق الليل الجاهز: وكيل الحجز + وكيل التدبير + وكيل الصيانة كي لا يقابل ضيف غرفة نصف جاهزة وتنتهي الإصلاحات قبل الوصول.",
            "فريق الإلغاء والتأخير: إذا تأخرت رحلة الضيف أو ألغى حجزه، يحرر الوكلاء الغرفة، ويعرضونها على قائمة الانتظار، ويحسبون الغرامات وفق سياسة الفندق.",
          ],
        },
        processOptimization: {
          title: "تبسيط أعمال ما خلف الكواليس",
          desc: "كي تُصرف طاقة الكادر على الضيوف لا على الدفاتر:",
          items: [
            "الملف الرقمي للضيف: تفضيلات الطابق والوسادة، الحساسيات الغذائية، سجل الإقامات والتقييمات السابقة في نظرة واحدة.",
            "جدول تدبير ذكي: أولويات الغرف بحسب المغادرة والوصول في اليوم نفسه، لا بالتخمين.",
            "تسجيل الطلبات والأعطال: كل طلب (مناشف إضافية، خلل تكييف، أسرّة مزدوجة) يصل فوراً للفريق المعني ويُتابع حتى الحل.",
          ],
        },
        training: {
          title: "تدريب الكادر على النظام الذكي",
          desc: "على اللوبي والتدبير والإدارة أن تثق بالنظام لا أن تخاف منه:",
          items: [
            "ورشة قصيرة لمكتب الاستقبال: العمل مع وكيل الحجز وإدارة قائمة الانتظار وإحالة الحالات الخاصة للإنسان.",
            "دليل التدبير والصيانة: رؤية خطة التنظيف، تسجيل الأعطال، وتأكيد جاهزية الغرفة في النظام.",
            "بروتوكولات أمنية مبسطة: من يرى أي بيانات للضيوف، بحسب الدور.",
          ],
        },
        dashboards: {
          title: "لوحة قيادة مدير الفندق",
          desc: "شاهد نبض فندقك الحي كلوحة مغادرات المطار:",
          items: [
            "الليلة: كم غرفة مشغولة، كم غرفة فارغة، متوسط السعر، ضيوف الغد.",
            "الحجوزات المباشرة مقابل الوسطاء؛ كم عمولة أُوفّرت هذا الأسبوع.",
            "طلبات الضيوف المفتوحة والأعطال المنتظرة — قبل أن يشكو الضيف في اللوبي.",
          ],
        },
        keyDeliverables: [
          "محرك حجز مباشر على الموقع وتطبيقات المراسلة (بلا عمولة)",
          "تسجيل وصول رقمي مع ملف تفضيلات الضيف",
          "جدول تدبير ذكي ووحدة صيانة",
          "وحدة إدارة الأسعار والإشغال والدفعات المسبقة",
          "لوحة معلومات حية لمدير الفندق",
        ],
        businessImpact: "حجز على مدار الساعة دون توظيف إضافي في اللوبي، غرف تمتلئ قبل فندق المنافس، حذف العمولة من جزء من الحجوزات، ونهاية الدفاتر في آخر الليل.",
      },
      {
        id: "agents",
        number: "٠٢",
        title: "كونسيرج افتراضي متعدد اللغات وضيف يعود في العام القادم",
        englishTitle: "AI Concierge & Guest Loyalty",
        badge: "كونسيرج واستعادة الضيوف",
        accentColor: "blue",
        tagline: "الضيف يجيب قبل سفره، ويتذكر فندقك بعد مغادرته",
        summary: "الكونسيرج الجيد نصف مرشد محلي ونصف صديق صبور. وكلاؤنا يلعبون الدور نفسه رقمياً: قبل الرحلة يجيبون عن التransfer والمطاعم القريبة، أثناء الإقامة يحلون طلبات الغرفة، وبعد المغادرة يأخذون الرأي ويقترحون الإقامة القادمة. بالفارسية والإنجليزية والعربية؛ دون تعب.",
        agents: {
          title: "وكلاء الكونسيرج والاقتراح",
          desc: "لكل وكيل تخصص واحد يتقنه وينفذه بإتقان:",
          items: [
            "الكونسيرج الافتراضي (Virtual Concierge): إجابات متعددة اللغات عن الاتجاهات والمطاعم والمعالم وخدمات الفندق، مع حجز مباشر للخدمات (جولات، نقل، سبا) داخل المحادثة.",
            "وكيل خدمة الغرف (Room Service Agent): يسجل طلبات الطعام والخدمات، ينسق مع المطبخ، ويخبر الضيف بوقت التسليم الدقيق.",
            "وكيل البيع الإضافي (Upsell Agent): يقترح غرفة بإطلالة أفضل أو وصولاً مبكراً أو باقة استقبال في اللحظة المناسبة وبسعر عادل.",
          ],
        },
        multiAgents: {
          title: "أسراب استعادة الضيوف وإدارة التقييمات",
          desc: "وكلاء يحولون ضيف هذا العام إلى ضيف دائم:",
          items: [
            "فريق استعادة الضيوف: وكيل تجزئة + وكيل عروض + وكيل رسائل كي يتلقى من حان موسم سفره عرضاً مخصصاً.",
            "فريق التقييمات: طلب رأي بعد الإقامة، اكتشاف الضيف غير الراضي قبل نشر تقييم عام، وتوجيهه لمدير الفندق لحل سريع.",
            "فريق المناسبات: أعياد الميلاد وذكرى الزواج والمناسبات الموسمية؛ يُرسل العرض المناسب في اللحظة المناسبة.",
          ],
        },
        processOptimization: {
          title: "دمج الذكاء الاصطناعي في سير العمل اليومي",
          desc: "يجب أن يعمل الوكلاء حيث يعيش الضيوف والكادر فعلاً:",
          items: [
            "أصلي في تطبيقات المراسلة: واتساب وتيليغرام والمحادثة داخل الموقع؛ الضيف لا يثبت تطبيقاً جديداً.",
            "ملف الضيف لحظة الاستقبال: يرى المكتب التفضيلات والإقامات السابقة ويحرّي الضيف تحية شخصية.",
            "تزامن مع الحسابات: كل خدمة مسجلة تنتقل فوراً إلى فاتورة الإقامة والتسوية النهائية.",
          ],
        },
        training: {
          title: "إتقان الكادر للزملاء الرقميين",
          desc: "برامج قصيرة وعملية تناسب عمل الفندق:",
          items: [
            "ورشة الاستقبال الذكي: إدارة الحجوزات والحوار مع الضيف بجانب الوكلاء.",
            "ورشة الكونسيرج: ضبط قاعدة المعرفة المحلية (المطاعم، المعالم، الفعاليات) لإجابات أدق.",
            "وحدة الاحترافية: حدود الإجابة الآلية، إلزامية الإحالة للإنسان في الحالات الخاصة، وسرية الضيف.",
          ],
        },
        dashboards: {
          title: "مراقبة الذكاء وولاء الضيوف",
          desc: "اعرف ما يحققه الذكاء الاصطناعي فعلاً:",
          items: [
            "معدل عودة الضيوف قبل تشغيل الولاء الذكي وبعده.",
            "اتجاه تقييمات النزال مع تنبيه مبكر لعدم الرضا.",
            "توزيع اللغات في المحادثات، لتدريب الكادر بما يناسب ضيوفك الحقيقيين.",
          ],
        },
        keyDeliverables: [
          "حزمة كونسيرج افتراضي متعدد اللغات (الفارسية والإنجليزية والعربية، وقابل للتوسع)",
          "وكيل خدمة الغرف متصل بالمطبخ والدعم",
          "محرك نادي الضيوف الذكي برسائل مخصصة",
          "دورة إدارة تقييمات مع تنبيه مبكر لعدم الرضا",
          "حزمة تدريبية قصيرة للوبي والتدبير والإدارة",
        ],
        businessImpact: "إجابات فورية متعددة اللغات دون توظيف كونسيرج ليلي، حجز مباشر أكثر وعودة أعلى للضيوف، واكتشاف مبكر للضيف غير الراضي قبل تقييم عام.",
      },
      {
        id: "training",
        number: "٠٣",
        title: "أكاديمية الفندق الرقمية: من اللوبي إلى مخزن المستلزمات",
        englishTitle: "Hotel AI Academy & Operations",
        badge: "عمليات وتدريب",
        accentColor: "amber",
        tagline: "من الاستقبال إلى التدبير؛ لكل دور مسار تعلم وأدواته الخاصة",
        summary: "لن يأخذ الذكاء الاصطناعي وظيفة أحد في فندقك، لكن الفندق الذي يتقن كادره استخدامه يجيب أسرع وأكثر عناية من غيره. لدينا لكل دور مسار قصير وعملي: اللوبي يتزامن مع الوكلاء، التدبير يرى الخطة في النظام، والمدير يقرر بالأرقام.",
        agents: {
          title: "مدراء أذكياء لكادر الفندق",
          desc: "وكلاء يحولون التعلم إلى شيء ممتع:",
          items: [
            "مدرب الاستقبال (Front Desk Coach): محاكاة مكالمات ورسائل الضيوف للتمرين بلا مخاطرة مع تغذية راجعة فورية.",
            "مدرب التدبير (Housekeeping Coach): تعليم أولويات الغرف والتسجيل في النظام، سيناريو تلو الآخر.",
            "مدرب المحتوى (Content Coach): يساعد في إنتاج صور وفيديو للغرف والمرافق للموقع ووسائل التواصل.",
          ],
        },
        multiAgents: {
          title: "نظام تعلم جماعي",
          desc: "المعرفة لا تبقى على مكتب شخص واحد، بل تنتقل بين الجميع:",
          items: [
            "مكتبة الفريق: أفضل الإجابات والسيناريوهات الناجحة وحلول الأعطال المتكررة تُحفظ في قاعدة معرفة الفندق ويستخدمها الجميع.",
            "ورش أسبوعية قصيرة: سيناريو الأسبوع (مثل ضيف مستعجل في ساعات الذروة) وتمرين جماعي بنقاط.",
          ],
        },
        processOptimization: {
          title: "التعلم داخل العمل لا خارجه",
          desc: "تدريب لا يتنافس مع الورديات:",
          items: [
            "إرشاد في اللحظة: الوكيل يوجّه خطوة بخطوة بجانب الأداة نفسها التي يستخدمها الكادر.",
            "قوائم تحقق ذكية: كل دور يؤكد مهامه اليومية في النظام؛ فتختفي المتابعة اليدوية.",
            "شهادة إتمام: لكل عضو يكمل مسار دوره.",
          ],
        },
        training: {
          title: "الدورات الأساسية لأكاديمية الفندق",
          desc: "قصيرة ومركزة وبلا مصطلحات ثقيلة:",
          items: [
            "أساسيات الذكاء الاصطناعي للضيافة (٦ ساعات): ما هو، استخداماته الحقيقية، وحدوده.",
            "الاستقبال الذكي ورعاية الضيوف (٨ ساعات): العمل مع وكلاء الحجز والكونسيرج والولاء.",
            "العمليات والتدبير مع النظام الذكي (٦ ساعات): خطط التنظيف والصيانة والمستلزمات.",
            "ورشة المديرين (٤ ساعات): قراءة لوحة القيادة، قياس العائد، وتخطيط النمو.",
            "ورش حضورية/عن بعد مخصصة: بحسب حجم فندقك ونوعه.",
          ],
        },
        dashboards: {
          title: "تقرير نمو الفريق",
          desc: "شاهد أين يتحول التعلم إلى نتائج:",
          items: [
            "تقدم كل عضو في مساره الوظيفي.",
            "الاختصارات الحقيقية: الساعات الموفرة في العمل اليومي بعد كل وحدة.",
            "النتيجة النهائية: تقييمات الضيوف وسرعة الاستجابة قبل التدريب وبعده.",
          ],
        },
        keyDeliverables: [
          "مسارات تعلم منفصلة للوبي والتدبير والصيانة والإدارة",
          "مكتبة جماعية للسيناريوهات والإجابات الناجحة",
          "شهادة إتمام لكل عضو في الفريق",
          "ورش أسبوعية قصيرة بمحتوى أصلي للضيافة",
          "دعم وتحديث للمحتوى التدريبي لمدة سنة",
        ],
        businessImpact: "كادر جاهز خلال أسابيع، اعتماد أقل على أشخاص بعينهم في الاستقبال والتدبير، وجودة خدمة موحدة في كل الورديات.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق كامل، من أول استفسار إلى الإقامة القادمة",
      title: "ضيف يدخل الفندق —",
      titleHighlight: "ماذا يفعل الوكلاء خلف الكواليس؟",
      description: "كل استفسار وحجز وإقامة في فندقك سلسلة. شاهد كيف يمضي رحلة الضيف عندما تكون كل حلقة ذكية، من الرسالة الأولى إلى الزيارة القادمة:",
      steps: [
        {
          step: "الخطوة ١",
          agentName: "وكيل الاستفسار والإجابة",
          role: "First Contact Agent",
          action: "يُجاب استفسار الضيف في أي ساعة وبعدة لغات؛ الأسعار والغرف المتاحة والمرافق تُجاب فوراً وتُسجل طلبات الحجز.",
        },
        {
          step: "الخطوة ٢",
          agentName: "وكيل الحجز وتسجيل الوصول",
          role: "Scheduling Agent",
          action: "تُقترح الغرفة المناسبة بأفضل سعر، تُرسل الدفعة المسبقة والتأكيد آلياً، ويصبح التسجيل الرقمي جاهزاً قبل السفر.",
        },
        {
          step: "الخطوة ٣",
          agentName: "الكونسيرج الافتراضي",
          role: "Virtual Concierge Agent",
          action: "قبل السفر، يسأل عن النقل من المطار والخدمات والطلبات الخاصة (أسرّة مزدوجة، طابق هادئ، حساسيات غذائية) ويسجلها في ملف الإقامة.",
        },
        {
          step: "الخطوة ٤",
          agentName: "وكيل يوم الإقامة",
          role: "Stay Day Agent",
          action: "يُرتب جدول التدبير بحسب المغادرات، تصل طلبات الضيف للفريق المعني، ويُتابع كل طلب حتى التسليم.",
        },
        {
          step: "الخطوة ٥",
          agentName: "وكيل الوداع والولاء",
          role: "Return & Loyalty Agent",
          action: "تسوية آلية عند المغادرة، طلب رأي، تسجيل النقاط في ملف الضيف، وعرض إقامة قادمة في الموسم المناسب.",
        },
      ],
    },
    comparison: {
      badge: "مقارنة حقيقية",
      title: "الضيافة التقليدية مقابل",
      titleHighlight: "الضيافة الذكية من ديجي نورون",
      subtitle: "نفس الفندق ونفس الضيوف — مع فريق لا يتعب",
      headers: {
        feature: "موقف يومي",
        traditional: "الفندق التقليدي",
        diginoron: "الفندق الذكي مع وكلاء ديجي نورون",
      },
      rows: [
        {
          metric: "استفسار الثانية فجراً من الطرف الآخر من العالم",
          traditional: "هاتف بلا جواب؛ الضيف ينتقل إلى الفندق التالي",
          diginoron: "الوكيل يجيب بلغة الضيف نفسه ويُتم الحجز",
        },
        {
          metric: "الحجز عبر الوسطاء الإلكترونيين",
          traditional: "عمولة معتبرة تخرج مع كل ليلة إقامة",
          diginoron: "قناة حجز مباشرة على موقعك وتطبيقات المراسلة، بلا عمولة",
        },
        {
          metric: "طوابير اللوبي في ساعات الذروة",
          traditional: "انتظار طويل بينما يكافح الكادر مع النماذج والنسخ",
          diginoron: "تم تسجيل الوصول رقمياً من قبل؛ الضيف يأخذ المفتاح فقط",
        },
        {
          metric: "جدول التدبير الفندقي",
          traditional: "بحسب التخمين والدفاتر؛ بعض الغرف تتهيأ متأخرة",
          diginoron: "أولويات آلية بحسب مغادرات ووصولات اليوم نفسه",
        },
        {
          metric: "ضيف غير راضٍ",
          traditional: "أول مكان يشكو فيه موقع تقييمات عام",
          diginoron: "يلتقط الوكيل عدم الرضا في المحادثة ويبلغ المدير فوراً",
        },
        {
          metric: "ضيف أقام العام الماضي",
          traditional: "لا أحد يتذكره؛ يُعامل من جديد كأنه غريب",
          diginoron: "يُفتح ملف التفضيلات وتُقال له تحية شخصية",
        },
        {
          metric: "بيانات ضيوف فندقك",
          traditional: "على أنظمة سحابية للوسطاء؛ إذا رحلت المنصة رحلت البيانات",
          diginoron: "على خوادمك الخاصة؛ الملكية والسيطرة الكاملة معك",
        },
      ],
    },
    techSecurity: {
      badge: "بيانات الضيوف هي سمعة الفندق",
      title: "أمن وملكية",
      titleHighlight: "البيانات على خوادمك الخاصة",
      description: "ملفات الإقامة ووثائق الهوية وتفضيلات الضيوف أصول فندقك. نصمم المعمارية كي تبقى هذه الأصول داخل محيطك، ويبقى الوصول شفافاً، وحتى بعد انتهاء التعاون لا يبقى لك أي التزام تجاه منصة.",
      features: [
        {
          title: "استضافة على خادمك الخاص (On-Premise)",
          desc: "النظام بأكمله، من الحجز إلى ملفات الضيوف، يعمل على خادم داخل الفندق أو نسخة سحابية مخصصة باسمك؛ البيانات التي تبقى ملكك.",
        },
        {
          title: "صلاحيات بحسب الدور",
          desc: "اللوبي والتدبير والمطبخ والإدارة لكل منهم رؤيته الخاصة؛ الوثائق والتفضيلات ليست مفتوحة للجميع.",
        },
        {
          title: "نقل كامل للشيفرة والمعرفة",
          desc: "في نهاية المشروع، تُنقل الشيفرة والإعدادات وقاعدة المعرفة إلى فندقك؛ دون قفل اشتراك شهري إجباري.",
        },
        {
          title: "خصوصية الضيف",
          desc: "تُحفظ وثائق الهوية وبيانات الإقامة بأقل صلاحيات ممكنة، ولا تكشف إجابات الوكلاء أي بيانات خاصة.",
        },
        {
          title: "النسخ الاحتياطي والاستعادة",
          desc: "نسخ احتياطية منتظمة للحجوزات وملفات الضيوف؛ إذا حدث شيء، يفتح فندقك صباح الغد كأن شيئاً لم يكن.",
        },
        {
          title: "شفافية ردود الذكاء الاصطناعي",
          desc: "ردود الوكلاء قابلة للمراجعة؛ الردود الحساسة تمر بموافقة بشرية قبل الإرسال.",
        },
      ],
    },
    faq: {
      badge: "أسئلة يطرحها مديرو الفنادق",
      title: "إجابات قصيرة وواضحة",
      items: [
        {
          q: "فندقي صغير أو بوتيك؛ هل تناسبني هذه الأنظمة أصلاً؟",
          a: "نعم؛ الفنادق والنُزل الصغيرة والمتوسطة غالباً هي الأكثر استفادة لأن هذه الأدوات تُغني عن توظيف إضافي في اللوبي والتدبير، والحجز المباشر يعوض جزءاً من عمولات الوسطاء. ابدأ بالباقة الأساسية (حجز + إجابة) ثم أضف تدريجياً.",
        },
        {
          q: "ضيوفنا يتحدثون عدة لغات؛ هل يجيب النظام على الجميع؟",
          a: "الوكلاء المضبوطون تغطي الفارسية والإنجليزية والعربية، ويمكن توسيعها لغات أخرى. الأسئلة خارج النطاق المدرب تُحال إلى الإنسان.",
        },
        {
          q: "هل يتصل بأنظمتنا الحالية (PMS أو الحسابات)؟",
          a: "نعم؛ التصميم يتزامن مع نظام PMS والحسابات الحالي لديك، أو إذا لم يكن لديك نظام نقدم وحداتنا الداخلية. نراجع وضع فندقك الحالي في جلسة العرض.",
        },
        {
          q: "هل يجب أن يثبت الضيف تطبيقاً؟",
          a: "لا. يجيب الوكلاء في المكان نفسه الذي يتواجد فيه الضيف: موقع الفندق أو واتساب أو تيليغرام أو المحادثة داخل الموقع. ويتم التسجيل الرقمي عبر رابط شخصي.",
        },
        {
          q: "أين تُحفظ بيانات ضيوفنا؟",
          a: "على خوادمك الخاصة؛ إما خادم داخل الفندق أو نسخة سحابية مخصصة باسم الفندق. تُحفظ وثائق الهوية بأقل صلاحيات، والملكية في النهاية لك وحدك.",
        },
        {
          q: "كم يستغرق التشغيل وماذا يطلب كادرنا؟",
          a: "الباقة الأساسية (حجز مباشر، إجابة متعددة اللغات، جدول التدبير) تُفعّل عادة خلال أسبوعين إلى أربعة. نحتاج من كادرك بضع ساعات فقط للتدريب وتعريف الغرف والخدمات؛ والباقي علينا.",
        },
        {
          q: "كيف نبدأ ومن أين نأخذ السعر؟",
          a: "املأ النموذج في نهاية هذه الصفحة أو اتصل بالخط المباشر لصناعة الضيافة. جلسة العرض والتقدير الأولي لفندقك مجانيان، ونقدم اقتراحاً دقيقاً بعد رؤية الوضع الفعلي.",
        },
      ],
    },
  },
};
