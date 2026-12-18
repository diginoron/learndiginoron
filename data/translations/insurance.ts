import { Locale } from "@/lib/i18n";

export interface InsuranceCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface InsurancePillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink" | "violet";
  agents: InsuranceCapabilityDetail;
  multiAgents: InsuranceCapabilityDetail;
  processOptimization: InsuranceCapabilityDetail;
  training: InsuranceCapabilityDetail;
  dashboards: InsuranceCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface InsuranceTranslations {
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
  pillars: InsurancePillarItem[];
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

export const INSURANCE_TRANSLATIONS: Record<Locale, InsuranceTranslations> = {
  fa: {
    metaTitle: "هوش مصنوعی برای بیمه، کارگزاری و شبکه فروش بیمه | دیجی نورون",
    metaDesc: "شرکت بیمه و کارگزاری خود را با دیجی نورون هوشمند کنید: صدور و تمدید خودکار بیمه‌نامه، رسیدگی سریع به خسارت، کشف تقلب، مشاور فروش بیمه و آموزش دیجیتال کارشناسان و شبکه فروش. استقرار امن On-Premise و واگذاری کامل سورس‌کد.",
    hero: {
      badge: "دپارتمان هوشمندسازی صنعت بیمه دیجی نورون",
      titleStart: "بیمه شما،",
      titleHighlight: "یک پشتیبان دیجیتال شبانه‌روزی",
      titleEnd: "که هنگام حادثه کنار مشتری می‌ایستد",
      description: "حادثه ساعت یک بامداد اتفاق می‌افتد؛ بیمه‌گذار باید بداند از کجا شروع کند. دیجی نورون برای شرکت‌های بیمه، کارگزاری‌ها و شبکه‌های فروش، هوش مصنوعی می‌سازد: صدور و تمدید بیمه‌نامه بدون کاغذبازی تکراری، ثبت حادثه و تشکیل پرونده در چند دقیقه، کارشناسی خسارت با عکس و سند، و هشدارهای تقلب پیش از پرداخت. همه‌چیز روی سرور خودتان، با مالکیت کامل داده‌های بیمه‌گذاران.",
      ctaConsultation: "جلسهٔ دموی رایگان برای شرکت بیمه من",
      ctaDirectLine: "خط ویژهٔ صنعت بیمه",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۲۴/۷", label: "ثبت حادثه و پاسخگویی بی‌وقفه", desc: "بیمه‌گذار در هر ساعتی حادثه را ثبت می‌کند و همان لحظه راهنمای قدم‌های بعدی را می‌گیرد" },
        { value: "-۷۰٪", label: "زمان رسیدگی به خسارت", desc: "پرونده از اولین پیام تا کارشناسی، بدون دوندگی بین شعبه‌ها و تماس‌های تکراری جلو می‌رود" },
        { value: "۵ دقیقه", label: "صدور بیمه‌نامهٔ ساده", desc: "استعلام، انتخاب پوشش و پرداخت حق‌بیمه در یک گفتگوی کوتاه کامل می‌شود" },
        { value: "۱۰۰٪", label: "مالکیت دادهٔ بیمه‌گذار", desc: "پرونده‌های خسارت و اطلاعات هویتی روی سرور شرکت شما می‌ماند؛ نه در پلتفرمی بیرونی" },
      ],
    },
    pillarsSection: {
      badge: "سه ستون راهکار دیجی نورون برای صنعت بیمه",
      title: "هوش مصنوعی، دقیقاً برای",
      titleHighlight: "چرخهٔ عمر یک بیمه‌نامه",
      subtitle: "از اولین استعلام برای خرید تا تمدید سال بعد، زنجیرهٔ بیمه از تماس‌های تکراری و پرونده‌های کاغذی پر است. ما همان زنجیره را هوشمند می‌کنیم: صدور و تمدید خودکار، رسیدگی خسارت با سند و مدرک، و شبکه فروش که با عدد و داده تصمیم می‌گیرد.",
      tabLabels: {
        all: "دیدن همهٔ راهکارها",
        automation: "۱. صدور، تمدید و پذیره‌نویسی هوشمند",
        agents: "۲. خسارت، پشتیبانی و کشف تقلب",
        training: "۳. شبکه فروش و آکادمی کارشناسان",
      },
      axesLabels: {
        agents: "ایجنت‌های مخصوص بیمه (Insurance Agents)",
        multiAgents: "تیم‌های چندعامله (Multi-Agent Swarms)",
        processOptimization: "بهینه‌سازی فرآیندها (BPA)",
        training: "آموزش دیجیتال کادر (Training)",
        dashboards: "تابلوی مدیریتی (Manager Dashboards)",
        deliverables: "چیزهایی که تحویل می‌گیرید",
        impact: "اثرش روی کسب‌وکار شما",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "صدور و تمدید بیمه‌نامه؛ بیمه‌ای که خودش سر وقت می‌رسد",
        englishTitle: "Policy Issuance & Renewal Automation",
        tagline: "از استعلام قیمت تا تمدید خودکار؛ بدون کاغذبازی و بدون فراموشی سررسید",
        badge: "صدور و تمدید خودکار",
        summary: "بیشتر مشتری‌های بیمه را نه قیمت، بلکه فراموشی از دست می‌دهیم: سررسید گذشت و بیمه‌نامه تمدید نشد. ما چرخهٔ صدور را به سیستمی هوشمند تبدیل می‌کنیم که همیشه بیدار است: استعلام نرخ و پوشش بلافاصله جواب می‌گیرد، مدارک جمع می‌شود، پیش‌فاکتور و پرداخت حق‌بیمه انجام می‌شود و یادآوری تمدید، پیش از سررسید به زبان مشتری می‌رسد.",
        accentColor: "violet",
        agents: {
          title: "ایجنت‌های صدور و تمدید بیمه‌نامه",
          desc: "دستیارهایی که در وب‌سایت، پیام‌رسان‌ها و کانال فروش شما می‌نشینند و خسته نمی‌شوند:",
          items: [
            "ایجنت استعلام و صدور (Issuance Agent): نرخ و پوشش رشته‌های مختلف (شخص ثالث، بدنه، درمان، عمر و آتش‌سوزی) را توضیح می‌دهد، مدارک را می‌گیرد و بیمه‌نامه را صادر می‌کند.",
            "ایجنت تمدید و سررسید (Renewal Agent): چند روز پیش از پایان بیمه‌نامه، پیام شخصی می‌فرستد، سوابق خسارت مشتری را یادآوری می‌کند و تمدید را همان‌جا می‌بندد.",
            "ایجنت پذیره‌نویسی اولیه (Underwriting Agent): پرسش‌های سلامت و ریسک را طبق چک‌لیست شرکت می‌پرسد، مغایرت‌ها را گیر می‌اندازد و پروندهٔ ناقص را پیش از صدور برمی‌گرداند.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین فروش، صدور و مالی",
          desc: "تیمی از ایجنت‌ها که کل چرخهٔ بیمه‌نامه را هماهنگ نگه می‌دارد:",
          items: [
            "تیم صدور روزانه: ایجنت صدور + ایجنت مالی + ایجنت کنترل مدارک؛ تا هیچ بیمه‌نامه‌ای با سند ناقص صادر نشود و حق‌بیمه همان روز تسویه شود.",
            "تیم سررسیدها: اگر مشتری تمدید نکرد یا حق‌بیمه دیر رسید، ایجنت‌ها اول پیام دوستانه می‌فرستند، بعد به کارشناس ارجاع می‌دهند و جریمهٔ دیرکرد را طبق سیاست شرکت محاسبه می‌کنند.",
            "تیم فروش گروهی: ایجنت‌های سازمانی، فهرست کارکنان شرکت مشتری را می‌خوانند، پوشش‌ها را پیشنهاد می‌دهند و صدور دسته‌جمعی را بدون مراجعهٔ حضوری جلو می‌برند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کارهای پشت‌صحنهٔ صدور",
          desc: "برای اینکه انرژی کارشناس صرف ریسک‌سنجی شود، نه تایپ دوبارهٔ اطلاعات:",
          items: [
            "پروندهٔ دیجیتال بیمه‌گذار: مشخصات هویتی، سوابق خسارت و پوشش‌های فعال در یک نگاه — برای هر تمدید و هر رشتهٔ تازه.",
            "استخراج مدارک با عکس و اسکن: کارت خودرو، سند مالکیت یا مدارک پزشکی از روی عکس خوانده و وارد فرم صدور می‌شود؛ بدون تایپ دستی.",
            "کنترل خودکار مغایرت‌ها: اگر تاریخ، کد ملی یا پلاک با سند نمی‌خواند، همان‌جا اصلاح از مشتری خواسته می‌شود، نه بعد از صدور در شعبه.",
          ],
        },
        training: {
          title: "آموزش کارشناس صدور برای کار با سیستم هوشمند",
          desc: "کارشناس صدور باید به سیستم اعتماد کند، نه از آن بترسد:",
          items: [
            "آموزش صدور در عمل: صدور یک بیمه‌نامهٔ واقعی از استعلام تا چاپ، قدم‌به‌قدم و با سناریوهای شعبهٔ شما.",
            "راهنمای کنترل مدارک: تشخیص سند ناقص یا دست‌کاری‌شده و ارجاع موارد خاص به کارشناس ارشد.",
            "پروتکل‌های سادهٔ امنیت: کدام اطلاعات بیمه‌گذار را می‌شود با کدام نقش دید و چه چیزی هرگز نباید در پیام‌رسان فرستاده شود.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر صدور و فروش",
          desc: "تصمیم مدیریتی باید با عدد گرفته شود، نه با حدس آخر ماه:",
          items: [
            "امروز: چند بیمه‌نامه صادر شد، چند تمدید در راه است، میانگین زمان صدور هر رشته.",
            "سررسیدهای نزدیک و مشتری‌هایی که در آستانهٔ لغو هستند؛ چند تماس نجات‌بخش لازم است.",
            "نرخ تبدیل استعلام به صدور برای هر کانال فروش؛ کدام کانال پول‌ساز است و کدام فقط هزینه می‌سازد.",
          ],
        },
        keyDeliverables: [
          "موتور استعلام و صدور غیرحضوری در وب‌سایت و پیام‌رسان‌ها",
          "سیستم یادآوری و تمدید خودکار بیمه‌نامه بر اساس سررسید",
          "ماژول پذیره‌نویسی اولیه و کنترل مدارک با سندخوانی",
          "پروندهٔ دیجیتال یکپارچهٔ بیمه‌گذار برای همهٔ رشته‌ها",
          "تابلوی مدیریتی زنده برای مدیر صدور و شبکه فروش",
        ],
        businessImpact: "صدور شبانه‌روزی بدون استخدام نیروی اضافه در شعبه، تمدیدهایی که سر وقت انجام می‌شوند و دیگر با فراموشی از دست نمی‌روند، و پایان تایپ دستی اطلاعات از روی عکس و کاغذ.",
      },
      {
        id: "agents",
        number: "02",
        title: "خسارت و پشتیبانی؛ از اولین تماس تا پرداخت حق بیمه‌گذار",
        englishTitle: "Claims & Customer Agents",
        tagline: "مشتری هنگام حادثه دنبال مقصر نیست؛ دنبال همراهی است که راه را نشانش بدهد",
        badge: "رسیدگی هوشمند به خسارت",
        summary: "لحظهٔ حادثه، اعتبار شرکت بیمه ساخته می‌شود. ایجنت‌های ما همان نقش همراه و راهنما را دیجیتال بازی می‌کنند: حادثه هر ساعتی ثبت می‌شود، عکس و سند همان‌جا گرفته می‌شود، کارشناس خسارت پرونده را با همهٔ مدارک می‌بیند و بیمه‌گذار در هر قدم می‌داند پرونده‌اش کجاست. موارد مشکوک هم پیش از پرداخت گیر می‌افتند، نه بعد از آن.",
        accentColor: "indigo",
        agents: {
          title: "ایجنت‌های خسارت و پشتیبانی مشتری",
          desc: "دستیارهایی که از ثبت حادثه تا پرداخت، مشتری را تنها نمی‌گذارند:",
          items: [
            "ایجنت ثبت حادثه (FNOL Agent): نوع حادثه را می‌فهمد، عکس و مدارک را مرحله‌به‌مرحله می‌گیرد و شماره پرونده می‌دهد؛ حتی ساعت دو بامداد.",
            "ایجنت پیگیری پرونده (Claims Tracker): وضعیت پرونده، مدارک ناقص و نتیجهٔ کارشناسی را هر لحظه به زبان ساده به بیمه‌گذار می‌گوید.",
            "ایجنت مشاور خسارت (Claims Advisor): برای خسارت‌های ساده، برآورد اولیه و مسیر پرداخت را توضیح می‌دهد و پرونده‌های پیچیده را به کارشناس انسانی می‌سپارد.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین ثبت، کارشناسی و پرداخت",
          desc: "تیمی از ایجنت‌ها که پرونده را بین واحدها هل می‌دهد، نه مشتری:",
          items: [
            "تیم رسیدگی خسارت: ایجنت ثبت + ایجنت مدارک + ایجنت کارشناسی؛ پروندهٔ ناقص همان روز برمی‌گردد و کارشناس با پروندهٔ کامل سر صحنه می‌رود.",
            "تیم کشف تقلب: مقایسهٔ عکس‌های خسارت‌های قبلی، الگوی تکراری حادثه و سندهای مشکوک؛ پروندهٔ پرریسک پیش از پرداخت برای بازبینی انسانی علامت می‌خورد.",
            "تیم پرداخت و رضایت: پس از تأیید، ایجنت‌ها پرداخت را پیگیری می‌کنند، رسید را می‌فرستند و تجربهٔ مشتری را برای بهبود فرآیند می‌سنجند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن مسیر پرپیچ‌وخم خسارت",
          desc: "پرونده نباید بین شعبه، کارشناس و مرکز تماس پاس‌کاری شود:",
          items: [
            "فرم حادثهٔ هوشمند: پرسش‌ها بر اساس نوع خسارت (تصادف، آتش‌سوزی، درمان، سرقت) تغییر می‌کند؛ مشتری سؤال بی‌ربط نمی‌بیند.",
            "خواندن سند و عکس: گزارش پلیس، فاکتور درمان و عکس خسارت خوانده و خلاصهٔ پرونده ساخته می‌شود؛ کارشناس از صفر شروع نمی‌کند.",
            "صف‌بندی خودکار پرونده‌ها: پرونده‌های ساده مستقیم جلو می‌روند و پرونده‌های سنگین اول روی میز کارشناس ارشد قرار می‌گیرند.",
          ],
        },
        training: {
          title: "آموزش کارشناس خسارت برای کار با پروندهٔ هوشمند",
          desc: "تجربهٔ کارشناس ارشد باید به همهٔ تیم منتقل شود، نه فقط در حافظهٔ یک نفر بماند:",
          items: [
            "آموزش پرونده‌خوانی سریع: دیدن خلاصه، سندهای کلیدی و ریسک تقلب در یک نگاه، به‌جای ورق‌زدن ده‌ها صفحه.",
            "سناریوهای خسارت: تصادف زنجیره‌ای، آتش‌سوزی منزل، بستری درمان تکمیلی؛ قدم‌به‌قدم با پروندهٔ نمونه.",
            "آداب گفتگو در بحران: پاسخ‌گویی به مشتری مضطرب و ارجاع درستِ موارد حساس به انسان، نه ارسال پیام آمادهٔ سرد.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر خسارت و عملیات",
          desc: "پروندهٔ گیرکرده باید پیش از شکایت مشتری دیده شود:",
          items: [
            "پرونده‌های باز بر اساس عمر و مرحله: کدام پرونده امروز باید تکان بخورد تا به شکایت نرسد.",
            "میانگین زمان رسیدگی هر رشته و هر شعبه؛ گلوگاه واقعی کجاست، در ثبت یا در کارشناسی.",
            "پرونده‌های علامت‌خورده برای تقلب و نتیجهٔ بازبینی؛ چقدر خسارت پیش از پرداخت برگشت.",
          ],
        },
        keyDeliverables: [
          "سامانهٔ ثبت حادثه و تشکیل پروندهٔ غیرحضوری ۲۴/۷",
          "ایجنت پیگیری پروندهٔ خسارت برای بیمه‌گذار در هر مرحله",
          "ماژول کشف تقلب و علامت‌گذاری پرونده‌های پرریسک",
          "خلاصه‌سازی خودکار سند و عکس خسارت برای کارشناس",
          "تابلوی مدیریتی زنده برای مدیر خسارت و شعبه‌ها",
        ],
        businessImpact: "خسارت‌هایی که سریع‌تر به نتیجه می‌رسند و مشتری را کمتر در راهروهای اداری نگه می‌دارند، پرداخت‌هایی که پیش از تقلب متوقف می‌شوند، و کارشناسی که وقت اصلی‌اش صرف تصمیم می‌شود، نه جمع‌کردن کاغذ.",
      },
      {
        id: "training",
        number: "03",
        title: "شبکه فروش و آکادمی کارشناسان؛ دانشی که در دفتر یک نفر نمی‌ماند",
        englishTitle: "Agent Academy & Sales Enablement",
        tagline: "نماینده‌ای که محصول را بلد باشد، خودش بهترین کانال فروش شماست",
        badge: "آکادمی دیجیتال شبکه فروش",
        summary: "بیمه محصولی است که باید توضیح داده شود، نه فقط فروخته شود. ایجنت‌های آموزش ما دانش صدور، خسارت و شرایط رشته‌ها را در جیب هر نماینده و کارشناس می‌گذارند: پاسخ پرسش مشتری در جلسهٔ فروش، راهنمای قدم‌به‌قدم پروندهٔ خسارت و دوره‌های کوتاه برای محصولات تازه. مدیر هم می‌بیند چه کسی کجا گیر کرده است.",
        accentColor: "emerald",
        agents: {
          title: "دستیار دانش و فروش برای شبکهٔ شما",
          desc: "دانش شرکت نباید روی میز یک کارشناس بماند؛ باید در دست همه بچرخد:",
          items: [
            "دستیار پاسخ نماینده (Sales Copilot): شمول، استثنا و سقف تعهد هر رشته را همان لحظهٔ گفتگو با مشتری پیدا و خلاصه می‌کند.",
            "مربی پروندهٔ خسارت (Claims Coach): قدم‌های رسیدگی هر رشته را سناریو‌به‌سناریو آموزش می‌دهد و اشتباه‌های پرتکرار را گوشزد می‌کند.",
            "ایجنت معرفی محصول تازه (Product Coach): پوشش‌های جدید را با مثال واقعی مشتری آموزش می‌دهد و پرسش‌های رایج نماینده را جواب می‌دهد.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین آموزش، فروش و پشتیبانی میدانی",
          desc: "تیمی از ایجنت‌ها که شبکه فروش را زنده نگه می‌دارد:",
          items: [
            "تیم توانمندسازی نماینده: ایجنت دانش + ایجنت تمرین فروش؛ نماینده قبل از جلسهٔ واقعی، سناریوی مشتری سخت را تمرین می‌کند.",
            "تیم پشتیبانی شعبه: پرسش‌های تکراری شعب پاسخ می‌گیرد و موارد تازه را به کارشناس ارشد می‌سپارد؛ صف پاسخ‌گویی خالی می‌شود.",
            "تیم سنجش یادگیری: آزمون کوتاه بعد از هر محصول تازه و گزارش آمادگی هر نماینده برای مدیر منطقه.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن انتقال تجربه در شرکت",
          desc: "سال‌ها تجربهٔ کارشناس ارشد باید دارایی شرکت شود، نه راز شخصی او:",
          items: [
            "بانک دانش شرکت: آیین‌نامه‌ها، شرایط عمومی رشته‌ها و رویه‌های داخلی در یک جستجوی ساده پیدا می‌شوند؛ نه در فایل‌های پراکنده.",
            "مستندسازی تجربهٔ خسارت: تصمیم‌های مهم کارشناسان به صورت پروندهٔ نمونه ثبت می‌شود تا نیروی تازه از اشتباه‌های گذشته یاد بگیرد.",
            "چک‌لیست دیجیتال شعبه: هر نقش کارهای روزانه‌اش را در سیستم تیک می‌زند؛ نظارت دستی و گزارش‌نویسی آخر ماه حذف می‌شود.",
          ],
        },
        training: {
          title: "برنامهٔ آموزشی عملی برای شبکه فروش و کارشناسان",
          desc: "آموزش وقتی جواب می‌دهد که به کار روزانه بچسبد:",
          items: [
            "کارگاه فروش محصول: از نیازسنجی مشتری تا بستن تمدید، با تمرین گفتگوی واقعی و بازخورد همان لحظه.",
            "دورهٔ خسارت برای نمایندگان: چه سندی لازم است، کجا باید مشتری را راهنمایی کنند و کجا باید پرونده را به شعبه بسپارند.",
            "آموزش مدیران منطقه: خواندن تابلو، تشخیص نمایندهٔ نیازمند همراهی و برنامه‌ریزی ویزیت بر اساس دادهٔ سررسید.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر شبکه و آموزش",
          desc: "مدیریت شبکه فروش یعنی دیدن زودهنگام مسئله، نه شنیدن آن در پایان فصل:",
          items: [
            "عملکرد هر نماینده و هر شعبه: صدور، تمدید و نرخ لغو؛ مقایسهٔ منصفانه بر اساس منطقه و بازار.",
            "وضعیت آموزش: چه کسی محصول تازه را یاد گرفته و چه کسی هنوز به همراهی نیاز دارد.",
            "پرسش‌های پرتکرار نمایندگان؛ اگر همه یک سؤال را می‌پرسند، مشکل از دانش است یا از خود محصول و فرآیند.",
          ],
        },
        keyDeliverables: [
          "دستیار دانش بیمه برای نمایندگان و کارشناسان در همهٔ کانال‌ها",
          "آکادمی دیجیتال با سناریوهای فروش و خسارت و آزمون کوتاه",
          "بانک دانش یکپارچهٔ آیین‌نامه‌ها و رویه‌های صدور و خسارت",
          "مربی تمرین فروش برای نمایندگان پیش از جلسهٔ واقعی",
          "تابلوی مدیریتی عملکرد شبکه، آموزش و تمدید",
        ],
        businessImpact: "نماینده‌ای که سریع جواب می‌دهد و درست راهنمایی می‌کند، کارشناسی که کمتر پرونده را برمی‌گرداند، و مدیری که پیش از افت فروش، علت را می‌بیند و همان‌جا اصلاح می‌کند.",
      },
    ],
    multiAgentOrchestration: {
      badge: "هماهنگی چندایجنتی در صنعت بیمه",
      title: "پرونده‌ای که خودش راه می‌رود —",
      titleHighlight: "از حادثه تا پرداخت",
      description: "در بیمه، مشتری نباید بین ثبت حادثه، کارشناسی، شعبه و مالی پاس‌کاری شود. ایجنت‌های دیجی نورون پرونده را از اولین پیام تا پرداخت هماهنگ جلو می‌برند و انسان فقط جاهایی دخالت می‌کند که تصمیم واقعی لازم است.",
      steps: [
        { step: "قدم ۱", agentName: "ایجنت ثبت حادثه", role: "دریافت حادثه و مدارک", action: "نوع حادثه را می‌فهمد، عکس و سند را مرحله‌به‌مرحله می‌گیرد و شماره پرونده می‌دهد؛ در هر ساعت از شبانه‌روز." },
        { step: "قدم ۲", agentName: "ایجنت مدارک و کنترل", role: "کامل‌کردن پرونده پیش از کارشناسی", action: "سندها را می‌خواند، مغایرت‌ها را پیدا می‌کند و خلاصهٔ پرونده را برای کارشناس می‌سازد تا پروندهٔ ناقص جلو نرود." },
        { step: "قدم ۳", agentName: "ایجنت کارشناسی خسارت", role: "برآورد و ارزیابی خسارت", action: "خسارت‌های ساده را برآورد می‌کند، پرونده‌های سنگین را با خلاصه و مدارک کامل روی میز کارشناس ارشد می‌گذارد." },
        { step: "قدم ۴", agentName: "ایجنت کشف تقلب و ریسک", role: "علامت‌گذاری پیش از پرداخت", action: "الگوی تکراری حادثه و سند مشکوک را پیدا می‌کند و پروندهٔ پرریسک را پیش از پرداخت برای بازبینی انسانی نگه می‌دارد." },
        { step: "قدم ۵", agentName: "ایجنت پرداخت و رضایت", role: "تسویه و یادگیری از تجربه مشتری", action: "پس از تأیید نهایی، پرداخت را پیگیری و رسید را ارسال می‌کند و بازخورد مشتری را برای بهبود رسیدگی بعدی ثبت می‌کند." },
      ],
    },
    comparison: {
      badge: "مقایسهٔ واقعی",
      title: "همان شرکت بیمه، همان بیمه‌گذاران —",
      titleHighlight: "اما با تیمی که پرونده را جلو می‌برد",
      subtitle: "تفاوت در سرعت و دقتِ کارهایی است که هر روز در شرکت بیمه تکرار می‌شوند؛ نه در شعارهای تبلیغاتی.",
      headers: {
        feature: "موقعیت روزمره",
        traditional: "شرکت بیمه سنتی",
        diginoron: "بیمه هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        { metric: "ثبت حادثه ساعت ۱ بامداد", traditional: "تلفن بی‌جواب؛ بیمه‌گذار تا صبح سرگردان", diginoron: "ایجنت حادثه را ثبت می‌کند، مدارک را می‌گیرد و شماره پرونده می‌دهد" },
        { metric: "تمدید بیمه‌نامه در سررسید", traditional: "اگر نماینده یادش بیفتد؛ وگرنه مشتری می‌رود", diginoron: "یادآوری شخصی پیش از سررسید و تمدید همان‌جا در گفتگو" },
        { metric: "پروندهٔ ناقص خسارت", traditional: "کارشناس بعد از چند روز برمی‌گرداند؛ مسیر از نو", diginoron: "کنترل مدارک همان روز؛ اصلاح از مشتری همان‌جا خواسته می‌شود" },
        { metric: "خسارت ساختگی و تکراری", traditional: "اغلب بعد از پرداخت فهمیده می‌شود", diginoron: "الگوی مشکوک پیش از پرداخت علامت می‌خورد و برای بازبینی می‌رود" },
        { metric: "پاسخ نماینده به پرسش مشتری", traditional: "منتظر جواب شعبه و دفتر مرکزی", diginoron: "دستیار دانش، شمول و استثنای پوشش را در همان جلسه می‌دهد" },
        { metric: "بیمه‌گذارِ ناراضی از رسیدگی", traditional: "اولین جایش سایت‌های نظردهی و شکایت است", diginoron: "ایجنت نارضایتی را در گفتگو می‌گیرد و فوراً به مدیر می‌رساند" },
        { metric: "بیمه‌گذار سال بعد", traditional: "مثل مشتری تازه برخورد می‌شود؛ سابقه دیده نمی‌شود", diginoron: "پروندهٔ پوشش و سابقهٔ خسارت باز است و تمدید شخصی پیشنهاد می‌شود" },
        { metric: "داده‌های بیمه‌گذاران", traditional: "در سیستم‌های پراکنده و کاغذی؛ با رفتن نیرو، دانش هم می‌رود", diginoron: "روی سرور خودتان؛ مالکیت و کنترل کامل با شرکت شما" },
      ],
    },
    techSecurity: {
      badge: "امنیت و مالکیت",
      title: "داده‌های بیمه‌گذاران روی سرور خودتان",
      titleHighlight: "",
      description: "پروندهٔ خسارت، مدارک هویتی و سوابق پزشکی و مالی بیمه‌گذاران، دارایی شرکت شماست. ما معماری را طوری می‌سازیم که این دارایی داخل مرزهای شرکت بماند، دسترسی‌ها شفاف باشد و حتی بعد از پایان همکاری، هیچ وابستگی به ما نداشته باشید.",
      features: [
        { title: "استقرار On-Premise واقعی", desc: "ایجنت‌ها روی سرور داخل شرکت یا سرور ابری اختصاصی خودتان اجرا می‌شوند؛ داده‌ای که می‌ماند، مال شماست." },
        { title: "دسترسی بر اساس نقش", desc: "صدور، خسارت، فروش و مدیریت هر کدام دید خودشان را دارند؛ مدارک پزشکی و مالی همه‌چیز برای همه باز نیست." },
        { title: "واگذاری کامل کد و دانش", desc: "در پایان پروژه، سورس‌کد، تنظیمات و پایگاه دانش به شرکت شما منتقل می‌شود؛ بدون قفل اشتراک ماهانهٔ اجباری." },
        { title: "حریم خصوصی بیمه‌گذار", desc: "اطلاعات هویتی و سوابق خسارت با حداقل دسترسی نگهداری می‌شود و پاسخ‌های ایجنت هیچ دادهٔ خصوصی‌ای را افشا نمی‌کند." },
        { title: "پشتیبان‌گیری و بازیابی", desc: "نسخهٔ پشتیبان منظم از پرونده‌ها و بیمه‌نامه‌ها؛ اگر اتفاقی افتاد، شرکت فردا صبح مثل دیروز سرپاست." },
        { title: "شفافیت تصمیم‌های هوش مصنوعی", desc: "پیشنهاد ایجنت برای پرداخت یا علامت تقلب قابل بازبینی است؛ تصمیم نهایی پرداخت همیشه با کارشناس انسانی می‌ماند." },
      ],
    },
    faq: {
      badge: "سوال‌هایی که مدیران بیمه می‌پرسند",
      title: "پاسخ کوتاه و روشن",
      items: [
        { q: "ما کارگزاری کوچک هستیم، نه شرکت بیمه؛ این سیستم‌ها به ما هم می‌خورد؟", a: "بله؛ کارگزاری‌ها و نمایندگی‌های کوچک بیشترین سود را می‌برند، چون جای استخدام نیروی اضافه برای صدور و پیگیری خسارت را می‌بندند و تمدید خودکار جای بخشی از تماس‌های تکراری را می‌گیرد. از پکیج پایه (ثبت حادثه + تمدید) شروع کنید و مرحله‌به‌مرحله اضافه کنید." },
        { q: "با سیستم صدور و خسارت فعلی ما (نرم‌افزارهای رایج بیمه) وصل می‌شود؟", a: "بله؛ طراحی به‌گونه‌ای است که با سیستم صدور، خسارت و حسابداری موجود شما هماهنگ شود یا اگر سیستم یکپارچه ندارید، ماژول‌های داخلی خودمان را ارائه کنیم. در جلسهٔ دمو وضعیت فعلی شرکت شما را بررسی می‌کنیم." },
        { q: "تصمیم نهایی پرداخت خسارت با هوش مصنوعی است یا انسان؟", a: "با انسان. ایجنت‌ها پرونده را کامل می‌کنند، برآورد می‌دهند و موارد مشکوک را علامت می‌زنند؛ تأیید و پرداخت همیشه با کارشناس و مدیر خسارت می‌ماند و همهٔ پیشنهادها قابل بازبینی و ثبت دلیل هستند." },
        { q: "بیمه‌گذار برای ثبت حادثه باید اپ خاصی نصب کند؟", a: "نه. ایجنت‌ها همان‌جا که بیمه‌گذار هست پاسخ می‌دهند: وب‌سایت شرکت، واتساپ، تلگرام یا پیام داخل سایت. ثبت حادثه و ارسال مدارک از همان گفتگو انجام می‌شود." },
        { q: "داده‌های بیمه‌گذاران کجا ذخیره می‌شود؟", a: "روی سرور خودتان؛ یا سرور داخل شرکت، یا سرور ابری اختصاصی به نام شرکت بیمه. مدارک هویتی و پزشکی با حداقل دسترسی نگهداری می‌شود و در پایان، مالکیت کامل با شماست." },
        { q: "راه‌اندازی چقدر طول می‌کشد و تیم ما باید چه کند؟", a: "پکیج پایه (ثبت حادثه، تمدید خودکار و دستیار دانش نماینده) معمولاً در دو تا چهار هفته فعال می‌شود. از تیم شما فقط چند ساعت برای آموزش و تعریف رشته‌ها و رویه‌ها وقت می‌گیریم؛ بقیهٔ کار با ما است." },
        { q: "هزینهٔ دمو و مشاوره چقدر است؟", a: "جلسهٔ دمو و بررسی وضعیت فعلی شرکت شما رایگان است و بعد از دیدن وضعیت واقعی، پیشنهاد دقیق می‌دهیم." },
      ],
    },
  },
  en: {
    metaTitle: "AI for Insurance, Brokers & Agent Networks | DigiNoron",
    metaDesc: "Make your insurer or brokerage smarter with DigiNoron: automated policy issuance and renewal, faster claims, fraud detection, sales advisors and digital training for adjusters and agent networks. Secure On-Premise deployment with full source-code transfer.",
    hero: {
      badge: "DigiNoron Insurance Industry AI Department",
      titleStart: "Your insurer,",
      titleHighlight: "a 24/7 digital companion",
      titleEnd: "that stands by the customer when disaster strikes",
      description: "Accidents happen at 1 a.m.; the policyholder needs to know where to start. DigiNoron builds AI for insurers, brokerages and agent networks: paperless-first issuance and renewal, incident intake and claim files in minutes, photo-and-document-based loss assessment, and fraud alerts before payment. Everything runs on your own servers, with full ownership of policyholder data.",
      ctaConsultation: "Book a free demo for my insurer",
      ctaDirectLine: "Insurance industry direct line",
      phone: "02188252497",
      stats: [
        { value: "24/7", label: "Round-the-clock intake & answers", desc: "Policyholders report incidents at any hour and instantly get the next steps" },
        { value: "-70%", label: "Claims handling time", desc: "A file moves from first message to assessment without branch-hopping and repeat calls" },
        { value: "5 min", label: "Simple policy issuance", desc: "Quote, cover selection and premium payment finish in one short conversation" },
        { value: "100%", label: "Policyholder data ownership", desc: "Claim files and identity documents stay on your company servers, not an outside platform" },
      ],
    },
    pillarsSection: {
      badge: "Three DigiNoron solution pillars for insurance",
      title: "AI, built precisely for",
      titleHighlight: "the life cycle of a policy",
      subtitle: "From the first quote request to next year's renewal, the insurance chain is full of repeat calls and paper files. We make that chain smart: automated issuance and renewal, document-backed claims, and a sales network that decides with numbers and data.",
      tabLabels: {
        all: "View all solutions",
        automation: "1. Smart issuance, renewal & underwriting",
        agents: "2. Claims, support & fraud detection",
        training: "3. Agent network & adjuster academy",
      },
      axesLabels: {
        agents: "Insurance Agents",
        multiAgents: "Multi-Agent Swarms",
        processOptimization: "Process Optimization (BPA)",
        training: "Staff Digital Training",
        dashboards: "Manager Dashboards",
        deliverables: "What you receive",
        impact: "Business impact",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Issuance & Renewal — a Policy That Arrives on Time by Itself",
        englishTitle: "Policy Issuance & Renewal Automation",
        tagline: "From quote to auto-renewal; no paperwork, no forgotten expiry dates",
        badge: "Automated issuance & renewal",
        summary: "Insurers lose most customers not to price, but to forgetfulness: the expiry passed and the policy never renewed. We turn issuance into a smart system that never sleeps: quotes and covers answered instantly, documents collected, premium invoiced and paid, and a renewal reminder in the customer's own language before expiry.",
        accentColor: "violet",
        agents: {
          title: "Issuance & Renewal Agents",
          desc: "Assistants that sit on your website, messengers and sales channels and never tire:",
          items: [
            "Issuance Agent: explains rates and covers across lines (third-party, comprehensive, health, life, fire), collects documents and issues the policy.",
            "Renewal Agent: sends a personal reminder days before expiry, recalls the customer's claims history and closes the renewal right there.",
            "Initial Underwriting Agent: asks health and risk questions from your company's checklist, flags mismatches and returns incomplete files before issuance.",
          ],
        },
        multiAgents: {
          title: "Coordination across sales, issuance and finance",
          desc: "A team of agents that keeps the whole policy cycle in sync:",
          items: [
            "Daily issuance team: issuance + finance + document-control agents, so no policy is issued with missing documents and premiums settle the same day.",
            "Expiry team: if premiums are late or renewals stall, agents send a friendly nudge first, escalate to a human expert, and calculate late fees per company policy.",
            "Group sales team: corporate agents read the client company's staff list, propose covers and run bulk issuance with no branch visits.",
          ],
        },
        processOptimization: {
          title: "Simplifying the back office of issuance",
          desc: "So expert time goes to risk assessment, not re-typing data:",
          items: [
            "Digital policyholder file: identity details, claims history and active covers in one view — for every renewal and every new line.",
            "Photo & scan document extraction: vehicle cards, ownership deeds and medical documents are read from photos into the issuance form, no manual typing.",
            "Automatic mismatch control: if a date, national ID or plate disagrees with the document, correction is requested on the spot — not after issuance at the branch.",
          ],
        },
        training: {
          title: "Training issuance staff to work with the smart system",
          desc: "Issuance staff must trust the system, not fear it:",
          items: [
            "Issuance in practice: one real policy from quote to print, step by step, with your branches' scenarios.",
            "Document-control guide: spotting incomplete or forged documents and escalating special cases to senior experts.",
            "Simple security protocols: which policyholder data each role may see, and what must never be sent over messengers.",
          ],
        },
        dashboards: {
          title: "Manager dashboard for issuance & sales",
          desc: "Management decisions should be made with numbers, not end-of-month guesses:",
          items: [
            "Today: policies issued, renewals in the pipeline, average issuance time per line.",
            "Upcoming expiries and customers about to lapse; how many rescue calls are needed.",
            "Quote-to-issuance conversion per sales channel; which channel earns and which only costs.",
          ],
        },
        keyDeliverables: [
          "Remote quote & issuance engine on website and messengers",
          "Automatic expiry reminders and renewal system",
          "Initial underwriting module with document reading & control",
          "Unified digital policyholder file across all lines",
          "Live manager dashboard for issuance and the agent network",
        ],
        businessImpact: "Round-the-clock issuance with no extra branch headcount, renewals that happen on time instead of dying of forgetfulness, and an end to manual re-typing from photos and paper.",
      },
      {
        id: "agents",
        number: "02",
        title: "Claims & Support — From First Call to Money in the Policyholder's Hand",
        englishTitle: "Claims & Customer Agents",
        tagline: "At the moment of the accident, customers do not look for blame; they look for a guide",
        badge: "Smart claims handling",
        summary: "Company reputation is made at the moment of the incident. Our agents play that companion-and-guide role digitally: incidents reported at any hour, photos and documents collected on the spot, adjusters seeing complete files, and policyholders knowing exactly where their claim stands at every step. Suspicious cases are caught before payment, not after it.",
        accentColor: "indigo",
        agents: {
          title: "Claims & Customer Support Agents",
          desc: "Assistants that do not leave the customer alone from intake to payment:",
          items: [
            "FNOL Agent: understands the incident type, collects photos and documents step by step and issues a claim number — even at 2 a.m.",
            "Claims Tracker: tells the policyholder the claim status, missing documents and assessment result in plain language at any moment.",
            "Claims Advisor: explains preliminary estimates and the payment path for simple claims, and hands complex files to human adjusters.",
          ],
        },
        multiAgents: {
          title: "Coordination across intake, assessment and payment",
          desc: "A team of agents that pushes the file between departments, not the customer:",
          items: [
            "Claims handling team: intake + documents + assessment agents; incomplete files bounce back the same day and adjusters arrive with complete files.",
            "Fraud detection team: compares photos of prior claims, repeat incident patterns and suspicious documents; high-risk files are flagged for human review before payment.",
            "Payment & satisfaction team: after approval, agents chase the payment, send the receipt and measure the experience to improve the next claim.",
          ],
        },
        processOptimization: {
          title: "Simplifying the winding road of a claim",
          desc: "A file should not be passed between branch, adjuster and call center:",
          items: [
            "Smart incident form: questions adapt to the claim type (accident, fire, health, theft); customers never see irrelevant questions.",
            "Document & photo reading: police reports, medical invoices and damage photos are read and a case summary is built; adjusters do not start from zero.",
            "Automatic file triage: simple claims flow straight through, heavy files land first on the senior adjuster's desk.",
          ],
        },
        training: {
          title: "Training adjusters for the smart claim file",
          desc: "A senior adjuster's experience should transfer to the whole team, not die in one memory:",
          items: [
            "Fast file reading: summary, key documents and fraud risk in one view instead of flipping through dozens of pages.",
            "Claim scenarios: multi-car accidents, house fires, supplementary health hospitalization — step by step with sample files.",
            "Communication in a crisis: answering distressed customers and correctly escalating sensitive cases to humans instead of cold templated replies.",
          ],
        },
        dashboards: {
          title: "Dashboard for claims & operations managers",
          desc: "A stuck file must be seen before the customer complains:",
          items: [
            "Open claims by age and stage: which file must move today so it never becomes a complaint.",
            "Average handling time per line and branch; where is the real bottleneck, intake or assessment.",
            "Fraud-flagged claims and review outcomes; how much loss was stopped before payment.",
          ],
        },
        keyDeliverables: [
          "24/7 remote incident intake and claim-file creation",
          "Claim-status agent for policyholders at every stage",
          "Fraud detection module flagging high-risk claims",
          "Automatic summarization of claim documents and photos for adjusters",
          "Live dashboard for claims managers and branches",
        ],
        businessImpact: "Claims that reach a decision faster and keep customers out of administrative corridors, payments stopped before fraud goes through, and adjusters spending their prime time on decisions instead of gathering paper.",
      },
      {
        id: "training",
        number: "03",
        title: "Agent Network & Adjuster Academy — Knowledge That Does Not Stay in One Desk",
        englishTitle: "Agent Academy & Sales Enablement",
        tagline: "An agent who truly knows the product is your best sales channel",
        badge: "Digital academy for the agent network",
        summary: "Insurance is a product that must be explained, not merely sold. Our training agents put issuance, claims and line conditions into every agent's and adjuster's pocket: answering customer questions mid-sale, step-by-step claim guides, and short courses for new products. Managers see who is stuck where.",
        accentColor: "emerald",
        agents: {
          title: "Knowledge & sales assistant for your network",
          desc: "Company knowledge should not sit on one expert's desk; it should circulate:",
          items: [
            "Sales Copilot for agents: finds inclusions, exclusions and coverage caps at the very moment of the customer conversation and summarizes them.",
            "Claims Coach: teaches the handling steps of each line scenario by scenario and calls out recurring mistakes.",
            "New Product Coach: teaches new covers with real customer examples and answers agents' frequent questions.",
          ],
        },
        multiAgents: {
          title: "Coordination across training, sales and field support",
          desc: "A team of agents that keeps the sales network alive:",
          items: [
            "Agent enablement team: knowledge + sales-practice agents; agents rehearse the tough-customer scenario before the real meeting.",
            "Branch support team: answers recurring branch questions and hands novel cases to senior experts; the answer queue empties.",
            "Learning measurement team: a short quiz after every new product and a readiness report per agent for the regional manager.",
          ],
        },
        processOptimization: {
          title: "Simplifying knowledge transfer inside the company",
          desc: "A senior adjuster's years of experience must become a company asset, not a personal secret:",
          items: [
            "Company knowledge bank: regulations, general policy conditions and internal procedures in one simple search — not scattered files.",
            "Documenting claims experience: key adjuster decisions are kept as sample files so new hires learn from past mistakes.",
            "Digital branch checklists: every role ticks off daily tasks in the system; manual supervision and month-end reporting disappear.",
          ],
        },
        training: {
          title: "A practical curriculum for the agent network & adjusters",
          desc: "Training works when it sticks to daily work:",
          items: [
            "Product sales workshop: from customer needs analysis to closing the renewal, with real-conversation practice and instant feedback.",
            "Claims course for agents: which documents are needed, where to guide the customer and where to hand the file to the branch.",
            "Regional manager training: reading dashboards, spotting agents who need support and planning visits from expiry data.",
          ],
        },
        dashboards: {
          title: "Dashboard for network & training managers",
          desc: "Managing a sales network means seeing problems early, not hearing about them at season's end:",
          items: [
            "Performance per agent and branch: issuance, renewal and lapse rate; fair comparison by region and market.",
            "Training status: who has learned the new product and who still needs accompaniment.",
            "Agents' most frequent questions; if everyone asks the same thing, is the problem knowledge, or the product and process itself.",
          ],
        },
        keyDeliverables: [
          "Insurance knowledge assistant for agents and adjusters on every channel",
          "Digital academy with sales and claims scenarios and short quizzes",
          "Unified knowledge bank of regulations and issuance/claims procedures",
          "Sales-practice coach for agents before real meetings",
          "Management dashboard for network performance, training and renewals",
        ],
        businessImpact: "Agents who answer fast and guide correctly, adjusters who bounce fewer files, and managers who see the cause before sales drop and fix it on the spot.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Multi-agent coordination in insurance",
      title: "A File That Walks by Itself —",
      titleHighlight: "From Incident to Payment",
      description: "In insurance, the customer should not be passed between intake, assessment, the branch and finance. DigiNoron agents carry the file from the first message to payment, and humans intervene only where a real decision is needed.",
      steps: [
        { step: "Step 1", agentName: "Incident Intake Agent", role: "Receiving the incident and documents", action: "Understands the incident type, collects photos and documents step by step and issues a claim number, at any hour." },
        { step: "Step 2", agentName: "Documents & Control Agent", role: "Completing the file before assessment", action: "Reads the documents, finds mismatches and builds the case summary for the adjuster so incomplete files never move forward." },
        { step: "Step 3", agentName: "Loss Assessment Agent", role: "Estimation and damage evaluation", action: "Estimates simple losses and places heavy files, with summaries and complete documents, on the senior adjuster's desk." },
        { step: "Step 4", agentName: "Fraud & Risk Agent", role: "Flagging before payment", action: "Finds repeat incident patterns and suspicious documents, and holds high-risk files for human review before any payment." },
        { step: "Step 5", agentName: "Payment & Satisfaction Agent", role: "Settlement and learning from the experience", action: "After final approval, chases the payment, sends the receipt and records customer feedback to improve the next claim." },
      ],
    },
    comparison: {
      badge: "A real comparison",
      title: "The same insurer, the same policyholders —",
      titleHighlight: "but with a team that moves the file",
      subtitle: "The difference is in the speed and accuracy of the work repeated every day inside an insurer, not in advertising slogans.",
      headers: {
        feature: "Everyday situation",
        traditional: "Traditional insurer",
        diginoron: "Smart insurer with DigiNoron agents",
      },
      rows: [
        { metric: "Incident reported at 1 a.m.", traditional: "Unanswered phone; the policyholder waits until morning", diginoron: "The agent registers the incident, collects documents and issues a claim number" },
        { metric: "Policy renewal at expiry", traditional: "Only if the agent remembers; otherwise the customer leaves", diginoron: "A personal reminder before expiry and renewal closed right in the chat" },
        { metric: "Incomplete claim file", traditional: "The adjuster returns it days later; the road starts over", diginoron: "Document control the same day; corrections requested from the customer on the spot" },
        { metric: "Fabricated or repeat losses", traditional: "Usually discovered after payment", diginoron: "Suspicious patterns flagged before payment and sent for review" },
        { metric: "Agent answering a customer question", traditional: "Waiting for the branch and head office to reply", diginoron: "The knowledge assistant gives inclusions and exclusions in the same meeting" },
        { metric: "Dissatisfied policyholder", traditional: "Complaint and review sites are the first stop", diginoron: "The agent catches the dissatisfaction in conversation and escalates it to the manager immediately" },
        { metric: "Next year's policyholder", traditional: "Treated like a stranger; history invisible", diginoron: "Cover and claims history open and a personal renewal is proposed" },
        { metric: "Policyholder data", traditional: "Scattered systems and paper; knowledge leaves with departing staff", diginoron: "On your own servers; ownership and control fully with your company" },
      ],
    },
    techSecurity: {
      badge: "Security & Ownership",
      title: "Policyholder Data Stays on Your Servers",
      titleHighlight: "",
      description: "Claim files, identity documents and policyholders' medical and financial history are your company's asset. We build the architecture so this asset stays inside your company's borders, access is transparent, and you depend on no one once the project ends.",
      features: [
        { title: "Real On-Premise Deployment", desc: "Agents run on a server inside your company or your dedicated cloud instance; the data that stays is yours." },
        { title: "Role-Based Access", desc: "Issuance, claims, sales and management each see only their own view; medical and financial documents are not open to everyone." },
        { title: "Full Code & Knowledge Transfer", desc: "At project end, source code, configuration and the knowledge base transfer to your company — no forced monthly subscription lock-in." },
        { title: "Policyholder Privacy", desc: "Identity data and claims history are kept with minimal access, and agent replies never expose private data." },
        { title: "Backup & Recovery", desc: "Regular backups of files and policies; if anything happens, the company is exactly where it was tomorrow morning." },
        { title: "Transparent AI Decisions", desc: "Agent payment or fraud-flag suggestions are reviewable; the final payment decision always stays with a human adjuster." },
      ],
    },
    faq: {
      badge: "Questions insurance managers ask",
      title: "Short and clear answers",
      items: [
        { q: "We are a small brokerage, not an insurer; do these systems fit us too?", a: "Yes — small brokerages and agencies often benefit most, because they close the need for extra headcount for issuance and claims follow-up, and automatic renewal replaces part of the repeat calls. Start with the base package (incident intake + renewal) and add step by step." },
        { q: "Does it connect to our current issuance and claims systems?", a: "Yes — the design syncs with your existing issuance, claims and accounting systems, or if you have no integrated system we provide our own internal modules. In the demo session we review your company's current setup." },
        { q: "Is the final claims payment decision made by AI or by a human?", a: "By a human. Agents complete the file, provide estimates and flag suspicious cases; approval and payment always stay with the adjuster and claims manager, and every suggestion is reviewable with its reasoning recorded." },
        { q: "Must policyholders install a special app to report an incident?", a: "No. Agents answer wherever the policyholder already is: the company website, WhatsApp, Telegram or in-site chat. Incident reporting and document upload happen in that same conversation." },
        { q: "Where is policyholder data stored?", a: "On your own servers — either a machine inside your company or a dedicated cloud instance in your insurer's name. Identity and medical documents are kept with minimal access, and ownership is fully yours at the end." },
        { q: "How long does deployment take and what must our team do?", a: "The base package (incident intake, automatic renewal and the agents' knowledge assistant) usually goes live in two to four weeks. We ask your team for only a few hours to define lines and procedures; the rest is on us." },
        { q: "What does the demo and consultation cost?", a: "The demo session and review of your company's current state are free, and after seeing the real picture we make a precise proposal." },
      ],
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي للتأمين والوساطة وشبكات الوكلاء | ديجي نورون",
    metaDesc: "اجعل شركة التأمين أو الوساطة لديك ذكية مع ديجي نورون: إصدار وتجديد آلي للوثائق، معالجة أسرع للمطالبات، كشف الاحتيال، مستشارو مبيعات وتدريب رقمي لخبراء المطالبات وشبكة الوكلاء. نشر آمن على خوادمكم ونقل كامل للشيفرة المصدرية.",
    hero: {
      badge: "قسم التحول الذكي لصناعة التأمين في ديجي نورون",
      titleStart: "شركة التأمين لديك،",
      titleHighlight: "مرافق رقمي على مدار الساعة",
      titleEnd: "يقف إلى جانب العميل عند وقوع الحادث",
      description: "يقع الحادث في الواحدة فجرًا؛ ويجب أن يعرف المؤمَّن من أين يبدأ. تبني ديجي نورون ذكاءً اصطناعيًا لشركات التأمين والوسطاء وشبكات الوكلاء: إصدار وتجديد شبه خالٍ من الأعمال الورقية المتكررة، تسجيل الحادث وتكوين ملف المطالبة في دقائق، تقييم الأضرار بالصور والمستندات، وتنبيهات الاحتيال قبل الدفع. كل ذلك على خوادمكم، بملكية كاملة لبيانات المؤمَّنين.",
      ctaConsultation: "احجز عرضًا تجريبيًا مجانيًا لشركتي",
      ctaDirectLine: "الخط المباشر لصناعة التأمين",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "٢٤/٧", label: "تسجيل الحوادث وإجابة بلا انقطاع", desc: "يُسجّل المؤمَّن الحادث في أي ساعة ويتلقى فورًا إرشاد الخطوات التالية" },
        { value: "-٧٠٪", label: "تقليص زمن معالجة المطالبات", desc: "يتقدم الملف من أول رسالة إلى التقييم دون تنقّل بين الفروع ومكالمات متكررة" },
        { value: "٥ دقائق", label: "إصدار وثيقة بسيطة", desc: "تُستكمل التسعيرة واختيار التغطية ودفع القسط في محادثة قصيرة واحدة" },
        { value: "١٠٠٪", label: "ملكية بيانات المؤمَّن", desc: "تبقى ملفات المطالبات والمستندات الهوية على خوادم شركتكم، لا على منصة خارجية" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز حلول ديجي نورون لصناعة التأمين",
      title: "ذكاء اصطناعي، مصمم بدقة لـ",
      titleHighlight: "دورة حياة الوثيقة",
      subtitle: "من أول طلب تسعيرة إلى التجديد في العام التالي، تمتلئ سلسلة التأمين بالمكالمات المتكررة والملفات الورقية. نجعل تلك السلسلة ذكية: إصدار وتجديد آلي، مطالبات مدعومة بالمستندات، وشبكة وكلاء تتخذ قراراتها بالأرقام والبيانات.",
      tabLabels: {
        all: "عرض جميع الحلول",
        automation: "١. الإصدار والتجديد والاكتتاب الذكي",
        agents: "٢. المطالبات والدعم وكشف الاحتيال",
        training: "٣. شبكة الوكلاء وأكاديمية الخبراء",
      },
      axesLabels: {
        agents: "وكلاء التأمين (Insurance Agents)",
        multiAgents: "فرق الوكلاء المتعددين (Multi-Agent Swarms)",
        processOptimization: "تحسين العمليات (BPA)",
        training: "التدريب الرقمي للفريق (Training)",
        dashboards: "لوحات المديرين (Manager Dashboards)",
        deliverables: "ما تستلمه",
        impact: "أثره على أعمالكم",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "إصدار وتجديد الوثائق؛ وثيقة تصل في موعدها بنفسها",
        englishTitle: "Policy Issuance & Renewal Automation",
        tagline: "من التسعيرة إلى التجديد التلقائي؛ دون أوراق ودون نسيان مواعيد الانتهاء",
        badge: "إصدار وتجديد آلي",
        summary: "تفقد شركات التأمين معظم عملائها لا بسبب السعر، بل بسبب النسيان: انتهت الوثيقة ولم تُجدَّد. نحوّل دورة الإصدار إلى نظام ذكي لا ينام: تُجاب التسعيرة والتغطية فورًا، وتُجمع المستندات، ويُدفع القسط، ويصل تذكير التجديد بلغة العميل قبل الانتهاء.",
        accentColor: "violet",
        agents: {
          title: "وكلاء إصدار وتجديد الوثائق",
          desc: "مساعدون يجلسون على موقعكم ورسائلكم وقنوات البيع ولا يتعبون:",
          items: [
            "وكيل الإصدار (Issuance Agent): يشرح الأسعار والتغطيات في مختلف الفروع (المسؤولية المدنية، الشامل، الصحي، العمر، الحريق)، ويجمع المستندات ويُصدر الوثيقة.",
            "وكيل التجديد والانتهاء (Renewal Agent): يرسل تذكيرًا شخصيًا قبل أيام من انتهاء الوثيقة، ويذكّر بسجل مطالبات العميل ويُغلق التجديد في المكان نفسه.",
            "وكيل الاكتتاب الأولي (Underwriting Agent): يطرح أسئلة الصحة والمخاطر وفق قائمة الشركة، ويكشف التناقضات ويعيد الملفات الناقصة قبل الإصدار.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين البيع والإصدار والمالية",
          desc: "فريق من الوكلاء يحافظ على تناسق دورة الوثيقة بالكامل:",
          items: [
            "فريق الإصدار اليومي: وكيل إصدار + وكيل مالي + وكيل مراقبة مستندات؛ فلا تُصدر وثيقة بمستند ناقص ويُسوَّى القسط في اليوم نفسه.",
            "فريق الانتهاءات: إن تأخر التجديد أو القسط، يرسل الوكلاء أولًا رسالة ودودة، ثم يُحيلون إلى خبير بشري، ويحسبون غرامات التأخير وفق سياسة الشركة.",
            "فريق البيع الجماعي: يقرأ وكلاء الشركات قائمة موظفي العميل، ويقترحون التغطيات ويُنجزون إصدارًا جماعيًا دون زيارات حضورية.",
          ],
        },
        processOptimization: {
          title: "تبسيط مكتب الإصدار الخلفي",
          desc: "لكي يتفرغ الخبير لتقييم المخاطر، لا لإعادة كتابة البيانات:",
          items: [
            "الملف الرقمي للمؤمَّن: البيانات الهوية وسجل المطالبات والتغطيات الفعّالة في نظرة واحدة — لكل تجديد وفرع جديد.",
            "استخراج المستندات من الصور والمسح: تُقرأ بطاقة المركبة وسند الملكية والمستندات الطبية من الصور وتدخل نموذج الإصدار دون كتابة يدوية.",
            "مراقبة التناقضات آليًا: إن لم يطابق التاريخ أو الرقم الوطني أو اللوحة المستند، يُطلب التصحيح فورًا، لا بعد الإصدار في الفرع.",
          ],
        },
        training: {
          title: "تدريب موظف الإصدار على العمل بالنظام الذكي",
          desc: "يجب أن يثق موظف الإصدار بالنظام لا أن يخافه:",
          items: [
            "الإصدار عمليًا: إصدار وثيقة حقيقية من التسعيرة إلى الطباعة خطوة بخطوة وبسيناريوهات فروعكم.",
            "دليل مراقبة المستندات: اكتشاف المستند الناقص أو المزوَّر وإحالة الحالات الخاصة إلى الخبير الأول.",
            "بروتوكولات أمن بسيطة: أي بيانات للمؤمَّن يمكن لكل دور رؤيتها، وما لا يجب إرساله أبدًا عبر المراسلة.",
          ],
        },
        dashboards: {
          title: "لوحة مدير الإصدار والمبيعات",
          desc: "يجب اتخاذ قرارات الإدارة بالأرقام، لا بتخمين آخر الشهر:",
          items: [
            "اليوم: كم وثيقة صدرت، وكم تجديدًا في الطريق، ومتوسط زمن الإصدار لكل فرع تأميني.",
            "الانتهاءات القريبة والعملاء المعرضون للإلغاء؛ كم مكالمة إنقاذ يلزم.",
            "معدل تحويل التسعيرة إلى إصدار لكل قناة بيع؛ أي قناة مربحة وأيها يكلّف فقط.",
          ],
        },
        keyDeliverables: [
          "محرك تسعيرة وإصدار عن بُعد على الموقع والمراسلات",
          "نظام تذكير وتجديد آلي للوثائق بحسب الانتهاء",
          "وحدة اكتتاب أولي ومراقبة مستندات بقراءة المستندات",
          "ملف رقمي موحّد للمؤمَّن في جميع الفروع",
          "لوحة إدارية حية لمدير الإصدار وشبكة الوكلاء",
        ],
        businessImpact: "إصدار على مدار الساعة دون توظيف إضافي في الفروع، وتجديدات تتم في موعدها بدل أن تضيع بالنسيان، ونهاية إعادة الكتابة اليدوية من الصور والأوراق.",
      },
      {
        id: "agents",
        number: "02",
        title: "المطالبات والدعم؛ من أول مكالمة إلى وصول الدفع للمؤمَّن",
        englishTitle: "Claims & Customer Agents",
        tagline: "المؤمَّن عند الحادث لا يبحث عن المذنب؛ بل عن مرافق يريه الطريق",
        badge: "معالجة مطالبات ذكية",
        summary: "تُبنى سمعة شركة التأمين لحظة الحادث. يلعب وكلاؤنا دور المرافق والمرشد رقميًا: يُسجَّل الحادث في أي ساعة، وتُؤخذ الصور والمستندات في المكان نفسه، ويرى خبير المطالبات الملف كاملًا، ويعرف المؤمَّن في كل خطوة أين وصل ملفه. وتُكشف الحالات المشبوهة قبل الدفع، لا بعده.",
        accentColor: "indigo",
        agents: {
          title: "وكلاء المطالبات ودعم العملاء",
          desc: "مساعدون لا يتركون العميل وحده من التسجيل إلى الدفع:",
          items: [
            "وكيل تسجيل الحادث (FNOL Agent): يفهم نوع الحادث، ويجمع الصور والمستندات خطوة بخطوة ويمنح رقم ملف؛ حتى في الثانية فجرًا.",
            "وكيل متابعة المطالبة (Claims Tracker): يخبر المؤمَّن بحالة الملف والمستندات الناقصة ونتيجة التقييم بلغة بسيطة في أي لحظة.",
            "وكيل مستشار المطالبات (Claims Advisor): يشرح التقديرات الأولية ومسار الدفع للمطالبات البسيطة، ويُحيل الملفات المعقدة إلى خبراء بشريين.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين التسجيل والتقييم والدفع",
          desc: "فريق من الوكلاء يدفع الملف بين الإدارات، لا العميل:",
          items: [
            "فريق معالجة المطالبات: وكيل تسجيل + وكيل مستندات + وكيل تقييم؛ الملف الناقص يعود في اليوم نفسه ويصل الخبير بملف كامل.",
            "فريق كشف الاحتيال: مقارنة صور مطالبات سابقة وأنماط حوادث متكررة ومستندات مشبوهة؛ الملفات عالية الخطر تُعلَّم للمراجعة البشرية قبل الدفع.",
            "فريق الدفع والرضا: بعد الاعتماد، يتابع الوكلاء الدفع ويرسلون الإيصال ويقيسون تجربة العميل لتحسين المعالجة التالية.",
          ],
        },
        processOptimization: {
          title: "تبسيط الطريق المتعرج للمطالبة",
          desc: "يجب ألا يتنقّل الملف بين الفرع والخبير ومركز الاتصال:",
          items: [
            "نموذج حادث ذكي: تتغير الأسئلة بحسب نوع الضرر (حادث، حريق، علاج، سرقة)؛ فلا يرى العميل سؤالًا لا علاقة له به.",
            "قراءة المستندات والصور: تُقرأ تقارير الشرطة وفواتير العلاج وصور الأضرار ويُبنى ملخص الملف؛ فلا يبدأ الخبير من الصفر.",
            "فرز تلقائي للملفات: المطالبات البسيطة تتقدم مباشرة، والملفات الثقيلة تستقر أولًا على مكتب الخبير الأول.",
          ],
        },
        training: {
          title: "تدريب خبير المطالبات على الملف الذكي",
          desc: "يجب أن تنتقل خبرة الخبير الأول إلى الفريق كله، لا أن تبقى في ذاكرة شخص واحد:",
          items: [
            "تدريب قراءة الملف بسرعة: الملخص والمستندات المفتاحية ومخاطر الاحتيال في نظرة واحدة، بدل تقليب عشرات الصفحات.",
            "سيناريوهات المطالبات: حادث متسلسل، حريق منزل، دخول مستشفى تكميلي؛ خطوة بخطوة بملفات نموذجية.",
            "آداب الكلام في الأزمات: الرد على العميل المضطرب والإحالة الصحيحة للحالات الحساسة إلى إنسان، لا رسائل جاهزة باردة.",
          ],
        },
        dashboards: {
          title: "لوحة مدير المطالبات والعمليات",
          desc: "يجب رؤية الملف العالق قبل شكوى العميل:",
          items: [
            "الملفات المفتوحة بحسب العمر والمرحلة: أي ملف يجب تحريكه اليوم حتى لا يتحول إلى شكوى.",
            "متوسط زمن المعالجة لكل فرع وكل شعبة؛ أين الاختناق الحقيقي، في التسجيل أم في التقييم.",
            "الملفات المُعلَّمة للاحتيال ونتائج مراجعتها؛ كم خسارة أُوقفت قبل الدفع.",
          ],
        },
        keyDeliverables: [
          "نظام تسجيل حادث وتكوين ملف عن بُعد على مدار الساعة",
          "وكيل متابعة حالة مطالبة للمؤمَّن في كل مرحلة",
          "وحدة كشف احتيال وتعليم الملفات عالية الخطر",
          "تلخيص تلقائي لمستندات وصور الأضرار للخبير",
          "لوحة إدارية حية لمدير المطالبات والفروع",
        ],
        businessImpact: "مطالبات تصل إلى نتيجة أسرع وتُبقي العميل بعيدًا عن الممرات الإدارية، ومدفوعات تتوقف قبل الاحتيال، وخبير يقضي وقته الأهم في القرار لا في جمع الأوراق.",
      },
      {
        id: "training",
        number: "03",
        title: "شبكة الوكلاء وأكاديمية الخبراء؛ معرفة لا تبقى على مكتب شخص واحد",
        englishTitle: "Agent Academy & Sales Enablement",
        tagline: "الوكيل الذي يفهم المنتج هو أفضل قناة بيع لكم",
        badge: "الأكاديمية الرقمية لشبكة الوكلاء",
        summary: "التأمين منتج يجب شرحه لا بيعه فقط. يضع وكلاء التدريب لدينا معرفة الإصدار والمطالبات وشروط الفروع في جيب كل وكيل وخبير: الإجابة عن سؤال العميل أثناء لقاء البيع، ودليل خطوة بخطوة لملف المطالبة، ودورات قصيرة للمنتجات الجديدة. ويرى المدير أين يتعثر كل وكيل.",
        accentColor: "emerald",
        agents: {
          title: "مساعد المعرفة والبيع لشبكتكم",
          desc: "يجب ألا تبقى معرفة الشركة على مكتب خبير واحد؛ بل أن تدور في أيدي الجميع:",
          items: [
            "مساعد إجابات الوكيل (Sales Copilot): يجد شمول كل فرع واستثناءاته وسقوف تغطيته في لحظة محادثة العميل ويلخصها.",
            "مدرب المطالبات (Claims Coach): يُعلّم خطوات معالجة كل فرع سيناريوًّا بعد آخر، ويُنبّه إلى الأخطاء المتكررة.",
            "وكيل تعريف المنتج الجديد (Product Coach): يُعلّم التغطيات الجديدة بأمثلة حقيقية من العملاء ويجيب عن أسئلة الوكلاء الشائعة.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين التدريب والبيع والدعم الميداني",
          desc: "فريق من الوكلاء يُبقي شبكة البيع حيّة:",
          items: [
            "فريق تمكين الوكلاء: وكيل معرفة + وكيل تمرين بيع؛ يتدرب الوكيل على سيناريو العميل الصعب قبل اللقاء الحقيقي.",
            "فريق دعم الفروع: يجيب عن أسئلة الفروع المتكررة ويُحيل الحالات الجديدة إلى الخبير الأول؛ فتفرغ قائمة الانتظار.",
            "فريق قياس التعلم: اختبار قصير بعد كل منتج جديد وتقرير جاهزية لكل وكيل لمدير المنطقة.",
          ],
        },
        processOptimization: {
          title: "تبسيط نقل الخبرة داخل الشركة",
          desc: "يجب أن تصبح سنوات خبرة الخبير الأول أصلًا للشركة، لا سرًا شخصيًا:",
          items: [
            "بنك معرفة الشركة: اللوائح والشروط العامة للفروع والإجراءات الداخلية في بحث بسيط واحد — لا في ملفات متناثرة.",
            "توثيق خبرة المطالبات: تُحفظ قرارات الخبراء المهمة كملفات نموذجية ليتعلم الموظف الجديد من أخطاء الماضي.",
            "قوائم فحص رقمية للفروع: يعلّم كل دور مهامه اليومية في النظام؛ فتختفي المراقبة اليدوية وتقارير آخر الشهر.",
          ],
        },
        training: {
          title: "برنامج تدريبي عملي لشبكة الوكلاء والخبراء",
          desc: "ينجح التدريب عندما يلتصق بالعمل اليومي:",
          items: [
            "ورشة بيع المنتج: من فهم حاجة العميل إلى إغلاق التجديد، مع تمرين محادثات حقيقية وتغذية راجعة فورية.",
            "دورة مطالبات للوكلاء: أي مستندات لازمة، وكيف يُرشد العميل، ومتى يُسلَّم الملف للفرع.",
            "تدريب مدراء المناطق: قراءة اللوحات، واكتشاف الوكيل المحتاج إلى مرافقة، وتخطيط الزيارات من بيانات الانتهاء.",
          ],
        },
        dashboards: {
          title: "لوحة مدير الشبكة والتدريب",
          desc: "إدارة شبكة البيع تعني رؤية المشكلة مبكرًا، لا سماعها في نهاية الموسم:",
          items: [
            "أداء كل وكيل وفرع: الإصدار والتجديد ومعدل الإلغاء؛ مقارنة عادلة بحسب المنطقة والسوق.",
            "حالة التدريب: من تعلّم المنتج الجديد ومن ما زال يحتاج إلى مرافقة.",
            "أسئلة الوكلاء الأكثر تكرارًا؛ إن سأل الجميع السؤال نفسه، فالمشكلة في المعرفة أم في المنتج والعملية نفسها.",
          ],
        },
        keyDeliverables: [
          "مساعد معرفة تأمينية للوكلاء والخبراء في جميع القنوات",
          "أكاديمية رقمية بسيناريوهات بيع ومطالبات واختبارات قصيرة",
          "بنك معرفة موحّد للوائح وإجراءات الإصدار والمطالبات",
          "مدرب تمرين بيع للوكلاء قبل اللقاءات الحقيقية",
          "لوحة إدارية لأداء الشبكة والتدريب والتجديدات",
        ],
        businessImpact: "وكيل يجيب بسرعة ويُرشد بصحّة، وخبير يُعيد ملفات أقل، ومدير يرى السبب قبل انخفاض المبيعات ويُصلحه في الحال.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق الوكلاء المتعددين في التأمين",
      title: "ملف يسير بنفسه —",
      titleHighlight: "من الحادث إلى الدفع",
      description: "في التأمين، يجب ألا يتنقّل العميل بين تسجيل الحادث والتقييم والفرع والمالية. يحمل وكلاء ديجي نورون الملف من أول رسالة إلى الدفع، ويتدخل الإنسان فقط حيث يلزم قرار حقيقي.",
      steps: [
        { step: "الخطوة ١", agentName: "وكيل تسجيل الحادث", role: "استلام الحادث والمستندات", action: "يفهم نوع الحادث، ويجمع الصور والمستندات خطوة بخطوة ويمنح رقم الملف؛ في أي ساعة من الليل والنهار." },
        { step: "الخطوة ٢", agentName: "وكيل المستندات والمراقبة", role: "إكمال الملف قبل التقييم", action: "يقرأ المستندات ويجد التناقضات ويبني ملخص الملف للخبير حتى لا تتقدم الملفات الناقصة." },
        { step: "الخطوة ٣", agentName: "وكيل تقييم الأضرار", role: "التقدير وتقييم الضرر", action: "يقدّر الأضرار البسيطة، ويضع الملفات الثقيلة بملخصاتها ومستنداتها الكاملة على مكتب الخبير الأول." },
        { step: "الخطوة ٤", agentName: "وكيل كشف الاحتيال والمخاطر", role: "التعليم قبل الدفع", action: "يجد أنماط الحوادث المتكررة والمستندات المشبوهة، ويحتفظ بالملفات عالية الخطر لمراجعة بشرية قبل أي دفع." },
        { step: "الخطوة ٥", agentName: "وكيل الدفع والرضا", role: "التسوية والتعلم من تجربة العميل", action: "بعد الاعتماد النهائي، يتابع الدفع ويرسل الإيصال ويسجل تغذية العميل الراجعة لتحسين المعالجة التالية." },
      ],
    },
    comparison: {
      badge: "مقارنة حقيقية",
      title: "شركة التأمين نفسها، والمؤمَّنون أنفسهم —",
      titleHighlight: "لكن بفريق يدفع الملف إلى الأمام",
      subtitle: "الفرق في سرعة ودقة العمل المتكرر كل يوم داخل شركة التأمين، لا في الشعارات الإعلانية.",
      headers: {
        feature: "الموقف اليومي",
        traditional: "شركة تأمين تقليدية",
        diginoron: "تأمين ذكي مع وكلاء ديجي نورون",
      },
      rows: [
        { metric: "تسجيل حادث في الواحدة فجرًا", traditional: "هاتف لا يُجاب؛ المؤمَّن ينتظر حتى الصباح", diginoron: "يسجّل الوكيل الحادث ويجمع المستندات ويمنح رقم ملف" },
        { metric: "تجديد الوثيقة عند الانتهاء", traditional: "فقط إن تذكّر الوكيل؛ وإلا غادر العميل", diginoron: "تذكير شخصي قبل الانتهاء وتجديد يُغلق في المحادثة نفسها" },
        { metric: "ملف مطالبة ناقص", traditional: "يعيده الخبير بعد أيام؛ ويبدأ الطريق من جديد", diginoron: "مراقبة مستندات في اليوم نفسه؛ التصحيح يُطلب من العميل فورًا" },
        { metric: "أضرار مصنّعة ومتكررة", traditional: "غالبًا تُكتشف بعد الدفع", diginoron: "تُعلَّم الأنماط المشبوهة قبل الدفع وتُرسل للمراجعة" },
        { metric: "إجابة الوكيل عن سؤال العميل", traditional: "انتظار رد الفرع والمكتب الرئيسي", diginoron: "مساعد المعرفة يعطي الشمول والاستثناءات في اللقاء نفسه" },
        { metric: "مؤمَّن مستاء من المعالجة", traditional: "مواقع التقييم والشكاوى هي أول محطة", diginoron: "يلتقط الوكيل الاستياء في المحادثة ويوصلّه للمدير فورًا" },
        { metric: "المؤمَّن في العام التالي", traditional: "يُعامل كغريب؛ سجله غير مرئي", diginoron: "يُفتح ملف التغطية وسجل المطالبات ويُقترح تجديد شخصي" },
        { metric: "بيانات المؤمَّنين", traditional: "أنظمة متناثرة وأوراق؛ المعرفة تغادر مع الموظفين", diginoron: "على خوادمكم؛ الملكية والسيطرة كاملة لشركتكم" },
      ],
    },
    techSecurity: {
      badge: "الأمن والملكية",
      title: "بيانات المؤمَّنين على خوادمكم",
      titleHighlight: "",
      description: "ملفات المطالبات والمستندات الهوية والسجل الطبي والمالي للمؤمَّنين أصل من أصول شركتكم. نبني المعمارية بحيث يبقى هذا الأصل داخل حدود شركتكم، وتكون الصلاحيات شفافة، ولا تعتمدوا علينا بعد انتهاء التعاون.",
      features: [
        { title: "نشر حقيقي على خوادمكم (On-Premise)", desc: "يعمل الوكلاء على خادم داخل الشركة أو خادم سحابي مخصص لكم؛ البيانات التي تبقى لكم." },
        { title: "صلاحيات بحسب الدور", desc: "لكل من الإصدار والمطالبات والبيع والإدارة رؤيته الخاصة؛ المستندات الطبية والمالية ليست مفتوحة للجميع." },
        { title: "نقل كامل للشيفرة والمعرفة", desc: "في نهاية المشروع تنتقل الشيفرة المصدرية والإعدادات وقاعدة المعرفة إلى شركتكم؛ دون قفل اشتراك شهري إجباري." },
        { title: "خصوصية المؤمَّن", desc: "تُحفظ البيانات الهوية وسجل المطالبات بأدنى صلاحيات، ولا تكشف إجابات الوكلاء أي بيانات خاصة." },
        { title: "النسخ الاحتياطي والاسترداد", desc: "نسخ احتياطية منتظمة من الملفات والوثائق؛ إن حدث شيء، تكون الشركة غدًا صباحًا كما كانت أمس." },
        { title: "شفافية قرارات الذكاء الاصطناعي", desc: "اقتراحات الوكلاء للدفع أو تعليم الاحتيال قابلة للمراجعة؛ قرار الدفع النهائي يبقى دائمًا للخبير البشري." },
      ],
    },
    faq: {
      badge: "أسئلة يطرحها مدراء التأمين",
      title: "إجابات قصيرة وواضحة",
      items: [
        { q: "نحن وساطة صغيرة لا شركة تأمين؛ هل تناسبنا هذه الأنظمة أيضًا؟", a: "نعم؛ تستفيد الوساطات والوكالات الصغيرة أكثر، لأنها تُغلق الحاجة إلى توظيف إضافي للإصدار ومتابعة المطالبات، ويحل التجديد الآلي محل جزء من المكالمات المتكررة. ابدأوا بالحزمة الأساسية (تسجيل الحادث + التجديد) وأضيفوا خطوة بخطوة." },
        { q: "هل تتصل بأنظمتنا الحالية للإصدار والمطالبات؟", a: "نعم؛ صُمم الحل ليتناسق مع أنظمة الإصدار والمطالبات والمحاسبة الحالية لديكم، أو إن لم يوجد نظام موحّد نقدّم وحداتنا الداخلية. نراجع وضع شركتكم الحالي في جلسة العرض." },
        { q: "هل قرار دفع المطالبة النهائي للذكاء الاصطناعي أم للإنسان؟", a: "للإنسان. يكمل الوكلاء الملف ويقدمون التقديرات ويُعلّمون الحالات المشبوهة؛ الاعتماد والدفع يبقيان دائمًا للخبير ومدير المطالبات، وكل اقتراح قابل للمراجعة مع تسجيل سببه." },
        { q: "هل يجب أن يُثبّت المؤمَّن تطبيقًا خاصًا لتسجيل الحادث؟", a: "لا. يجيب الوكلاء حيثما كان المؤمَّن: موقع الشركة، واتساب، تلغرام أو محادثة الموقع. تسجيل الحادث ورفع المستندات يتم من المحادثة نفسها." },
        { q: "أين تُخزَّن بيانات المؤمَّنين؟", a: "على خوادمكم؛ إما خادم داخل الشركة أو خادم سحابي مخصص باسم شركة التأمين. تُحفظ المستندات الهوية والطبية بأدنى صلاحيات، والملكية كاملة لكم في النهاية." },
        { q: "كم يستغرق الإطلاق وماذا يجب على فريقنا أن يفعل؟", a: "الحزمة الأساسية (تسجيل الحادث والتجديد الآلي ومساعد معرفة الوكلاء) تُفعَّل عادة خلال أسبوعين إلى أربعة أسابيع. نأخذ من فريقكم ساعات قليلة فقط لتعريف الفروع والإجراءات؛ والباقي علينا." },
        { q: "ما تكلفة العرض التجريبي والاستشارة؟", a: "جلسة العرض ومراجعة وضع شركتكم الحالي مجانية، وبعد رؤية الصورة الحقيقية نقدم عرضًا دقيقًا." },
      ],
    },
  },
};
