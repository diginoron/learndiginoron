import { Locale } from "@/lib/i18n";

export interface AgricultureCapabilityDetail {
  title: string;
  desc: string;
  items: string[];
}

export interface AgriculturePillarItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  tagline: string;
  badge: string;
  summary: string;
  accentColor: "indigo" | "emerald" | "amber" | "cyan" | "purple" | "blue" | "rose" | "pink" | "violet" | "orange";
  agents: AgricultureCapabilityDetail;
  multiAgents: AgricultureCapabilityDetail;
  processOptimization: AgricultureCapabilityDetail;
  training: AgricultureCapabilityDetail;
  dashboards: AgricultureCapabilityDetail;
  keyDeliverables: string[];
  businessImpact: string;
}

export interface AgricultureTranslations {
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
    tabLabels: { all: string; automation: string; agents: string; training: string };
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
  pillars: AgriculturePillarItem[];
  multiAgentOrchestration: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    steps: Array<{ step: string; agentName: string; role: string; action: string }>;
  };
  comparison: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    headers: { feature: string; traditional: string; diginoron: string };
    rows: Array<{ metric: string; traditional: string; diginoron: string }>;
  };
  techSecurity: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    features: Array<{ title: string; desc: string }>;
  };
  faq: {
    badge: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
}

