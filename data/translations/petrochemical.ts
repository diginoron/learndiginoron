import { Locale } from "@/lib/i18n";

export interface PetrochemicalCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface PetrochemicalPillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink" | "violet" | "orange";
  agents: PetrochemicalCapabilityDetail;
  multiAgents: PetrochemicalCapabilityDetail;
  processOptimization: PetrochemicalCapabilityDetail;
  training: PetrochemicalCapabilityDetail;
  dashboards: PetrochemicalCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface PetrochemicalTranslations {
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
  pillars: PetrochemicalPillarItem[];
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

export const PETROCHEMICAL_TRANSLATIONS: Record<Locale, PetrochemicalTranslations> = {
  fa: {
    metaTitle: "هوش مصنوعی برای پتروشیمی، پالایش و مجتمع‌های فرایندی | دیجی نورون",
    metaDesc: "مجتمع پتروشیمی خود را با دیجی نورون هوشمند کنید: بهینه‌سازی عملیات واحدها و مصرف انرژی، نگهداری پیش‌بینانه تجهیزات، ایمنی فرایند و مجوز کار، پایش آزمایشگاه و آکادمی دیجیتال اپراتورها. استقرار امن On-Premise در شبکه داخلی مجتمع و واگذاری کامل سورس‌کد.",
    hero: {
      badge: "دپارتمان هوشمندسازی صنایع فرایندی دیجی نورون",
      titleStart: "مجتمع شما،",
      titleHighlight: "یک اتاق فرمان دیجیتال",
      titleEnd: "که پیش از خاموشی، خبر می‌دهد",
      description: "در پتروشیمی، یک پمپ کوچک اگر بی‌صدا فرسوده شود، می‌تواند کل خط را بخواباند؛ اما داده‌های ارتعاش، دما و فشار از هفته‌ها قبل در حال حرف‌زدن بوده‌اند. دیجی نورون برای مجتمع‌های پتروشیمی و پالایشی هوش مصنوعی می‌سازد: پایش لحظه‌ای واحدها، پیش‌بینی خرابی تجهیز پیش از توقف، بهینه‌سازی خوراک و انرژی، و ایمنی فرایند که از روی سند و چک‌لیست کار می‌کند. همه‌چیز داخل شبکهٔ امن خود مجتمع، با مالکیت کامل داده‌های عملیاتی.",
      ctaConsultation: "جلسهٔ دموی رایگان برای مجتمع من",
      ctaDirectLine: "خط ویژهٔ صنایع فرایندی",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۲۴/۷", label: "پایش پیوستهٔ واحدها", desc: "روندهای عملیاتی در هر شیفتی خوانده می‌شوند؛ انحراف کوچک، پیش از تبدیل‌شدن به توقف دیده می‌شود" },
        { value: "-۳۰٪", label: "توقف اضطراری کمتر", desc: "خرابی تجهیز با امضای داده‌ای خودش شناخته می‌شود، نه با صدای شکستن آن در خط" },
        { value: "۷ روز", label: "هشدار پیش از خرابی بحرانی", desc: "الگوی فرسایش یاتاقان، افت راندمان مبدل و نشت پنهان، روزهای قبل از حادثه علامت می‌خورند" },
        { value: "۱۰۰٪", label: "مالکیت دادهٔ عملیاتی", desc: "داده‌های فرایندی و آزمایشگاهی روی سرور مجتمع شما می‌ماند؛ جدا از سامانه‌های عمومی" },
      ],
    },
    pillarsSection: {
      badge: "سه ستون راهکار دیجی نورون برای پتروشیمی و پالایش",
      title: "هوش مصنوعی، دقیقاً برای",
      titleHighlight: "قلب تپندهٔ مجتمع",
      subtitle: "مجتمع فرایندی با هزاران سیگنال، دستورکار و مجوز کار زندگی می‌کند. ما همان نبض را هوشمند می‌کنیم: عملیات واحدها و مصرف انرژی بهینه‌تر، تجهیز پیش از خرابی تعمیر می‌شود و مجوز کار روی کاغذ نمی‌ماند؛ در سیستم، قدم‌به‌قدم جلو می‌رود.",
      tabLabels: {
        all: "دیدن همهٔ راهکارها",
        automation: "۱. عملیات واحدها، خوراک و انرژی",
        agents: "۲. نگهداری پیش‌بینانه، تعمیرات و HSE",
        training: "۳. آکادمی اپراتور و دانش مهندسی",
      },
      axesLabels: {
        agents: "ایجنت‌های مخصوص پتروشیمی (Process Agents)",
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
        title: "عملیات واحدها؛ خوراک را درست بریز، انرژی را هدر نده",
        englishTitle: "Process Operations & Energy Optimization",
        tagline: "از اتاق فرمان تا یوتیلیتی؛ هر واحد در بهترین نقطهٔ کاری خودش بماند",
        badge: "بهینه‌سازی عملیات و انرژی",
        summary: "بیشترین سود پتروشیمی در تنظیمات ریز روزانه پنهان است: ترکیب خوراک، دمای راکتور، بار کمپرسورها و مصرف بخار. ایجنت‌های ما روندها را می‌خوانند، نقطهٔ بهینهٔ هر واحد را پیشنهاد می‌دهند و انحراف از دستورالعمل بهره‌برداری را همان شیفت به اپراتور یادآوری می‌کنند؛ نه در گزارش پایان ماه، وقتی دیگر دیر است.",
        accentColor: "orange",
        agents: {
          title: "ایجنت‌های عملیات و بهینه‌سازی فرایند",
          desc: "دستیارانی که کنار روندهای فرایندی می‌نشینند و شیفت‌تعویضی ندارند:",
          items: [
            "ایجنت نقطهٔ بهینهٔ واحد (Process Optimizer): با ترکیب خوراک، فشار و دما، بهترین نقطهٔ کاری روز را پیشنهاد می‌دهد و اثرش را بر ظرفیت و مصرف انرژی نشان می‌دهد.",
            "ایجنت یوتیلیتی و انرژی (Utility Agent): بخار، برق، آب خنک‌کن و هوای ابزار دقیق را رصد می‌کند و اتلاف پنهان بین واحدها را علامت می‌زند.",
            "ایجنت انحراف از دستورالعمل (Deviation Agent): هر پارامتر خارج از بازهٔ مجاز را همان لحظه با علت محتمل و قدم اصلاحی به اپراتور شیفت می‌گوید.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین واحدها، آزمایشگاه و برنامه‌ریزی تولید",
          desc: "تیمی از ایجنت‌ها که زنجیرهٔ تولید را از خوراک تا محصول نهایی هماهنگ نگه می‌دارد:",
          items: [
            "تیم شیفت روزانه: ایجنت عملیات + ایجنت آزمایشگاه + ایجنت برنامه‌ریزی؛ نمونه‌های آزمایش نتیجهٔ همان روز را به تصمیم خوراک همان شیفت وصل می‌کنند.",
            "تیم اختلال زنجیره‌ای: اگر یک واحد از مدار خارج شود، ایجنت‌ها اثر دومینویی آن را روی واحدهای بالادست و پایین‌دست حساب و سناریوی جایگزین پیشنهاد می‌کنند.",
            "تیم تعادل انرژی: ایجنت‌ها تولید و مصرف بخار و برق را بین واحدها جابه‌جا می‌کنند تا شبکهٔ یوتیلیتی در اوج مصرف کم نیاورد.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کاغذبازی بین واحدها",
          desc: "برای اینکه اپراتور فرایند را بچرخاند، نه فرم را:",
          items: [
            "گزارش شیفت خودکار: خلاصهٔ رویدادها، انحراف‌ها و تصمیم‌های هر شیفت از روی روندها ساخته می‌شود؛ تحویل شیفت دیگر به حافظهٔ فردی وابسته نیست.",
            "اتصال آزمایشگاه به اتاق فرمان: نتیجهٔ نمونه‌ها با روند فرایند در یک نگاه دیده می‌شود؛ تصمیم خوراک با دادهٔ تازه گرفته می‌شود، نه با حدس دیروز.",
            "ردیابی دستورکار تغییر شرایط: هر تغییر در دستورالعمل بهره‌برداری ثبت و نسخهٔ معتبر آن به همهٔ شیفت‌ها ابلاغ می‌شود.",
          ],
        },
        training: {
          title: "آموزش اپراتور برای کار با اتاق فرمان هوشمند",
          desc: "اتاق فرمان هوشمند وقتی جواب می‌دهد که اپراتور به پیشنهاد سیستم اعتماد کند، نه اینکه آن را دور بزند:",
          items: [
            "تمرین سناریوی انحراف: بالا رفتن فشار راکتور یا افت دبی را در شبیه‌ساز تمرین می‌کند تا تصمیم درست برایش عادت شود، نه اتفاق تازه.",
            "راهنمای تحویل شیفت: خواندن خلاصهٔ خودکار شیفت قبل و تیک‌زدن نکات باز؛ هیچ نکته‌ای بین دو شیفت گم نمی‌شود.",
            "پروتکل‌های سادهٔ امنیت سایبری: کدام دادهٔ فرایندی برای کدام نقش قابل مشاهده است و چه چیزی هرگز از شبکهٔ داخلی بیرون نمی‌رود.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر مجتمع و بهره‌برداری",
          desc: "مدیر مجتمع باید نبض همهٔ واحدها را در یک صفحه ببیند:",
          items: [
            "امروز: ظرفیت هر واحد در برابر طرح، مصرف انرژی به ازای هر تن محصول و انحراف‌های باز هر شیفت.",
            "واحدهایی که از نقطهٔ بهینه فاصله گرفته‌اند؛ کدام انحراف امروز بیشترین پول را می‌سوزاند.",
            "روند مصرف خوراک و موجودی محصول؛ تصمیم توقف و راه‌اندازی با عدد گرفته می‌شود، نه با عادت.",
          ],
        },
        keyDeliverables: [
          "ایجنت نقطهٔ بهینهٔ واحدها بر اساس خوراک، دما و فشار لحظه‌ای",
          "پایش یوتیلیتی و انرژی بین واحدهای مجتمع",
          "گزارش خودکار تحویل شیفت از روی روندهای فرایندی",
          "اتصال زندهٔ نتایج آزمایشگاه به تصمیم‌های عملیاتی",
          "تابلوی مدیریتی یکپارچهٔ بهره‌برداری مجتمع",
        ],
        businessImpact: "واحدهایی که نزدیک‌تر به نقطهٔ بهینه کار می‌کنند، انرژی‌ای که هدر نمی‌رود و شیفتی که با خلاصهٔ دقیق تحویل می‌شود؛ سود پتروشیمی از همین دقایق روزانه ساخته می‌شود.",
      },
      {
        id: "agents",
        number: "02",
        title: "نگهداری پیش‌بینانه و HSE؛ تعمیر پیش از خرابی، مجوز پیش از حادثه",
        englishTitle: "Predictive Maintenance & Process Safety",
        tagline: "تجهیز خوب، قبل از خرابی حرف می‌زند؛ باید کسی باشد که گوش بدهد",
        badge: "نگهداری پیش‌بینانه و ایمنی فرایند",
        summary: "در مجتمع فرایندی، تعمیرات اضطراری گران‌ترین تعمیرات است و حادثه، گران‌ترین درس. ایجنت‌های ما امضای خرابی را در ارتعاش، دما و جریان پیدا می‌کنند، دستورکار را پیش از توقف می‌سازند و مجوز کار را از درخواست تا بستن پرونده قدم‌به‌قدم جلو می‌برند؛ تا کار خطرناک بدون چک‌لیست و امضای ایمنی شروع نشود.",
        accentColor: "indigo",
        agents: {
          title: "ایجنت‌های نگهداری، تعمیرات و ایمنی",
          desc: "دستیارانی که از سیگنال تجهیز تا مجوز کار، کنار تیم می‌مانند:",
          items: [
            "ایجنت پیش‌بینی خرابی (Predictive Maintenance Agent): روند ارتعاش، دما و جریان پمپ، کمپرسور و فن را می‌خواند و فرسایش را روزها پیش از خرابی علامت می‌زند.",
            "ایجنت مجوز کار (Permit-to-Work Agent): درخواست کار را می‌گیرد، خطرات و ایزولاسیون لازم را چک می‌کند و مجوز را قدم‌به‌قدم تا تحویل ایمن جلو می‌برد.",
            "ایجنت بازرسی HSE (HSE Inspection Agent): چک‌لیست بازدیدهای دوره‌ای را یادآوری می‌کند، یافته‌ها را ثبت و موارد بحرانی را همان روز به مسئول ایمنی می‌رساند.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین عملیات، تعمیرات و ایمنی",
          desc: "تیمی از ایجنت‌ها که خرابی را بین واحدها پاس نمی‌دهد، بلکه مهار می‌کند:",
          items: [
            "تیم اورهال و توقف برنامه‌ای: ایجنت پیش‌بینی + ایجنت انبار + ایجنت برنامه‌ریزی توقف؛ قطعه و نیروی انسانی پیش از خوابیدن خط آماده‌اند و زمان توقف کوتاه می‌شود.",
            "تیم پاسخ به انحراف بحرانی: اگر تجهیز در آستانهٔ خرابی باشد، ایجنت‌ها هم‌زمان عملیات را مطلع، دستورکار را صادر و قطعهٔ یدکی را از انبار رزرو می‌کنند.",
            "تیم ممیزی ایمنی: ایجنت‌ها مجوزهای باز، چک‌لیست‌های عقب‌افتاده و نقاط پرریسک را یکجا جمع می‌کنند تا ممیزی داخلی با سند آماده باشد، نه با جستجو در فایل‌ها.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن مسیر دستورکار تا بستن پرونده",
          desc: "دستورکار نباید بین اتاق فرمان، ورک‌شاپ و انبار گم شود:",
          items: [
            "دستورکار خودکار از روی سیگنال: وقتی امضای خرابی دیده شد، دستورکار با شرح فنی، عکس تجهیز و قطعات لازم ساخته و به تیم درست ارجاع می‌شود.",
            "مجوز کار دیجیتال: درخواست، ایزولاسیون، ارزیابی ریسک و امضاها در یک پروندهٔ قابل ردیابی؛ دیگر مجوز کاغذی گمشده نداریم.",
            "سابقهٔ تجهیز در یک نگاه: همهٔ تعمیرات، تعویض‌ها و خرابی‌های هر تجهیز کنار هم؛ تصمیم تعمیر یا تعویض با سابقه گرفته می‌شود.",
          ],
        },
        training: {
          title: "آموزش تکنسین و مسئول ایمنی برای کار با سیستم",
          desc: "تکنسین خوب باید به هشدار سیستم تکیه کند، نه اینکه آن را نادیده بگیرد:",
          items: [
            "آموزش خواندن سیگنال خرابی: از روند ارتعاش تا تصمیم تعویض یاتاقان؛ با مثال واقعی از تجهیزات خود مجتمع.",
            "تمرین مجوز کار: صدور، تمدید و بستن مجوز برای کار گرم و کار در ارتفاع با سناریوهای واقعی و خطاهای پرتکرار.",
            "آداب گزارش حادثهٔ نزدیک (Near Miss): ثبت سریع و بدون سرزنش؛ چون هر حادثهٔ ثبت‌نشده، درس ازدست‌رفته است.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر نگهداری و HSE",
          desc: "خرابی پنهان باید روی تابلو دیده شود، نه زیر بار خط تولید:",
          items: [
            "تجهیزات در آستانهٔ خرابی بر اساس ریسک و فوریت؛ کدام واحد این هفته باید متوقف شود.",
            "مجوزهای کار باز و چک‌لیست‌های ایمنی عقب‌افتاده؛ کدام ناحیه بیشترین ریسک تجمعی را دارد.",
            "هزینهٔ توقف اضطراری در برابر توقف برنامه‌ای؛ عددی که اولویت تعمیرات را تعیین می‌کند.",
          ],
        },
        keyDeliverables: [
          "ایجنت پیش‌بینی خرابی تجهیزات دوّار و ثابت از روی سیگنال‌ها",
          "مجوز کار دیجیتال با ارزیابی ریسک و ایزولاسیون قدم‌به‌قدم",
          "دستورکار خودکار تعمیرات از روی هشدار تجهیز + رزرو قطعه از انبار",
          "سابقهٔ یکپارچهٔ هر تجهیز برای تصمیم تعمیر یا تعویض",
          "تابلوی مدیریتی ریسک خرابی، مجوزها و هزینهٔ توقف",
        ],
        businessImpact: "تووقف‌های اضطراری کمتر و کوتاه‌تر، تعمیراتی که در توقف برنامه‌ای انجام می‌شوند نه وسط تولید، و مجوز کاری که هیچ‌وقت بدون چک‌لیست ایمنی شروع نمی‌شود.",
      },
      {
        id: "training",
        number: "03",
        title: "آکادمی اپراتور و دانش مهندسی؛ تجربهٔ مجتمع در جیب هر شیفت",
        englishTitle: "Operator Academy & Engineering Knowledge",
        tagline: "مجتمعی که تجربه‌اش را جا گذاشته، هر نسل اپراتور را از صفر شروع می‌کند",
        badge: "آکادمی دیجیتال اپراتورها",
        summary: "دانش پتروشیمی در سر اپراتورهای باتجربه و دفترچه‌های قدیمی قایم شده است؛ با بازنشستگی هر نفر، بخشی از مجتمع خاموش می‌شود. ایجنت‌های آموزش ما آن تجربه را به بانک دانش زنده تبدیل می‌کنند: دستورالعمل‌ها و پرونده‌های واقعی در جستجوی لحظه‌ای، سناریوهای راه‌اندازی و توقف، و مربی تمرینی که اپراتور تازه را پیش از اتاق فرمان واقعی آماده می‌کند.",
        accentColor: "emerald",
        agents: {
          title: "دستیار دانش مهندسی و بهره‌برداری",
          desc: "دانش مجتمع نباید در حافظهٔ یک شیفت بماند؛ باید در دست همهٔ شیفت‌ها باشد:",
          items: [
            "دستیار دانش فرایند (Process Knowledge Copilot): شمول دستورالعمل‌ها، حدود مجاز پارامترها و علت انحراف‌ها را در همان لحظهٔ نیاز اپراتور پیدا و خلاصه می‌کند.",
            "مربی راه‌اندازی و توقف (Startup/Shutdown Coach): قدم‌های راه‌اندازی و توقف واحد را سناریو‌به‌سناریو آموزش می‌دهد و ترتیب خاموش‌کردن و روشن‌کردن را تمرین می‌دهد.",
            "ایجنت پروندهٔ تجربه (Experience Case Agent): حادثه‌ها و تصمیم‌های مهم گذشته را به پروندهٔ آموزشی تبدیل می‌کند تا نسل تازه از همان درس‌ها یاد بگیرد.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین آموزش، شیفت و مهندسی فرایند",
          desc: "تیمی از ایجنت‌ها که یادگیری را به کار روزانه وصل می‌کند:",
          items: [
            "تیم آماده‌سازی اپراتور تازه: ایجنت دانش + ایجنت شبیه‌ساز؛ اپراتور قبل از ورود به اتاق فرمان، سناریوهای واقعی واحد را تمرین می‌کند.",
            "تیم پشتیبانی شیفت: پرسش‌های تکراری اپراتورها در لحظه پاسخ می‌گیرد و موارد تازه را به مهندس فرایند ارجاع می‌دهد؛ صف سؤال خالی می‌شود.",
            "تیم سنجش صلاحیت: آزمون کوتاه بعد از هر دستورالعمل تازه و گزارش آمادگی هر اپراتور برای سرشیفت و مدیر واحد.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن انتقال دانش بین نسل‌های اپراتور",
          desc: "سال‌ها تجربهٔ اپراتور ارشد باید دارایی مجتمع شود، نه راز شخصی او:",
          items: [
            "بانک دانش فرایندی: دستورالعمل‌های بهره‌برداری، P&ID ها و رویه‌های اضطراری در یک جستجوی ساده؛ نه در فایل‌های پراکندهٔ واحدها.",
            "مستندسازی تجربهٔ راه‌اندازی: راه‌اندازی‌های موفق و ناموفق با علت ثبت می‌شوند تا اشتباه دیروز، دستورکار امروز نشود.",
            "چک‌لیست دیجیتال بهره‌برداری: هر نقش کارهای شیفتش را در سیستم تیک می‌زند؛ نظارت دستی و گزارش‌نویسی آخر شیفت حذف می‌شود.",
          ],
        },
        training: {
          title: "برنامهٔ آموزشی عملی برای اپراتور و مهندس فرایند",
          desc: "آموزش وقتی جواب می‌دهد که به واقعهٔ واقعی واحد بچسبد:",
          items: [
            "کارگاه راه‌اندازی و توقف: از گرم‌کردن مدار تا پایداری تولید، با سناریوهای واقعی واحدهای خود مجتمع و بازخورد همان لحظه.",
            "دورهٔ خواندن روندها: تشخیص انحراف معنادار از نویز، و تصمیم درست در ده دقیقهٔ اول هر اختلال.",
            "آموزش سرشیفت‌ها: خواندن تابلو، تشخیص نیاز آموزشی هر اپراتور و برنامه‌ریزی جانشینی شیفت بر اساس دادهٔ صلاحیت.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر آموزش و منابع انسانی فنی",
          desc: "مدیر باید پیش از حادثه ببیند چه کسی برای چه واحدی آماده نیست:",
          items: [
            "صلاحیت هر اپراتور برای هر واحد: چه کسی مجاز به راه‌اندازی است و چه کسی هنوز در حال تمرین است.",
            "وضعیت آموزش دستورالعمل‌های تازه: چه کسی نسخهٔ جدید را خوانده و آزمون داده است.",
            "پرسش‌های پرتکرار اپراتورها؛ اگر همه یک سؤال را می‌پرسند، مشکل از آموزش است یا از خود دستورالعمل.",
          ],
        },
        keyDeliverables: [
          "دستیار دانش فرایند برای اپراتورها در اتاق فرمان و میدان",
          "آکادمی دیجیتال با سناریوهای راه‌اندازی، توقف و انحراف",
          "بانک دانش یکپارچهٔ دستورالعمل‌ها و پرونده‌های تجربه",
          "مربی شبیه‌ساز برای اپراتورهای تازه پیش از شیفت واقعی",
          "تابلوی مدیریتی صلاحیت اپراتورها و وضعیت آموزش",
        ],
        businessImpact: "اپراتوری که سریع‌تر به خط می‌رسد و درست تصمیم می‌گیرد، شیفتی که دانشش را به شیفت بعدی منتقل می‌کند، و مجتمعی که با بازنشستگی یک نفر، تجربه‌اش را از دست نمی‌دهد.",
      },
    ],
    multiAgentOrchestration: {
      badge: "هماهنگی چندایجنتی در مجتمع فرایندی",
      title: "از یک سیگنال کوچک —",
      titleHighlight: "تا تصمیم درست در اتاق فرمان",
      description: "در پتروشیمی، یک انحراف کوچک اگر دیده نشود زنجیره‌ای می‌شود. ایجنت‌های دیجی نورون سیگنال را از تجهیز تا اتاق فرمان، تعمیرات و ایمنی هماهنگ جلو می‌برند و انسان فقط جایی دخالت می‌کند که تصمیم واقعی لازم است.",
      steps: [
        { step: "قدم ۱", agentName: "ایجنت پایش روندها", role: "خواندن سیگنال‌های واحدها", action: "دما، فشار، دبی و ارتعاش را پیوسته می‌خواند و انحراف از نقطهٔ بهینه را همان شیفت علامت می‌زند." },
        { step: "قدم ۲", agentName: "ایجنت تشخیص علت", role: "پیدا کردن ریشهٔ انحراف", action: "روندها و نتایج آزمایشگاه را کنار هم می‌گذارد و علت محتمل را با قدم اصلاحی مشخص پیشنهاد می‌دهد." },
        { step: "قدم ۳", agentName: "ایجنت نگهداری و تعمیرات", role: "دستورکار پیش از خرابی", action: "امضای فرسایش تجهیز را به دستورکار فنی با قطعه و نیروی لازم تبدیل می‌کند؛ پیش از اینکه خط بخوابد." },
        { step: "قدم ۴", agentName: "ایجنت ایمنی و مجوز کار", role: "چک‌لیست پیش از شروع کار", action: "ایزولاسیون و ارزیابی ریسک را قبل از شروع هر کار گرم یا تعمیراتی کامل و امضاها را در پرونده ثبت می‌کند." },
        { step: "قدم ۵", agentName: "ایجنت یادگیری شیفت", role: "خلاصه و انتقال تجربه", action: "رویدادها و تصمیم‌های شیفت را خلاصه می‌کند و درس هر انحراف را به بانک دانش واحد اضافه می‌کند." },
      ],
    },
    comparison: {
      badge: "مقایسهٔ واقعی",
      title: "همان مجتمع، همان واحدها —",
      titleHighlight: "اما با نبضی که دیده می‌شود",
      subtitle: "تفاوت در سرعت دیدن انحراف و دقت تصمیم‌های روزانه است؛ نه در شعار. جدول زیر سه سرستون وسط‌چین دارد: موقعیت روزمره، پتروشیمی سنتی و پتروشیمی هوشمند با ایجنت‌های دیجی نورون.",
      headers: {
        feature: "موقعیت روزمره",
        traditional: "پتروشیمی سنتی",
        diginoron: "پتروشیمی هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        { metric: "ارتعاش غیرعادی یک پمپ", traditional: "دیده نمی‌شود تا وقتی صدای خرابی دربیاید", diginoron: "امضای فرسایش روزها قبل علامت می‌خورد و دستورکار ساخته می‌شود" },
        { metric: "واحد خارج از نقطهٔ بهینه", traditional: "در گزارش پایان ماه فهمیده می‌شود", diginoron: "ایجنت همان شیفت پیشنهاد اصلاح و اثر انرژی آن را می‌دهد" },
        { metric: "تحویل شیفت شب", traditional: "نکته‌های مهم در حافظهٔ اپراتور قبلی می‌ماند", diginoron: "خلاصهٔ خودکار رویدادها و انحراف‌ها به شیفت بعد تحویل می‌شود" },
        { metric: "مجوز کار گرم", traditional: "کاغذ گمشده، امضای عقب‌افتاده، ایزولاسیون نامطمئن", diginoron: "مجوز دیجیتال با چک‌لیست ریسک و ایزولاسیون قدم‌به‌قدم" },
        { metric: "نتیجهٔ آزمایشگاه و تصمیم خوراک", traditional: "نمونه امروز، تصمیم فردا با دادهٔ دیروز", diginoron: "نتیجهٔ آزمایش همان روز کنار روند فرایند، برای تصمیم همان شیفت" },
        { metric: "توقف اضطراری خط", traditional: "سورپرایز وسط تولید؛ تعمیر عجله‌ای گران", diginoron: "خرابی پیش‌بینی و در توقف برنامه‌ای با قطعهٔ آماده تعمیر می‌شود" },
        { metric: "اپراتور تازه‌وارد", traditional: "ماه‌ها کنار اپراتور قدیمی یاد می‌گیرد", diginoron: "با سناریوهای واقعی واحد در شبیه‌ساز تمرین و آمادهٔ شیفت می‌شود" },
        { metric: "بازنشستگی اپراتور باتجربه", traditional: "تجربهٔ او هم با او می‌رود", diginoron: "تجربه‌اش در بانک دانش مجتمع می‌ماند و در دسترس همهٔ شیفت‌هاست" },
      ],
    },
    techSecurity: {
      badge: "امنیت و مالکیت",
      title: "داده‌های فرایندی داخل دیوار مجتمع",
      titleHighlight: "",
      description: "داده‌های عملیاتی، نقشه‌های فرایندی و سوابق تعمیرات، دارایی راهبردی مجتمع شماست. ما معماری را طوری می‌سازیم که این دارایی داخل شبکهٔ امن مجتمع بماند، دسترسی‌ها بر اساس نقش باشد و حتی بعد از پایان همکاری، هیچ وابستگی به ما نداشته باشید.",
      features: [
        { title: "استقرار On-Premise در شبکهٔ مجتمع", desc: "ایجنت‌ها روی سرور داخل مجتمع اجرا می‌شوند و به شبکه‌های عمومی وصل نیستند؛ دادهٔ فرایندی از مرز مجتمع بیرون نمی‌رود." },
        { title: "دسترسی بر اساس نقش و ناحیه", desc: "اتاق فرمان، تعمیرات، آزمایشگاه و HSE هر کدام دید خودشان را دارند؛ پارامترهای محرمانهٔ فرایند برای همه باز نیست." },
        { title: "واگذاری کامل کد و دانش", desc: "در پایان پروژه، سورس‌کد، تنظیمات و پایگاه دانش مجتمع به شما منتقل می‌شود؛ بدون قفل اشتراک ماهانهٔ اجباری." },
        { title: "حریم دادهٔ عملیاتی", desc: "اطلاعات فرایندی و سوابق ایمنی با حداقل دسترسی نگهداری می‌شود و پاسخ‌های ایجنت هیچ دادهٔ محرمانه‌ای را افشا نمی‌کند." },
        { title: "پشتیبان‌گیری و بازیابی", desc: "نسخهٔ پشتیبان منظم از روندها، دستورکارها و مجوزها؛ اگر اتفاقی افتاد، مجتمع فردا صبح مثل دیروز سرپاست." },
        { title: "شفافیت پیشنهادهای هوش مصنوعی", desc: "هر پیشنهاد ایجنت برای تغییر نقطهٔ کاری یا تعمیر، با دلیل و دادهٔ پشتیبان ثبت می‌شود؛ تصمیم نهایی همیشه با اپراتور و مهندس است." },
      ],
    },
    faq: {
      badge: "سوال‌هایی که مدیران مجتمع می‌پرسند",
      title: "پاسخ کوتاه و مستقیم",
      items: [
        { q: "ما یک واحد پتروشیمی متوسط هستیم، نه مجتمع عظیم؛ این سیستم‌ها به ما هم می‌خورد؟", a: "بله؛ واحدهای متوسط بیشترین سود را می‌برند، چون یک توقف اضطراری برای آن‌ها سهم بزرگ‌تری از سود سال است. از پکیج پایه (پایش روندها + پیش‌بینی خرابی تجهیزات کلیدی) شروع کنید و مرحله‌به‌مرحله به بقیهٔ واحدها گسترش دهید." },
        { q: "با DCS و سیستم تعمیرات فعلی ما (CMMS) وصل می‌شود؟", a: "بله؛ طراحی به‌گونه‌ای است که روی داده‌های موجود شما سوار شود: خروجی DCS و historian برای خواندن روندها، و CMMS فعلی برای دستورکارها. در جلسهٔ دمو وضعیت سیستم‌های فعلی مجتمع شما را بررسی می‌کنیم و مسیر اتصال امن را مشخص می‌کنیم." },
        { q: "آیا هوش مصنوعی خودش دستور تغییر نقطهٔ کاری یا توقف واحد را صادر می‌کند؟", a: "نه؛ ایجنت‌ها پیشنهاد می‌دهند، دلیل و اثر را نشان می‌دهند و انسان تصمیم می‌گیرد. هر تغییر فقط با تأیید اپراتور و سرشیفت اجرا و در سیستم ثبت می‌شود تا پاسخ‌گویی کامل بماند." },
        { q: "داده‌های فرایندی ما کجا ذخیره می‌شود و آیا بیرون از مجتمع می‌رود؟", a: "روی سرور داخل خود مجتمع یا سرور ابری اختصاصی به نام شرکت شما. معماری طوری طراحی می‌شود که دادهٔ عملیاتی از مرز شبکهٔ مجتمع بیرون نرود و دسترسی‌ها بر اساس نقش باشد." },
        { q: "برای راه‌اندازی به اینترنت یا اتصال به سامانه‌های عمومی نیاز است؟", a: "نه. کل سامانه می‌تواند کاملاً داخل شبکهٔ داخلی مجتمع کار کند. فقط برای پشتیبانی از راه دور، در صورت تمایل شما، یک مسیر امن و کنترل‌شده تعریف می‌شود." },
        { q: "راه‌اندازی چقدر طول می‌کشد و تیم ما باید چه کند؟", a: "پکیج پایه (پایش یک واحد، پیش‌بینی خرابی تجهیزات کلیدی و گزارش شیفت خودکار) معمولاً در سه تا شش هفته فعال می‌شود. از تیم شما چند جلسه برای شناخت واحدها و رویه‌ها لازم است؛ بقیهٔ کار با ما است." },
        { q: "هزینهٔ دمو و امکان‌سنجی چقدر است؟", a: "جلسهٔ دمو و بررسی وضعیت فعلی مجتمع شما رایگان است و بعد از دیدن داده‌های واقعی، پیشنهاد دقیق با اولویت‌بندی واحدها می‌دهیم." },
      ],
    },
  },
  en: {
    metaTitle: "AI for Petrochemical, Refining & Process Plants | DigiNoron",
    metaDesc: "Make your petrochemical complex smarter with DigiNoron: process-unit and energy optimization, predictive equipment maintenance, process safety and permit-to-work, live lab monitoring and a digital operator academy. Secure On-Premise deployment inside your plant network with full source-code transfer.",
    hero: {
      badge: "DigiNoron Process Industries AI Department",
      titleStart: "Your complex,",
      titleHighlight: "a digital control room",
      titleEnd: "that warns you before the shutdown",
      description: "In petrochemicals, one small pump wearing out silently can stop the whole line — yet vibration, temperature and pressure data have been telling the story for weeks. DigiNoron builds AI for petrochemical and refining complexes: live unit monitoring, failure prediction before trips, feed and energy optimization, and process safety that works from documents and checklists. Everything inside your plant's secure network, with full ownership of operational data.",
      ctaConsultation: "Book a free demo for my complex",
      ctaDirectLine: "Process industries direct line",
      phone: "02188252497",
      stats: [
        { value: "24/7", label: "Continuous unit monitoring", desc: "Process trends are read every shift; small deviations are seen before they become trips" },
        { value: "-30%", label: "Fewer emergency shutdowns", desc: "Equipment failure is recognized by its data signature, not by the sound of it breaking on the line" },
        { value: "7 days", label: "Warning before critical failure", desc: "Bearing wear patterns, exchanger fouling and hidden leaks are flagged days before the incident" },
        { value: "100%", label: "Operational data ownership", desc: "Process and lab data stay on your complex servers, separate from public systems" },
      ],
    },
    pillarsSection: {
      badge: "Three DigiNoron solution pillars for petrochemicals & refining",
      title: "AI, built precisely for",
      titleHighlight: "the beating heart of the complex",
      subtitle: "A process complex lives on thousands of signals, work orders and permits. We make that pulse smart: units and energy closer to their optimum, equipment repaired before it fails, and permit-to-work that moves step by step in the system instead of staying on paper.",
      tabLabels: {
        all: "View all solutions",
        automation: "1. Unit operations, feed & energy",
        agents: "2. Predictive maintenance, repair & HSE",
        training: "3. Operator academy & engineering knowledge",
      },
      axesLabels: {
        agents: "Process Agents",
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
        title: "Unit Operations — Right Feed In, No Energy Wasted",
        englishTitle: "Process Operations & Energy Optimization",
        tagline: "From control room to utilities; every unit stays at its best working point",
        badge: "Operations & energy optimization",
        summary: "Petrochemical profit hides in small daily settings: feed blend, reactor temperature, compressor load and steam consumption. Our agents read the trends, propose each unit's optimum point and remind the shift operator of operating-instruction deviations in the same shift — not in the month-end report, when it is too late.",
        accentColor: "orange",
        agents: {
          title: "Process Operations & Optimization Agents",
          desc: "Assistants that sit beside process trends and never rotate shifts:",
          items: [
            "Unit Optimum Agent: proposes the best daily working point from feed blend, pressure and temperature, and shows its effect on capacity and energy use.",
            "Utility & Energy Agent: watches steam, power, cooling water and instrument air, and flags hidden losses between units.",
            "Deviation Agent: reports every out-of-range parameter the moment it happens, with its probable cause and corrective step, to the shift operator.",
          ],
        },
        multiAgents: {
          title: "Coordination across units, the lab and production planning",
          desc: "A team of agents that keeps the production chain from feed to final product in sync:",
          items: [
            "Daily shift team: operations + lab + planning agents; same-day lab results connect straight into the same shift's feed decision.",
            "Chain disruption team: if one unit trips, agents compute the domino effect on upstream and downstream units and propose alternatives.",
            "Energy balance team: agents shift steam and power between units so the utility network never falls short at peak load.",
          ],
        },
        processOptimization: {
          title: "Simplifying paperwork between units",
          desc: "So the operator runs the process, not the forms:",
          items: [
            "Automatic shift report: events, deviations and decisions of each shift are built from the trends; shift handover no longer depends on one person's memory.",
            "Lab-to-control-room connection: sample results are seen beside process trends in one view; feed decisions use fresh data, not yesterday's guesses.",
            "Operating-change tracking: every change to operating instructions is recorded and the valid version is issued to all shifts.",
          ],
        },
        training: {
          title: "Training operators for the smart control room",
          desc: "A smart control room works when operators trust the system's suggestions instead of bypassing them:",
          items: [
            "Deviation scenario drills: rising reactor pressure or falling flow practiced in simulation until the right response becomes habit, not a novelty.",
            "Shift-handover guide: reading the automatic shift summary and ticking off open items; nothing gets lost between two shifts.",
            "Simple cybersecurity protocols: which process data each role may see, and what never leaves the internal network.",
          ],
        },
        dashboards: {
          title: "Dashboard for the complex & operations manager",
          desc: "The complex manager should see every unit's pulse on one page:",
          items: [
            "Today: each unit's capacity vs plan, energy per ton of product, and open deviations per shift.",
            "Units drifting away from their optimum; which deviation burns the most money today.",
            "Feed consumption and product inventory trends; shutdown and start-up decisions made with numbers, not habit.",
          ],
        },
        keyDeliverables: [
          "Unit-optimum agent from live feed, temperature and pressure",
          "Utilities and energy monitoring across complex units",
          "Automatic shift-handover reports from process trends",
          "Live connection of lab results to operating decisions",
          "Unified operations dashboard for the complex",
        ],
        businessImpact: "Units running closer to their optimum, energy that is not wasted, and shifts handed over with an exact summary; petrochemical profit is built from exactly these daily minutes.",
      },
      {
        id: "agents",
        number: "02",
        title: "Predictive Maintenance & HSE — Repair Before Failure, Permit Before Incident",
        englishTitle: "Predictive Maintenance & Process Safety",
        tagline: "Good equipment talks before it fails; someone must be listening",
        badge: "Predictive maintenance & process safety",
        summary: "In a process complex, emergency repair is the most expensive repair and an incident is the most expensive lesson. Our agents find failure signatures in vibration, temperature and current, raise the work order before the trip, and carry permit-to-work from request to file closure step by step — so dangerous work never starts without a checklist and safety sign-off.",
        accentColor: "indigo",
        agents: {
          title: "Maintenance, Repair & Safety Agents",
          desc: "Assistants that stay beside the team from equipment signal to permit:",
          items: [
            "Predictive Maintenance Agent: reads vibration, temperature and current trends of pumps, compressors and fans, and flags wear days before failure.",
            "Permit-to-Work Agent: takes the work request, checks the hazards and isolations needed, and carries the permit step by step to safe handback.",
            "HSE Inspection Agent: reminds periodic inspection checklists, records findings and delivers critical items to the safety officer the same day.",
          ],
        },
        multiAgents: {
          title: "Coordination across operations, maintenance and safety",
          desc: "A team of agents that contains a failure instead of passing it between units:",
          items: [
            "Overhaul & planned shutdown team: prediction + warehouse + shutdown-planning agents; parts and crews are ready before the line sleeps, and shutdown time shrinks.",
            "Critical deviation response team: if equipment nears failure, agents simultaneously notify operations, issue the work order and reserve the spare part from stores.",
            "Safety audit team: agents compile open permits, overdue checklists and high-risk points in one place, so internal audits arrive with documents ready, not file hunts.",
          ],
        },
        processOptimization: {
          title: "Simplifying the road from work order to closed file",
          desc: "A work order must not get lost between control room, workshop and stores:",
          items: [
            "Signal-driven work orders: when a failure signature is seen, a work order with technical description, equipment photo and required parts is built and routed to the right team.",
            "Digital permit-to-work: request, isolation, risk assessment and signatures in one traceable file; no more lost paper permits.",
            "Equipment history in one view: all repairs, replacements and failures of each asset side by side; repair-or-replace decisions use history.",
          ],
        },
        training: {
          title: "Training technicians and safety officers for the system",
          desc: "A good technician must lean on system alerts, not ignore them:",
          items: [
            "Reading failure signals: from vibration trends to bearing-replacement decisions, with real examples from your own equipment.",
            "Permit-to-work drills: issuing, extending and closing hot-work and work-at-height permits with real scenarios and recurring mistakes.",
            "Near-miss reporting culture: fast, blame-free recording; every unrecorded near miss is a lost lesson.",
          ],
        },
        dashboards: {
          title: "Dashboard for maintenance & HSE managers",
          desc: "Hidden failures must appear on the dashboard, not under production load:",
          items: [
            "Equipment nearing failure by risk and urgency; which unit must stop this week.",
            "Open work permits and overdue safety checklists; which area carries the highest cumulative risk.",
            "Emergency vs planned shutdown cost; the number that sets maintenance priorities.",
          ],
        },
        keyDeliverables: [
          "Failure-prediction agent for rotating and static equipment from signals",
          "Digital permit-to-work with step-by-step risk assessment and isolation",
          "Automatic repair work orders from equipment alerts + spare-part reservation",
          "Unified history per equipment asset for repair-or-replace decisions",
          "Management dashboard for failure risk, permits and shutdown cost",
        ],
        businessImpact: "Fewer and shorter emergency shutdowns, repairs done during planned stops instead of mid-production, and a permit that never starts dangerous work without a safety checklist.",
      },
      {
        id: "training",
        number: "03",
        title: "Operator Academy & Engineering Knowledge — Plant Experience in Every Shift's Pocket",
        englishTitle: "Operator Academy & Engineering Knowledge",
        tagline: "A complex that loses its experience starts every operator generation from zero",
        badge: "Digital operator academy",
        summary: "Petrochemical knowledge hides in senior operators' heads and old notebooks; with each retirement, part of the complex goes dark. Our training agents turn that experience into a living knowledge bank: operating instructions and real cases in instant search, start-up and shutdown scenarios, and a practice coach that prepares new operators before the real control room.",
        accentColor: "emerald",
        agents: {
          title: "Process & Operations Knowledge Assistant",
          desc: "Complex knowledge must not stay in one shift's memory; it should be in every shift's hands:",
          items: [
            "Process Knowledge Copilot: finds instruction scope, allowed parameter ranges and deviation causes at the operator's moment of need and summarizes them.",
            "Start-up/Shutdown Coach: teaches unit start-up and shutdown steps scenario by scenario and drills the order of shutting down and starting up.",
            "Experience Case Agent: turns past incidents and key decisions into training files so new generations learn from the same lessons.",
          ],
        },
        multiAgents: {
          title: "Coordination across training, shifts and process engineering",
          desc: "A team of agents that connects learning to daily work:",
          items: [
            "New-operator readiness team: knowledge + simulator agents; operators practice the unit's real scenarios before entering the control room.",
            "Shift support team: answers operators' recurring questions on the spot and routes novel cases to the process engineer; the question queue empties.",
            "Competency measurement team: a short quiz after every new instruction and a readiness report per operator for the shift supervisor and unit manager.",
          ],
        },
        processOptimization: {
          title: "Simplifying knowledge transfer between operator generations",
          desc: "A senior operator's years of experience must become a complex asset, not a personal secret:",
          items: [
            "Process knowledge bank: operating instructions, P&IDs and emergency procedures in one simple search — not scattered unit files.",
            "Documenting start-up experience: successful and failed start-ups recorded with causes, so yesterday's mistake never becomes today's work order.",
            "Digital operating checklists: every role ticks off shift tasks in the system; manual supervision and end-of-shift reporting disappear.",
          ],
        },
        training: {
          title: "A practical curriculum for operators and process engineers",
          desc: "Training works when it sticks to the unit's real events:",
          items: [
            "Start-up & shutdown workshop: from circuit warm-up to stable production, with your own units' real scenarios and instant feedback.",
            "Trend-reading course: telling meaningful deviation from noise, and the right decision in the first ten minutes of any upset.",
            "Shift-supervisor training: reading dashboards, spotting each operator's training need and planning shift succession from competency data.",
          ],
        },
        dashboards: {
          title: "Dashboard for training & technical HR managers",
          desc: "Managers must see, before an incident, who is not ready for which unit:",
          items: [
            "Each operator's competency per unit: who is authorized for start-up and who is still practicing.",
            "New-instruction training status: who has read the new version and passed its quiz.",
            "Operators' most frequent questions; if everyone asks the same thing, is the problem training or the instruction itself.",
          ],
        },
        keyDeliverables: [
          "Process knowledge assistant for operators in control room and field",
          "Digital academy with start-up, shutdown and deviation scenarios",
          "Unified knowledge bank of instructions and experience cases",
          "Simulator coach for new operators before real shifts",
          "Management dashboard for operator competency and training status",
        ],
        businessImpact: "Operators who reach the line faster and decide correctly, shifts that hand their knowledge to the next shift, and a complex that does not lose its experience when one person retires.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Multi-agent coordination in a process complex",
      title: "From one small signal —",
      titleHighlight: "to the right decision in the control room",
      description: "In petrochemicals, a small unseen deviation becomes a chain reaction. DigiNoron agents carry the signal from equipment through the control room, maintenance and safety, and humans intervene only where a real decision is needed.",
      steps: [
        { step: "Step 1", agentName: "Trend Monitoring Agent", role: "Reading unit signals", action: "Reads temperature, pressure, flow and vibration continuously and flags optimum-point deviations in the same shift." },
        { step: "Step 2", agentName: "Cause Diagnosis Agent", role: "Finding the deviation's root", action: "Puts trends and lab results side by side and proposes the probable cause with its corrective step." },
        { step: "Step 3", agentName: "Maintenance Agent", role: "Work order before failure", action: "Turns equipment wear signatures into technical work orders with parts and crews — before the line sleeps." },
        { step: "Step 4", agentName: "Safety & Permit Agent", role: "Checklist before work starts", action: "Completes isolation and risk assessment before any hot work or repair starts, and records all sign-offs in the file." },
        { step: "Step 5", agentName: "Shift Learning Agent", role: "Summary and experience transfer", action: "Summarizes the shift's events and decisions and adds each deviation's lesson to the unit knowledge bank." },
      ],
    },
    comparison: {
      badge: "A real comparison",
      title: "The same complex, the same units —",
      titleHighlight: "but with a pulse you can see",
      subtitle: "The difference is in how fast deviations are seen and how accurate daily decisions are, not in slogans. The table's three centered headers: everyday situation, traditional petrochemical, and smart petrochemical with DigiNoron agents.",
      headers: {
        feature: "Everyday situation",
        traditional: "Traditional petrochemical",
        diginoron: "Smart petrochemical with DigiNoron agents",
      },
      rows: [
        { metric: "Abnormal pump vibration", traditional: "Unseen until the sound of failure arrives", diginoron: "Wear signature flagged days ahead and a work order raised" },
        { metric: "Unit off its optimum point", traditional: "Discovered in the month-end report", diginoron: "The agent proposes the correction and its energy effect in the same shift" },
        { metric: "Night shift handover", traditional: "Key points stay in the previous operator's memory", diginoron: "An automatic summary of events and deviations hands over to the next shift" },
        { metric: "Hot-work permit", traditional: "Lost paper, late signatures, uncertain isolation", diginoron: "Digital permit with step-by-step risk checklist and isolation" },
        { metric: "Lab result and feed decision", traditional: "Sample today, decision tomorrow with yesterday's data", diginoron: "Same-day lab results beside process trends for the same shift's decision" },
        { metric: "Emergency line shutdown", traditional: "A mid-production surprise; expensive rushed repair", diginoron: "Failure predicted and repaired in a planned stop with parts ready" },
        { metric: "New operator", traditional: "Months learning beside a senior operator", diginoron: "Trained on the unit's real scenarios in the simulator and shift-ready" },
        { metric: "Senior operator retires", traditional: "His experience leaves with him", diginoron: "His experience stays in the complex knowledge bank, available to every shift" },
      ],
    },
    techSecurity: {
      badge: "Security & Ownership",
      title: "Process Data Inside the Plant Fence",
      titleHighlight: "",
      description: "Operational data, process diagrams and maintenance history are your complex's strategic asset. We build the architecture so this asset stays inside your secure plant network, access is role-based, and you depend on no one once the project ends.",
      features: [
        { title: "On-Premise in the Plant Network", desc: "Agents run on servers inside your complex and are not connected to public networks; process data never crosses the plant fence." },
        { title: "Role & Area-Based Access", desc: "Control room, maintenance, lab and HSE each see only their own view; confidential process parameters are not open to everyone." },
        { title: "Full Code & Knowledge Transfer", desc: "At project end, source code, configuration and the complex knowledge base transfer to you — no forced monthly subscription lock-in." },
        { title: "Operational Data Privacy", desc: "Process data and safety records are kept with minimal access, and agent replies never expose confidential data." },
        { title: "Backup & Recovery", desc: "Regular backups of trends, work orders and permits; if anything happens, the complex is exactly where it was tomorrow morning." },
        { title: "Transparent AI Suggestions", desc: "Every agent suggestion for a set-point change or repair is recorded with its reason and supporting data; the final decision always stays with the operator and engineer." },
      ],
    },
    faq: {
      badge: "Questions complex managers ask",
      title: "Short and direct answers",
      items: [
        { q: "We are a mid-size petrochemical unit, not a giant complex; do these systems fit us too?", a: "Yes — mid-size units benefit most, because one emergency shutdown takes a larger share of their annual profit. Start with the base package (unit trend monitoring + failure prediction for key equipment) and expand to other units step by step." },
        { q: "Does it connect to our current DCS and maintenance (CMMS) systems?", a: "Yes — the design rides on your existing data: DCS and historian outputs for trends, and your current CMMS for work orders. In the demo session we review your complex's current systems and map a secure connection path." },
        { q: "Does the AI itself issue set-point changes or unit shutdown orders?", a: "No; agents suggest, show the reason and effect, and humans decide. Every change runs only with operator and shift-supervisor approval and is recorded in the system, keeping accountability complete." },
        { q: "Where is our process data stored, and does it ever leave the complex?", a: "On servers inside your complex or a dedicated cloud instance in your company's name. The architecture is designed so operational data never crosses your plant network fence, with role-based access." },
        { q: "Does deployment need the internet or connections to public systems?", a: "No. The whole system can run entirely inside your internal plant network. Only if you wish, a secure controlled path is defined for remote support." },
        { q: "How long does deployment take and what must our team do?", a: "The base package (one unit's monitoring, key-equipment failure prediction and automatic shift reports) usually goes live in three to six weeks. Your team needs a few sessions to map units and procedures; the rest is on us." },
        { q: "What do the demo and feasibility study cost?", a: "The demo session and review of your complex's current state are free, and after seeing real data we give a precise proposal prioritized by unit." },
      ],
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي للبتروكيماويات والتكرير والمصانع العملية | ديجي نورون",
    metaDesc: "اجعل مجمع البتروكيماويات لديك ذكيًا مع ديجي نورون: تحسين عمليات الوحدات والطاقة، الصيانة التنبؤية للمعدات، سلامة العمليات وتصاريح العمل، مراقبة حية للمختبر وأكاديمية رقمية للمشغلين. نشر آمن على الشبكة الداخلية للمجمع ونقل كامل للشيفرة المصدرية.",
    hero: {
      badge: "قسم التحول الذكي للصناعات العملية في ديجي نورون",
      titleStart: "مجمعكم،",
      titleHighlight: "غرفة تحكم رقمية",
      titleEnd: "تُعلمكم قبل الإيقاف",
      description: "في البتروكيماويات، قد تُوقف مضخة صغيرة تتآكل بصمت الخط كله؛ لكن بيانات الاهتزاز والحرارة والضغط كانت تروي القصة منذ أسابيع. تبني ديجي نورون ذكاءً اصطناعيًا لمجمعات البتروكيماويات والتكرير: مراقبة حية للوحدات، وتنبؤ بالأعطال قبل التوقف، وتحسين اللقيم والطاقة، وسلامة عمليات تعمل بالمستندات وقوائم الفحص. كل ذلك داخل شبكة مجمعكم الآمنة، بملكية كاملة للبيانات التشغيلية.",
      ctaConsultation: "احجز عرضًا تجريبيًا مجانيًا لمجمعي",
      ctaDirectLine: "الخط المباشر للصناعات العملية",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "٢٤/٧", label: "مراقبة متواصلة للوحدات", desc: "تُقرأ الاتجاهات التشغيلية في كل وردية؛ والانحراف الصغير يُرى قبل أن يتحول إلى توقف" },
        { value: "-٣٠٪", label: "إيقافات اضطرارية أقل", desc: "يُعرف عطل المعدة من بصمتها البيانية، لا من صوت انكسارها على الخط" },
        { value: "٧ أيام", label: "تحذير قبل العطل الحرج", desc: "تُنبَّه أنماط تآكل المحامل واتساخ المبادلات والتسربات الخفية قبل الحادث بأيام" },
        { value: "١٠٠٪", label: "ملكية البيانات التشغيلية", desc: "تبقى بيانات العمليات والمختبر على خوادم مجمعكم، منفصلة عن الأنظمة العامة" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز حلول ديجي نورون للبتروكيماويات والتكرير",
      title: "ذكاء اصطناعي، مصمم بدقة لـ",
      titleHighlight: "قلب المجمع النابض",
      subtitle: "يعيش المجمع العملي على آلاف الإشارات وأوامر العمل والتصاريح. نجعل ذلك النبض ذكيًا: وحدات وطاقة أقرب إلى الأمثل، ومعدات تُصلح قبل أن تتعطل، وتصريح عمل يتقدم خطوة بخطوة في النظام لا على الورق.",
      tabLabels: {
        all: "عرض جميع الحلول",
        automation: "١. عمليات الوحدات واللقيم والطاقة",
        agents: "٢. الصيانة التنبؤية والإصلاح وHSE",
        training: "٣. أكاديمية المشغلين والمعرفة الهندسية",
      },
      axesLabels: {
        agents: "وكلاء البتروكيماويات (Process Agents)",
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
        title: "عمليات الوحدات؛ لقيم صحيح وطاقة بلا هدر",
        englishTitle: "Process Operations & Energy Optimization",
        tagline: "من غرفة التحكم إلى المرافق؛ كل وحدة تبقى في أفضل نقطة عمل لها",
        badge: "تحسين العمليات والطاقة",
        summary: "يختبئ ربح البتروكيماويات الأكبر في تعديلات يومية صغيرة: خلطة اللقيم، ودرجة حرارة المفاعل، وحمل الضواغط، واستهلاك البخار. يقرأ وكلاؤنا الاتجاهات، ويقترحون نقطة العمل المثلى لكل وحدة، ويُذكّرون مشغل الوردية بانحرافات تعليمات التشغيل في الوردية نفسها؛ لا في تقرير نهاية الشهر حين فات الأوان.",
        accentColor: "orange",
        agents: {
          title: "وكلاء العمليات وتحسين العمليات",
          desc: "مساعدون يجلسون إلى جانب اتجاهات العمليات ولا يبدّلون الورديات:",
          items: [
            "وكيل نقطة عمل الوحدة المثلى (Process Optimizer): يقترح أفضل نقطة عمل يومية من خلطة اللقيم والضغط والحرارة، ويُظهر أثرها في السعة واستهلاك الطاقة.",
            "وكيل المرافق والطاقة (Utility Agent): يراقب البخار والكهرباء ومياه التبريد وهواء الأجهزة، ويُعلّم الهدر الخفي بين الوحدات.",
            "وكيل الانحراف عن التعليمات (Deviation Agent): يُبلغ مشغل الوردية فورًا بأي معامل خارج النطاق المسموح، مع سببه المحتمل وخطوة تصحيحه.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين الوحدات والمختبر وتخطيط الإنتاج",
          desc: "فريق من الوكلاء يحافظ على تناسق سلسلة الإنتاج من اللقيم إلى المنتج النهائي:",
          items: [
            "فريق الوردية اليومية: وكيل عمليات + وكيل مختبر + وكيل تخطيط؛ نتائج المختبر في اليوم نفسه تتصل بقرار لقيم الوردية نفسها.",
            "فريق اضطراب السلسلة: إن خرجت وحدة من الخدمة، يحسب الوكلاء أثرها المتسلسل على الوحدات العليا والسفلى ويقترحون بدائل.",
            "فريق توازن الطاقة: ينقل الوكلاء البخار والكهرباء بين الوحدات حتى لا تنهار شبكة المرافق عند ذروة الحمل.",
          ],
        },
        processOptimization: {
          title: "تبسيط الأوراق بين الوحدات",
          desc: "لكي يُشغّل المشغل العملية، لا النماذج:",
          items: [
            "تقرير وردية تلقائي: تُبنى ملخصات الأحداث والانحرافات والقرارات من الاتجاهات؛ فلا يعتمد تسليم الوردية على ذاكرة فرد.",
            "ربط المختبر بغرفة التحكم: تُرى نتائج العينات إلى جانب اتجاهات العملية في نظرة واحدة؛ قرار اللقيم ببيانات طازجة لا بتخمين الأمس.",
            "تتبع تغييرات تعليمات التشغيل: يُسجَّل كل تغيير وتُبلَّغ النسخة المعتمدة إلى كل الورديات.",
          ],
        },
        training: {
          title: "تدريب المشغل على غرفة التحكم الذكية",
          desc: "تنجح غرفة التحكم الذكية عندما يثق المشغل باقتراحات النظام بدل تجاوزها:",
          items: [
            "تدريب سيناريوهات الانحراف: صعود ضغط المفاعل أو انخفاض التدفق يُمارَس في المحاكي حتى يصبح القرار الصحيح عادة لا حدثًا جديدًا.",
            "دليل تسليم الوردية: قراءة ملخص الوردية السابق التلقائي وتأشير النقاط المفتوحة؛ فلا تضيع نقطة بين ورديتين.",
            "بروتوكولات أمن سيبراني بسيطة: أي بيانات عملية لكل دور قابلة للمشاهدة، وما لا يخرج أبدًا من الشبكة الداخلية.",
          ],
        },
        dashboards: {
          title: "لوحة مدير المجمع والتشغيل",
          desc: "يجب أن يرى مدير المجمع نبض كل الوحدات في صفحة واحدة:",
          items: [
            "اليوم: سعة كل وحدة مقابل الخطة، والطاقة لكل طن منتج، والانحرافات المفتوحة في كل وردية.",
            "الوحدات المبتعدة عن النقطة المثلى؛ أي انحراف يحرق أكبر مبلغ اليوم.",
            "اتجاهات استهلاك اللقيم ومخزون المنتج؛ قرارات الإيقاف والتشغيل بالأرقام لا بالعادة.",
          ],
        },
        keyDeliverables: [
          "وكيل النقطة المثلى للوحدات من اللقيم والحرارة والضغط الحي",
          "مراقبة المرافق والطاقة بين وحدات المجمع",
          "تقارير تسليم وردية تلقائية من اتجاهات العمليات",
          "ربط حي لنتائج المختبر بالقرارات التشغيلية",
          "لوحة تشغيل موحدة لإدارة المجمع",
        ],
        businessImpact: "وحدات تعمل أقرب إلى النقطة المثلى، وطاقة لا تُهدر، ووردية تُسلَّم بملخص دقيق؛ ربح البتروكيماويات يُبنى من هذه الدقائق اليومية بالذات.",
      },
      {
        id: "agents",
        number: "02",
        title: "الصيانة التنبؤية وHSE؛ إصلاح قبل العطل وتصريح قبل الحادث",
        englishTitle: "Predictive Maintenance & Process Safety",
        tagline: "المعدة الجيدة تتكلم قبل أن تتعطل؛ ويجب أن يكون من يسمع",
        badge: "صيانة تنبؤية وسلامة عمليات",
        summary: "في المجمع العملي، الإصلاح الاضطراري هو الأغلى والحادث هو الدرس الأغلى. يجد وكلاؤنا بصمة العطل في الاهتزاز والحرارة والتيار، ويبنون أمر العمل قبل التوقف، ويُقدّمون تصريح العمل من الطلب إلى إغلاق الملف خطوة بخطوة؛ حتى لا يبدأ عمل خطر دون قائمة فحص وتوقيع سلامة.",
        accentColor: "indigo",
        agents: {
          title: "وكلاء الصيانة والإصلاح والسلامة",
          desc: "مساعدون يبقون إلى جانب الفريق من إشارة المعدة إلى تصريح العمل:",
          items: [
            "وكيل التنبؤ بالأعطال (Predictive Maintenance Agent): يقرأ اتجاهات اهتزاز وحرارة وتيار المضخات والضواغط والمراوح، ويُعلّم التآكل قبل أيام من العطل.",
            "وكيل تصريح العمل (Permit-to-Work Agent): يستلم طلب العمل، ويفحص المخاطر والعزل اللازم، ويُقدّم التصريح خطوة بخطوة حتى التسليم الآمن.",
            "وكيل تفتيش HSE (HSE Inspection Agent): يُذكّر بقوائم فحص التفتيش الدوري، ويسجل النتائج ويوصل الحالات الحرجة إلى مسؤول السلامة في اليوم نفسه.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين التشغيل والصيانة والسلامة",
          desc: "فريق من الوكلاء يحتوي العطل بدل تمريره بين الوحدات:",
          items: [
            "فريق الإيقاف المخطط والعمرة: وكيل تنبؤ + وكيل مخزن + وكيل تخطيط إيقاف؛ قطع الغيار والطواقم جاهزة قبل نوم الخط، ويقصر زمن الإيقاف.",
            "فريق الاستجابة للانحراف الحرج: إن اقتربت معدة من العطل، يُعلم الوكلاء التشغيل فورًا ويصدرون أمر العمل ويحجزون قطعة الغيار من المخزن.",
            "فريق تدقيق السلامة: يجمع الوكلاء التصاريح المفتوحة وقوائم الفحص المتأخرة ونقاط الخطر العالية في مكان واحد، فتكون المراجعة الداخلية بالمستندات جاهزة لا بالبحث في الملفات.",
          ],
        },
        processOptimization: {
          title: "تبسيط الطريق من أمر العمل إلى إغلاق الملف",
          desc: "يجب ألا يضيع أمر العمل بين غرفة التحكم والورشة والمخزن:",
          items: [
            "أوامر عمل من الإشارة: عند رؤية بصمة عطل، يُبنى أمر عمل بالوصف الفني وصورة المعدة والقطع اللازمة ويُحال إلى الفريق الصحيح.",
            "تصريح عمل رقمي: الطلب والعزل وتقييم المخاطر والتوقيعات في ملف واحد قابل للتتبع؛ لا تصاريح ورقية ضائعة بعد اليوم.",
            "سجل المعدة في نظرة واحدة: كل الإصلاحات والاستبدالات والأعطال لكل أصل جنبًا إلى جنب؛ قرار الإصلاح أو الاستبدال بالسجل.",
          ],
        },
        training: {
          title: "تدريب الفني ومسؤول السلامة على النظام",
          desc: "يجب أن يعتمد الفني الجيد على تنبيهات النظام لا أن يتجاهلها:",
          items: [
            "تدريب قراءة إشارات العطل: من اتجاه الاهتزاز إلى قرار استبدال المحمل، بأمثلة حقيقية من معدات مجمعكم.",
            "تمارين تصريح العمل: إصدار وتمديد وإغلاق تصاريح الأعمال الساخنة والعمل في المرتفعات بسيناريوهات حقيقية وأخطاء متكررة.",
            "ثقافة الإبلاغ عن شبه الحوادث: التسجيل السريع دون لوم؛ فكل شبه حادث غير مسجل درس ضائع.",
          ],
        },
        dashboards: {
          title: "لوحة مدير الصيانة وHSE",
          desc: "يجب أن يظهر العطل الخفي على اللوحة، لا تحت حمل الإنتاج:",
          items: [
            "المعدات القريبة من العطل بحسب الخطر والاستعجال؛ أي وحدة يجب إيقافها هذا الأسبوع.",
            "تصاريح العمل المفتوحة وقوائم فحص السلامة المتأخرة؛ أي منطقة تحمل أعلى خطر تراكمي.",
            "تكلفة الإيقاف الاضطراري مقابل المخطط؛ الرقم الذي يحدد أولويات الصيانة.",
          ],
        },
        keyDeliverables: [
          "وكيل تنبؤ بأعطال المعدات الدوارة والثابتة من الإشارات",
          "تصريح عمل رقمي مع تقييم مخاطر وعزل خطوة بخطوة",
          "أوامر إصلاح تلقائية من تنبيهات المعدات + حجز قطع غيار من المخزن",
          "سجل موحد لكل أصل معدات لقرار الإصلاح أو الاستبدال",
          "لوحة إدارية لمخاطر الأعطال والتصاريح وتكلفة الإيقاف",
        ],
        businessImpact: "إيقافات اضطرارية أقل وأقصر، وإصلاحات تُنجز في الإيقاف المخطط لا وسط الإنتاج، وتصريح عمل لا يبدأ أبدًا عملًا خطرًا دون قائمة فحص سلامة.",
      },
      {
        id: "training",
        number: "03",
        title: "أكاديمية المشغلين والمعرفة الهندسية؛ خبرة المجمع في جيب كل وردية",
        englishTitle: "Operator Academy & Engineering Knowledge",
        tagline: "المجمع الذي يفقد خبرته يبدأ كل جيل مشغلين من الصفر",
        badge: "الأكاديمية الرقمية للمشغلين",
        summary: "تختبئ معرفة البتروكيماويات في رؤوس المشغلين المخضرمين والدفاتر القديمة؛ مع تقاعد كل شخص يطفأ جزء من المجمع. يحوّل وكلاء التدريب لدينا تلك الخبرة إلى بنك معرفة حي: تعليمات وحالات واقعية في بحث فوري، وسيناريوهات تشغيل وإيقاف، ومدرب تمارين يُعدّ المشغل الجديد قبل غرفة التحكم الحقيقية.",
        accentColor: "emerald",
        agents: {
          title: "مساعد معرفة العمليات والتشغيل",
          desc: "يجب ألا تبقى معرفة المجمع في ذاكرة وردية واحدة؛ بل في أيدي كل الورديات:",
          items: [
            "مساعد معرفة العمليات (Process Knowledge Copilot): يجد نطاق التعليمات وحدود المعاملات المسموحة وأسباب الانحرافات في لحظة حاجة المشغل ويلخصها.",
            "مدرب التشغيل والإيقاف (Startup/Shutdown Coach): يُعلّم خطوات تشغيل الوحدة وإيقافها سيناريوًّا بعد آخر ويُدرّب على ترتيب الإطفاء والتشغيل.",
            "وكيل ملفات الخبرة (Experience Case Agent): يحوّل الحوادث والقرارات المهمة الماضية إلى ملفات تدريبية ليتعلم الجيل الجديد من الدروس نفسها.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين التدريب والورديات وهندسة العمليات",
          desc: "فريق من الوكلاء يربط التعلم بالعمل اليومي:",
          items: [
            "فريق تأهيل المشغل الجديد: وكيل معرفة + وكيل محاكي؛ يتدرب المشغل على سيناريوهات الوحدة الحقيقية قبل دخول غرفة التحكم.",
            "فريق دعم الوردية: يجيب فورًا عن أسئلة المشغلين المتكررة ويُحيل الحالات الجديدة إلى مهندس العمليات؛ فتفرغ قائمة الأسئلة.",
            "فريق قياس الكفاءة: اختبار قصير بعد كل تعليمات جديدة وتقرير جاهزية لكل مشغل لمشرف الوردية ومدير الوحدة.",
          ],
        },
        processOptimization: {
          title: "تبسيط نقل المعرفة بين أجيال المشغلين",
          desc: "يجب أن تصبح سنوات خبرة المشغل الأول أصلًا للمجمع، لا سرًا شخصيًا:",
          items: [
            "بنك معرفة العمليات: تعليمات التشغيل وP&ID وإجراءات الطوارئ في بحث بسيط واحد — لا في ملفات متناثرة للوحدات.",
            "توثيق خبرة التشغيل: تُسجَّل عمليات التشغيل الناجحة والفاشلة مع أسبابها، حتى لا يصبح خطأ الأمس أمر عمل اليوم.",
            "قوائم فحص تشغيل رقمية: يعلّم كل دور مهام ورديته في النظام؛ فتختفي المراقبة اليدوية وتقارير نهاية الوردية.",
          ],
        },
        training: {
          title: "منهج تدريبي عملي للمشغل ومهندس العمليات",
          desc: "ينجح التدريب عندما يلتصق بأحداث الوحدة الحقيقية:",
          items: [
            "ورشة التشغيل والإيقاف: من تسخين الدارة إلى استقرار الإنتاج، بسيناريوهات حقيقية من وحدات مجمعكم وتغذية راجعة فورية.",
            "دورة قراءة الاتجاهات: تمييز الانحراف ذي المعنى عن الضجيج، والقرار الصحيح في أول عشر دقائق من أي اضطراب.",
            "تدريب مشرفي الورديات: قراءة اللوحات، واكتشاف حاجة كل مشغل التدريبية، وتخطيط خلافة الورديات من بيانات الكفاءة.",
          ],
        },
        dashboards: {
          title: "لوحة مدير التدريب والموارد البشرية الفنية",
          desc: "يجب أن يرى المدير قبل الحادث من ليس جاهزًا لأي وحدة:",
          items: [
            "كفاءة كل مشغل لكل وحدة: من مخوّل بالتشغيل ومن ما زال يتدرب.",
            "حالة تدريب التعليمات الجديدة: من قرأ النسخة الجديدة واجتاز اختبارها.",
            "أسئلة المشغلين الأكثر تكرارًا؛ إن سأل الجميع السؤال نفسه، فالمشكلة في التدريب أم في التعليمات نفسها.",
          ],
        },
        keyDeliverables: [
          "مساعد معرفة عمليات للمشغلين في غرفة التحكم والميدان",
          "أكاديمية رقمية بسيناريوهات تشغيل وإيقاف وانحراف",
          "بنك معرفة موحد للتعليمات وملفات الخبرة",
          "مدرب محاكي للمشغلين الجدد قبل الورديات الحقيقية",
          "لوحة إدارية لكفاءة المشغلين وحالة التدريب",
        ],
        businessImpact: "مشغل يصل إلى الخط أسرع ويقرر بصحّة، ووردية تنقل معرفتها إلى الوردية التالية، ومجمع لا يفقد خبرته بتقاعد شخص واحد.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق الوكلاء المتعددين في المجمع العملي",
      title: "من إشارة صغيرة واحدة —",
      titleHighlight: "إلى القرار الصحيح في غرفة التحكم",
      description: "في البتروكيماويات، يتحول الانحراف الصغير غير المرئي إلى سلسلة عواقب. يحمل وكلاء ديجي نورون الإشارة من المعدة عبر غرفة التحكم والصيانة والسلامة، ويتدخل الإنسان فقط حيث يلزم قرار حقيقي.",
      steps: [
        { step: "الخطوة ١", agentName: "وكيل مراقبة الاتجاهات", role: "قراءة إشارات الوحدات", action: "يقرأ الحرارة والضغط والتدفق والاهتزاز باستمرار ويُعلّم انحرافات النقطة المثلى في الوردية نفسها." },
        { step: "الخطوة ٢", agentName: "وكيل تشخيص السبب", role: "إيجاد جذر الانحراف", action: "يضع الاتجاهات ونتائج المختبر جنبًا إلى جنب ويقترح السبب المحتمل مع خطوة التصحيح." },
        { step: "الخطوة ٣", agentName: "وكيل الصيانة والإصلاح", role: "أمر عمل قبل العطل", action: "يحوّل بصمة تآكل المعدة إلى أمر عمل فني بالقطع والطواقم اللازمة؛ قبل أن ينام الخط." },
        { step: "الخطوة ٤", agentName: "وكيل السلامة وتصريح العمل", role: "قائمة فحص قبل بدء العمل", action: "يُكمل العزل وتقييم المخاطر قبل بدء أي عمل ساخن أو إصلاح ويسجل كل التوقيعات في الملف." },
        { step: "الخطوة ٥", agentName: "وكيل تعلم الوردية", role: "ملخص ونقل الخبرة", action: "يلخص أحداث الوردية وقراراتها ويضيف درس كل انحراف إلى بنك معرفة الوحدة." },
      ],
    },
    comparison: {
      badge: "مقارنة حقيقية",
      title: "المجمع نفسه، والوحدات نفسها —",
      titleHighlight: "لكن بنبض يُرى",
      subtitle: "الفرق في سرعة رؤية الانحراف ودقة القرارات اليومية، لا في الشعارات. للجدول ثلاثة عناوين وسطية: الموقف اليومي، البتروكيماويات التقليدية، والبتروكيماويات الذكية مع وكلاء ديجي نورون.",
      headers: {
        feature: "الموقف اليومي",
        traditional: "بتروكيماويات تقليدية",
        diginoron: "بتروكيماويات ذكية مع وكلاء ديجي نورون",
      },
      rows: [
        { metric: "اهتزاز غير طبيعي لمضخة", traditional: "لا يُرى حتى يصدر صوت العطل", diginoron: "تُعلَّم بصمة التآكل قبل أيام ويُبنى أمر العمل" },
        { metric: "وحدة بعيدة عن النقطة المثلى", traditional: "يُكتشف في تقرير نهاية الشهر", diginoron: "يقترح الوكيل التصحيح وأثره الطاقي في الوردية نفسها" },
        { metric: "تسليم وردية الليل", traditional: "النقاط المهمة تبقى في ذاكرة المشغل السابق", diginoron: "ملخص تلقائي للأحداث والانحرافات يُسلَّم للوردية التالية" },
        { metric: "تصريح عمل ساخن", traditional: "ورق ضائع وتوقيعات متأخرة وعزل غير مؤكد", diginoron: "تصريح رقمي بقائمة مخاطر وعزل خطوة بخطوة" },
        { metric: "نتيجة المختبر وقرار اللقيم", traditional: "عينة اليوم وقرار الغد ببيانات الأمس", diginoron: "نتائج مختبر اليوم إلى جانب اتجاهات العملية لقرار الوردية نفسها" },
        { metric: "إيقاف اضطراري للخط", traditional: "مفاجأة وسط الإنتاج؛ إصلاح عجول مكلف", diginoron: "العطل يُتنبأ به ويُصلح في إيقاف مخطط بقطع جاهزة" },
        { metric: "مشغل جديد", traditional: "أشهر يتعلم إلى جانب المشغل المخضرم", diginoron: "يتدرب على سيناريوهات الوحدة الحقيقية في المحاكي ويكون جاهزًا للوردية" },
        { metric: "تقاعد مشغل مخضرم", traditional: "خبرته ترحل معه", diginoron: "خبرته تبقى في بنك معرفة المجمع ومتاحة لكل الورديات" },
      ],
    },
    techSecurity: {
      badge: "الأمن والملكية",
      title: "البيانات العملية داخل سور المجمع",
      titleHighlight: "",
      description: "البيانات التشغيلية ومخططات العمليات وسجلات الصيانة أصل استراتيجي للمجمع. نبني المعمارية بحيث يبقى هذا الأصل داخل شبكة المجمع الآمنة، وتكون الصلاحيات بحسب الدور، ولا تعتمدوا علينا بعد انتهاء التعاون.",
      features: [
        { title: "نشر على الشبكة الداخلية للمجمع (On-Premise)", desc: "يعمل الوكلاء على خوادم داخل المجمع وغير متصلين بشبكات عامة؛ البيانات العملية لا تغادر سور المجمع أبدًا." },
        { title: "صلاحيات بحسب الدور والمنطقة", desc: "لكل من غرفة التحكم والصيانة والمختبر وHSE رؤيته الخاصة؛ معاملات العمليات السرية ليست مفتوحة للجميع." },
        { title: "نقل كامل للشيفرة والمعرفة", desc: "في نهاية المشروع تنتقل الشيفرة المصدرية والإعدادات وقاعدة معرفة المجمع إليكم؛ دون قفل اشتراك شهري إجباري." },
        { title: "خصوصية البيانات التشغيلية", desc: "تُحفظ البيانات العملية وسجلات السلامة بأدنى صلاحيات، ولا تكشف إجابات الوكلاء أي بيانات سرية." },
        { title: "النسخ الاحتياطي والاسترداد", desc: "نسخ احتياطية منتظمة من الاتجاهات وأوامر العمل والتصاريح؛ إن حدث شيء، يكون المجمع غدًا صباحًا كما كان أمس." },
        { title: "شفافية اقتراحات الذكاء الاصطناعي", desc: "كل اقتراح وكيل لتغيير نقطة عمل أو إصلاح يُسجَّل مع سببه وبياناته الداعمة؛ القرار النهائي يبقى دائمًا للمشغل والمهندس." },
      ],
    },
    faq: {
      badge: "أسئلة يطرحها مدراء المجمعات",
      title: "إجابات قصيرة ومباشرة",
      items: [
        { q: "نحن وحدة بتروكيماويات متوسطة لا مجمع ضخم؛ هل تناسبنا هذه الأنظمة أيضًا؟", a: "نعم؛ تستفيد الوحدات المتوسطة أكثر، لأن الإيقاف الاضطراري الواحد يأخذ حصة أكبر من ربحها السنوي. ابدأوا بالحزمة الأساسية (مراقبة اتجاهات وحدة + تنبؤ بأعطال المعدات المفتاحية) ثم وسّعوا إلى بقية الوحدات خطوة بخطوة." },
        { q: "هل تتصل بأنظمة DCS والصيانة (CMMS) الحالية لدينا؟", a: "نعم؛ صُمم الحل ليركب على بياناتكم الحالية: مخرجات DCS وhistorian للاتجاهات، وCMMS الحالي لأوامر العمل. نراجع في جلسة العرض أنظمة مجمعكم الحالية ونرسم مسار اتصال آمنًا." },
        { q: "هل يصدر الذكاء الاصطناعي بنفسه أوامر تغيير نقطة العمل أو إيقاف الوحدة؟", a: "لا؛ يقترح الوكلاء ويُظهرون السبب والأثر والإنسان يقرر. كل تغيير لا يُنفَّذ إلا باعتماد المشغل ومشرف الوردية ويُسجَّل في النظام لتبقى المساءلة كاملة." },
        { q: "أين تُخزَّن بياناتنا العملية وهل تغادر المجمع؟", a: "على خوادم داخل مجمعكم أو خادم سحابي مخصص باسم شركتكم. صُممت المعمارية بحيث لا تغادر البيانات التشغيلية سور شبكة المجمع أبدًا، مع صلاحيات بحسب الدور." },
        { q: "هل يحتاج الإطلاق إلى إنترنت أو اتصال بأنظمة عامة؟", a: "لا. يمكن أن يعمل النظام بالكامل داخل الشبكة الداخلية للمجمع. وعند رغبتكم فقط يُعرَّف مسار آمن ومضبوط للدعم عن بُعد." },
        { q: "كم يستغرق الإطلاق وماذا يجب على فريقنا أن يفعل؟", a: "الحزمة الأساسية (مراقبة وحدة واحدة وتنبؤ بأعطال المعدات المفتاحية وتقارير وردية تلقائية) تُفعَّل عادة خلال ثلاثة إلى ستة أسابيع. يحتاج فريقكم إلى جلسات قليلة لتعريف الوحدات والإجراءات؛ والباقي علينا." },
        { q: "ما تكلفة العرض ودراسة الجدوى؟", a: "جلسة العرض ومراجعة وضع مجمعكم الحالي مجانية، وبعد رؤية البيانات الحقيقية نقدم عرضًا دقيقًا مرتبًا بحسب أولوية الوحدات." },
      ],
    },
  },
};
