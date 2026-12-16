import { Locale } from "@/lib/i18n";

export interface BeautyCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface BeautyPillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink";
  agents: BeautyCapabilityDetail;
  multiAgents: BeautyCapabilityDetail;
  processOptimization: BeautyCapabilityDetail;
  training: BeautyCapabilityDetail;
  dashboards: BeautyCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface BeautyTranslations {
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
  pillars: BeautyPillarItem[];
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

export const BEAUTY_TRANSLATIONS: Record<Locale, BeautyTranslations> = {
  fa: {
    metaTitle: "هوش مصنوعی برای سالن زیبایی و مراکز زیبایی | دیجی نورون",
    metaDesc: "سالن زیبایی خود را با دیجی نورون هوشمند کنید: رزرو و نوبت‌دهی خودکار، ایجنت‌های مشاور پوست و مو، باشگاه مشتریان هوشمند و آموزش دیجیتال کادر سالن. استقرار امن On-Premise و واگذاری کامل سورس‌کد.",
    hero: {
      badge: "دپارتمان هوشمندسازی صنعت زیبایی دیجی نورون",
      titleStart: "سالن زیبایی شما،",
      titleHighlight: "یک میزبان دیجیتال تمام‌وقت",
      titleEnd: "که هیچ تماسی را از دست نمی‌دهد",
      description: "دیگر لازم نیست شادی‌بان شما پای تلفن بماند. دیجی نورون برای سالن‌های زیبایی، کلینیک‌های پوست و مو و میکاپ‌آرتیست‌ها هوش مصنوعی می‌سازد: رزروی که نیمه‌شب هم جواب می‌دهد، یادآوری‌هایی که مشتری را سر وقت می‌آورد، مشاور پوست و مویی که قبل از نوبت، سوال‌ها را می‌گیرد و برنامه‌هایی که مشتری را برمی‌گرداند. همه‌چیز روی سرور خودتان، با مالکیت کامل داده‌ها.",
      ctaConsultation: "جلسهٔ دموی رایگان برای سالن من",
      ctaDirectLine: "خط ویژهٔ صنعت زیبایی",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۲۴/۷", label: "رزرو بدون تلفن", desc: "مشتری هر ساعتی که یادش می‌افتد نوبت می‌گیرد، حتی بعد از بسته‌شدن سالن" },
        { value: "۴۰٪", label: "نوبت‌های بی‌مراجعهٔ کمتر", desc: "یادآوری هوشمند و پیگیری لغو‌ها، صندلی خالی را پر می‌کند" },
        { value: "×۳", label: "سرعت پذیرش مشتری", desc: "پروندهٔ پوست و مو، سابقهٔ سرویس‌ها و پلن پیشنهادی، قبل از رسیدن مشتری آماده است" },
        { value: "۱۰۰٪", label: "مالکیت دادهٔ مشتریان", desc: "پرونده‌ها روی سرور سالن شما می‌ماند؛ هیچ پلتفرم بیرونی در مالکیت نیست" },
      ],
    },
    pillarsSection: {
      badge: "سه ستون راهکار دیجی نورون برای سالن‌های زیبایی",
      title: "هوش مصنوعی، دقیقاً برای",
      titleHighlight: "ریتم روزمرهٔ یک سالن زیبایی",
      subtitle: "از اولین پیام مشتری تا بازگشت او برای نوبت بعدی، یک زنجیرهٔ پیوسته است. ما همان زنجیره را هوشمند می‌کنیم: پذیرش خودکار، ایجنت‌های مشاور، بازاریابی دهان‌به‌دهان دیجیتال و تیمی که یاد می‌گیرد.",
      tabLabels: {
        all: "دیدن همهٔ راهکارها",
        automation: "۱. پذیرش و نوبت‌دهی هوشمند سالن",
        agents: "۲. ایجنت‌های مشاور و باشگاه مشتریان",
        training: "۳. دیجیتال‌سازی کادر سالن",
      },
      axesLabels: {
        agents: "ایجنت‌های مخصوص زیبایی (Beauty Agents)",
        multiAgents: "تیم‌های چندعامله (Multi-Agent Swarms)",
        processOptimization: "چرخهٔ کاری سالن (Salon BPA)",
        training: "آموزش و همراهی کادر (Salon AI Training)",
        dashboards: "آینهٔ مدیریتی (Owner Dashboards)",
        deliverables: "چیزهایی که تحویل می‌گیرید",
        impact: "اثرش روی کسب‌وکار شما",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "۰۱",
        title: "پذیرش، نوبت‌دهی و مدیریت مشتری، بدون شلوغی تلفن",
        englishTitle: "Salon Reception & Booking Automation",
        badge: "پذیرش هوشمند",
        accentColor: "pink",
        tagline: "نوبت، یادآوری، تسویه و بازخورد؛ بدون اینکه کسی پای تلفن بماند",
        summary: "روز یک سالن زیبایی از تماس‌های تکراری، جابه‌جایی نوبت‌ها و دفترچه‌های پر می‌گذرد. ما این چرخهٔ شلوغ را به یک سیستم هوشمند تبدیل می‌کنیم که همیشه بیدار است: مشتری از اینستاگرام، وب‌سایت یا واتساپ نوبت می‌گیرد، سیستم ظرفیت و تخصص هر متخصص را می‌بیند، و یادآوری‌ها را به‌موقع می‌فرستد.",
        agents: {
          title: "ایجنت‌های پذیرش دیجیتال",
          desc: "دستیارهایی که جای میز پذیرش می‌نشینند و کار را قطع نمی‌کنند:",
          items: [
            "ایجنت رزرو و نوبت‌دهی (Booking Agent): نمایش نوبت‌های خالی هر متخصص، ثبت رزرو، و پیشنهاد زمان جایگزین در صورت پر بودن — بدون تماس تلفنی.",
            "ایجنت یادآوری و پیگیری (Reminder & Follow-up Agent): پیام یادآوری قبل از نوبت، پیگیری مشتریانی که رزرو را لغو کرده‌اند، و پرکردن خودکار جای خالی‌ها با لیست انتظار.",
            "ایجنت پاسخ به سوالات (FAQ Agent): قیمت‌ها، خدمات، بسته‌بندی سرویس‌ها و آدرس؛ هر چه مشتری می‌پرسد، در چند ثانیه جواب می‌گیرد.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین اتاق‌ها و متخصص‌ها",
          desc: "تیمی از ایجنت‌ها که برنامهٔ کل سالن را مدیریت می‌کنند:",
          items: [
            "تیم برنامه‌ریزی شیفت: ایجنت تقویم + ایجنت ظرفیت + ایجنت تخصص‌ها تا هیچ دو مشتری برای یک صندلی رزرو نگیرند و شیفت‌ها به‌طور عادلانه پخش شود.",
            "تیم مدیریت لغو و تاخیر: اگر متخصصی غایب شد، ایجنت‌ها نوبت‌های او را دوباره می‌چینند، مشتری‌ها را خبر می‌کنند و جایگزین پیشنهاد می‌دهند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کارهای پشت‌صحنهٔ سالن",
          desc: "برای اینکه انرژی تیم روی مشتری باشد، نه روی دفتر و برگه:",
          items: [
            "پروندهٔ دیجیتال مشتری: سابقهٔ رنگ، حساسیت‌ها، فرمول مواد مصرفی و عکس قبل/بعد در یک نگاه — برای هر بار که مشتری می‌آید.",
            "مدیریت انبار و مواد مصرفی: هشدار تمام‌شدن رنگ، شامپو و مواد لیزر بر اساس مصرف واقعی، نه حدس.",
            "تسویه و فاکتور: محاسبهٔ خودکار سرویس‌ها، تخفیف‌ها و پورسانت متخصص‌ها، بدون حساب‌وکتاب دستی.",
          ],
        },
        training: {
          title: "آموزش کادر برای کار با سیستم هوشمند",
          desc: "میزبان و متخصص‌ها باید به سیستم اعتماد کنند، نه از آن بترسند:",
          items: [
            "کارگاه کوتاه برای میز پذیرش: نوبت‌دهی، مدیریت لیست انتظار و پاسخ به مشتری با ایجنت‌ها.",
            "راهنمای متخصص‌ها: ثبت پروندهٔ مشتری، عکس‌ها و فرمول‌ها در سیستم.",
            "پروتکل‌های سادهٔ امنیت: کدام اطلاعات مشتری را می‌شود با کدام نقش دید.",
          ],
        },
        dashboards: {
          title: "آینهٔ مدیریتی برای مالک سالن",
          desc: "وضعیت سالن را مثل ترافیک شهر زنده ببینید:",
          items: [
            "امروز: چند نوبت، چند مشتری جدید، چند صندلی خالی، درآمد تا این ساعت.",
            "پرجذب‌ترین سرویس‌ها و ساعات؛ کدام متخصص بیشترین مشتری وفادار را دارد.",
            "مشتری‌هایی که مدت‌ها نیامده‌اند؛ یک پیام هوشمند می‌تواند برگرداندشان.",
          ],
        },
        keyDeliverables: [
          "سامانهٔ نوبت‌دهی چندکاناله (وب، اینستاگرام، واتساپ)",
          "پروندهٔ دیجیتال مشتری با سابقهٔ سرویس و فرمول‌ها",
          "ماشین یادآوری و پرکردن نوبت‌های لغوشده",
          "ماژول انبار و مواد مصرفی",
          "داشبورد مدیریتی روزانه برای مالک سالن",
        ],
        businessImpact: "رزرو شبانه‌روزی بدون استخدام نیروی اضافه، نوبت‌های بی‌مراجعه تا ۴۰٪ کمتر، سرعت پذیرش سه برابر، و پایان حساب‌وکتاب دستی آخر شب.",
      },
      {
        id: "agents",
        number: "۰۲",
        title: "مشاور پوست و موی هوشمند و باشگاه مشتریانی که برنمی‌گردند",
        englishTitle: "Beauty Advisor Agents & Smart Loyalty",
        badge: "مشاور و بازگردانی مشتری",
        accentColor: "rose",
        tagline: "مشتری قبل از آمدن، جوابش را می‌گیرد؛ بعد از رفتن، یاد سالن شما می‌افتد",
        summary: "در صنعت زیبایی، اعتماد قبل از رزرو ساخته می‌شود. ایجنت‌های ما مثل یک مشاور آموخته عمل می‌کنند: نوع پوست و مو را می‌پرسند، سابقهٔ حساسیت را جویا می‌شوند، و سرویس مناسب را پیشنهاد می‌دهند. بعد از سرویس هم بیدار می‌مانند: تشکر می‌کنند، نتیجه را پیگیری می‌کنند و برای نوبت بعدی برنامه می‌گذارند.",
        agents: {
          title: "ایجنت‌های مشاور و پیشنهاددهنده",
          desc: "هر ایجنت یک تخصص دارد و همان را عالی انجام می‌دهد:",
          items: [
            "مشاور پوست (Skin Consult Agent): پرسش‌های سادهٔ نوع پوست، حساسیت و سابقهٔ درمان؛ پیشنهاد سرویس‌های مراقبتی متناسب و توصیهٔ مراجعهٔ حضوری به پزشک در موارد لازم.",
            "مشاور مو و رنگ (Hair & Color Agent): پیشنهاد رنگ و مدل بر اساس توصیف مشتری و عکس‌های مرجع سالن، و ثبت فرمول پیشنهادی برای متخصص.",
            "ایجنت بستهٔ سرویس (Package Agent): ترکیب سرویس‌های مکمل (مثلاً مراقبت مو با مانیکور) و پیشنهاد بسته با تخفیف هدفمند.",
          ],
        },
        multiAgents: {
          title: "تیم باشگاه مشتریان و بازگردانی",
          desc: "ایجنت‌هایی که مشتری امروزی را مشتری دائمی می‌کنند:",
          items: [
            "تیم بازگشت مشتری: ایجنت سگمنت‌بندی + ایجنت پیشنهاد + ایجنت پیام تا مشتریانی که زمان سرویس بعدی‌شان رسیده، پیام شخصی‌سازی‌شده دریافت کنند.",
            "تیم مناسبت‌ها: تولد، سالگرد عضویت و جشن‌های فصلی؛ ایجنت‌ها پیشنهاد و تخفیف مناسب را در لحظهٔ درست می‌فرستند.",
            "تیم بازخورد: نظرسنجی کوتاه بعد از هر سرویس، تشخیص مشتری ناراضی قبل از اینکه نظر منفی بدهد، و هدایت او به مدیر سالن.",
          ],
        },
        processOptimization: {
          title: "اتصال هوش مصنوعی به کار روزمرهٔ سالن",
          desc: "ایجنت‌ها باید جایی کار کنند که تیم زندگی می‌کند:",
          items: [
            "اتصال به پیام‌رسان‌ها: همان اینستاگرام و واتساپی که مشتری‌ها استفاده می‌کنند، بدون اپ اضافه برای مشتری.",
            "پروندهٔ مشتری در لحظهٔ پذیرش: متخصص قبل از شروع کار، سابقه و فرمول قبلی را می‌بیند.",
            "سینک با حسابداری و تسویه: هر سرویس ثبت‌شده، بلافاصله در فاکتور و پورسانت می‌نشیند.",
          ],
        },
        training: {
          title: "تسلط کادر بر همکاران دیجیتال",
          desc: "برنامه‌های کوتاه و کاربردی، متناسب با کار شعبه:",
          items: [
            "کارگاه پذیرش هوشمند: مدیریت رزرو و مکالمه با مشتری در کنار ایجنت‌ها.",
            "کارگاه محتوا: تولید عکس و کپشن برای نمایش کارهای خوب سالن با کمک هوش مصنوعی.",
            "ماژول حرفه‌ای‌گری: مرزهای مشاورهٔ هوش مصنوعی، الزام مراجعهٔ حضوری برای موارد پزشکی، و رازداری مشتری.",
          ],
        },
        dashboards: {
          title: "پایش هوش و وفاداری مشتریان",
          desc: "بفهمید هوش مصنوعی واقعاً چه می‌آورد:",
          items: [
            "نرخ بازگشت مشتری قبل و بعد از راه‌اندازی باشگاه هوشمند.",
            "دقت پیشنهادها: چند درصد مشاوره‌ها به رزرو واقعی رسیده.",
            "رضایت و بازخوردها در یک نگاه، با هشدار برای موارد بحرانی.",
          ],
        },
        keyDeliverables: [
          "پکیج ایجنت‌های مشاور پوست، مو و بستهٔ سرویس",
          "موتور باشگاه مشتریان با پیام‌های شخصی‌سازی‌شده",
          "چرخهٔ بازخورد و هشدار مشتری ناراضی",
          "اتصال دوطرفه به اینستاگرام و واتساپ",
          "بستهٔ آموزشی کوتاه برای میز پذیرش و متخصص‌ها",
        ],
        businessImpact: "مشاورهٔ اولیه بدون اشغال وقت متخصص، بازگشت مشتریان بالاتر با یادآوری‌های هوشمند، و کشف زودهنگام مشتری‌های ناراضی قبل از انتشار نظر منفی.",
      },
      {
        id: "training",
        number: "۰۳",
        title: "آکادمی دیجیتال سالن: تیمی که با هوش مصنوعی بزرگ می‌شود",
        englishTitle: "Salon AI Academy & Digital Skills",
        badge: "آموزش و همراهی",
        accentColor: "purple",
        tagline: "از میز پذیرش تا صندلی متخصص؛ هر نقش، مسیر یادگیری خودش را دارد",
        summary: "هوش مصنوعی جای هیچ‌کس در سالن را نمی‌گیرد؛ اما سالنی که تیمش از آن بلد باشد، از بقیه جلو می‌زند. ما برای هر نقش یک مسیر کوتاه و عملی داریم: میز پذیرش با ایجنت‌ها حرف می‌زند، متخصص پرونده می‌سازد و مالک سالن با عدد تصمیم می‌گیرد.",
        agents: {
          title: "مربی‌های هوشمند کادر سالن",
          desc: "ایجنت‌هایی که یاد دادن را شبیه بازی می‌کنند:",
          items: [
            "مربی پذیرش (Reception Coach): شبیه‌سازی تماس و پیام مشتری برای تمرین بدون ریسک، با بازخورد فوری.",
            "دستیار فرمول (Formula Assistant): یادآور فرمول‌های رنگ و مواد هر مشتری، با جستجوی سریع در سابقه.",
            "مربی محتوا (Content Coach): کمک به ساخت ویدیو و عکس از کارهای خوب سالن برای اینستاگرام.",
          ],
        },
        multiAgents: {
          title: "نظام یادگیری تیمی",
          desc: "دانش روی میز یک نفر نمی‌ماند، بین همه می‌چرخد:",
          items: [
            "کتابخانهٔ تیمی: بهترین پیام‌ها، پیشنهادها و سناریوهای موفق در پایگاه دانش سالن ذخیره و برای همه قابل استفاده می‌شود.",
            "کارگاه‌های هفتگی کوتاه: سناریوی هفته (مثلاً مدیریت مشتری عجول) و تمرین گروهی با امتیاز.",
          ],
        },
        processOptimization: {
          title: "یادگیری داخل کار، نه بیرون از کار",
          desc: "آموزشی که با شیفت رقابت نمی‌کند:",
          items: [
            "راهنمای در لحظه: ایجنت، کنار همان ابزاری که کادر با آن کار می‌کند، قدم به قدم راهنمایی می‌دهد.",
            "چک‌لیست هوشمند: هر نقش، کارهای روزانه‌اش را با سیستم تیک می‌زند؛ سرکشی دستی حذف می‌شود.",
            "گواهی پایان دوره: برای هر عضو تیمی که مسیر نقش خودش را کامل کند.",
          ],
        },
        training: {
          title: "دوره‌های اصلی آکادمی سالن",
          desc: "کوتاه، تمرکزمحور و بدون اصطلاحات سنگین:",
          items: [
            "مبانی هوش مصنوعی برای سالن (۶ ساعت): چیستی، کاربردهای واقعی، و مرزهای آن.",
            "پذیرش و مشتری‌داری هوشمند (۸ ساعت): کار با ایجنت رزرو، یادآوری‌ها و باشگاه مشتریان.",
            "محتوا و برند سالن با هوش مصنوعی (۶ ساعت): تولید عکس، ویدیو و کپشن برای شبکه‌های اجتماعی.",
            "کارگاه ویژهٔ مالکان (۴ ساعت): خواندن داشبورد، سنجش بازگشت سرمایه و برنامهٔ رشد.",
            "دوره‌های حضوری/آنلاین اختصاصی: بسته به اندازه و شاخهٔ تخصصی سالن شما.",
          ],
        },
        dashboards: {
          title: "گزارش رشد تیم",
          desc: "ببینید یادگیری کجا به کار می‌رسد:",
          items: [
            "پیشرفت هر عضو تیم در مسیر نقش خودش.",
            "میان‌برهای واقعی: چه زمانی صرفه‌جویی‌شده در کار روزانه بعد از هر ماژول.",
            "نتیجهٔ نهایی: رضایت مشتری و کیفیت سرویس قبل و بعد از آموزش.",
          ],
        },
        keyDeliverables: [
          "مسیر یادگیری جداگانه برای پذیرش، متخصص و مالک",
          "کتابخانهٔ تیمی سناریوها و پیام‌های موفق",
          "گواهی پایان دوره برای هر عضو تیم",
          "کارگاه‌های هفتگی کوتاه با محتوای بومی زیبایی",
          "پشتیبانی و به‌روزرسانی محتوای آموزشی یک‌ساله",
        ],
        businessImpact: "تیم آماده در چند هفته، وابستگی کمتر به یک نفر خاص در میز پذیرش، و استانداردسازی کیفیت سرویس در همهٔ شیفت‌ها.",
      },
    ],
    multiAgentOrchestration: {
      badge: "هماهنگی کامل، از اولین پیام تا نوبت بعدی",
      title: "یک مشتری وارد می‌شود؛",
      titleHighlight: "ایجنت‌ها پشت صحنه چه می‌کنند؟",
      description: "هر تماس، پیام و نوبت در سالن شما یک زنجیره است. ببینید وقتی همهٔ حلقه‌ها هوشمند باشند، سفر یک مشتری از پیام اول تا بازگشت بعدی چطور پیش می‌رود:",
      steps: [
        {
          step: "گام ۱",
          agentName: "ایجنت پیام و پذیرش",
          role: "First Contact Agent",
          action: "پیام مشتری در هر ساعت شبانه‌روز جواب می‌گیرد؛ سوال‌های معمول (قیمت، آدرس، خدمات) بی‌درنگ پاسخ داده می‌شود و درخواست نوبت ثبت می‌شود.",
        },
        {
          step: "گام ۲",
          agentName: "ایجنت نوبت‌دهی و برنامه",
          role: "Scheduling Agent",
          action: "با دیدن ظرفیت و تخصص متخصص‌ها، بهترین زمان پیشنهاد می‌شود؛ اگر صندلی پر بود، لیست انتظار فعال می‌شود.",
        },
        {
          step: "گام ۳",
          agentName: "مشاور پوست و مو",
          role: "Beauty Advisor Agent",
          action: "قبل از مراجعه، سوال‌های سادهٔ نوع پوست، حساسیت و سابقه پرسیده و پروندهٔ اولیه ساخته می‌شود تا وقت حضوری صرف کار اصلی شود.",
        },
        {
          step: "گام ۴",
          agentName: "ایجنت روز سرویس",
          role: "Service Day Agent",
          action: "یادآوری نوبت، آماده‌سازی پرونده و فرمول قبلی برای متخصص، و ثبت سرویس و مواد مصرفی پس از کار.",
        },
        {
          step: "گام ۵",
          agentName: "ایجنت بازگشت و وفاداری",
          role: "Return & Loyalty Agent",
          action: "تشکر بعد از سرویس، درخواست بازخورد، برنامه‌ریزی نوبت بعدی بر اساس چرخهٔ سرویس، و پیشنهاد بسته‌های متناسب در مناسبت‌ها.",
        },
      ],
    },
    comparison: {
      badge: "مقایسهٔ واقعی",
      title: "پذیرش سنتی سالن با",
      titleHighlight: "پذیرش هوشمند دیجی نورون",
      subtitle: "همان سالن، همان مشتری‌ها؛ اما با تیمی که خسته نمی‌شود",
      headers: {
        feature: "موقعیت روزمره",
        traditional: "سالن سنتی",
        diginoron: "سالن هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        {
          metric: "تماس ساعت ۱۰ شب برای رزرو",
          traditional: "تلفن بی‌جواب؛ مشتری سراغ سالن بعدی می‌رود",
          diginoron: "ایجنت همان لحظه نوبت می‌دهد و تاییدیه می‌فرستد",
        },
        {
          metric: "مشتری رزرو را لغو می‌کند",
          traditional: "صندلی خالی می‌ماند و هزینهٔ آن از جیب سالن است",
          diginoron: "سیستم بی‌درنگ سراغ لیست انتظار می‌رود و جای خالی را پر می‌کند",
        },
        {
          metric: "سوال تکراری قیمت و آدرس",
          traditional: "وقت میز پذیرش و متخصص صرف جواب‌های یکسان می‌شود",
          diginoron: "ایجنت پاسخ می‌دهد و موارد خاص را به انسان ارجاع می‌کند",
        },
        {
          metric: "سابقهٔ رنگ و فرمول مشتری",
          traditional: "در حافظهٔ متخصص یا دفترچه‌ای که همیشه دست‌رس نیست",
          diginoron: "پروندهٔ دیجیتال با یک نگاه، قبل از شروع کار",
        },
        {
          metric: "مشتری که مدت‌ها نیامده",
          traditional: "کسی یادش نمی‌افتد تا وقتی رقیب او را بربرد",
          diginoron: "ایجنت وفاداری در زمان درست پیام مناسب می‌فرستد",
        },
        {
          metric: "حساب سرویس‌ها و پورسانت متخصص‌ها",
          traditional: "دفتر، ماشین‌حساب و بحث آخر شب",
          diginoron: "ثبت خودکار سرویس، فاکتور و پورسانت بدون خطای دستی",
        },
        {
          metric: "دادهٔ مشتریان سالن",
          traditional: "روی پلتفرم‌های بیرونی؛ با رفتن پلتفرم، داده هم می‌رود",
          diginoron: "روی سرور خودتان؛ مالکیت و کنترل کامل با سالن شما",
        },
      ],
    },
    techSecurity: {
      badge: "دادهٔ مشتری، اعتبار سالن",
      title: "امنیت و مالکیت",
      titleHighlight: "داده‌ها روی سرور خودتان",
      description: "پروندهٔ پوست و مو، عکس‌های قبل و بعد و لیست مشتریان، دارایی سالن شماست. ما معماری را طوری می‌سازیم که این دارایی داخل مرزهای سالن بماند، دسترسی‌ها شفاف باشد و حتی بعد از پایان همکاری، هیچ وابستگی به ما نماند.",
      features: [
        {
          title: "میزبانی روی سرور خودتان (On-Premise)",
          desc: "کل سیستم، از نوبت‌دهی تا پروندهٔ مشتری، روی سرور داخل مجموعه یا سرور ابری اختصاصی خودِ سالن اجرا می‌شود؛ داده‌ای که می‌ماند، مال شماست.",
        },
        {
          title: "دسترسی بر اساس نقش",
          desc: "میز پذیرش، متخصص و مالک هر کدام دید خودشان را دارند؛ عکس‌ها و پروندهٔ مشتری برای همه باز نیست.",
        },
        {
          title: "واگذاری کامل کد و دانش",
          desc: "در پایان پروژه، سورس‌کد، تنظیمات و پایگاه دانش به سالن شما منتقل می‌شود؛ بدون قفل اشتراک ماهانهٔ اجباری.",
        },
        {
          title: "رازداری و حریم مشتری",
          desc: "مشاوره‌های هوش مصنوعی برای موارد پزشکی جایگزین مراجعهٔ حضوری نیست؛ مرزها برای کادر هم آموزش داده می‌شود.",
        },
        {
          title: "پشتیبان‌گیری و بازیابی",
          desc: "نسخهٔ پشتیبان منظم از پرونده‌ها و نوبت‌ها؛ اگر اتفاقی افتاد، سالن فردا صبح مثل دیروز سرپاست.",
        },
        {
          title: "شفافیت پاسخ‌های هوش مصنوعی",
          desc: "پاسخ‌های ایجنت‌ها قابل بازبینی است؛ پاسخ‌های حساس قبل از ارسال به تایید انسان می‌رسند.",
        },
      ],
    },
    faq: {
      badge: "سوال‌هایی که مالکان سالن می‌پرسند",
      title: "پاسخ کوتاه و روشن",
      items: [
        {
          q: "سالن من کوچک است، اصلاً به این سیستم‌ها می‌خورد؟",
          a: "بله؛ دقیقاً سالن‌های کوچک و متوسط بیشترین سود را می‌برند، چون جای استخدام نیروی اضافهٔ پذیرش را می‌بندند. می‌توانید از پکیج پایه (نوبت‌دهی + یادآوری) شروع کنید و مرحله‌به‌مرحله اضافه کنید.",
        },
        {
          q: "مشتری‌های من از اینستاگرام و واتساپ می‌آیند؛ باید اپ جدید نصب کنند؟",
          a: "نه. ایجنت‌ها همان‌جا که مشتری هستید پاسخ می‌دهند: دایرکت اینستاگرام، واتساپ یا وب‌سایت. مشتری چیزی نصب نمی‌کند و تجربهٔ جدیدی یاد نمی‌گیرد.",
        },
        {
          q: "اگر ایجنت سوال پزشکی یا تخصصی از او پرسیده شود چه می‌شود؟",
          a: "ایجنت‌ها در حوزهٔ زیبایی آموزش دیده‌اند و برای موضوعات پزشکی (مثل بیماری پوستی) توصیه نمی‌دهند؛ محترمانه مسیر را به مشاورهٔ حضوری یا پزشک می‌برند. این مرز در آموزش کادر هم تاکید می‌شود.",
        },
        {
          q: "دادهٔ مشتریان کجا ذخیره می‌شود؟",
          a: "روی سرور خودتان؛ یا سرور داخل مجموعه، یا سرور ابری اختصاصی به نام سالن. ما از هیچ پلتفرم مشترکی که داده‌ها را نگه دارد استفاده نمی‌کنیم و در پایان، مالکیت کامل با شماست.",
        },
        {
          q: "راه‌اندازی چقدر طول می‌کشد و تیم ما باید چه کند؟",
          a: "پکیج پایه (نوبت‌دهی، یادآوری، پاسخگویی) معمولاً در دو تا سه هفته فعال می‌شود. از تیم فقط چند ساعت برای آموزش و تعریف سرویس‌ها وقت می‌گیریم؛ بقیهٔ کار با ما است.",
        },
        {
          q: "متخصص‌های ما به سیستم عادت نمی‌کنند چه؟",
          a: "آکادمی ما برای همین است: مسیرهای کوتاه برای هر نقش، راهنمای در لحظه کنار ابزار، و کارگاه‌های تمرینی بدون ریسک. تجربهٔ ما این است که بعد از چند هفته، تیم دیگر بدون سیستم کار نمی‌کند.",
        },
        {
          q: "چطور شروع کنیم و قیمت را از کجا بگیریم؟",
          a: "فرم انتهای همین صفحه را پر کنید یا با خط ویژهٔ صنعت زیبایی (۰۲۱۸۸۲۵۲۴۹۷) تماس بگیرید. جلسهٔ دمو و برآورد اولیه برای سالن شما رایگان است و بعد از دیدن وضعیت واقعی سالن، پیشنهاد دقیق می‌دهیم.",
        },
      ],
    },
  },
  en: {
    metaTitle: "AI for Beauty Salons & Aesthetic Centers | DigiNoron",
    metaDesc: "Make your beauty salon intelligent with DigiNoron: automated booking, skin & hair advisor agents, smart loyalty programs and digital training for salon teams. Secure On-Premise deployment with full source-code handover.",
    hero: {
      badge: "DigiNoron Beauty Industry AI Division",
      titleStart: "Your salon, powered by",
      titleHighlight: "a full-time digital host",
      titleEnd: "that never misses a call",
      description: "Your front desk no longer has to live on the phone. DigiNoron builds AI for beauty salons, skin & hair clinics, and makeup artists: bookings answered at midnight, reminders that get clients through the door, advisor agents that gather questions before the appointment, and loyalty programs that bring them back. Everything on your own servers, with full data ownership.",
      ctaConsultation: "Book a Free Demo for My Salon",
      ctaDirectLine: "Beauty Industry Hotline",
      phone: "+61 451 410 352",
      stats: [
        { value: "24/7", label: "Phone-Free Booking", desc: "Clients book whenever they remember, even after closing time" },
        { value: "40%", label: "Fewer No-Shows", desc: "Smart reminders and cancellation follow-ups fill empty chairs" },
        { value: "3x", label: "Faster Check-In", desc: "Client file, service history and suggested plan ready before arrival" },
        { value: "100%", label: "Client Data Ownership", desc: "Records stay on your own servers; no third-party platform owns them" },
      ],
    },
    pillarsSection: {
      badge: "Three Pillars of DigiNoron for Beauty Salons",
      title: "AI Built for the",
      titleHighlight: "Daily Rhythm of a Beauty Salon",
      subtitle: "From a client's first message to their next appointment, one continuous chain runs through your salon. We make that chain intelligent: automated reception, advisor agents, digital word-of-mouth, and a team that keeps learning.",
      tabLabels: {
        all: "View All Solutions",
        automation: "1. Smart Salon Reception & Booking",
        agents: "2. Advisor Agents & Smart Loyalty",
        training: "3. Digital Skills for Salon Teams",
      },
      axesLabels: {
        agents: "Purpose-Built Beauty Agents",
        multiAgents: "Multi-Agent Swarms",
        processOptimization: "Salon Business Process Automation (BPA)",
        training: "Salon AI Training & Coaching",
        dashboards: "Owner Dashboards",
        deliverables: "What You Receive",
        impact: "Impact on Your Business",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Reception, Booking & Client Management Without the Phone Chaos",
        englishTitle: "Salon Reception & Booking Automation",
        badge: "Smart Reception",
        accentColor: "pink",
        tagline: "Booking, reminders, billing and feedback — nobody stuck on the phone",
        summary: "A salon day is full of repetitive calls, moved appointments and paper notebooks. We turn that busy cycle into an intelligent system that never sleeps: clients book from Instagram, your website or WhatsApp, the system sees each stylist's capacity and specialty, and reminders go out right on time.",
        agents: {
          title: "Digital Reception Agents",
          desc: "Assistants that sit at the front desk and never clock out:",
          items: [
            "Booking Agent: shows open slots per stylist, books appointments, and suggests alternatives when fully booked — no phone call needed.",
            "Reminder & Follow-up Agent: sends pre-appointment reminders, follows up on cancellations, and fills gaps automatically from the waitlist.",
            "FAQ Agent: prices, services, packages and directions — clients get answers in seconds.",
          ],
        },
        multiAgents: {
          title: "Coordination Across Chairs & Stylists",
          desc: "An agent team that runs the whole salon schedule:",
          items: [
            "Shift Planning Swarm: calendar agent + capacity agent + specialty agent so no two clients book the same chair and shifts are distributed fairly.",
            "Cancellation & Delay Swarm: when a stylist is out, agents re-book appointments, notify clients, and propose alternatives.",
          ],
        },
        processOptimization: {
          title: "Simplifying the Back-of-House Work",
          desc: "So the team spends its energy on clients, not paperwork:",
          items: [
            "Digital client file: color history, allergies, product formulas, before/after photos — one glance every visit.",
            "Inventory & supplies management: alerts for running low on color, shampoo, or laser consumables based on real usage.",
            "Billing & invoicing: automatic calculation of services, discounts and stylist commissions — no end-of-day math.",
          ],
        },
        training: {
          title: "Team Training for the Smart System",
          desc: "Staff should trust the system, not fear it:",
          items: [
            "Short workshop for reception: booking, waitlist management, and working alongside agents.",
            "Stylist guide: recording client files, photos and formulas in the system.",
            "Simple security protocols: who can see which client data, by role.",
          ],
        },
        dashboards: {
          title: "Owner's Mirror: Salon Command View",
          desc: "See your salon's live pulse at a glance:",
          items: [
            "Today: appointments, new clients, empty chairs, revenue so far.",
            "Most popular services and hours; which stylist has the most loyal clients.",
            "Clients who haven't returned in a while — one smart message can bring them back.",
          ],
        },
        keyDeliverables: [
          "Multi-channel booking system (web, Instagram, WhatsApp)",
          "Digital client file with service history and formulas",
          "Reminder engine with automatic no-show backfill",
          "Inventory & consumables module",
          "Daily owner dashboard",
        ],
        businessImpact: "Round-the-clock booking without extra hires, up to 40% fewer no-shows, three-times-faster check-in, and no more end-of-day manual accounting.",
      },
      {
        id: "agents",
        number: "02",
        title: "Smart Skin & Hair Advisors, and a Loyalty Engine That Brings Clients Back",
        englishTitle: "Beauty Advisor Agents & Smart Loyalty",
        badge: "Advisors & Retention",
        accentColor: "rose",
        tagline: "Clients get answers before they arrive, and remember you after they leave",
        summary: "In beauty, trust is built before the booking. Our agents behave like a trained consultant: they ask about skin and hair type, check for sensitivities, and recommend the right service. After the appointment they stay awake: they thank, follow up on results, and schedule the next visit.",
        agents: {
          title: "Advisor & Recommendation Agents",
          desc: "Each agent masters one specialty and delivers it brilliantly:",
          items: [
            "Skin Consult Agent: simple questions about skin type, sensitivities and history; suggests matching care services and recommends an in-person visit for medical cases.",
            "Hair & Color Agent: suggests color and style based on the client's description and the salon's reference photos, and records the suggested formula for the stylist.",
            "Package Agent: combines complementary services (e.g., hair care with manicure) and proposes targeted bundle offers.",
          ],
        },
        multiAgents: {
          title: "Loyalty & Win-Back Swarms",
          desc: "Agents that turn today's client into a regular:",
          items: [
            "Client Win-Back Swarm: segmentation agent + offer agent + messaging agent so clients whose next service cycle is due receive a personalized message.",
            "Occasions Swarm: birthdays, membership anniversaries and seasonal events; agents send the right offer at the right moment.",
            "Feedback Swarm: a short survey after every service, spotting unhappy clients before they post a negative review and routing them to the manager.",
          ],
        },
        processOptimization: {
          title: "Weaving AI into the Salon's Daily Flow",
          desc: "Agents must work where the team already lives:",
          items: [
            "Messaging-native: the same Instagram and WhatsApp your clients use — no extra app for them.",
            "Client file at check-in: the stylist sees history and the last formula before starting.",
            "Sync with billing: every recorded service flows straight into invoices and commissions.",
          ],
        },
        training: {
          title: "Team Mastery of Digital Colleagues",
          desc: "Short, practical programs matched to front-of-house work:",
          items: [
            "Smart reception workshop: handling bookings and client conversations alongside agents.",
            "Content workshop: creating photos and captions for the salon's best work with AI assistance.",
            "Professionalism module: the limits of AI advice, mandatory in-person visits for medical concerns, and client confidentiality.",
          ],
        },
        dashboards: {
          title: "Intelligence & Loyalty Monitoring",
          desc: "See what the AI actually delivers:",
          items: [
            "Client return rate before and after the smart loyalty launch.",
            "Recommendation accuracy: what share of consultations convert to real bookings.",
            "Satisfaction and feedback at a glance, with alerts for critical cases.",
          ],
        },
        keyDeliverables: [
          "Package of skin, hair and bundle advisor agents",
          "Smart loyalty engine with personalized messaging",
          "Feedback loop with early unhappy-client alerts",
          "Two-way Instagram and WhatsApp integration",
          "Short training package for reception and stylists",
        ],
        businessImpact: "Initial consultations without consuming the stylist's time, higher client return through smart reminders, and early detection of unhappy clients before a negative review.",
      },
      {
        id: "training",
        number: "03",
        title: "The Salon Digital Academy: A Team That Grows With AI",
        englishTitle: "Salon AI Academy & Digital Skills",
        badge: "Training & Coaching",
        accentColor: "purple",
        tagline: "From front desk to styling chair: every role gets its own learning path",
        summary: "AI will not take anyone's chair in your salon, but a salon whose team masters it will pull ahead. We have a short, hands-on path for every role: reception talks with agents, stylists build client files, and owners make decisions by the numbers.",
        agents: {
          title: "Smart Salon Trainers",
          desc: "Agents that make learning feel like play:",
          items: [
            "Reception Coach: simulates client calls and messages for risk-free practice with instant feedback.",
            "Formula Assistant: recalls each client's color and product formulas with fast search through history.",
            "Content Coach: helps produce photos and videos of the salon's best work for Instagram.",
          ],
        },
        multiAgents: {
          title: "Team-Based Learning System",
          desc: "Knowledge shouldn't sit on one person's desk — it should circulate:",
          items: [
            "Team library: the best messages, offers and successful scenarios are stored in the salon's knowledge base, usable by everyone.",
            "Short weekly workshops: a scenario of the week (e.g., handling a rushed client) with group practice and scoring.",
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
          title: "Core Academy Courses for Salons",
          desc: "Short, focused, and jargon-free:",
          items: [
            "AI Basics for Salons (6 hours): what it is, real applications, and its limits.",
            "Smart Reception & Client Care (8 hours): working with the booking agent, reminders, and loyalty tools.",
            "Salon Content & Brand with AI (6 hours): producing photos, videos and captions for social media.",
            "Owner Workshop (4 hours): reading dashboards, measuring ROI, and planning growth.",
            "Custom in-person/online workshops: tailored to your salon's size and specialty.",
          ],
        },
        dashboards: {
          title: "Team Growth Reporting",
          desc: "See where learning turns into results:",
          items: [
            "Each member's progress along their role path.",
            "Real shortcuts: hours saved in daily work after each module.",
            "The end result: client satisfaction and service quality before vs. after training.",
          ],
        },
        keyDeliverables: [
          "Separate learning paths for reception, stylists and owners",
          "Team library of successful scenarios and messages",
          "Completion certificate for every team member",
          "Short weekly workshops with native beauty-industry content",
          "One-year support and training content updates",
        ],
        businessImpact: "A ready team within weeks, less dependence on any single person at the front desk, and consistent service quality across every shift.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Full Coordination, From First Message to Next Appointment",
      title: "A Client Walks In —",
      titleHighlight: "What Do the Agents Do Behind the Scenes?",
      description: "Every call, message and appointment in your salon is a chain. See how a client's journey runs when every link is intelligent, from the first message to the next visit:",
      steps: [
        {
          step: "Step 1",
          agentName: "Message & Reception Agent",
          role: "First Contact Agent",
          action: "The client's message is answered around the clock; routine questions (price, address, services) get instant replies and booking requests are logged.",
        },
        {
          step: "Step 2",
          agentName: "Scheduling Agent",
          role: "Scheduling Agent",
          action: "Seeing each stylist's capacity and specialty, it proposes the best time; if chairs are full, the waitlist activates.",
        },
        {
          step: "Step 3",
          agentName: "Skin & Hair Advisor",
          role: "Beauty Advisor Agent",
          action: "Before the visit, it asks simple questions about skin type, sensitivities and history, building an initial file so in-person time goes to the actual service.",
        },
        {
          step: "Step 4",
          agentName: "Service Day Agent",
          role: "Service Day Agent",
          action: "Appointment reminders, preparing the file and previous formula for the stylist, and recording the service and consumables afterwards.",
        },
        {
          step: "Step 5",
          agentName: "Return & Loyalty Agent",
          role: "Return & Loyalty Agent",
          action: "Post-service thanks, feedback requests, next-appointment scheduling based on the service cycle, and tailored offers on the right occasions.",
        },
      ],
    },
    comparison: {
      badge: "A Real Comparison",
      title: "Traditional Salon Reception vs.",
      titleHighlight: "DigiNoron's Smart Reception",
      subtitle: "Same salon, same clients — with a team that never gets tired",
      headers: {
        feature: "Everyday Situation",
        traditional: "Traditional Salon",
        diginoron: "Smart Salon with DigiNoron Agents",
      },
      rows: [
        {
          metric: "A 10 PM call for a booking",
          traditional: "Unanswered phone; the client moves on to the next salon",
          diginoron: "The agent books instantly and sends a confirmation",
        },
        {
          metric: "A client cancels",
          traditional: "The chair sits empty and the salon eats the cost",
          diginoron: "The system immediately turns to the waitlist and fills the gap",
        },
        {
          metric: "Repeated questions about prices and directions",
          traditional: "Reception and stylists spend time on identical answers",
          diginoron: "The agent answers and refers special cases to a human",
        },
        {
          metric: "Color history and formulas",
          traditional: "In a stylist's memory or a notebook that's never at hand",
          diginoron: "A digital file, one glance before starting",
        },
        {
          metric: "A client who hasn't returned in months",
          traditional: "Nobody remembers until a competitor takes them",
          diginoron: "The loyalty agent sends the right message at the right time",
        },
        {
          metric: "Service totals and stylist commissions",
          traditional: "Notebooks, calculators and end-of-day arguments",
          diginoron: "Automatic service logging, invoices and commissions without manual errors",
        },
        {
          metric: "Your salon's client data",
          traditional: "On third-party platforms; when they leave, the data leaves too",
          diginoron: "On your own servers; full ownership and control stay with you",
        },
      ],
    },
    techSecurity: {
      badge: "Client Data Is the Salon's Reputation",
      title: "Security & Ownership of",
      titleHighlight: "Data on Your Own Servers",
      description: "Skin and hair records, before/after photos and the client list are your salon's assets. We design the architecture so those assets stay inside your perimeter, access stays transparent, and even after our engagement ends, you owe nothing to any platform.",
      features: [
        {
          title: "On-Premise Hosting on Your Own Server",
          desc: "The entire system, from booking to client files, runs on a server inside your facility or your own dedicated cloud instance; the data that stays is yours.",
        },
        {
          title: "Role-Based Access",
          desc: "Reception, stylists and the owner each get their own view; photos and client files are not open to everyone.",
        },
        {
          title: "Full Code & Knowledge Handover",
          desc: "At project end, source code, configurations and the knowledge base transfer to your salon — no forced monthly subscription lock-in.",
        },
        {
          title: "Confidentiality & Client Privacy",
          desc: "AI advice never replaces in-person medical consultation; these boundaries are trained into staff as well.",
        },
        {
          title: "Backup & Recovery",
          desc: "Regular backups of files and appointments; if anything happens, your salon opens tomorrow morning like nothing happened.",
        },
        {
          title: "Transparent AI Responses",
          desc: "Agent replies are reviewable; sensitive responses pass through human approval before sending.",
        },
      ],
    },
    faq: {
      badge: "Questions Salon Owners Ask",
      title: "Short, Clear Answers",
      items: [
        {
          q: "My salon is small. Do these systems even fit me?",
          a: "Yes — small and mid-size salons often benefit most, because these tools close the gap of hiring extra reception staff. You can start with the base package (booking + reminders) and add more step by step.",
        },
        {
          q: "My clients come from Instagram and WhatsApp. Do they need a new app?",
          a: "No. Agents answer exactly where your clients already are: Instagram DMs, WhatsApp, or your website. Clients install nothing and learn nothing new.",
        },
        {
          q: "What if a client asks a medical or highly specialized question?",
          a: "Agents are trained for the beauty domain and do not give medical advice (e.g., on skin conditions); they politely route the client to an in-person consultation or a physician. This boundary is emphasized in staff training too.",
        },
        {
          q: "Where is our client data stored?",
          a: "On your own servers — either a machine inside your facility or a dedicated cloud instance named after your salon. We use no shared platform that holds your data, and ownership is fully yours at the end.",
        },
        {
          q: "How long does setup take, and what does our team need to do?",
          a: "The base package (booking, reminders, answering) usually goes live in two to three weeks. We need just a few hours of your team's time for training and service definitions; the rest is on us.",
        },
        {
          q: "What if our stylists never get used to the system?",
          a: "That's exactly what our Academy is for: short paths per role, in-the-moment guidance next to the tools, and risk-free practice workshops. In our experience, after a few weeks the team won't work without the system.",
        },
        {
          q: "How do we start, and where do we get pricing?",
          a: "Fill in the form at the end of this page or call the Beauty Industry Hotline. The demo session and initial estimate for your salon are free; we give a precise proposal after seeing your salon's real situation.",
        },
      ],
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي لصالونات التجميل ومراكز التجميل | ديجي نورون",
    metaDesc: "اجعل صالونك التجميلي ذكياً مع ديجي نورون: حجز مواعيد آلي، وكلاء استشاريين للبشرة والشعر، برنامج ولاء ذكي، وتدريب رقمي لفريق الصالون. نشر محلي آمن مع نقل كامل للشيفرة.",
    hero: {
      badge: "قطاع ديجي نورون للتحول الذكي في صناعة التجميل",
      titleStart: "صالونك التجميلي،",
      titleHighlight: "مضيف رقمي بدوام كامل",
      titleEnd: "لا يفوّت أي اتصال",
      description: "لم يعد موظف الاستقبال مضطراً للبقاء على الهاتف. تبني ديجي نورون للصالونات التجميلية وعيادات البشرة والشعر وخبراء المكياج ذكاءً اصطناعياً: حجز يُجاب حتى في منتصف الليل، تذكيرات تُحضر العميل في موعده، وكلاء استشاريون يجمعون الأسئلة قبل الموعد، وبرامج ولاء تعيد العميل مرة أخرى. كل شيء على خوادمك الخاصة بملكية كاملة للبيانات.",
      ctaConsultation: "اطلب عرضاً مجانياً لصالوني",
      ctaDirectLine: "الخط المباشر لصناعة التجميل",
      phone: "٠٢١٨٨٢٥٢٤٩٧",
      stats: [
        { value: "٢٤/٧", label: "حجز بلا هاتف", desc: "العميل يحجز متى تذكّر، حتى بعد إغلاق الصالون" },
        { value: "٤٠٪", label: "مواعيد فائتة أقل", desc: "تذكيرات ذكية ومتابعة الإلغاءات تملأ الكراسي الفارغة" },
        { value: "×٣", label: "استقبال أسرع", desc: "ملف البشرة والشعر وسجل الخدمات والخطة المقترحة جاهزة قبل وصول العميل" },
        { value: "١٠٠٪", label: "ملكية بيانات العملاء", desc: "السجلات تبقى على خوادم صالونك؛ لا منصة خارجية تملكها" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز من ديجي نورون لصالونات التجميل",
      title: "ذكاء اصطناعي مصمم للإيقاع اليومي",
      titleHighlight: "لصالون تجميل حقيقي",
      subtitle: "من أول رسالة من العميل إلى موعده القادم، سلسلة متواصلة تعبر صالونك. نجعل هذه السلسلة ذكية: استقبال آلي، وكلاء استشاريون، توصية شفهية رقمية، وفريق يتعلم باستمرار.",
      tabLabels: {
        all: "عرض جميع الحلول",
        automation: "١. الاستقبال والحجز الذكي للصالون",
        agents: "٢. وكلاء الاستشارات وبرنامج الولاء",
        training: "٣. المهارات الرقمية لفرق الصالون",
      },
      axesLabels: {
        agents: "وكلاء تجميل متخصصون (Beauty Agents)",
        multiAgents: "أسراب وكلاء متعددة (Multi-Agent Swarms)",
        processOptimization: "أتمتة عمليات الصالون (Salon BPA)",
        training: "تدريب ومرافقة الفريق (Salon AI Training)",
        dashboards: "لوحات المالك (Owner Dashboards)",
        deliverables: "ما تستلمه",
        impact: "أثره على عملك",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "٠١",
        title: "الاستقبال والحجز وإدارة العملاء دون فوضى الهاتف",
        englishTitle: "Salon Reception & Booking Automation",
        badge: "استقبال ذكي",
        accentColor: "pink",
        tagline: "حجز، تذكير، فوترة وآراء؛ دون أن يبقى أحد على الهاتف",
        summary: "يوم الصالون التجميلي ممر من المكالمات المتكررة والمواعيد المتأجلة ودفاتر مليئة. نحول هذه الدورة المزدحمة إلى نظام ذكي لا ينام أبداً: العميل يحجز من إنستغرام أو الموقع أو واتساب، والنظام يرى طاقة كل خبير وتخصصه، والتنبيهات تُرسل في وقتها.",
        agents: {
          title: "وكلاء الاستقبال الرقمي",
          desc: "مساعدون يجلسون في مكتب الاستقبال ولا يتوقفون:",
          items: [
            "وكيل الحجز (Booking Agent): يعرض المواعيد الشاغرة لكل خبير، يسجل الحجز، ويقترح أوقاتاً بديلة عند الامتلاء — دون مكالمة هاتفية.",
            "وكيل التذكير والمتابعة (Reminder & Follow-up Agent): رسائل تذكير قبل الموعد، متابعة الملغين، وملء الفجوات آلياً من قائمة الانتظار.",
            "وكيل الأسئلة الشائعة (FAQ Agent): الأسعار والخدمات والباقات والعنوان؛ كل ما يسأل العميل يُجاب في ثوانٍ.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين الغرف والخبراء",
          desc: "فريق من الوكلاء يدير برنامج الصالون كاملاً:",
          items: [
            "فريق تخطيط الورديات: وكيل التقويم + وكيل الطاقة + وكيل التخصصات كي لا يحجز عميلان نفس الكرسي وتوزع الورديات بعدل.",
            "فريق إدارة الإلغاء والتأخير: إذا غاب أحد الخبراء، يعيد الوكلاء ترتيب مواعيده، ويبلغون العملاء، ويقترحون بدائل.",
          ],
        },
        processOptimization: {
          title: "تبسيط أعمال ما خلف الكواليس",
          desc: "كي تُصرف طاقة الفريق على العملاء لا على الدفاتر:",
          items: [
            "الملف الرقمي للعميل: تاريخ الصبغات، الحساسيات، تركيبات المواد المستخدمة، وصور قبل/بعد في نظرة واحدة.",
            "إدارة المخزون والمواد: تنبيه عند نفاد الصبغات والشامبو ومواد الليزر بحسب الاستهلاك الفعلي لا التخمين.",
            "التسوية والفواتير: حساب آلي للخدمات والخصومات وعمولات الخبراء دون حساب يدوي.",
          ],
        },
        training: {
          title: "تدريب الفريق على النظام الذكي",
          desc: "على الفريق أن يثق بالنظام لا أن يخاف منه:",
          items: [
            "ورشة قصيرة لموظفي الاستقبال: الحجز وإدارة قائمة الانتظار والعمل مع الوكلاء.",
            "دليل الخبراء: تسجيل ملفات العملاء والصور والتركيبات في النظام.",
            "بروتوكولات أمنية مبسطة: من يرى أي بيانات للعملاء، بحسب الدور.",
          ],
        },
        dashboards: {
          title: "مرآة المالك: لوحة قيادة الصالون",
          desc: "شاهد نبض صالونك الحي بنظرة:",
          items: [
            "اليوم: كم موعداً، كم عميلاً جديداً، كم كرسياً فارغاً، وكم إيراداً حتى هذه الساعة.",
            "أكثر الخدمات والساعات جذباً؛ وأي خبير لديه أكبر عدد من العملاء الأوفياء.",
            "العملاء الذين لم يعودوا منذ مدة؛ رسالة ذكية واحدة قد تعيدهم.",
          ],
        },
        keyDeliverables: [
          "نظام حجز متعدد القنوات (الموقع، إنستغرام، واتساب)",
          "ملف رقمي للعميل مع سجل الخدمات والتركيبات",
          "محرك تذكير مع ملء آلي للمواعيد الملغاة",
          "وحدة مخزون ومواد استهلاكية",
          "لوحة معلومات يومية لمالك الصالون",
        ],
        businessImpact: "حجز على مدار الساعة دون توظيف إضافي، مواعيد فائتة أقل بنسبة تصل إلى ٤٠٪، استقبال أسرع بثلاث مرات، ونهاية الحساب اليدوي في آخر اليوم.",
      },
      {
        id: "agents",
        number: "٠٢",
        title: "مستشار ذكي للبشرة والشعر وبرنامج ولاء يعيد العملاء",
        englishTitle: "Beauty Advisor Agents & Smart Loyalty",
        badge: "استشارات واستعادة العملاء",
        accentColor: "rose",
        tagline: "العميل يجيب قبل مجيئه، ويتذكر صالونك بعد خروجه",
        summary: "في صناعة التجميل يُبنى الثقة قبل الحجز. وكلاؤنا يتصرفون كمستشار مدرَّب: يسألون عن نوع البشرة والشعر، يستقصون الحساسيات، ويقترحون الخدمة المناسبة. وبعد الخدمة يبقون مستيقظين: يشكرون، يتابعون النتائج، ويخططون للموعد القادم.",
        agents: {
          title: "وكلاء الاستشارة والاقتراح",
          desc: "لكل وكيل تخصص واحد يتقنه وينفذه بإتقان:",
          items: [
            "وكيل استشارة البشرة (Skin Consult Agent): أسئلة مبسطة عن نوع البشرة والحساسيات والتاريخ؛ يقترح خدمات العناية المناسبة ويوصي بزيارة حضورية للطبيب في الحالات الطبية.",
            "وكيل الشعر والصبغة (Hair & Color Agent): يقترح اللون والقصة بحسب وصف العميل وصور مرجعية من الصالون، ويسجل التركيبة المقترحة للخبير.",
            "وكيل الباقات (Package Agent): يجمع الخدمات المتكاملة (مثل عناية الشعر مع المانيكير) ويقترح باقة بخصوصية موجهة.",
          ],
        },
        multiAgents: {
          title: "أسراب الولاء واستعادة العملاء",
          desc: "وكلاء يحولون عميل اليوم إلى عميل دائم:",
          items: [
            "فريق استعادة العملاء: وكيل تجزئة + وكيل عروض + وكيل رسائل كي يتلقى من حان موعد خدمته القادمة رسالة مخصصة.",
            "فريق المناسبات: أعياد الميلاد وذكرى العضوية والمناسبات الموسمية؛ يرسل الوكلاء العرض المناسب في اللحظة المناسبة.",
            "فريق الآراء: استقصاء قصير بعد كل خدمة، اكتشاف العميل غير الراضي قبل أن ينشر مراجعة سلبية، وتوجيهه إلى مدير الصالون.",
          ],
        },
        processOptimization: {
          title: "دمج الذكاء الاصطناعي في سير العمل اليومي",
          desc: "يجب أن يعمل الوكلاء حيث يعيش الفريق فعلاً:",
          items: [
            "أصلي في تطبيقات المراسلة: نفس إنستغرام وواتساب المستخدمَين لدى العملاء، دون تطبيق إضافي لهم.",
            "ملف العميل لحظة الاستقبال: يرى الخبير التاريخ والتركيبة السابقة قبل البدء.",
            "تزامن مع الحسابات: كل خدمة مسجلة تنتقل فوراً إلى الفاتورة والعمولة.",
          ],
        },
        training: {
          title: "إتقان الفريق للزملاء الرقميين",
          desc: "برامج قصيرة وعملية تناسب عمل الصالة:",
          items: [
            "ورشة الاستقبال الذكي: إدارة الحجوزات والحوار مع العميل بجانب الوكلاء.",
            "ورشة المحتوى: إنتاج صور وتعليقات لأفضل أعمال الصالون بمساعدة الذكاء الاصطناعي.",
            "وحدة الاحترافية: حدود الاستشارة الآلية، إلزامية الزيارة الحضورية للحالات الطبية، وسرية العميل.",
          ],
        },
        dashboards: {
          title: "مراقبة الذكاء وولاء العملاء",
          desc: "اعرف ما يحققه الذكاء الاصطناعي فعلاً:",
          items: [
            "معدل عودة العملاء قبل تشغيل الولاء الذكي وبعده.",
            "دقة الاقتراحات: كم نسبة الاستشارات التي تحولت إلى حجوزات فعلية.",
            "الرضا والآراء في نظرة، مع تنبيه للحالات الحرجة.",
          ],
        },
        keyDeliverables: [
          "حزمة وكلاء استشارة البشرة والشعر والباقات",
          "محرك ولاء ذكي برسائل مخصصة",
          "دورة آراء مع تنبيه مبكر للعملاء غير الراضين",
          "تكامل ثنائي الاتجاه مع إنستغرام وواتساب",
          "حزمة تدريبية قصيرة لموظفي الاستقبال والخبراء",
        ],
        businessImpact: "استشارات أولية دون إجهاد الخبراء، عودة أعلى للعملاء عبر التذكيرات الذكية، واكتشاف مبكر للعملاء غير الراضين قبل نشر مراجعة سلبية.",
      },
      {
        id: "training",
        number: "٠٣",
        title: "أكاديمية الصالون الرقمية: فريق ينمو مع الذكاء الاصطناعي",
        englishTitle: "Salon AI Academy & Digital Skills",
        badge: "تدريب ومرافقة",
        accentColor: "purple",
        tagline: "من مكتب الاستقبال إلى كرسي الخبير؛ لكل دور مسار تعلم خاص",
        summary: "لن يأخذ الذكاء الاصطناعي كرسي أحد في صالونك، لكن الصالون الذي يتقن فريقه استخدامه سيستبق الآخرين. لدينا لكل دور مسار قصير وعملي: الاستقبال يحاور الوكلاء، الخبير يبني ملفات العملاء، والمالك يقرر بالأرقام.",
        agents: {
          title: "مدراء أذكياء لفريق الصالون",
          desc: "وكلاء يحولون التعلم إلى شيء ممتع:",
          items: [
            "مدرب الاستقبال (Reception Coach): محاكاة مكالمات ورسائل العملاء للتمرين بلا مخاطرة مع تغذية راجعة فورية.",
            "مساعد التركيبات (Formula Assistant): يتذكر تركيبات الصبغة والمواد لكل عميل مع بحث سريع في السجل.",
            "مدرب المحتوى (Content Coach): يساعد في إنتاج صور وفيديو لأفضل أعمال الصالون لإنستغرام.",
          ],
        },
        multiAgents: {
          title: "نظام تعلم جماعي",
          desc: "المعرفة لا تبقى على مكتب شخص واحد، بل تنتقل بين الجميع:",
          items: [
            "مكتبة الفريق: أفضل الرسائل والعروض والسيناريوهات الناجحة تُحفظ في قاعدة معرفة الصالون ويستخدمها الجميع.",
            "ورش أسبوعية قصيرة: سيناريو الأسبوع (مثل التعامل مع عميل مستعجل) وتمرين جماعي بنقاط.",
          ],
        },
        processOptimization: {
          title: "التعلم داخل العمل لا خارجه",
          desc: "تدريب لا يتنافس مع الورديات:",
          items: [
            "إرشاد في اللحظة: الوكيل يوجّه خطوة بخطوة بجانب الأداة نفسها التي يستخدمها الفريق.",
            "قوائم تحقق ذكية: كل دور يؤكد مهامه اليومية في النظام؛ فتختفي المتابعة اليدوية.",
            "شهادة إتمام: لكل عضو يكمل مسار دوره.",
          ],
        },
        training: {
          title: "الدورات الأساسية لأكاديمية الصالون",
          desc: "قصيرة ومركزة وبلا مصطلحات ثقيلة:",
          items: [
            "أساسيات الذكاء الاصطناعي للصالونات (٦ ساعات): ما هو، استخداماته الحقيقية، وحدوده.",
            "الاستقبال الذكي ورعاية العملاء (٨ ساعات): العمل مع وكيل الحجز والتذكيرات وأدوات الولاء.",
            "محتوى الصالون وعلامته بالذكاء الاصطناعي (٦ ساعات): إنتاج صور وفيديو وتعليقات لوسائل التواصل.",
            "ورشة المالكين (٤ ساعات): قراءة اللوحات، قياس العائد، وتخطيط النمو.",
            "ورش حضورية/عن بعد مخصصة: بحسب حجم صالونك وتخصصه.",
          ],
        },
        dashboards: {
          title: "تقرير نمو الفريق",
          desc: "شاهد أين يتحول التعلم إلى نتائج:",
          items: [
            "تقدم كل عضو في مساره الوظيفي.",
            "الاختصارات الحقيقية: الساعات الموفرة في العمل اليومي بعد كل وحدة.",
            "النتيجة النهائية: رضا العملاء وجودة الخدمة قبل التدريب وبعده.",
          ],
        },
        keyDeliverables: [
          "مسارات تعلم منفصلة للاستقبال والخبراء والمالك",
          "مكتبة جماعية للسيناريوهات والرسائل الناجحة",
          "شهادة إتمام لكل عضو في الفريق",
          "ورش أسبوعية قصيرة بمحتوى أصلي لصناعة التجميل",
          "دعم وتحديث للمحتوى التدريبي لمدة سنة",
        ],
        businessImpact: "فريق جاهز خلال أسابيع، اعتماد أقل على شخص واحد في الاستقبال، وتوحيد جودة الخدمة في كل الورديات.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق كامل، من أول رسالة إلى الموعد القادم",
      title: "عميل يدخل الصالون —",
      titleHighlight: "ماذا يفعل الوكلاء خلف الكواليس؟",
      description: "كل اتصال ورسالة وموعد في صالونك سلسلة. شاهد كيف يمضي رحلة العميل عندما تكون كل حلقة ذكية، من الرسالة الأولى إلى الزيارة القادمة:",
      steps: [
        {
          step: "الخطوة ١",
          agentName: "وكيل الرسائل والاستقبال",
          role: "First Contact Agent",
          action: "تُجاب رسالة العميل في أي ساعة من اليوم؛ الأسئلة المعتادة (السعر، العنوان، الخدمات) تُجاب فوراً وتُسجل طلبات الحجز.",
        },
        {
          step: "الخطوة ٢",
          agentName: "وكيل الحجز والجدولة",
          role: "Scheduling Agent",
          action: "بما يرى طاقة وتخصص كل خبير، يقترح أفضل وقت؛ إذا اكتملت الكراسي، تفعّل قائمة الانتظار.",
        },
        {
          step: "الخطوة ٣",
          agentName: "مستشار البشرة والشعر",
          role: "Beauty Advisor Agent",
          action: "قبل الزيارة، يطرح أسئلة مبسطة عن نوع البشرة والحساسيات والتاريخ، ويبني ملفاً أولياً كي يُصرف الوقت الحضوري للخدمة الأساسية.",
        },
        {
          step: "الخطوة ٤",
          agentName: "وكيل يوم الخدمة",
          role: "Service Day Agent",
          action: "تذكير بالموعد، تجهيز الملف والتركيبة السابقة للخبير، وتسجيل الخدمة والمواد المستهلكة بعد العمل.",
        },
        {
          step: "الخطوة ٥",
          agentName: "وكيل العودة والولاء",
          role: "Return & Loyalty Agent",
          action: "شكر بعد الخدمة، طلب رأي، جدولة الموعد القادم بحسب دورة الخدمة، وعروض مناسبة في المناسبات المناسبة.",
        },
      ],
    },
    comparison: {
      badge: "مقارنة حقيقية",
      title: "الاستقبال التقليدي للصالون مقابل",
      titleHighlight: "الاستقبال الذكي من ديجي نورون",
      subtitle: "نفس الصالون ونفس العملاء — مع فريق لا يتعب",
      headers: {
        feature: "موقف يومي",
        traditional: "الصالون التقليدي",
        diginoron: "الصالون الذكي مع وكلاء ديجي نورون",
      },
      rows: [
        {
          metric: "اتصال الساعة العاشرة ليلاً للحجز",
          traditional: "هاتف بلا جواب؛ العميل ينتقل إلى الصالون التالي",
          diginoron: "الوكيل يحجز فوراً ويرسل التأكيد",
        },
        {
          metric: "عميل يلغي حجزه",
          traditional: "يبقى الكرسي فارغاً ويتحمل الصالون الكلفة",
          diginoron: "يتوجه النظام فوراً لقائمة الانتظار ويملأ الفراغ",
        },
        {
          metric: "أسئلة متكررة عن الأسعار والعنوان",
          traditional: "وقت الاستقبال والخبراء يُصرف على جواب متطابقة",
          diginoron: "الوكيل يجيب ويحوّل الحالات الخاصة إلى إنسان",
        },
        {
          metric: "تاريخ الصبغات والتركيبات",
          traditional: "في ذاكرة الخبير أو دفتر ليس في المتناول أبداً",
          diginoron: "ملف رقمي بنظرة واحدة قبل البدء",
        },
        {
          metric: "عميل لم يعد منذ شهور",
          traditional: "لا أحد يتذكره حتى يأخذه منافس",
          diginoron: "وكيل الولاء يرسل الرسالة المناسبة في الوقت المناسب",
        },
        {
          metric: "حساب الخدمات وعمولات الخبراء",
          traditional: "دفاتر وآلات حاسبة ونقاشات آخر الليل",
          diginoron: "تسجيل آلي للخدمات والفواتير والعمولات دون أخطاء يدوية",
        },
        {
          metric: "بيانات عملاء صالونك",
          traditional: "على منصات خارجية؛ إذا رحلت المنصة رحلت البيانات",
          diginoron: "على خوادمك الخاصة؛ الملكية والسيطرة الكاملة معك",
        },
      ],
    },
    techSecurity: {
      badge: "بيانات العملاء هي سمعة الصالون",
      title: "أمن وملكية",
      titleHighlight: "البيانات على خوادمك الخاصة",
      description: "ملفات البشرة والشعر وصور قبل/بعد وقوائم العملاء هي أصول صالونك. نصمم المعمارية كي تبقى هذه الأصول داخل محيطك، ويبقى الوصول شفافاً، وحتى بعد انتهاء التعاون لا يبقى لك أي التزام تجاه منصة.",
      features: [
        {
          title: "استضافة على خادمك الخاص (On-Premise)",
          desc: "النظام بأكمله، من الحجز إلى ملفات العملاء، يعمل على خادم داخل منشأتك أو نسخة سحابية مخصصة باسم صالونك؛ البيانات التي تبقى ملكك.",
        },
        {
          title: "صلاحيات بحسب الدور",
          desc: "الاستقبال والخبراء والمالك لكل منهم رؤيته الخاصة؛ الصور وملفات العملاء ليست مفتوحة للجميع.",
        },
        {
          title: "نقل كامل للشيفرة والمعرفة",
          desc: "في نهاية المشروع، تُنقل الشيفرة والإعدادات وقاعدة المعرفة إلى صالونك؛ دون قفل اشتراك شهري إجباري.",
        },
        {
          title: "السرية وخصوصية العميل",
          desc: "الاستشارة الآلية لا تُعوض الزيارة الحضورية الطبية؛ تُدرَّس هذه الحدود للفريق أيضاً.",
        },
        {
          title: "النسخ الاحتياطي والاستعادة",
          desc: "نسخ احتياطية منتظمة للملفات والمواعيد؛ إذا حدث شيء، يفتح صالونك صباح الغد كأن شيئاً لم يكن.",
        },
        {
          title: "شفافية ردود الذكاء الاصطناعي",
          desc: "ردود الوكلاء قابلة للمراجعة؛ الردود الحساسة تمر بموافقة بشرية قبل الإرسال.",
        },
      ],
    },
    faq: {
      badge: "أسئلة يطرحها مالكو الصالونات",
      title: "إجابات قصيرة وواضحة",
      items: [
        {
          q: "صالوني صغير؛ هل تناسبني هذه الأنظمة أصلاً؟",
          a: "نعم؛ الصالونات الصغيرة والمتوسطة غالباً هي الأكثر استفادة لأن هذه الأدوات تُغني عن توظيف موظف استقبال إضافي. يمكنك البدء بالباقة الأساسية (حجز + تذكير) ثم الإضافة تدريجياً.",
        },
        {
          q: "عملائي يأتون من إنستغرام وواتساب؛ هل يحتاجون تطبيقاً جديداً؟",
          a: "لا. يجيب الوكلاء في المكان نفسه الذي يتواجد فيه عملاؤك: رسائل إنستغرام أو واتساب أو موقعك. العميل لا يثبت شيئاً ولا يتعلم تجربة جديدة.",
        },
        {
          q: "ماذا لو سألني العميل سؤالاً طبياً أو تخصصياً جداً؟",
          a: "الوكلاء مدربون على مجال التجميل ولا يقدمون نصائح طبية (مثل أمراض الجلد)؛ يوجهون العميل بلطف إلى استشارة حضورية أو طبيب. وتُشدد هذه الحدود في تدريب الفريق أيضاً.",
        },
        {
          q: "أين تُحفظ بيانات عملائنا؟",
          a: "على خوادمك الخاصة؛ إما خادم داخل منشأتك أو نسخة سحابية مخصصة باسم صالونك. لا نستخدم أي منصة مشتركة تحتفظ ببياناتك، والملكية في النهاية لك وحدك.",
        },
        {
          q: "كم يستغرق التشغيل وماذا يطلب فريقنا؟",
          a: "الباقة الأساسية (حجز، تذكير، إجابة) تُفعّل عادة خلال أسبوعين إلى ثلاثة. نحتاج من فريقك بضع ساعات فقط للتدريب وتعريف الخدمات؛ والباقي علينا.",
        },
        {
          q: "وإذا لم يعتد خبراؤنا على النظام؟",
          a: "لهذا وُجدت أكاديميتنا: مسارات قصيرة لكل دور، إرشاد في اللحظة بجانب الأدوات، وورش تمرين بلا مخاطرة. خبرتنا أن الفريق بعد أسابيع لا يعمل بدون النظام.",
        },
        {
          q: "كيف نبدأ ومن أين نأخذ السعر؟",
          a: "املأ النموذج في نهاية هذه الصفحة أو اتصل بالخط المباشر لصناعة التجميل. جلسة العرض والتقدير الأولي لصالونك مجانيان، ونقدم اقتراحاً دقيقاً بعد رؤية الوضع الفعلي للصالون.",
        },
      ],
    },
  },
};