// NOTE: accentColor "emerald" is the agriculture theme (green). The page maps it like the other verticals.
export const AGRICULTURE_TRANSLATIONS: Record<Locale, AgricultureTranslations> = {
  fa: {
    metaTitle: "هوش مصنوعی برای کشاورزی، گلخانه و کشت‌وصنعت | دیجی نورون",
    metaDesc: "مزرعه و گلخانهٔ خود را با دیجی نورون هوشمند کنید: آبیاری دقیق با هر قطره در جای درست، پایش محصول و هشدار زودهنگام آفت و بیماری، پیش‌بینی برداشت و فروش، و آکادمی فصل‌به‌فصل کشاورزان و تعاونی‌ها. استقرار امن On-Premise داخل مجموعهٔ شما و واگذاری کامل سورس‌کد.",
    hero: {
      badge: "دپارتمان هوشمندسازی کشاورزی دیجی نورون",
      titleStart: "زمین حرف می‌زند؛",
      titleHighlight: "گوش شنوا",
      titleEnd: "می‌خواهد، نه حدس و گمان",
      description: "کشاورز خوب می‌داند زمین دروغ نمی‌گوید؛ اما همه‌چیز را هم یک‌جا نمی‌بیند: رطوبت زیر برگ، شوری آب چاه، لکهٔ کوچکی که سه روز دیگر آفت می‌شود. دیجی نورون برای گلخانه‌ها، مزارع، کشت‌وصنعت‌ها و تعاونی‌ها هوش مصنوعی می‌سازد: آبیاری که هر قطره را سر جای خودش می‌رساند، چشم بیداری که آفت و بیماری را پیش از گسترش می‌بیند، پیش‌بینی برداشت که مشتری را سر وقت صدا می‌زند، و دانش فصل‌های قبل که در تلفن همراه کشاورز زنده می‌ماند. همه‌چیز داخل مجموعهٔ خودتان، با مالکیت کامل دادهٔ خاک و محصول.",
      ctaConsultation: "جلسهٔ دموی رایگان برای مزرعهٔ من",
      ctaDirectLine: "خط ویژهٔ کشاورزی دیجی نورون",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۲۴/۷", label: "پایش مزرعه و گلخانه", desc: "رطوبت خاک، دما، نور و شوری شب و روز خوانده می‌شود؛ نه فقط وقت سرکشی صبح" },
        { value: "-۴۰٪", label: "مصرف آب کمتر", desc: "آبیاری بر اساس نیاز واقعی بوته و رطوبت خاک؛ هر قطره، جای درست خودش" },
        { value: "۷ روز", label: "هشدار زودهنگام آفت و بیماری", desc: "لکه و تغییر رنگ ریز، روزها پیش از آنکه محصول را بگیرد، دیده و هشدار داده می‌شود" },
        { value: "۱۰۰٪", label: "مالکیت دادهٔ مزرعه", desc: "دادهٔ خاک، آب، محصول و فروش روی سرور مجموعهٔ شماست؛ جدا از سامانه‌های عمومی" },
      ],
    },
    pillarsSection: {
      badge: "سه ستون راهکار دیجی نورون برای کشاورزی",
      title: "هوش مصنوعی، دقیقاً برای",
      titleHighlight: "زمین و فصل شما",
      subtitle: "کشاورزی با آب، خاک و فصل زندگی می‌کند، نه با شیفت و سیگنال. ما همان چرخهٔ طبیعی را هوشمند می‌کنیم: آبیاری و گلخانه با دقت قطره‌به‌قطره، محصول زیر چشم بیدارِ پایش و پیش‌بینی برداشت، و تجربهٔ کشاورزان که فصل‌به‌فصل به نسل بعد می‌رسد.",
      tabLabels: {
        all: "دیدن همهٔ راهکارها",
        automation: "۱. آبیاری هوشمند، گلخانه و مدیریت آب",
        agents: "۲. پایش محصول، آفت و پیش‌بینی برداشت",
        training: "۳. آکادمی کشاورز، تعاونی و کشت‌وصنعت",
      },
      axesLabels: {
        agents: "ایجنت‌های مخصوص کشاورزی (Farm Agents)",
        multiAgents: "تیم‌های چندعامله (Multi-Agent Field Teams)",
        processOptimization: "بهینه‌سازی کار روزانهٔ مزرعه (BPA)",
        training: "آموزش دیجیتال کشاورز (Training)",
        dashboards: "تابلوی مدیریتی (Manager Dashboards)",
        deliverables: "چیزهایی که تحویل می‌گیرید",
        impact: "اثرش روی کسب‌وکار شما",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "آبیاری و گلخانه؛ هر قطره، سر جای خودش",
        englishTitle: "Smart Irrigation & Greenhouse Climate",
        tagline: "از چاه و کانال تا زیر سایبان گلخانه؛ آب، نور و هوا با هم حرف بزنند",
        badge: "آبیاری دقیق و اقلیم گلخانه",
        summary: "بیشترین هدررفت مزرعه در آب پنهان است: آبیاریِ سر وقتِ تقویمی، نه به‌اندازهٔ نیاز بوته. ایجنت‌های ما رطوبت خاک در عمق‌های مختلف، شوری آب، دما و رطوبت گلخانه و نور را کنار هم می‌خوانند و می‌گویند امروز کدام قطعه، چقدر و کی آب بخورد؛ و در گلخانه، پردهٔ سایه، تهویه و مه‌پاش را با هوای بیرون هماهنگ نگه می‌دارند تا بوته نه تشنه بماند و نه غرق.",
        accentColor: "emerald",
        agents: {
          title: "ایجنت‌های آب، خاک و اقلیم",
          desc: "دستیارانی که بیدار می‌مانند تا بوته را از دور ببینند:",
          items: [
            "ایجنت آبیاری دقیق (Irrigation Agent): با رطوبت خاک، مرحلهٔ رشد و پیش‌بینی گرمای فردا، حجم و ساعت آبیاری هر قطعه را پیشنهاد می‌دهد و نشت و گرفتگی نازل را علامت می‌زند.",
            "ایجنت اقلیم گلخانه (Climate Agent): دما، رطوبت، نور و دی‌اکسیدکربن را می‌خواند و تهویه، سایه‌بان و گرمایش را پیش از تنش بوته تنظیم می‌کند.",
            "ایجنت آب و شوری (Water Quality Agent): شوری و اسیدیتهٔ آب چاه و مخلوط کود را پایش می‌کند و افت کیفیت را همان روز به کشاورز می‌گوید.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین قطعه‌ها، چاه، کود و برق",
          desc: "تیمی از ایجنت‌ها که آب را بین قطعه‌ها عادلانه تقسیم می‌کند:",
          items: [
            "تیم نوبت آب: ایجنت آبیاری + ایجنت چاه و پمپ؛ سهمیهٔ هر قطعه با فشار شبکه و نوبت برق کشاورزی هماهنگ می‌شود و هیچ قطعه‌ای وسط آبیاری بی‌آب نمی‌ماند.",
            "تیم کوددهی دقیق: ایجنت خاک + ایجنت اقلیم؛ کود و محلول غذایی فقط به‌اندازهٔ نیاز واقعی هر ردیف داده می‌شود، نه یک نسخه برای همهٔ مزرعه.",
            "تیم روز گرم: ایجنت‌ها پیش از موج گرما، آبیاری شبانه، سایه‌بان گلخانه و تنک‌کردن میوه را با هم برنامه‌ریزی می‌کنند تا تنش گرمایی کم شود.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کارهای هر روزِ سر مزرعه",
          desc: "برای اینکه کشاورز محصول را بچرخاند، نه دفتر و کاغذ را:",
          items: [
            "گزارش صبح مزرعه: رطوبت، آبیاری لازم امروز، وضعیت گلخانه و هشدارها در یک پیام ساده روی تلفن همراه کشاورز؛ پیش از طلوع، تصمیم روز آماده است.",
            "ثبت خودکار آبیاری و کود: ساعت، حجم و محل هر نوبت از روی حسگرها ثبت می‌شود؛ دیگر لازم نیست کسی سر شب دفترچه پر کند.",
            "هشدار خرابی پمپ و قطره‌چکان: افت فشار یا خیسی غیرعادی یک ردیف همان روز دیده می‌شود، پیش از آنکه نیمی از قطعه خشک شود.",
          ],
        },
        training: {
          title: "آموزش کشاورز برای کار با آبیاری هوشمند",
          desc: "آبیاری هوشمند وقتی جواب می‌دهد که کشاورز به پیشنهادش اعتماد کند:",
          items: [
            "تمرین خواندن رطوبت خاک: تفاوت «خاک خشک است» با «بوته تشنه است» را با مثال قطعهٔ خود مزرعه یاد می‌گیرد.",
            "راهنمای تصویری قدم‌به‌قدم: بستن و بازکردن شیرها، تنظیم تایمر و خواندن هشدارها با عکس و پیام صوتی ساده.",
            "مدرسهٔ مزرعه (Field School): جلسه‌های کوتاه سر زمین در هر فصل؛ از هر تصمیم، یک درس برای فصل بعد ساخته می‌شود.",
          ],
        },
        dashboards: {
          title: "تابلوی صاحب مزرعه و مدیر گلخانه",
          desc: "صاحب مزرعه باید حال همهٔ قطعه‌ها را در یک نگاه ببیند:",
          items: [
            "امروز: رطوبت هر قطعه، آبیاری برنامه‌ریزی‌شده و مصرف آب در برابر سهمیهٔ مجاز.",
            "گلخانه‌هایی که از بازهٔ مطلوب دما و رطوبت بیرون رفته‌اند؛ کدام‌یک امروز بیشترین تنش را دارد.",
            "مصرف آب و کود این فصل در برابر برداشت پیش‌بینی‌شده؛ سود واقعی هر قطعه با عدد دیده می‌شود.",
          ],
        },
        keyDeliverables: [
          "ایجنت آبیاری دقیق برای هر قطعه بر اساس رطوبت خاک و مرحلهٔ رشد",
          "کنترل اقلیم گلخانه: تهویه، سایه‌بان، گرمایش و مه‌پاش",
          "پایش شوری و کیفیت آب چاه و مخلوط کود",
          "گزارش صبح مزرعه روی تلفن همراه کشاورز",
          "تابلوی مدیریتی آب، اقلیم و مصرف کود مجموعه",
        ],
        businessImpact: "آبی کمتر برای محصول بیشتر، قطعه‌ای که نه تشنه می‌ماند و نه غرق می‌شود، و گلخانه‌ای که شب‌هنگام هم زیر چشم است؛ سود کشاورزی از همین قطره‌ها ساخته می‌شود.",
      },
      {
        id: "agents",
        number: "02",
        title: "پایش محصول و آفت؛ پیش از آنکه لکه، همه‌گیری شود",
        englishTitle: "Crop Monitoring, Pest Watch & Harvest Forecast",
        tagline: "برگ، زودتر از چشم انسان حرف می‌زند؛ باید کسی باشد که عکس را بخواند",
        badge: "پایش محصول و پیش‌بینی برداشت",
        summary: "آفت و بیماری دیر دیده شوند، درمانشان یعنی سم‌پاشی سنگین و محصول ازدست‌رفته. ایجنت‌های ما عکس برگ و بوته، گزارش سرکشی و دادهٔ رطوبت و دما را کنار هم می‌گذارند، لکه و تغییر رنگ مشکوک را زود علامت می‌زنند، و با شمارش میوه و سرعت رشد، برداشت را هفته‌ها پیش از رسیدن پیش‌بینی می‌کنند تا کارگر، سردخانه و مشتری سر وقت آماده باشند؛ نه روزی که محصول روی زمین پوست می‌اندازد.",
        accentColor: "cyan",
        agents: {
          title: "ایجنت‌های پایش محصول و برداشت",
          desc: "دستیارانی که از برگ تا انبار، کنار محصول می‌مانند:",
          items: [
            "ایجنت دیده‌بان آفت و بیماری (Pest & Disease Watcher): عکس برگ و ساقه را می‌خواند، لکه و سوراخ و تغییر رنگ را با بیماری‌های رایج منطقه مقایسه و محل دقیق را روی نقشهٔ قطعه علامت می‌زند.",
            "ایجنت پیش‌بینی برداشت (Harvest Forecaster): شمارش میوه، اندازه و سرعت رشد را با سابقهٔ فصل‌های قبل ترکیب می‌کند و وزن و روز برداشت هر قطعه را پیش‌بینی می‌کند.",
            "ایجنت زنجیرهٔ سرد و فروش (Cold & Sales Agent): برداشت پیش‌بینی‌شده را با ظرفیت سردخانه، سورت و مشتری تعاونی هماهنگ می‌کند تا محصول وسط راه نماند.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین مزرعه، کارگر برداشت، سردخانه و بازار",
          desc: "تیمی از ایجنت‌ها که محصول را از بوته تا مشتری تنها نمی‌گذارد:",
          items: [
            "تیم پاسخ به آفت: ایجنت دیده‌بان + ایجنت سم و دارو؛ به‌محض علامت، نسخهٔ کم‌خطرِ همان آفت و نوبت سم‌پاشی موضعی پیشنهاد می‌شود، نه سم‌پاشی کل مزرعه.",
            "تیم آماده‌سازی برداشت: ایجنت پیش‌بینی + ایجنت نیروی کار؛ روز برداشت هر قطعه با تعداد کارگر و جعبه و خودرو هماهنگ می‌شود و محصول رسیده روی بوته نمی‌ماند.",
            "تیم فروش تعاونی: ایجنت‌ها محصول اعضا را یکجا جمع می‌کنند و با پیش‌بینی حجم، قیمت و مشتری عمده را جلوتر از فصل مذاکره می‌کنند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن سرکشی، ثبت و برداشت",
          desc: "سرکشی نباید به حافظهٔ یک نفر گره بخورد:",
          items: [
            "سرکشی تصویری ساده: کشاورز از برگ مشکوک عکس می‌گیرد و همان لحظه راهنمایی می‌گیرد که نگه دارد، جدا کند یا درمان کند.",
            "نقشهٔ سلامت قطعه: همهٔ علامت‌ها روی نقشهٔ مزرعه جمع می‌شود؛ کانون بیماری روزبه‌روز کوچک یا بزرگ شدنش دیده می‌شود.",
            "برنامهٔ برداشت ردیف‌به‌ردیف: رسیده‌ها اول چیده می‌شوند و ردیف‌های نارس می‌مانند؛ کمتر محصول پخته یا کال می‌رود سمت بازار.",
          ],
        },
        training: {
          title: "آموزش کشاورز و کارگر برای پایش درست",
          desc: "بهترین حسگر، چشم کشاورز آموزش‌دیده است؛ سیستم به او تکیه می‌کند:",
          items: [
            "شناسایی آفت‌های منطقه: عکس واقعی آفت و بیماری مزارع خود مجموعه در آموزش؛ کشاورز تفاوت لکهٔ بیماری با کمبود کود را یاد می‌گیرد.",
            "آداب نمونه‌گیری درست: از کدام برگ، چه ساعتی و چطور عکس بگیرد تا تشخیص دقیق شود.",
            "ایمنی سم‌پاشی: خواندن نسخهٔ ایجنت، فاصلهٔ ایمن تا برداشت و نگهداری سم؛ سلامت کشاورز و مصرف‌کننده پیش از محصول.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر کشت‌وصنعت و مدیر تعاونی",
          desc: "مدیر باید پیش از فصل برداشت، حجم محصول را بداند:",
          items: [
            "سلامت هر قطعه و کانون‌های بیماری و آفت؛ کدام قطعه امروز نیاز به سرکشی فوری دارد.",
            "پیش‌بینی برداشت هر قطعه و کل مجموعه؛ برنامهٔ کارگر، سردخانه و فروش بر اساس همین عدد.",
            "عملکرد هر عضو تعاونی و هر قطعه در برابر میانگین منطقه؛ درس فصل قبل برای تصمیم فصل بعد.",
          ],
        },
        keyDeliverables: [
          "دیده‌بان آفت و بیماری از روی عکس برگ و دادهٔ مزرعه",
          "پیش‌بینی وزن و روز برداشت هر قطعه",
          "هماهنگی برداشت با کارگر، سردخانه و فروش تعاونی",
          "نقشهٔ سلامت قطعه‌ها و کانون‌های بیماری",
          "تابلوی مدیریتی محصول، برداشت و فروش مجموعه",
        ],
        businessImpact: "سم کمتر و هدفمندتر، محصولی که رسیده چیده می‌شود نه کال یا پوسیده، و تعاونی‌ای که پیش از چیدن، مشتری‌اش را می‌شناسد.",
      },
      {
        id: "training",
        number: "03",
        title: "آکادمی کشاورز و دانش بومی؛ تجربهٔ فصل‌ها در جیب هر کشاورز",
        englishTitle: "Farmer Academy & Local Knowledge",
        tagline: "مزرعه‌ای که تجربه‌اش را ثبت نکرده، هر فصل از صفر شروع می‌کند",
        badge: "آکادمی دیجیتال کشاورزان و تعاونی‌ها",
        summary: "دانش واقعی کشاورزی در دست کشاورزهای باتجربه و دفترچه‌های یادداشت آن‌هاست؛ با بازنشستگی هر کشاورز، بخشی از زمین خاموش می‌شود. ایجنت‌های آموزش ما آن تجربه را به بانک دانش زنده تبدیل می‌کنند: اینکه کدام بذر در کدام خاک جواب داد، کدام روزِ سال آفت آمد، چه روزی باد و سرما آمد و چه کردید. درس‌های کوتاه فصل‌به‌فصل روی تلفن همراه همهٔ اعضا، و سخنگویی که پاسخ سؤال سر مزرعه را همان لحظه می‌دهد.",
        accentColor: "amber",
        agents: {
          title: "دستیار دانش کشت و تجربهٔ محلی",
          desc: "دانش مزرعه نباید در حافظهٔ یک کشاورز بماند؛ باید در دست همهٔ کشاورزها باشد:",
          items: [
            "دستیار دانش کشت (Agronomy Copilot): سؤال کشاورز را از روی دستورالعمل‌های مجموعه، سابقهٔ قطعه و تجربهٔ ثبت‌شدهٔ کشاورزان پاسخ می‌دهد و در صورت نیاز به کارشناس ارجاع می‌دهد.",
            "ایجنت دفترچهٔ فصل (Season Log Agent): کاشت، آبیاری، کود، آفت و برداشت هر فصل را از پیام و عکس کشاورز ثبت و به پروندهٔ قابل جستجوی قطعه تبدیل می‌کند.",
            "مربی فصل‌به‌فصل (Season Coach): پیش از هر مرحله از کشت، درس همان مرحله را با مثال مزارع خود منطقه برای کشاورز می‌فرستد.",
          ],
        },
        multiAgents: {
          title: "هماهنگی بین کارشناس، کشاورز و مدیریت تعاونی",
          desc: "تیمی از ایجنت‌ها که یادگیری را به کار روزانهٔ مزرعه وصل می‌کند:",
          items: [
            "تیم پشتیبانی سر مزرعه: پرسش‌های اعضا در لحظه پاسخ می‌گیرد و موارد تازه یا بحرانی را به کارشناس مجموعه ارجاع می‌دهد؛ صف سؤال خالی می‌شود.",
            "تیم انتقال تجربه: ایجنت‌ها تجربهٔ کشاورزان باتجربه را از گفت‌وگو و دفترچه استخراج و به درس کوتاه برای اعضای تازه تبدیل می‌کنند.",
            "تیم برنامهٔ کشت تعاونی: ایجنت‌ها با سابقهٔ قطعه‌ها و پیش‌بینی آب و بازار، برنامهٔ کشت سال بعد را برای تصمیم‌گیری اعضا آماده می‌کنند.",
          ],
        },
        processOptimization: {
          title: "ساده‌کردن کارهای اداری تعاونی و کشت‌وصنعت",
          desc: "تعاونی نباید بین دفترچه و کاغذ و تلفن گم شود:",
          items: [
            "ثبت سهم و تحویل اعضا: محصول تحویلی، درجه‌بندی و پرداخت هر عضو در یک پروندهٔ شفاف ثبت می‌شود؛ اعتماد بین اعضا می‌ماند.",
            "تقویم فصل خودکار: یادآوری کاشت، کوددهی، سرکشی و برداشت هر محصول به همهٔ اعضا؛ هیچ مرحله‌ای از یاد نمی‌رود.",
            "صورت‌جلسه و تصمیم تعاونی: تصمیم‌ها و توافق‌های جلسه از متن ساده ساخته و برای همهٔ اعضا ارسال می‌شود.",
          ],
        },
        training: {
          title: "برنامهٔ آموزشی عملی، فصل‌به‌فصل",
          desc: "آموزش وقتی جواب می‌دهد که سر زمین اجرا شود، نه فقط در کلاس:",
          items: [
            "مدرسهٔ مزرعه در هر فصل: خاک‌شناسی، آبیاری، هرس و برداشت با تمرین در قطعهٔ واقعی و بازخورد همان روز.",
            "آموزش خواندن هشدار سیستم: کدام هشدار فوری است و کدامش فقط یادآوری؛ تا کشاورز به سیستم بی‌اعتنا نشود.",
            "تربیت کشاورز مربی: کشاورزان باتجربه درس می‌دهند و تجربه‌شان به نام خودشان در بانک دانش ثبت می‌شود.",
          ],
        },
        dashboards: {
          title: "تابلوی مدیر تعاونی و کشت‌وصنعت",
          desc: "مدیر باید پیش از شروع فصل، آمادگی اعضا و قطعه‌ها را ببیند:",
          items: [
            "پیشرفت آموزش هر عضو و هر کشاورز مربی؛ چه کسی برای چه محصولی آمادهٔ راهنمایی دیگران است.",
            "سؤال‌های پرتکرار اعضا در هر فصل؛ اگر همه یک مشکل را می‌پرسند، آموزش یا دستورالعمل باید اصلاح شود.",
            "برنامهٔ کشت سال آینده بر اساس آب، سابقهٔ قطعه و پیش‌بینی بازار؛ تصمیم جمعی با عدد، نه با حدس.",
          ],
        },
        keyDeliverables: [
          "دستیار دانش کشت روی تلفن همراه کشاورز و کارشناس",
          "دفترچهٔ فصل خودکار برای هر قطعه و هر محصول",
          "آکادمی فصل‌به‌فصل با درس‌های کوتاه سر مزرعه",
          "ثبت شفاف سهم، تحویل و پرداخت اعضای تعاونی",
          "تابلوی مدیریتی آموزش، تجربه و برنامهٔ کشت مجموعه",
        ],
        businessImpact: "کشاورزی که سریع‌تر یاد می‌گیرد و درست‌تر تصمیم می‌گیرد، تعاونی‌ای که تجربه‌اش با رفتن یک نفر از بین نمی‌رود، و فصلی که از فصل قبل باهوش‌تر شروع می‌شود.",
      },
    ],
    multiAgentOrchestration: {
      badge: "هماهنگی چندایجنتی در مزرعه",
      title: "از یک لکهٔ کوچک روی برگ —",
      titleHighlight: "تا برداشت سر وقت و فروش آماده",
      description: "در مزرعه، یک لکهٔ کوچک اگر دیده نشود همه‌گیری می‌شود و یک روز تأخیر در برداشت، محصول را از بازار می‌اندازد. ایجنت‌های دیجی نورون نشانه را از برگ تا آبیاری، کارگر برداشت، سردخانه و فروش تعاونی هماهنگ جلو می‌برند و کشاورز فقط جایی دخالت می‌کند که تجربه و تصمیم انسانی لازم است.",
      steps: [
        { step: "قدم ۱", agentName: "ایجنت دیده‌بان مزرعه", role: "خواندن نشانه‌های برگ و خاک", action: "عکس برگ، رطوبت خاک و هوای قطعه را می‌خواند و لکه یا تنش مشکوک را همان روز علامت می‌زند." },
        { step: "قدم ۲", agentName: "ایجنت آب و اقلیم", role: "تصمیم آبیاری و گلخانه", action: "با رطوبت خاک و گرمای پیش‌رو، حجم و ساعت آبیاری و تنظیم تهویهٔ گلخانه را پیشنهاد می‌دهد." },
        { step: "قدم ۳", agentName: "ایجنت درمان و مراقبت", role: "نسخهٔ هدفمند پیش از گسترش", action: "علت محتمل را با قدم بعدی می‌گوید: نگه‌داشتن، جداکردن، سم‌پاشی موضعی یا تقویت تغذیهٔ بوته." },
        { step: "قدم ۴", agentName: "ایجنت برداشت و فروش", role: "کارگر، سردخانه و مشتری سر وقت", action: "روز و وزن برداشت هر قطعه را با نیروی کار، جعبه، سردخانه و مشتری تعاونی هماهنگ می‌کند." },
        { step: "قدم ۵", agentName: "ایجنت دفترچهٔ فصل", role: "ثبت تجربه برای فصل بعد", action: "همهٔ تصمیم‌ها و نتیجه‌ها را در پروندهٔ قطعه ثبت می‌کند تا فصل بعد از تجربهٔ همین فصل شروع شود." },
      ],
    },
    comparison: {
      badge: "مقایسهٔ واقعی",
      title: "همان زمین، همان فصل —",
      titleHighlight: "اما با چشمی که شب هم می‌بیند",
      subtitle: "تفاوت در سرعت دیدن نشانه و دقت تصمیم‌های روزانه است؛ نه در شعار. جدول زیر سه سرستون وسط‌چین دارد: موقعیت روزمره، کشاورزی سنتی و کشاورزی هوشمند با ایجنت‌های دیجی نورون.",
      headers: {
        feature: "موقعیت روزمره",
        traditional: "کشاورزی سنتی",
        diginoron: "کشاورزی هوشمند با ایجنت‌های دیجی نورون",
      },
      rows: [
        { metric: "لکهٔ کوچک روی برگ", traditional: "وقت سرکشی دیده می‌شود که دیگر پخش شده است", diginoron: "عکس برگ همان روز خوانده و کانون بیماری روی نقشه علامت می‌خورد" },
        { metric: "آبیاری امروز", traditional: "بر اساس تقویم و عادت؛ گاهی کم، گاهی زیاد", diginoron: "بر اساس رطوبت خاک، مرحلهٔ رشد و گرمای فردا برای هر قطعه" },
        { metric: "شوری آب چاه", traditional: "وقتی بوته زرد شد فهمیده می‌شود", diginoron: "پایش پیوسته و هشدار همان روز، پیش از آسیب به محصول" },
        { metric: "برداشت", traditional: "حدس روز برداشت؛ کارگر و سردخانه دیر آماده می‌شوند", diginoron: "پیش‌بینی وزن و روز برداشت؛ کارگر، سردخانه و مشتری از قبل آماده‌اند" },
        { metric: "گلخانه در شب", traditional: "کسی نیست ببیند؛ صبح معلوم می‌شود بوته تنش دیده است", diginoron: "اقلیم شبانه پایش و تهویه و گرمایش پیش از تنش تنظیم می‌شود" },
        { metric: "سم‌پاشی", traditional: "کل مزرعه، چون نمی‌دانیم کجا مشکل است", diginoron: "موضعی و هدفمند، فقط روی کانون علامت‌خورده" },
        { metric: "تحویل محصول تعاونی", traditional: "دفترچه و اختلاف بر سر وزن و درجه", diginoron: "ثبت شفاف تحویل و درجه‌بندی هر عضو در یک پرونده" },
        { metric: "بازنشستگی کشاورز باتجربه", traditional: "تجربهٔ او هم با او می‌رود", diginoron: "تجربه‌اش در دفترچهٔ فصل و بانک دانش مجموعه می‌ماند" },
      ],
    },
    techSecurity: {
      badge: "امنیت و مالکیت",
      title: "دادهٔ خاک و محصول داخل دیوار مجموعه",
      titleHighlight: "",
      description: "دادهٔ خاک، آب، محصول و قراردادهای فروش، دارایی مجموعهٔ شماست. ما معماری را طوری می‌سازیم که این دارایی داخل مجموعهٔ خودتان بماند، دسترسی اعضا و کارکنان بر اساس نقش باشد، و حتی بعد از پایان همکاری، هیچ وابستگی به ما نداشته باشید. در مزرعه‌هایی که اینترنت ضعیف است، سامانه روی شبکهٔ محلی مجموعه هم کار می‌کند.",
      features: [
        { title: "استقرار On-Premise در مجموعهٔ شما", desc: "ایجنت‌ها روی سرور داخل مزرعه، گلخانه یا دفتر تعاونی اجرا می‌شوند و به سامانه‌های عمومی وصل نیستند؛ دادهٔ محصول از مجموعه بیرون نمی‌رود." },
        { title: "کار در اینترنت ضعیف و آفلاین", desc: "حسگرها و تلفن کشاورز روی شبکهٔ محلی و پیامک هم کار می‌کنند؛ قطع اینترنت، کار مزرعه را متوقف نمی‌کند." },
        { title: "دسترسی بر اساس نقش", desc: "کشاورز عضو فقط قطعه و سهم خودش را می‌بیند، کارشناس همهٔ قطعه‌ها را، و مدیر تعاونی گزارش کل مجموعه را؛ اطلاعات اعضا با هم قاطی نمی‌شود." },
        { title: "واگذاری کامل کد و دانش", desc: "در پایان پروژه، سورس‌کد، تنظیمات و بانک دانش کشت مجموعه به شما منتقل می‌شود؛ بدون قفل اشتراک ماهانهٔ اجباری." },
        { title: "پشتیبان‌گیری از دفترچهٔ فصل و سوابق", desc: "نسخهٔ پشتیبان منظم از سوابق قطعه، آبیاری، تحویل و پرداخت اعضا؛ اگر تلفن یا سرور خراب شد، تاریخچهٔ مزرعه نمی‌سوزد." },
        { title: "شفافیت پیشنهادهای هوش مصنوعی", desc: "هر پیشنهاد ایجنت برای آبیاری یا درمان، با دلیلش ثبت می‌شود؛ تصمیم نهایی همیشه با کشاورز و کارشناس مجموعه است." },
      ],
    },
    faq: {
      badge: "سوال‌هایی که کشاورزان و مدیران مجموعه می‌پرسند",
      title: "پاسخ کوتاه و مستقیم",
      items: [
        { q: "ما یک مزرعهٔ خانوادگی کوچک هستیم، نه کشت‌وصنعت بزرگ؛ این سیستم‌ها به ما هم می‌خورد؟", a: "بله؛ مزرعه‌های کوچک بیشترین سود را از دیده‌شدن زودهنگام می‌برند، چون یک آفتِ دیرفهمیده می‌تواند محصول یک سالشان را بگیرد. از پکیج پایه شروع کنید: آبیاری دقیق یک قطعه + دیده‌بان آفت با عکس تلفن همراه؛ بعد به بقیهٔ قطعه‌ها گسترش دهید." },
        { q: "اینترنت مزرعهٔ ما ضعیف است و برق هم گاهی قطع می‌شود؛ باز هم کار می‌کند؟", a: "بله؛ معماری برای همین شرایط ساخته می‌شود. حسگرها روی شبکهٔ محلی مجموعه یا باتری کار می‌کنند، پیشنهادها با پیامک و پیام ساده روی تلفن می‌رسد، و با قطع اینترنت هم آبیاری و ثبت سوابق متوقف نمی‌شود." },
        { q: "آیا هوش مصنوعی خودش سم‌پاشی یا آبیاری را اجرا می‌کند؟", a: "نه؛ ایجنت‌ها پیشنهاد می‌دهند، دلیل و محل دقیق را نشان می‌دهند و انسان تصمیم می‌گیرد. هر سم‌پاشی یا تغییر آبیاری فقط با تأیید کشاورز یا کارشناس اجرا و در دفترچهٔ فصل ثبت می‌شود." },
        { q: "داده‌های خاک، محصول و فروش ما کجا ذخیره می‌شود؟", a: "روی سرور داخل خود مجموعه یا سرور ابری اختصاصی به نام شما. دادهٔ اعضا از هم جدا می‌ماند و دسترسی‌ها بر اساس نقش است؛ هیچ داده‌ای بدون اجازهٔ شما با مجموعهٔ دیگری شریک نمی‌شود." },
        { q: "برای گلخانه و قطعه‌های مختلف، حسگر و تجهیزات هم لازم دارید؟", a: "می‌توانیم با حسگرهای ساده و ارزان موجود شما شروع کنیم: حسگر رطوبت خاک، دماسنج گلخانه و عکس تلفن همراه کشاورز برای پایش برگ. در جلسهٔ دمو وضعیت فعلی مجموعه را می‌بینیم و فقط جاهایی حسگر تازه پیشنهاد می‌دهیم که سودش روشن است." },
        { q: "راه‌اندازی چقدر طول می‌کشد و ما باید چه کنیم؟", a: "پکیج پایه (آبیاری دقیق یک قطعه، دیده‌بان آفت و گزارش صبح مزرعه) معمولاً در سه تا شش هفته فعال می‌شود. از تیم شما چند جلسه سر زمین و چند کشاورز برای تمرین لازم است؛ بقیهٔ کار با ما است." },
        { q: "هزینهٔ دمو و امکان‌سنجی چقدر است؟", a: "جلسهٔ دمو و بررسی وضعیت فعلی مزرعه یا تعاونی شما رایگان است و بعد از دیدن قطعه‌ها و داده‌های واقعی، پیشنهاد دقیق با اولویت‌بندی قطعه‌ها می‌دهیم." },
      ],
    },
  },
  en: {
    metaTitle: "AI for Agriculture, Greenhouses & Farming Cooperatives | DigiNoron",
    metaDesc: "Make your farm and greenhouse smarter with DigiNoron: precise irrigation drop by drop, crop monitoring with early pest and disease warnings, harvest forecasting and sales, and a season-by-season academy for farmers and cooperatives. Secure On-Premise deployment inside your own operation with full source-code transfer.",
    hero: {
      badge: "DigiNoron Agriculture AI Department",
      titleStart: "The land speaks;",
      titleHighlight: "it needs a listening ear",
      titleEnd: ", not guesswork",
      description: "A good farmer knows the land never lies — but no one can see everything at once: moisture under the leaf, salt in the well water, a tiny spot that becomes a pest outbreak in three days. DigiNoron builds AI for greenhouses, farms, agro-industrial estates and cooperatives: irrigation that delivers every drop to its right place, a watchful eye that spots pests and disease before they spread, harvest forecasts that call the customer in time, and the knowledge of past seasons living on the farmer's phone. Everything inside your own operation, with full ownership of soil and crop data.",
      ctaConsultation: "Book a free demo for my farm",
      ctaDirectLine: "Agriculture direct line",
      phone: "02188252497",
      stats: [
        { value: "24/7", label: "Farm & greenhouse monitoring", desc: "Soil moisture, temperature, light and salinity read day and night, not only at the morning round" },
        { value: "-40%", label: "Less water consumed", desc: "Irrigation by the plant's real need and soil moisture; every drop in its right place" },
        { value: "7 days", label: "Early pest & disease warning", desc: "Tiny spots and color changes flagged days before they take the crop" },
        { value: "100%", label: "Farm data ownership", desc: "Soil, water, crop and sales data stay on your own servers, apart from public systems" },
      ],
    },
    pillarsSection: {
      badge: "Three DigiNoron solution pillars for agriculture",
      title: "AI, built precisely for",
      titleHighlight: "your land and your season",
      subtitle: "Farming lives on water, soil and seasons, not on shifts and signals. We make that natural cycle smart: irrigation and greenhouses drop by drop, crops under a watchful eye of monitoring and harvest forecasting, and farmers' experience carried season by season to the next generation.",
      tabLabels: {
        all: "View all solutions",
        automation: "1. Smart irrigation, greenhouse & water",
        agents: "2. Crop monitoring, pests & harvest forecast",
        training: "3. Farmer academy, cooperatives & agro-industry",
      },
      axesLabels: {
        agents: "Farm Agents",
        multiAgents: "Multi-Agent Field Teams",
        processOptimization: "Daily Farm Work Optimization (BPA)",
        training: "Farmer Digital Training",
        dashboards: "Manager Dashboards",
        deliverables: "What you receive",
        impact: "Business impact",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "Irrigation & Greenhouse — Every Drop in Its Right Place",
        englishTitle: "Smart Irrigation & Greenhouse Climate",
        tagline: "From well and canal to under the greenhouse roof; water, light and air in conversation",
        badge: "Precision irrigation & greenhouse climate",
        summary: "The farm's biggest waste hides in water: calendar-based watering instead of the plant's real need. Our agents read soil moisture at several depths, water salinity, greenhouse temperature, humidity and light together, and say which plot needs how much water, and when, today — while coordinating vents, shade screens and misting with the outside weather, so plants are neither thirsty nor drowned.",
        accentColor: "emerald",
        agents: {
          title: "Water, Soil & Climate Agents",
          desc: "Assistants that stay awake to watch the crop from afar:",
          items: [
            "Precision Irrigation Agent: proposes each plot's watering volume and hour from soil moisture, growth stage and tomorrow's heat, and flags leaks and blocked nozzles.",
            "Greenhouse Climate Agent: reads temperature, humidity, light and carbon dioxide, and adjusts ventilation, shading and heating before the plant is stressed.",
            "Water Quality Agent: monitors well-water salinity and acidity and the fertilizer mix, and reports quality drops to the farmer the same day.",
          ],
        },
        multiAgents: {
          title: "Coordination across plots, wells, fertilizer and power",
          desc: "A team of agents that shares water fairly between plots:",
          items: [
            "Water-turn team: irrigation + well and pump agents; each plot's share is matched with network pressure and the farm power schedule, so no plot runs dry mid-watering.",
            "Precision fertigation team: soil + climate agents; fertilizer is given only as much as each row really needs, not one recipe for the whole farm.",
            "Hot-day team: agents plan night irrigation, greenhouse shading and fruit thinning together ahead of a heat wave, cutting heat stress.",
          ],
        },
        processOptimization: {
          title: "Simplifying every day's work in the field",
          desc: "So the farmer runs the crop, not notebooks and paperwork:",
          items: [
            "Morning farm report: moisture, today's needed irrigation, greenhouse status and alerts in one simple message on the farmer's phone; the day's decision is ready before sunrise.",
            "Automatic irrigation and fertilizer logging: hour, volume and place of every turn recorded from sensors; nobody fills a notebook at night.",
            "Pump and dripper failure alerts: pressure drops or an abnormally wet row seen the same day, before half a plot dries out.",
          ],
        },
        training: {
          title: "Training farmers for smart irrigation",
          desc: "Smart irrigation works when the farmer trusts its suggestions:",
          items: [
            "Reading soil moisture: learning the difference between 'the soil is dry' and 'the plant is thirsty', with examples from the farm's own plots.",
            "Step-by-step picture guides: opening and closing valves, setting timers and reading alerts with photos and simple voice messages.",
            "Field school: short sessions in the field every season; every decision becomes a lesson for the next season.",
          ],
        },
        dashboards: {
          title: "Dashboard for the farm owner & greenhouse manager",
          desc: "The farm owner should see every plot's condition at a glance:",
          items: [
            "Today: each plot's moisture, planned irrigation and water use against the allowed quota.",
            "Greenhouses that left their ideal temperature and humidity range; which one is most stressed today.",
            "This season's water and fertilizer use against the forecast harvest; each plot's real profit in numbers.",
          ],
        },
        keyDeliverables: [
          "Precision irrigation agent for every plot from soil moisture and growth stage",
          "Greenhouse climate control: ventilation, shading, heating and misting",
          "Well-water salinity and fertilizer-mix monitoring",
          "Morning farm report on the farmer's phone",
          "Management dashboard for water, climate and fertilizer use",
        ],
        businessImpact: "Less water for more crop, plots neither thirsty nor drowned, and a greenhouse watched even at night; farm profit is built from exactly these drops.",
      },
      {
        id: "agents",
        number: "02",
        title: "Crop & Pest Monitoring — Before a Spot Becomes an Outbreak",
        englishTitle: "Crop Monitoring, Pest Watch & Harvest Forecast",
        tagline: "The leaf speaks before the human eye sees; someone must read the photo",
        badge: "Crop monitoring & harvest forecasting",
        summary: "Catch pests and disease late, and treatment means heavy spraying and lost crops. Our agents place leaf and plant photos, field-round reports and moisture and temperature data side by side, flag suspicious spots and color changes early, and — by counting fruit and growth speed — forecast the harvest weeks ahead, so labor, cold storage and customers are ready in time, not on the day the crop ripens on the plant.",
        accentColor: "cyan",
        agents: {
          title: "Crop Monitoring & Harvest Agents",
          desc: "Assistants that stay with the crop from leaf to warehouse:",
          items: [
            "Pest & Disease Watcher: reads leaf and stem photos, compares spots, holes and color changes with the region's common diseases, and marks the exact place on the plot map.",
            "Harvest Forecaster: combines fruit counts, size and growth speed with past seasons' records to predict each plot's weight and harvest day.",
            "Cold-Chain & Sales Agent: matches the forecast harvest with cold-store capacity, grading and cooperative buyers, so produce never strands halfway.",
          ],
        },
        multiAgents: {
          title: "Coordination across field, harvest labor, cold store and market",
          desc: "A team of agents that never leaves the crop alone from plant to customer:",
          items: [
            "Pest-response team: watcher + spray agents; at the first sign they propose the low-risk remedy for that pest and a localized spraying turn, not whole-farm spraying.",
            "Harvest-readiness team: forecaster + labor agents; each plot's harvest day is matched with workers, crates and vehicles, so ripe produce never waits on the plant.",
            "Cooperative sales team: agents pool members' produce and negotiate volume, price and wholesale buyers ahead of the season from the forecast.",
          ],
        },
        processOptimization: {
          title: "Simplifying rounds, records and harvest",
          desc: "Field rounds must not hang on one person's memory:",
          items: [
            "Simple photo rounds: the farmer photographs a suspicious leaf and instantly learns whether to watch, isolate or treat it.",
            "Plot health map: every sign gathered on the farm map; whether a disease focus grows or shrinks day by day becomes visible.",
            "Row-by-row harvest plan: ripe rows picked first, unripe rows left; fewer overripe or raw items reach the market.",
          ],
        },
        training: {
          title: "Training farmers and workers for correct monitoring",
          desc: "The best sensor is a trained farmer's eye; the system leans on it:",
          items: [
            "Recognizing local pests: real photos of the estate's own pests and diseases in training; farmers learn disease spots versus fertilizer deficiency.",
            "Correct sampling habits: which leaf, at what hour, and how to photograph it so diagnosis is accurate.",
            "Spraying safety: reading the agent's prescription, safe pre-harvest intervals and chemical storage; farmer and consumer health before the crop.",
          ],
        },
        dashboards: {
          title: "Dashboard for the agro-industrial & cooperative manager",
          desc: "The manager must know the crop volume before harvest season:",
          items: [
            "Every plot's health and disease and pest foci; which plot needs an urgent round today.",
            "Forecast harvest per plot and for the whole operation; labor, cold-store and sales plans built on this number.",
            "Each cooperative member's and plot's performance against the regional average; last season's lesson for next season's decisions.",
          ],
        },
        keyDeliverables: [
          "Pest and disease watcher from leaf photos and farm data",
          "Harvest weight and day forecast for every plot",
          "Harvest coordination with labor, cold store and cooperative sales",
          "Plot health map and disease foci",
          "Management dashboard for crop, harvest and sales",
        ],
        businessImpact: "Less and targeted spraying, produce picked ripe instead of raw or rotten, and a cooperative that knows its buyer before picking.",
      },
      {
        id: "training",
        number: "03",
        title: "Farmer Academy & Local Knowledge — Seasons of Experience in Every Pocket",
        englishTitle: "Farmer Academy & Local Knowledge",
        tagline: "A farm that never records its experience starts every season from zero",
        badge: "Digital academy for farmers & cooperatives",
        summary: "Real farming knowledge lives in experienced farmers' hands and notebooks; when a farmer retires, part of the land goes dark. Our training agents turn that experience into a living knowledge bank: which seed answered in which soil, which day of the year the pest came, when wind and frost arrived and what was done. Short season-by-season lessons on every member's phone, and a helper that answers field questions on the spot.",
        accentColor: "amber",
        agents: {
          title: "Agronomy Knowledge & Local Experience Assistant",
          desc: "Farm knowledge must not stay in one farmer's memory; it must be in every farmer's hand:",
          items: [
            "Agronomy Copilot: answers the farmer's question from the operation's instructions, the plot's history and recorded farmer experience, and refers to a specialist when needed.",
            "Season Log Agent: turns planting, irrigation, fertilizer, pest and harvest of each season — from the farmer's messages and photos — into a searchable plot file.",
            "Season Coach: before every cultivation stage, sends that stage's lesson with examples from the region's own farms.",
          ],
        },
        multiAgents: {
          title: "Coordination across specialists, farmers and cooperative management",
          desc: "A team of agents that connects learning to the farm's daily work:",
          items: [
            "Field support team: answers members' questions instantly and refers fresh or critical cases to the operation's specialist; the question queue empties.",
            "Experience-transfer team: agents extract veteran farmers' experience from conversations and notebooks into short lessons for new members.",
            "Cooperative planting-plan team: agents prepare next year's planting plan for members' decisions from plot history and water and market forecasts.",
          ],
        },
        processOptimization: {
          title: "Simplifying cooperative and agro-industry administration",
          desc: "A cooperative must not get lost between notebooks, paper and phones:",
          items: [
            "Member share and delivery records: each member's delivered produce, grading and payment in one transparent file; trust between members survives.",
            "Automatic season calendar: planting, fertilizing, rounds and harvest reminders for every crop to all members; no stage is forgotten.",
            "Cooperative minutes and decisions: meeting decisions and agreements built from plain text and sent to all members.",
          ],
        },
        training: {
          title: "A practical, season-by-season training program",
          desc: "Training works when it is practiced in the field, not only in class:",
          items: [
            "Field school every season: soil science, irrigation, pruning and harvest practiced on real plots with same-day feedback.",
            "Reading the system's alerts: which alert is urgent and which is only a reminder, so farmers never grow indifferent to the system.",
            "Raising farmer-mentors: veteran farmers teach, and their experience is recorded in the knowledge bank in their own name.",
          ],
        },
        dashboards: {
          title: "Dashboard for the cooperative & agro-industry manager",
          desc: "The manager should see members' and plots' readiness before the season starts:",
          items: [
            "Every member's and mentor farmer's training progress; who is ready to guide others for which crop.",
            "Members' frequent questions each season; if everyone asks the same problem, training or instructions must be fixed.",
            "Next year's planting plan from water, plot history and market forecasts; collective decisions with numbers, not guesses.",
          ],
        },
        keyDeliverables: [
          "Agronomy knowledge assistant on the farmer's and specialist's phone",
          "Automatic season log for every plot and crop",
          "Season-by-season academy with short field lessons",
          "Transparent member share, delivery and payment records",
          "Management dashboard for training, experience and planting plans",
        ],
        businessImpact: "Farmers who learn faster and decide better, a cooperative whose experience survives any retirement, and a season that starts smarter than the last.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Multi-agent coordination on the farm",
      title: "From one small spot on a leaf —",
      titleHighlight: "to an on-time harvest and a ready buyer",
      description: "On a farm, one small unseen spot becomes an epidemic, and one day's delay in harvest pushes the crop out of the market. DigiNoron agents carry the sign from leaf through irrigation, harvest labor, cold storage and cooperative sales in coordination, and the farmer intervenes only where human experience and decisions are needed.",
      steps: [
        { step: "Step 1", agentName: "Farm Watcher Agent", role: "Reading leaf and soil signs", action: "Reads leaf photos, soil moisture and plot weather, and flags suspicious spots or stress the same day." },
        { step: "Step 2", agentName: "Water & Climate Agent", role: "Irrigation and greenhouse decisions", action: "Proposes irrigation volume and hour and greenhouse ventilation settings from soil moisture and coming heat." },
        { step: "Step 3", agentName: "Care & Treatment Agent", role: "Targeted remedy before spread", action: "Names the probable cause with the next step: watch, isolate, spray locally, or feed the plant." },
        { step: "Step 4", agentName: "Harvest & Sales Agent", role: "Labor, cold store and buyer in time", action: "Matches each plot's harvest day and weight with workers, crates, cold storage and cooperative buyers." },
        { step: "Step 5", agentName: "Season Log Agent", role: "Recording experience for next season", action: "Records every decision and result in the plot file, so next season starts from this season's experience." },
      ],
    },
    comparison: {
      badge: "A real comparison",
      title: "Same land, same season —",
      titleHighlight: "but with an eye that also sees at night",
      subtitle: "The difference is in how fast signs are seen and how accurate daily decisions are, not in slogans. The table's three centered headers: everyday situation, traditional agriculture, and smart agriculture with DigiNoron agents.",
      headers: {
        feature: "Everyday situation",
        traditional: "Traditional agriculture",
        diginoron: "Smart agriculture with DigiNoron agents",
      },
      rows: [
        { metric: "A small spot on a leaf", traditional: "Seen at the round when it has already spread", diginoron: "Leaf photo read the same day and the disease focus marked on the map" },
        { metric: "Today's irrigation", traditional: "By calendar and habit; sometimes too little, sometimes too much", diginoron: "By soil moisture, growth stage and tomorrow's heat, per plot" },
        { metric: "Well-water salinity", traditional: "Discovered when the plant yellows", diginoron: "Continuously monitored with a same-day warning, before crop damage" },
        { metric: "Harvest", traditional: "Harvest day guessed; labor and cold store ready too late", diginoron: "Weight and day forecast; labor, cold store and buyer ready in advance" },
        { metric: "Greenhouse at night", traditional: "Nobody watching; morning reveals the stress", diginoron: "Night climate monitored and ventilation and heating adjusted before stress" },
        { metric: "Spraying", traditional: "The whole farm, because we don't know where the problem is", diginoron: "Localized and targeted, only on the flagged focus" },
        { metric: "Cooperative delivery", traditional: "Notebooks and disputes over weight and grade", diginoron: "Transparent delivery and grading records for every member in one file" },
        { metric: "A veteran farmer retires", traditional: "His experience leaves with him", diginoron: "His experience stays in the season log and the operation's knowledge bank" },
      ],
    },
    techSecurity: {
      badge: "Security & ownership",
      title: "Soil and crop data inside your own fence",
      titleHighlight: "",
      description: "Soil, water, crop and sales-contract data are your operation's assets. We build the architecture so this asset stays inside your own operation, access is role-based for members and staff, and you owe us no dependency even after the project ends. On farms with weak internet, the system also runs on your local network.",
      features: [
        { title: "On-Premise deployment in your operation", desc: "Agents run on a server inside your farm, greenhouse or cooperative office, unconnected to public systems; crop data never leaves the operation." },
        { title: "Works on weak internet and offline", desc: "Sensors and farmer phones also work over the local network and SMS; an internet outage never stops field work." },
        { title: "Role-based access", desc: "A member sees only their own plot and share, the specialist all plots, and the cooperative manager the whole operation's report; member data never mixes." },
        { title: "Full code and knowledge transfer", desc: "At project end, source code, settings and the cultivation knowledge bank transfer to you; no forced monthly subscription lock-in." },
        { title: "Backup of season logs and records", desc: "Regular backups of plot histories, irrigation, deliveries and member payments; a broken phone or server never burns the farm's history." },
        { title: "Transparent AI suggestions", desc: "Every agent suggestion for irrigation or treatment is recorded with its reason; the final decision always belongs to the farmer and your specialist." },
      ],
    },
    faq: {
      badge: "Questions farmers and managers ask",
      title: "Short and direct answers",
      items: [
        { q: "We are a small family farm, not a big agro-industrial estate; do these systems fit us too?", a: "Yes — small farms gain the most from early visibility, because one late-caught pest can take a whole year's crop. Start with the base package: precision irrigation for one plot plus pest watching from phone photos; then expand plot by plot." },
        { q: "Our farm internet is weak and power sometimes cuts out; will it still work?", a: "Yes; the architecture is built for exactly that. Sensors run on the local network or battery, suggestions arrive by SMS and simple messages, and neither irrigation nor record-keeping stops when the internet does." },
        { q: "Does the AI itself spray or irrigate?", a: "No; agents propose, show the reason and the exact place, and a human decides. Every spraying or irrigation change runs only with the farmer's or specialist's approval and is recorded in the season log." },
        { q: "Where are our soil, crop and sales data stored?", a: "On a server inside your own operation or a dedicated cloud server in your name. Member data stays separate, access is role-based, and no data is shared with another operation without your permission." },
        { q: "For greenhouses and different plots, do we also need sensors and equipment?", a: "We can start with simple, cheap existing sensors: a soil-moisture sensor, a greenhouse thermometer and the farmer's phone photos for leaf monitoring. In the demo session we inspect your current setup and propose new sensors only where the gain is clear." },
        { q: "How long does setup take and what must we do?", a: "The base package (precision irrigation for one plot, pest watching and the morning farm report) usually goes live in three to six weeks. Your team needs a few in-field sessions and a few farmers for practice; the rest is on us." },
        { q: "What does the demo and feasibility review cost?", a: "The demo session and review of your farm's or cooperative's current state are free, and after seeing the real plots and data we give a precise, plot-prioritized proposal." },
      ],
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي للزراعة والبيوت المحمية والتعاونيات الزراعية | ديجي نورون",
    metaDesc: "اجعل مزرعتك وبيتك المحمي أذكى مع ديجي نورون: ريّ دقيق قطرة بقطرة، ومراقبة المحاصيل مع تنبيه مبكر للآفات والأمراض، وتوقع الحصاد والمبيعات، وأكاديمية موسمية للمزارعين والتعاونيات. نشر آمن محلي داخل منشأتكم مع نقل كامل للشيفرة المصدرية.",
    hero: {
      badge: "قسم التحول الذكي للزراعة في ديجي نورون",
      titleStart: "الأرض تتكلم؛",
      titleHighlight: "وهي تحتاج أذنًا صاغية",
      titleEnd: "، لا تخمينًا",
      description: "يعرف المزارع الجيد أن الأرض لا تكذب أبدًا؛ لكن أحدًا لا يستطيع رؤية كل شيء دفعة واحدة: رطوبة تحت الورقة، وملوحة ماء البئر، وبقعة صغيرة تصبح وباء آفات بعد ثلاثة أيام. تبني ديجي نورون الذكاء الاصطناعي للبيوت المحمية والمزارع والمجمعات الزراعية والتعاونيات: ريّ يوصل كل قطرة إلى مكانها الصحيح، وعين ساهرة ترى الآفات والأمراض قبل انتشارها، وتوقع للحصاد يستدعي المشتري في الوقت المناسب، ومعرفة المواسم الماضية تعيش على هاتف المزارع. كل ذلك داخل منشأتكم الخاصة، مع ملكية كاملة لبيانات التربة والمحصول.",
      ctaConsultation: "احجز عرضًا تجريبيًا مجانيًا لمزرعتي",
      ctaDirectLine: "الخط المباشر للزراعة",
      phone: "02188252497",
      stats: [
        { value: "24/7", label: "مراقبة المزرعة والبيت المحمي", desc: "تُقرأ رطوبة التربة والحرارة والضوء والملوحة ليلًا ونهارًا، لا عند جولة الصباح فقط" },
        { value: "-40٪", label: "استهلاك أقل للماء", desc: "الريّ بحسب حاجة النبات الحقيقية ورطوبة التربة؛ كل قطرة في مكانها الصحيح" },
        { value: "7 أيام", label: "تنبيه مبكر للآفات والأمراض", desc: "تُعلَّم البقع وتغيرات اللون الصغيرة قبل أيام من استيلائها على المحصول" },
        { value: "100٪", label: "ملكية بيانات المزرعة", desc: "بيانات التربة والماء والمحصول والمبيعات تبقى على خوادم منشأتكم، بعيدًا عن الأنظمة العامة" },
      ],
    },
    pillarsSection: {
      badge: "ثلاث ركائز لحلول ديجي نورون للزراعة",
      title: "ذكاء اصطناعي، مصمم بدقة",
      titleHighlight: "لأرضكم وموسمكم",
      subtitle: "تعيش الزراعة على الماء والتربة والمواسم، لا على الورديات والإشارات. نجعل تلك الدورة الطبيعية ذكية: ريّ وبيوت محمية بدقة القطرة، ومحاصيل تحت عين ساهرة للمراقبة وتوقع الحصاد، وخبرة المزارعين تنتقل موسمًا بعد موسم إلى الجيل التالي.",
      tabLabels: {
        all: "عرض جميع الحلول",
        automation: "1. الريّ الذكي والبيت المحمي وإدارة الماء",
        agents: "2. مراقبة المحصول والآفات وتوقع الحصاد",
        training: "3. أكاديمية المزارع والتعاونيات والمجمعات الزراعية",
      },
      axesLabels: {
        agents: "وكلاء متخصصون في الزراعة",
        multiAgents: "فرق ميدانية متعددة الوكلاء",
        processOptimization: "تحسين العمل اليومي في المزرعة",
        training: "التدريب الرقمي للمزارع",
        dashboards: "لوحات المدير",
        deliverables: "ما الذي ستتسلمونه",
        impact: "أثره على أعمالكم",
      },
    },
    pillars: [
      {
        id: "automation",
        number: "01",
        title: "الريّ والبيت المحمي — كل قطرة في مكانها الصحيح",
        englishTitle: "Smart Irrigation & Greenhouse Climate",
        tagline: "من البئر والقناة إلى تحت سقف البيت المحمي؛ الماء والضوء والهواء يتحدثون معًا",
        badge: "الري الدقيق ومناخ البيت المحمي",
        summary: "أكبر هدر في المزرعة مختبئ في الماء: الريّ بحسب التقويم لا بحسب حاجة النبات الحقيقية. يقرأ وكلاؤنا رطوبة التربة على أعماق مختلفة، وملوحة الماء، وحرارة البيت المحمي ورطوبته وضوءه معًا، ويقولون أي قطعة تحتاج كم ماء ومتى اليوم؛ وينسقون في البيت المحمي التهوية وشاشات الظل والرذاذ مع طقس الخارج، حتى لا يعطش النبات ولا يغرق.",
        accentColor: "emerald",
        agents: {
          title: "وكلاء الماء والتربة والمناخ",
          desc: "مساعدون يبقون مستيقظين ليراقبوا المحصول عن بُعد:",
          items: [
            "وكيل الريّ الدقيق: يقترح حجم الريّ وساعته لكل قطعة بحسب رطوبة التربة ومرحلة النمو وحرارة الغد، ويعلّم التسربات وانسداد الفوهات.",
            "وكيل مناخ البيت المحمي: يقرأ الحرارة والرطوبة والضوء وثاني أكسيد الكربون، ويضبط التهوية والتظليل والتدفئة قبل إجهاد النبات.",
            "وكيل جودة الماء: يراقب ملوحة ماء البئر وحموضته وخلطة السماد، ويبلّغ المزارع بتراجع الجودة في اليوم نفسه.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين القطع والآبار والأسمدة والكهرباء",
          desc: "فريق من الوكلاء يوزع الماء بعدل بين القطع:",
          items: [
            "فريق نوبة الماء: وكيل الريّ + وكيل البئر والمضخة؛ تُنسَّق حصة كل قطعة مع ضغط الشبكة وجدول الكهرباء الزراعية، فلا تجف قطعة وسط الريّ.",
            "فريق التسميد الدقيق: وكيل التربة + وكيل المناخ؛ يُعطى السماد والمحلول المغذي بقدر حاجة كل صف حقيقية، لا وصفة واحدة للمزرعة كلها.",
            "فريق اليوم الحار: يخطط الوكلاء قبل موجة الحر للريّ الليلي وتظليل البيت المحمي وتخفيف الثمار معًا، لتقليل الإجهاد الحراري.",
          ],
        },
        processOptimization: {
          title: "تبسيط أعمال كل يوم في الحقل",
          desc: "ليدير المزارع المحصول، لا الدفاتر والأوراق:",
          items: [
            "تقرير صباح المزرعة: الرطوبة والريّ اللازم اليوم وحالة البيت المحمي والتنبيهات في رسالة بسيطة واحدة على هاتف المزارع؛ قرار اليوم جاهز قبل شروق الشمس.",
            "تسجيل تلقائي للريّ والتسميد: الساعة والحجم والمكان لكل نوبة تُسجَّل من الحساسات؛ لا أحد يملأ دفترًا في الليل.",
            "تنبيه أعطال المضخة والتنقيط: انخفاض الضغط أو صف مفرط البلل يُرى في اليوم نفسه، قبل جفاف نصف القطعة.",
          ],
        },
        training: {
          title: "تدريب المزارع على الريّ الذكي",
          desc: "ينجح الريّ الذكي عندما يثق المزارع باقتراحاته:",
          items: [
            "قراءة رطوبة التربة: تعلم الفرق بين «التربة جافة» و«النبات عطشان» بأمثلة من قطع المزرعة نفسها.",
            "أدلة مصورة خطوة بخطوة: فتح وإغلاق الصمامات وضبط المؤقت وقراءة التنبيهات بالصور والرسائل الصوتية البسيطة.",
            "مدرسة الحقل: جلسات قصيرة في الأرض كل موسم؛ كل قرار يتحول إلى درس للموسم التالي.",
          ],
        },
        dashboards: {
          title: "لوحة صاحب المزرعة ومدير البيت المحمي",
          desc: "على صاحب المزرعة رؤية حال كل القطع بنظرة واحدة:",
          items: [
            "اليوم: رطوبة كل قطعة والريّ المخطط واستهلاك الماء مقابل الحصة المسموحة.",
            "البيوت المحمية الخارجة عن نطاق الحرارة والرطوبة المثالي؛ أيها الأكثر إجهادًا اليوم.",
            "استهلاك الماء والسماد هذا الموسم مقابل الحصاد المتوقع؛ ربح كل قطعة الحقيقي بالأرقام.",
          ],
        },
        keyDeliverables: [
          "وكيل ريّ دقيق لكل قطعة بحسب رطوبة التربة ومرحلة النمو",
          "التحكم في مناخ البيت المحمي: التهوية والتظليل والتدفئة والرذاذ",
          "مراقبة ملوحة ماء البئر وخلطة الأسمدة",
          "تقرير صباح المزرعة على هاتف المزارع",
          "لوحة إدارية للماء والمناخ واستهلاك الأسمدة في المنشأة",
        ],
        businessImpact: "ماء أقل لمحصول أكثر، وقطعة لا تبقى عطشى ولا غارقة، وبيت محمي تحت المراقبة حتى في الليل؛ ربح الزراعة يُبنى من هذه القطرات بالذات.",
      },
      {
        id: "agents",
        number: "02",
        title: "مراقبة المحصول والآفات — قبل أن تصبح البقعة وباءً",
        englishTitle: "Crop Monitoring, Pest Watch & Harvest Forecast",
        tagline: "الورقة تتكلم قبل أن ترى العين؛ لا بد من من يقرأ الصورة",
        badge: "مراقبة المحصول وتوقع الحصاد",
        summary: "إذا فاتت الآفات والأمراض حتى رؤيتها، يصبح العلاج رشًّا ثقيلًا ومحاصيل ضائعة. يضع وكلاؤنا صور الأوراق والنباتات وتقارير الجولات وبيانات الرطوبة والحرارة جنبًا إلى جنب، ويعلّمون البقع وتغيرات اللون المشبوهة مبكرًا، وبعدّ الثمار وسرعة النمو يتوقعون الحصاد قبل أسابيع من نضجه، لتكون العمالة والتخزين البارد والزبائن جاهزين في الوقت، لا في اليوم الذي ينضج فيه المحصول على النبات.",
        accentColor: "cyan",
        agents: {
          title: "وكلاء مراقبة المحصول والحصاد",
          desc: "مساعدون يرافقون المحصول من الورقة إلى المستودع:",
          items: [
            "وكيل مراقب الآفات والأمراض: يقرأ صور الأوراق والسوق، ويقارن البقع والثقوب وتغيرات اللون بأمراض المنطقة الشائعة، ويعلّم المكان الدقيق على خريطة القطعة.",
            "وكيل توقع الحصاد: يجمع عدّ الثمار وحجمها وسرعة نموها مع سجلات المواسم الماضية ليتوقع وزن كل قطعة ويوم حصادها.",
            "وكيل سلسلة التبريد والمبيعات: ينسق الحصاد المتوقع مع سعة التخزين البارد والفرز ومشتري التعاونية، حتى لا يعلق المحصول في المنتصف.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين الحقل وعمال الحصاد والتخزين البارد والسوق",
          desc: "فريق من الوكلاء لا يترك المحصول وحيدًا من النبات إلى الزبون:",
          items: [
            "فريق الاستجابة للآفات: المراقب + وكيل الرش؛ فعند أول علامة يقترح العلاج الأقل خطورة لتلك الآفة ونوبة رش موضعية، لا رش المزرعة كلها.",
            "فريق تجهيز الحصاد: وكيل التوقع + وكيل العمالة؛ يُنسَّق يوم حصاد كل قطعة مع العمال والصناديق والمركبات، فلا يبقى المحصول الناضج على النبات.",
            "فريق مبيعات التعاونية: يجمع الوكلاء محصول الأعضاء في مكان واحد، ويتفاوضون على الحجم والسعر ومشتري الجملة قبل الموسم من التوقع.",
          ],
        },
        processOptimization: {
          title: "تبسيط الجولات والتسجيل والحصاد",
          desc: "لا ينبغي أن تتعلق الجولات بذاكرة شخص واحد:",
          items: [
            "جولة تصوير بسيطة: يصوّر المزارع الورقة المشبوهة ويتعلم فورًا هل يراقبها أم يعزلها أم يعالجها.",
            "خريطة سلامة القطعة: كل العلامات تجمع على خريطة المزرعة؛ هل يكبر بؤرة المرض أم يصغر يومًا بعد يوم يصبح مرئيًا.",
            "خطة حصاد صفًّا بصف: تُقطف الصفوف الناضجة أولًا وتبقى غير الناضجة؛ ثمار أقل نضجًا زائدًا أو خامًا تصل إلى السوق.",
          ],
        },
        training: {
          title: "تدريب المزارع والعامل على المراقبة الصحيحة",
          desc: "أفضل حساس هو عين المزارع المدربة؛ يعتمد النظام عليها:",
          items: [
            "التعرف على آفات المنطقة: صور حقيقية لآفات وأمراض مزارع المنشأة نفسها في التدريب؛ يتعلم المزارع الفرق بين بقعة المرض ونقص السماد.",
            "عادة أخذ العينات الصحيحة: من أي ورقة وفي أي ساعة وكيف يصور ليكون التشخيص دقيقًا.",
            "سلامة الرش: قراءة وصفة الوكيل وفترة الأمان قبل الحصاد وتخزين المبيدات؛ صحة المزارع والمستهلك قبل المحصول.",
          ],
        },
        dashboards: {
          title: "لوحة مدير المجمع الزراعي ومدير التعاونية",
          desc: "على المدير معرفة حجم المحصول قبل موسم الحصاد:",
          items: [
            "سلامة كل قطعة وبؤر الأمراض والآفات؛ أي قطعة تحتاج جولة عاجلة اليوم.",
            "توقع حصاد كل قطعة والمنشأة كلها؛ خطط العمالة والتخزين البارد والمبيعات على هذا الرقم.",
            "أداء كل عضو في التعاونية وكل قطعة مقابل متوسط المنطقة؛ درس الموسم الماضي لقرارات الموسم التالي.",
          ],
        },
        keyDeliverables: [
          "مراقب آفات وأمراض من صور الأوراق وبيانات المزرعة",
          "توقع وزن الحصاد ويومه لكل قطعة",
          "تنسيق الحصاد مع العمالة والتخزين البارد ومبيعات التعاونية",
          "خريطة سلامة القطع وبؤر الأمراض",
          "لوحة إدارية للمحصول والحصاد والمبيعات في المنشأة",
        ],
        businessImpact: "رش أقل وأكثر استهدافًا، ومحصول يُقطف ناضجًا لا خامًا ولا فاسدًا، وتعاونية تعرف مشتريها قبل القطف.",
      },
      {
        id: "training",
        number: "03",
        title: "أكاديمية المزارع والمعرفة المحلية — خبرة المواسم في جيب كل مزارع",
        englishTitle: "Farmer Academy & Local Knowledge",
        tagline: "مزرعة لا تسجل خبرتها تبدأ كل موسم من الصفر",
        badge: "أكاديمية رقمية للمزارعين والتعاونيات",
        summary: "تعيش معرفة الزراعة الحقيقية في أيدي المزارعين المخضرمين ودفاترهم؛ وعند تقاعد كل مزارع تنطفئ قطعة من الأرض. يحول وكلاء التدريب لدينا تلك الخبرة إلى بنك معرفة حي: أي بذرة نجحت في أي تربة، وفي أي يوم من السنة جاءت الآفة، ومتى جاءت الريح والصقيع وماذا فعلتم. دروس قصيرة موسمًا بعد موسم على هواتف كل الأعضاء، ومساعد يجيب عن أسئلة الحقل فورًا.",
        accentColor: "amber",
        agents: {
          title: "مساعد معرفة الزراعة والخبرة المحلية",
          desc: "لا ينبغي أن تبقى معرفة المزرعة في ذاكرة مزارع واحد؛ بل في يد كل المزارعين:",
          items: [
            "مساعد المعرفة الزراعية: يجيب عن سؤال المزارع من تعليمات المنشأة وتاريخ القطعة والخبرة المسجلة للمزارعين، ويحيل إلى المختص عند الحاجة.",
            "وكيل دفتر الموسم: يحول الزراعة والريّ والتسميد والآفات والحصاد في كل موسم — من رسائل المزارع وصوره — إلى ملف قطعة قابل للبحث.",
            "مدرب الموسم: قبل كل مرحلة زراعة يرسل للمزارع درس تلك المرحلة بأمثلة من مزارع المنطقة نفسها.",
          ],
        },
        multiAgents: {
          title: "التنسيق بين المختص والمزارع وإدارة التعاونية",
          desc: "فريق من الوكلاء يربط التعلم بالعمل اليومي في المزرعة:",
          items: [
            "فريق دعم الحقل: يجيب عن أسئلة الأعضاء فورًا ويحيل الحالات الجديدة أو الحرجة إلى مختص المنشأة؛ طابور الأسئلة يفرغ.",
            "فريق نقل الخبرة: يستخرج الوكلاء خبرة المزارعين المخضرمين من المحادثات والدفاتر إلى دروس قصيرة للأعضاء الجدد.",
            "فريق خطة زراعة التعاونية: يجهز الوكلاء خطة زراعة السنة القادمة لقرارات الأعضاء من تاريخ القطع وتوقعات الماء والسوق.",
          ],
        },
        processOptimization: {
          title: "تبسيط الأعمال الإدارية للتعاونية والمجمع الزراعي",
          desc: "لا ينبغي أن تضيع التعاونية بين الدفاتر والأوراق والهواتف:",
          items: [
            "تسجيل حصة وتسليم الأعضاء: المحصول المسلم ودرجته ودفع كل عضو في ملف شفاف واحد؛ تبقى الثقة بين الأعضاء.",
            "تقويم موسم تلقائي: تذكير بالزراعة والتسميد والجولات والحصاد لكل محصول لجميع الأعضاء؛ لا تُنسى أي مرحلة.",
            "محاضر وقرارات التعاونية: قرارات الاجتماع واتفاقاته تُبنى من نص بسيط وتُرسل لجميع الأعضاء.",
          ],
        },
        training: {
          title: "برنامج تدريبي عملي، موسمًا بعد موسم",
          desc: "ينجح التدريب عندما يُمارَس في الحقل، لا في الصف فقط:",
          items: [
            "مدرسة الحقل كل موسم: علم التربة والريّ والتقليم والحصاد بممارسة في قطع حقيقية وتغذية راجعة في اليوم نفسه.",
            "قراءة تنبيهات النظام: أي تنبيه عاجل وأيها مجرد تذكير؛ حتى لا يصبح المزارع لامباليًا بالنظام.",
            "تربية مزارعين مدربين: المخضرمون يدرّسون وتُسجَّل خبرتهم بأسمائهم في بنك المعرفة.",
          ],
        },
        dashboards: {
          title: "لوحة مدير التعاونية والمجمع الزراعي",
          desc: "على المدير رؤية جاهزية الأعضاء والقطع قبل بدء الموسم:",
          items: [
            "تقدم تدريب كل عضو وكل مزارع مدرب؛ من مستعد لإرشاد الآخرين في أي محصول.",
            "الأسئلة المتكررة للأعضاء كل موسم؛ إذا سأل الجميع عن المشكلة نفسها، فالتدريب أو التعليمات تحتاج إصلاحًا.",
            "خطة زراعة السنة القادمة من الماء وتاريخ القطعة وتوقعات السوق؛ قرارات جماعية بالأرقام لا بالتخمين.",
          ],
        },
        keyDeliverables: [
          "مساعد معرفة زراعية على هاتف المزارع والمختص",
          "دفتر موسم تلقائي لكل قطعة ومحصول",
          "أكاديمية موسمية بدروس حقلية قصيرة",
          "سجلات شفافة للحصة والتسليم والدفع لأعضاء التعاونية",
          "لوحة إدارية للتدريب والخبرة وخطة الزراعة في المنشأة",
        ],
        businessImpact: "مزارع يتعلم أسرع ويقرر أصح، وتعاونية لا تزول خبرتها بتقاعد شخص واحد، وموسم يبدأ أذكى من السابق.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق متعدد الوكلاء في المزرعة",
      title: "من بقعة صغيرة على ورقة —",
      titleHighlight: "إلى حصاد في وقته ومشترٍ جاهز",
      description: "في المزرعة، بقعة صغيرة إذا لم تُرَ تصبح وباءً، ويوم واحد من التأخير في الحصاد يخرج المحصول من السوق. ينقل وكلاء ديجي نورون العلامة من الورقة عبر الريّ وعمال الحصاد والتخزين البارد ومبيعات التعاونية بتنسيق، ويتدخل المزارع فقط حيث تلزم الخبرة والقرار البشري.",
      steps: [
        { step: "الخطوة 1", agentName: "وكيل مراقب المزرعة", role: "قراءة علامات الورقة والتربة", action: "يقرأ صور الأوراق ورطوبة التربة وطقس القطعة، ويعلّم البقع أو الإجهاد المشبوه في اليوم نفسه." },
        { step: "الخطوة 2", agentName: "وكيل الماء والمناخ", role: "قرارات الريّ والبيت المحمي", action: "يقترح حجم الريّ وساعته وضبط تهوية البيت المحمي من رطوبة التربة وحرارة الأيام القادمة." },
        { step: "الخطوة 3", agentName: "وكيل العناية والعلاج", role: "علاج مستهدف قبل الانتشار", action: "يسمّي السبب المحتمل مع الخطوة التالية: مراقبة، عزل، رش موضعي، أو تغذية النبات." },
        { step: "الخطوة 4", agentName: "وكيل الحصاد والمبيعات", role: "عمالة وتخزين بارد ومشترٍ في الوقت", action: "ينسق يوم الحصاد ووزنه لكل قطعة مع العمال والصناديق والتخزين البارد ومشتري التعاونية." },
        { step: "الخطوة 5", agentName: "وكيل دفتر الموسم", role: "تسجيل الخبرة للموسم التالي", action: "يسجل كل القرارات والنتائج في ملف القطعة، ليبدأ الموسم التالي من خبرة هذا الموسم." },
      ],
    },
    comparison: {
      badge: "مقارنة حقيقية",
      title: "الأرض نفسها والموسم نفسه —",
      titleHighlight: "لكن بعين ترى في الليل أيضًا",
      subtitle: "الفرق في سرعة رؤية العلامات ودقة القرارات اليومية، لا في الشعارات. للجدول ثلاثة عناوين وسطية: الموقف اليومي، والزراعة التقليدية، والزراعة الذكية مع وكلاء ديجي نورون.",
      headers: {
        feature: "الموقف اليومي",
        traditional: "الزراعة التقليدية",
        diginoron: "الزراعة الذكية مع وكلاء ديجي نورون",
      },
      rows: [
        { metric: "بقعة صغيرة على ورقة", traditional: "تُرى في الجولة بعد أن تكون قد انتشرت", diginoron: "تُقرأ صورة الورقة في اليوم نفسه ويُعلَّم بؤرة المرض على الخريطة" },
        { metric: "ريّ اليوم", traditional: "بحسب التقويم والعادة؛ أحيانًا قليل وأحيانًا كثير", diginoron: "بحسب رطوبة التربة ومرحلة النمو وحرارة الغد لكل قطعة" },
        { metric: "ملوحة ماء البئر", traditional: "تُكتشف عندما يصفرّ النبات", diginoron: "مراقبة مستمرة مع تنبيه في اليوم نفسه، قبل ضرر المحصول" },
        { metric: "الحصاد", traditional: "يوم الحصاد تخمين؛ العمالة والتخزين البارد متأخران", diginoron: "توقع الوزن واليوم؛ العمالة والتخزين البارد والمشتري جاهزون مسبقًا" },
        { metric: "البيت المحمي ليلًا", traditional: "لا أحد يراقب؛ الصباح يكشف أن النبات أصابه إجهاد", diginoron: "مناخ الليل يُراقب وتُضبط التهوية والتدفئة قبل الإجهاد" },
        { metric: "الرش", traditional: "المزرعة كلها، لأننا لا نعرف أين المشكلة", diginoron: "موضعي ومستهدف، على البؤرة المعلَّمة فقط" },
        { metric: "تسليم محصول التعاونية", traditional: "دفاتر وخلاف على الوزن والدرجة", diginoron: "تسجيل شفاف للتسليم والفرز لكل عضو في ملف واحد" },
        { metric: "تقاعد مزارع مخضرم", traditional: "خبرته ترحل معه", diginoron: "خبرته تبقى في دفتر الموسم وبنك معرفة المنشأة" },
      ],
    },
    techSecurity: {
      badge: "الأمن والملكية",
      title: "بيانات التربة والمحصول داخل أسوار منشأتكم",
      titleHighlight: "",
      description: "بيانات التربة والماء والمحصول وعقود البيع هي أصول منشأتكم. نبني البنية بحيث يبقى هذا الأصل داخل منشأتكم، وتكون الصلاحيات بحسب الدور للأعضاء والموظفين، وحتى بعد انتهاء التعاون لا تعتمدون علينا بأي شكل. وفي المزارع ذات الإنترنت الضعيف يعمل النظام أيضًا على الشبكة المحلية للمنشأة.",
      features: [
        { title: "نشر محلي داخل منشأتكم", desc: "تعمل الوكلاء على خادم داخل المزرعة أو البيت المحمي أو مكتب التعاونية، غير متصلة بالأنظمة العامة؛ بيانات المحصول لا تغادر المنشأة." },
        { title: "يعمل بإنترنت ضعيف ودون اتصال", desc: "تعمل الحساسات وهواتف المزارعين على الشبكة المحلية والرسائل النصية أيضًا؛ انقطاع الإنترنت لا يوقف عمل الحقل." },
        { title: "صلاحيات بحسب الدور", desc: "يرى العضو فقط قطعته وحصته، والمختص كل القطع، ومدير التعاونية تقرير المنشأة كلها؛ بيانات الأعضاء لا تتداخل." },
        { title: "نقل كامل للشيفرة والمعرفة", desc: "في نهاية المشروع تنتقل إليكم الشيفرة المصدرية والإعدادات وبنك معرفة الزراعة في المنشأة؛ دون قفل اشتراك شهري إجباري." },
        { title: "نسخ احتياطي لدفتر الموسم والسجلات", desc: "نسخ احتياطي منتظم لتاريخ القطع والريّ والتسليم ودفعات الأعضاء؛ إذا تعطل هاتف أو خادم لا يحترق تاريخ المزرعة." },
        { title: "شفافية اقتراحات الذكاء الاصطناعي", desc: "كل اقتراح من الوكيل للريّ أو العلاج يُسجَّل مع سببه؛ القرار النهائي دائمًا للمزارع ومختص المنشأة." },
      ],
    },
    faq: {
      badge: "أسئلة يطرحها المزارعون ومديرو المنشآت",
      title: "إجابات قصيرة ومباشرة",
      items: [
        { q: "نحن مزرعة عائلية صغيرة، لا مجمع زراعي كبير؛ هل تناسبنا هذه الأنظمة أيضًا؟", a: "نعم؛ تستفيد المزارع الصغيرة أكثر من الرؤية المبكرة، لأن آفة واحدة متأخرة الاكتشاف قد تأخذ محصول سنة كاملة. ابدأوا بالحزمة الأساسية: ريّ دقيق لقطعة واحدة + مراقب آفات من صور الهاتف؛ ثم وسعوا قطعة قطعة." },
        { q: "إنترنت مزرعتنا ضعيف والكهرباء تنقطع أحيانًا؛ هل يعمل النظام رغم ذلك؟", a: "نعم؛ البنية مصممة لهذه الظروف بالذات. تعمل الحساسات على الشبكة المحلية أو بالبطارية، وتصل الاقتراحات بالرسائل النصية والبسيطة، ولا يتوقف الريّ ولا تسجيل السجلات بانقطاع الإنترنت." },
        { q: "هل ينفذ الذكاء الاصطناعي الرش أو الريّ بنفسه؟", a: "لا؛ يقترح الوكلاء ويبينون السبب والمكان الدقيق، ويقرر الإنسان. كل رش أو تغيير ريّ ينفذ فقط بموافقة المزارع أو المختص ويُسجَّل في دفتر الموسم." },
        { q: "أين تُخزَّن بيانات تربتنا ومحصولنا ومبيعاتنا؟", a: "على خادم داخل منشأتكم نفسها أو خادم سحابي مخصص باسمكم. بيانات الأعضاء تبقى منفصلة والصلاحيات بحسب الدور؛ ولا تُشارك أي بيانات مع منشأة أخرى دون إذنكم." },
        { q: "هل تحتاجون حساسين ومعدات للبيوت المحمية والقطع المختلفة؟", a: "يمكننا البدء بحساسات بسيطة ورخيصة موجودة لديكم: حساس رطوبة تربة ومقياس حرارة للبيت المحمي وصور هاتف المزارع لمراقبة الأوراق. في جلسة العرض نفحص وضع المنشأة الحالي ولا نقترح حساسين جدد إلا حيث الربح واضح." },
        { q: "كم تستغرق الإقامة، وماذا علينا أن نفعل؟", a: "الحزمة الأساسية (الريّ الدقيق لقطعة واحدة + مراقب الآفات وتقرير صباح المزرعة) تعمل عادة خلال ثلاثة إلى ستة أسابيع. يحتاج فريقكم إلى جلسات قليلة في الحقل وبعض المزارعين للتمرين؛ والباقي علينا." },
        { q: "كم تكلفة العرض التجريبي ودراسة الجدوى؟", a: "جلسة العرض ودراسة وضع مزرعتكم أو تعاونيتكم الحالية مجانية، وبعد رؤية القطع والبيانات الحقيقية نقدم عرضًا دقيقًا مع أولويات القطع." },
      ],
    },
  },
};
