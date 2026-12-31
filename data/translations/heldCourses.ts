import { HeldCourse } from "@/data/heldCourses";
import { Locale } from "@/lib/i18n";

export interface HeldCourseTranslation {
  title: string;
  categoryName: string;
  date: string;
  year: string;
  location: string;
  city: string;
  partner?: string;
  instructor?: string;
  audience: string;
  shortDesc: string;
  fullDesc: string;
  topics: string[];
  achievements: string[];
  keyPoints?: { title: string; desc: string }[];
}

export const HELD_COURSES_TRANSLATIONS: Record<string, Record<Locale, Partial<HeldCourseTranslation>>> = {
  "held-ai-tiam-network": {
    en: {
      title: "Applied AI & Intelligent Agents Course for Tiam Network Company",
      categoryName: "Organizational Training - Tiam Network",
      date: "January 2027 (Applied Practical Program)",
      year: "2027",
      location: "Tiam Network Training Center (On-Premise & Practical)",
      city: "Tehran / On-Premise",
      partner: "Tiam Network Company",
      instructor: "Dr. Mehran Shirzad",
      audience: "Technical, Administrative-Executive, Marketing & Sales Teams of Tiam Network",
      shortDesc: "Applied practical course on AI, AI agents & multi-agents, open-source and professional models, and organizational process automation for technical, administrative, marketing and sales teams.",
      fullDesc: "This applied practical course was held for technical, administrative-executive, marketing, and sales teams of Tiam Network Company with a focus on practical AI applications, design and implementation of intelligent agents and multi-agents, introduction to open-source and up-to-date professional models, and organizational process automation. Participants learned core and advanced AI concepts, autonomous agent architecture, how to combine open-source and commercial models, and automation strategies for administrative and business processes, and worked hands-on with practical tools.",
      topics: [
        "Core and practical AI concepts and large language models",
        "Types of open-source and professional commercial models and how to combine them",
        "Architecture and design of autonomous AI Agents",
        "Design and implementation of multi-agents for organizations",
        "Application of agents in technical, administrative, marketing and sales departments",
        "Organizational process automation with AI",
        "Hands-on training on practical AI tools and live testing in each module",
      ],
      achievements: [
        "Empowering technical, administrative, marketing and sales teams of Tiam Network in leveraging AI",
        "Designing and implementing specialized agents and multi-agents for organizational processes",
        "Practical familiarity with open-source and up-to-date professional models and how to optimally choose between them",
        "Automation of administrative and business processes and reducing time for repetitive tasks",
        "Drawing an organizational smartification roadmap for Tiam Network departments",
      ],
      keyPoints: [
        {
          title: "Practical AI Applications",
          desc: "Getting familiar with real-world AI applications in technical, administrative, marketing and sales departments and learning how to use them in the organization.",
        },
        {
          title: "Agents & Multi-Agents",
          desc: "Designing intelligent autonomous assistants (AI Agents) and multi-agent systems to automate and support commerce, sales and administrative processes.",
        },
        {
          title: "Open-Source & Professional Models",
          desc: "Introduction to open-source models and commercial API models, comparing pros and cons of each, and optimal methods for combining and using them in an organizational environment.",
        },
        {
          title: "Process Automation",
          desc: "Practical approaches to automating repetitive administrative and business processes, reducing human error, and increasing team productivity.",
        },
      ],
    },
    fa: {},
    ar: {},
  },
  "held-ai-asia-water-desalination": {
    en: {
      title: "20-Hour AI Workshop & Specialized Agent Design for Finance, Budgeting & Strategic Planning at Asia Water Desalination Co.",
      categoryName: "Water, Energy & Financial Engineering",
      date: "September 2026 (20-Hour Intensive Program)",
      year: "2026",
      location: "Asia Water Engineering Development Training Center (On-Premise)",
      city: "Corporate / On-Premise",
      partner: "Asia Water Engineering Development Co. (Largest Seawater Desalination Complex)",
      instructor: "Dr. Mehran Shirzad",
      audience: "C-Level Executives, Directors & Senior Analysts in Finance, Budgeting & Systems Planning",
      shortDesc: "Comprehensive 20-hour applied AI training and specialized autonomous agent engineering for finance, budgeting, and planning departments at Asia Water Desalination Co.",
      fullDesc: "An intensive 20-hour corporate program delivered for executives and senior analysts of Asia Water Engineering Development Co. The curriculum focused on deploying autonomous multi-agent workflows to automate budget deviation tracking, financial forecasting, cost variance analysis, and data-driven executive decision-making.",
      topics: [
        "Core and advanced enterprise AI models & computational architectures",
        "Enterprise-grade prompt engineering and context orchestration",
        "Autonomous agent architectures (AI Agents) for industrial operations",
        "Specialized agent engineering for industrial accounting & financial units",
        "Designing intelligent agents for budget auditing & cost control",
        "Applying AI agents to corporate project management & scheduling",
        "Customizing local assistants on internal financial spreadsheets & secure data",
      ],
      achievements: [
        "Participants mastered core and advanced AI paradigms tailored to infrastructure industries",
        "Hands-on operational skill in architecting custom agents for financial and budgeting workflows",
        "Significant reduction in complex financial reporting and scheduling turnaround times",
        "Delivery of a localized AI deployment roadmap for Asia Water Engineering Development Co.",
      ],
      keyPoints: [
        {
          title: "Financial & Budget Agent Engineering",
          desc: "Operational design of autonomous agents to audit accounting balances, monitor expense flows, and identify budget variances.",
        },
        {
          title: "Planning Department Intelligent Automation",
          desc: "Deploying automated assistants to evaluate project milestones, operational forecasts, and executive resource decisions.",
        },
        {
          title: "20 Hours of Applied Mentorship",
          desc: "A progressive curriculum spanning foundational AI literacy to on-premise execution of custom multi-agent workflows.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "دورة تدريبية متقدمة (٢٠ ساعة) في الذكاء الاصطناعي وتصميم وكلاء المالية والموازنة والتخطيط لشركة آسيا لتحلية المياه",
      categoryName: "قطاع المياه، الطاقة والإدارة المالية",
      date: "سبتمبر ٢٠٢٦ (برنامج مكثف ٢٠ ساعة)",
      year: "٢٠٢٦",
      location: "قاعة تدريب شركة تطوير هندسة مياه آسيا (حضورياً وتطبيقياً)",
      city: "حضوري / تدريب مؤسسي",
      partner: "شركة تطوير هندسة مياه آسيا (أكبر مجمع لتحلية مياه البحر)",
      instructor: "د. مهران شيرزاد",
      audience: "المديرون التنفيذيون، رؤساء الأقسام وخبراء المالية والموازنة والتخطيط",
      shortDesc: "دورة تخصصية شاملة (٢٠ ساعة) لتعليم الذكاء الاصطناعي وهندسة الوكلاء الذاتيين لأقسام المالية والموازنة والتخطيط في شركة آسيا لتحلية المياه.",
      fullDesc: "برنامج تدريبي تطبيقي مكثف استمر ٢٠ ساعة لمديري وخبراء شركة تطوير هندسة مياه آسيا. ركزت الدورة على تدريب وتطوير وكلاء أذكياء لأتمتة فحص انحرافات الموازنة، وتسريع النمذجة المالية ودعم اتخاذ القرارات الاستراتيجية.",
      topics: [
        "مفاهيم الذكاء الاصطناعي والنماذج الحاسوبية الحديثة للمؤسسات",
        "هندسة الأوامر المتقدمة واختيار النماذج المناسبة لبيئة العمل",
        "أسس وهيكلية عمل الوكلاء الأذكياء المستقلين (AI Agents)",
        "برمجة وتطوير وكلاء مخصصين للإدارات المالية والمحاسبة الصناعية",
        "تصميم وكلاء لتحليل الموازنات، تدقيق التكاليف ومطابقة البيانات",
        "توظيف وكلاء الذكاء الاصطناعي في إدارة المشاريع والتخطيط المؤسسي",
        "تخصيص مساعدات ذكية مدربة على السجلات والبيانات المالية للشركة",
      ],
      achievements: [
        "إتقان المتدربين لمبادئ وتطبيقات الذكاء الاصطناعي الملائمة لقطاعات البنية التحتية",
        "اكتساب مهارات عملية في تصميم وبناء وكلاء متخصصين للمالية والموازنة",
        "تقليص ملحوظ في زمن إعداد وتحليل التقارير المالية المعقدة",
        "تقديم نموذج تطبيقي مخصص لنشر أدوات الذكاء الاصطناعي في الشركة",
      ],
      keyPoints: [
        {
          title: "وكلاء المحاسبة والموازنة",
          desc: "تصميم سيناريوهات تشغيلية لتحليل السجلات المالية، ضبط النفقات واكتشاف الفروقات المالية آلياً.",
        },
        {
          title: "أتمتة إدارة التخطيط",
          desc: "توظيف الوكلاء المستقلين لمتابعة نسب الإنجاز والتخطيط التشغيلي ودعم اتخاذ القرار المؤسسي.",
        },
        {
          title: "تدريب عملي متقدم لمدة ٢٠ ساعة",
          desc: "مسار تدريبي شامل من المفاهيم الأساسية حتى بناء واختبار الوكلاء داخل بيئة عمل المؤسسة.",
        },
      ],
    },
  },
  "held-ai-procurement-behshahr": {
    en: {
      title: "On-Premise AI Masterclass in Corporate Procurement for Behshahr Industrial Development Group",
      categoryName: "Procurement, Logistics & Supply Chain",
      date: "September 2026 (8-Hour In-Person Workshop)",
      year: "2026",
      location: "Behshahr Industrial Development Conference Center (In-Person)",
      city: "In-Person / Workshop",
      partner: "Behshahr Industrial Development Group",
      instructor: "Dr. Mehran Shirzad",
      audience: "Procurement Directors, Supply Chain Managers & Purchasing Specialists",
      shortDesc: "Specialized 8-hour hands-on training on enterprise AI applications in procurement, supplier evaluation, and building custom autonomous purchasing agents.",
      fullDesc: "Delivered on-site at Behshahr Industrial Development Group to empower supply chain and purchasing squads. The masterclass provided step-by-step guidance on integrating autonomous agents into enterprise procurement pipelines, RFQ parsing, supplier scoring, and automating contract workflows.",
      topics: [
        "Core AI concepts and modern enterprise LLM capabilities",
        "Taxonomy of AI models and their exact operational fit in procurement",
        "Autonomous AI agents in enterprise purchasing & logistics",
        "Architecting custom procurement agents for RFQs, invoicing & vendor vetting",
      ],
      achievements: [
        "Empowering procurement staff with hands-on AI agent tools",
        "Precise understanding of AI architectures for procurement automation",
        "Mastering the configuration of custom agents for RFQ parsing and supplier comparisons",
        "Identifying supply bottlenecks and deploying AI patterns to increase corporate purchasing speed",
      ],
      keyPoints: [
        {
          title: "AI Agents in Corporate Procurement",
          desc: "Investigating the role of autonomous agents in analyzing quotation requests, screening vendors, and monitoring order lifecycles.",
        },
        {
          title: "Automated Supply Chain Workflows",
          desc: "Leveraging intelligent systems to reduce turnaround delays and optimize commercial vendor selection.",
        },
        {
          title: "8-Hour Hands-On Masterclass",
          desc: "Applied operational focus tailored specifically to enterprise purchasing challenges using cutting-edge AI models.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "ورشة عمل حضورية في تطبيقات الذكاء الاصطناعي للمشتريات وسلاسل الإمداد لمجموعة بهشهر الصناعية",
      categoryName: "المشتريات، التوريد وإدارة سلاسل الإمداد",
      date: "سبتمبر ٢٠٢٦ (ورشة حضورية ٨ ساعات)",
      year: "٢٠٢٦",
      location: "قاعة مؤتمرات مجموعة بهشهر الصناعية (حضورياً)",
      city: "حضوري / ورشة تفاعلية",
      partner: "مجموعة بهشهر للتطوير الصناعي",
      instructor: "د. مهران شيرزاد",
      audience: "مديرو المشتريات، مسؤولو سلاسل الإمداد وخبراء التوريد",
      shortDesc: "برنامج عملي مكثف لمدة ٨ ساعات لتدريب فرق المشتريات وسلاسل الإمداد على نماذج الذكاء الاصطناعي وبناء وكلاء مؤتمتين لتقييم الموردين ومقارنة العروض.",
      fullDesc: "ورشة حضورية متخصصة عقدت في مقر مجموعة بهشهر لتمكين كوادر المشتريات من استثمار الذكاء الاصطناعي؛ شملت تدريباً عملياً على أتمتة فحص عروض الأسعار، غربلة الموردين وتسريع دورات الشراء المؤسسية.",
      topics: [
        "المفاهيم الأساسية للذكاء الاصطناعي واستخداماته المؤسسية",
        "أنواع النماذج الذكية وتوظيفها الأمثل في دورات المشتريات",
        "وكلاء الذكاء الاصطناعي في إدارة التوريد والمخزون",
        "تصميم وبرمجة وكلاء لتحليل استدراج العروض، الفواتير ومقارنة الأسعار",
      ],
      achievements: [
        "تمكين كوادر المشتريات من استخدام أدوات ووكلاء الذكاء الاصطناعي بكفاءة",
        "تحديد النماذج المناسبة لأتمتة العمليات التكرارية في إدارة التوريد",
        "إتقان بناء وكلاء لفحص عروض الأسعار والمراسلات التجارية آلياً",
        "معالجة اختناقات التوريد ورفع سرعة وإنتاجية المشتريات المؤسسية",
      ],
      keyPoints: [
        {
          title: "وكلاء الذكاء الاصطناعي للمشتريات",
          desc: "دراسة دور الوكلاء المستقلين في تحليل استدراج العروض، تقييم عروض الموردين وتتبع خطط التوريد.",
        },
        {
          title: "أتمتة تدفقات سلاسل الإمداد",
          desc: "استخدام الأنظمة الذكية لتقليص أوقات الانتظار واختيار أفضل شروط التعاقد التجاري.",
        },
        {
          title: "ورشة عمل تطبيقية لمدة ٨ ساعات",
          desc: "تركيز تشغيلي مباشر لحل معضلات سلاسل الإمداد للشركات الكبرى بالاستعانة بأحدث النماذج الذكية.",
        },
      ],
    },
  },
  "held-ai-ecommerce-center": {
    en: {
      title: "AI Masterclass for E-Commerce Development Center Leaders & Specialists",
      categoryName: "E-Commerce & Digital Economy",
      date: "August 2026 (12-Hour Program)",
      year: "2026",
      location: "Auditorium of E-Commerce Development Center",
      city: "On-Premise / Hybrid",
      partner: "E-Commerce Development Center",
      instructor: "Dr. Mehran Shirzad",
      audience: "Directors, Senior Product Managers & Digital Transformation Leads",
      shortDesc: "Applied executive workshop covering agent-driven digital commerce, fraud detection, and regulatory AI compliance.",
      fullDesc: "A dedicated 12-hour masterclass empowering leadership and product teams at the E-Commerce Development Center with autonomous agent frameworks, intelligent trust certification, and conversational commerce technologies.",
      topics: [
        "Architecting autonomous conversational agents for online retail",
        "Predictive fraud prevention & automated transaction screening",
        "Personalization algorithms and real-time behavioral telemetry",
        "Compliance guidelines for trustworthy enterprise AI in e-commerce",
      ],
      achievements: [
        "Formulation of an AI roadmap tailored for commercial platforms",
        "Standard operating guidelines for regulatory AI deployment",
        "Prototypes of automated customer service dispute resolution agents",
      ],
      keyPoints: [
        {
          title: "Open-Source vs Commercial API Models",
          desc: "Architectural comparison, cost benefits, enterprise data privacy considerations, and trade-offs between self-hosted open-source models and commercial APIs.",
        },
        {
          title: "Prompt Engineering & Professional Toolsets",
          desc: "Formulating high-precision prompts and deploying specialized AI toolboxes to automate operational workflows and boost productivity.",
        },
        {
          title: "Enterprise AI Transformation Methodology",
          desc: "An end-to-end framework for deploying and tailoring customized AI models on internal enterprise documents and specific organizational requirements.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "دورة الذكاء الاصطناعي لمديري وخبراء مركز تنمية التجارة الإلكترونية",
      categoryName: "التجارة الإلكترونية والاقتصاد الرقمي",
      date: "أغسطس ٢٠٢٦ (برنامج ١٢ ساعة)",
      year: "٢٠٢٦",
      location: "قاعة مركز تنمية التجارة الإلكترونية",
      city: "حضوري / مدمج",
      partner: "مركز تنمية التجارة الإلكترونية",
      instructor: "د. مهران شيرزاد",
      audience: "المديرون، مديرو المنتجات الرقمية وقادة التحول الرقمي",
      shortDesc: "ورشة عمل تنفيذية تغطي التجارة الرقمية الموجهة بالوكلاء الأذكياء، كشف الاحتيال والامتثال التنظيمي للذكاء الاصطناعي.",
      fullDesc: "برنامج تدريبي متقدم استمر ١٢ ساعة لتمكين الإدارات التنفيذية في مركز تنمية التجارة الإلكترونية من توظيف تقنيات الوكلاء الأذكياء، معايير الثقة الرقمية والتجارة التحاورية.",
      topics: [
        "هندسة وكلاء المحادثة الذاتيين لقطاع التجزئة الرقمي",
        "الكشف الاستباقي عن الاحتيال والتدقيق الآلي للمعاملات",
        "خوارزميات التخصيص والتحليل الفوري لسلوك المتسوقين",
        "معايير الحوكمة والامتثال للذكاء الاصطناعي الأخلاقي في التجارة",
      ],
      achievements: [
        "صياغة خريطة طريق لاعتماد الذكاء الاصطناعي في المنصات التجارية",
        "إعداد أدلة إرشادية لاستخدام الذكاء الاصطناعي في الخدمات الحكومية الرقمية",
        "بناء نماذج أولية لوكلاء معالجة شكاوى العملاء وحل النزاعات آلياً",
      ],
      keyPoints: [
        {
          title: "النماذج مفتوحة المصدر وواجهات API",
          desc: "مقارنة معمارية، المزايا، اعتبارات خصوصية بيانات المؤسسة ومعايير الاختيار بين النماذج مفتوحة المصدر وسحابة الخدمات التجارية.",
        },
        {
          title: "هندسة الأوامر والأدوات الاحترافية",
          desc: "تقنيات صياغة الأوامر الدقيقة واستعراض حقيبة أدوات الذكاء الاصطناعي التخصصية لأتمتة المهام ورفع الكفاءة التشغيلية.",
        },
        {
          title: "منهجية التحول الذكي للمؤسسات",
          desc: "إطار عمل تطبيقي لنشر وتخصيص نماذج الذكاء الاصطناعي بناءً على الوثائق والمتطلبات الخاصة بالمؤسسة.",
        },
      ],
    },
  },
  "held-ai-polymer-industry": {
    en: {
      title: "AI & Process Automation Masterclass for Petrochemical & Polymer Guild",
      categoryName: "Petrochemicals & Heavy Industry",
      date: "July 2026",
      year: "2026",
      location: "Industrial Guild Headquarters",
      city: "Industrial Center",
      partner: "Polymer & Petrochemical Industries Guild",
      instructor: "Dr. Shahriar Karimi",
      audience: "Plant Managers, Process Engineers & Production Supervisors",
      shortDesc: "Industrial AI applications for predictive maintenance, process yield optimization, and raw material inventory forecasting.",
      fullDesc: "Hands-on corporate program focused on machine learning applications in polymer production lines, energy efficiency forecasting, and automated supply tracking.",
      topics: [
        "Predictive maintenance models for manufacturing equipment",
        "LLM-driven analysis of chemical safety data sheets (MSDS)",
        "Material waste minimization algorithms",
        "Optimizing thermal processing and yield forecasting",
      ],
      achievements: [
        "Up to 15% reduction in simulated plant downtime through predictive maintenance",
        "Automating compliance reporting for environmental and safety standards",
        "Establishment of an in-house AI champions taskforce",
      ],
      keyPoints: [
        {
          title: "Tailoring Enterprise AI for Industry",
          desc: "Securely fine-tuning and connecting AI models to proprietary internal knowledge bases and technical documentation while preserving confidentiality.",
        },
        {
          title: "Applications in Polymer & Chemical Industries",
          desc: "Unlocking AI potential in optimizing polymerization processes, predicting material thermo-mechanical properties, and quality assurance.",
        },
        {
          title: "Cross-Departmental Operational Acceleration",
          desc: "Deploying intelligent assistants for business correspondence, market demand forecasting, chemical inventory logistics, and minimizing human errors.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "ورشة الذكاء الاصطناعي وأتمتة العمليات لنقابة الصناعات البتروكيماوية والبوليمرية",
      categoryName: "البتروكيماويات والصناعات الثقيلة",
      date: "يوليو ٢٠٢٦",
      year: "٢٠٢٦",
      location: "مقر النقابة الصناعية",
      city: "مجمع صناعي",
      partner: "نقابة الصناعات البوليمرية والبتروكيماوية",
      instructor: "د. شهريار كريمي",
      audience: "مديرو المصانع، مهندسو العمليات ومشرفو خطوط الإنتاج",
      shortDesc: "تطبيقات الذكاء الاصطناعي الصناعي للصيانة التنبؤية، تحسين كفاءة الإنتاج والتنبؤ بمخزون المواد الخام.",
      fullDesc: "برنامج تدريبي صناعي ركز على خوارزميات التعلم الآلي في خطوط إنتاج البوليمر، خفض استهلاك الطاقة وأتمتة متابعة سلاسل التوريد الكيميائية.",
      topics: [
        "نماذج الصيانة التنبؤية للآلات ومعدات المصانع",
        "استخراج البيانات وتحليل تقارير السلامة الكيميائية بنماذج LLM",
        "خوارزميات تقليص الهدر في المواد الأولية",
        "تحسين كفاءة المعالجة الحرارية والتنبؤ بمعدلات الإنتاج",
      ],
      achievements: [
        "خفض فترات التوقف غير المخطط لها بنسبة تصل إلى ١٥٪ عبر الصيانة التنبؤية",
        "أتمتة إعداد تقارير الامتثال البيئي ومعايير السلامة المهنية",
        "تأهيل فريق داخلي لقيادة مبادرات الذكاء الاصطناعي في المنشآت",
      ],
      keyPoints: [
        {
          title: "تخصيص الذكاء الاصطناعي للمؤسسات",
          desc: "طرق تدريب وربط نماذج الذكاء الاصطناعي بقواعد المعرفة والوثائق الداخلية للمصانع مع الحفاظ الصارم على سرية البيانات.",
        },
        {
          title: "تطبيقات صناعة البوليمر والبتروكيماويات",
          desc: "إمكانات الذكاء الاصطناعي في تحسين عمليات البلمرة، والتنبؤ بالخواص الميكانيكية والحرارية للمنتجات وضبط الجودة.",
        },
        {
          title: "تطوير العمليات بين الأقسام",
          desc: "توظيف المساعدات الذكية في المراسلات الفنية، التنبؤ بطلب السوق، إدارة المخزون وتقليل الأخطاء البشرية.",
        },
      ],
    },
  },
  "held-ai-tourism-shiraz": {
    en: {
      title: "Generative AI in Hospitality & Tourism Management",
      categoryName: "Hospitality & Tourism",
      date: "June 2026",
      year: "2026",
      location: "Grand Tourism Conference Hall",
      city: "Hospitality Hub",
      partner: "Hospitality & Tourism Association",
      instructor: "Dr. Mehran Shirzad",
      audience: "Hotel General Managers, Travel Agency Owners & Tourism Strategists",
      shortDesc: "Deploying multi-lingual conversational concierges, dynamic pricing algorithms, and personalized travel curation.",
      fullDesc: "Specialized executive workshop highlighting how generative AI and predictive analytics revolutionize guest experiences, dynamic room yields, and automated marketing campaigns.",
      topics: [
        "Multilingual conversational concierges across digital channels",
        "Dynamic pricing optimization based on demand elasticity",
        "Automated visual itinerary and promotional content generation",
        "Guest sentiment telemetry and reputation management",
      ],
      achievements: [
        "Deployment of multilingual reservation assistant blueprints",
        "Increasing booking conversion rates via personalized dynamic offers",
        "Bilingual digital strategy roadmap for regional hospitality brands",
      ],
      keyPoints: [
        {
          title: "Foundations & Core AI Paradigms",
          desc: "Clear breakdown of algorithms, machine learning fundamentals, and the transformative impact of generative AI on modern service industries.",
        },
        {
          title: "Multimodal Models for Hospitality",
          desc: "Evaluating LLMs, computer vision, voice models, and transformers to pick the optimal engines for tourism and hospitality applications.",
        },
        {
          title: "AI-Powered Web & App Development",
          desc: "Examining software architectures and seamlessly connecting AI APIs to travel portals and mobile apps without unnecessary complexity.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "الذكاء الاصطناعي التوليدي في إدارة الضيافة والخدمات السياحية",
      categoryName: "الضيافة والسياحة",
      date: "يونيو ٢٠٢٦",
      year: "٢٠٢٦",
      location: "قاعة المؤتمرات السياحية الكبرى",
      city: "مركز المؤتمرات",
      partner: "اتحاد الفنادق والسياحة",
      instructor: "د. مهران شيرزاد",
      audience: "مديرو الفنادق، أصحاب وكالات السفر واستراتيجيو السياحة",
      shortDesc: "نشر المساعدات الذكية متعددة اللغات لخدمة النزلاء، خوارزميات التسعير الديناميكي وتصميم البرامج السياحية المخصصة.",
      fullDesc: "ورشة عمل تنفيذية بينت كيف يساهم الذكاء الاصطناعي التوليدي والتحليل التنبؤي في تطوير تجربة الضيوف، تحسين إيرادات الحجوزات وأتمتة التسويق السياحي.",
      topics: [
        "مساعدات الاستقبال والضيافة متعددة اللغات عبر المنصات الرقمية",
        "تحسين التسعير الديناميكي للغرف وفق مؤشرات الطلب الموسمي",
        "إنتاج المحتوى البصري والمسارات السياحية الذكية آلياً",
        "تحليل مشاعر النزلاء وإدارة السمعة الرقمية للعلامة التجارية",
      ],
      achievements: [
        "تطبيق نماذج أولية لمساعدات الحجز والرد الآلي متعدد اللغات",
        "رفع معدلات تحويل الحجوزات عبر العروض التفاعلية المخصصة",
        "خريطة طريق استراتيجية للتحول الرقمي لقطاع الضيافة",
      ],
      keyPoints: [
        {
          title: "مفاهيم وأسس الذكاء الاصطناعي",
          desc: "شرح مبسط لكيفية عمل الخوارزميات، التعلم الآلي والدور التحويلي للذكاء الاصطناعي في قطاع الخدمات والسياحة.",
        },
        {
          title: "نماذج الذكاء الاصطناعي المتنوعة",
          desc: "مقارنة النماذج اللغوية، الرؤية الحاسوبية، النماذج الصوتية والمحولات لاختيار الحل الأمثل للقطاع الفندقي والسياحي.",
        },
        {
          title: "تطوير البرمجيات والمواقع الذكية",
          desc: "استعراض المعمارية البرمجية وربط واجهات API الذكية ببوابات وتطبيقات السياحة بسلاسة واحترافية.",
        },
      ],
    },
  },
  "held-ai-kids-poorsina-school": {
    en: {
      title: "Young Innovators AI & Algorithmic Thinking Workshop at Poorsina Smart Academy",
      categoryName: "Kids & Youth Education",
      date: "May 2026",
      year: "2026",
      location: "Poorsina Computer & Robotics Lab",
      city: "Academic Campus",
      partner: "Poorsina Smart Academy",
      instructor: "Dr. Mehran Shirzad",
      audience: "Elementary & Middle School Students (Ages 9-14)",
      shortDesc: "Interactive workshop teaching youth how to build voice bots, train image classifiers, and script games with Scratch AI.",
      fullDesc: "A dynamic and joyful hands-on workshop guiding students to create their first machine learning projects without writing complex code, instilling algorithmic thinking and digital confidence.",
      topics: [
        "Foundational machine learning concepts explained through games",
        "Computer vision classification with Teachable Machine",
        "Interactive storytelling and AI game design in Scratch",
        "Digital safety and responsible AI exploration",
      ],
      achievements: [
        "Every student successfully deployed a working AI interactive game",
        "High engagement and active parental participation showcase",
        "Accredited junior certification from DigiNoron Academy",
      ],
      keyPoints: [
        {
          title: "AI-Powered Game Development",
          desc: "Formulating interactive game logic, creating smart NPC behaviors, and designing entertaining levels using generative AI tools.",
        },
        {
          title: "Visual Web & App Creation",
          desc: "Step-by-step guidance on rapidly prototyping intuitive interfaces and deploying responsive interactive web pages without coding hurdles.",
        },
        {
          title: "Digital Entrepreneurship & Creative Media",
          desc: "Introducing value-creation in the digital economy, startup ideation, and crafting compelling multimedia content with AI.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "ورشة الابتكار والتفكير الخوارزمي للأشبال في مدرسة بورسينار الذكية",
      categoryName: "تعليم الأطفال والناشئة",
      date: "مايو ٢٠٢٦",
      year: "٢٠٢٦",
      location: "مختبر الروبوتات والبرمجة",
      city: "المجمع التعليمي",
      partner: "مدرسة بورسينار الذكية",
      instructor: "د. مهران شيرزاد",
      audience: "طلاب المرحلتين الابتدائية والمتوسطة (٩-١٤ سنة)",
      shortDesc: "ورشة تفاعلية يتعلم فيها الصغار بناء المساعدات الصوتية، تدريب نماذج التعرف على الصور، وبرمجة الألعاب الذكية ببرنامج Scratch.",
      fullDesc: "برنامج تدريبي حيوي ومشوق قاد الطلاب لبناء أولى مشاريعهم في التعلم الآلي بدون تعقيد برمجيات الأكواد النصية، لغرس التفكير المنطقي والثقة الرقمية.",
      topics: [
        "مبادئ التعلم الآلي من خلال الألعاب التفاعلية الممتعة",
        "تدريب نماذج الرؤية الحاسوبية بواسطة Teachable Machine",
        "سرد القصص الرقمية وبرمجة الألعاب الذكية عبر Scratch",
        "الأمان الرقمي وأخلاقيات التعامل السليم مع الذكاء الاصطناعي",
      ],
      achievements: [
        "نجاح كل طالب في بناء وبرمجة لعبة ذكية تفاعلية متكاملة",
        "تفاعل طلابي استثنائي مع معرض للمشاريع بحضور أولياء الأمور",
        "شهادة Junior معتمدة من أكاديمية ديجي نورون",
      ],
      keyPoints: [
        {
          title: "صناعة الألعاب بالذكاء الاصطناعي",
          desc: "ابتكار قواعد الألعاب وبناء مراحل ومستويات تفاعلية مسلية بمساعدة أدوات الذكاء الاصطناعي التوليدي.",
        },
        {
          title: "تصميم المواقع والتطبيقات",
          desc: "تدريب تطبيقي خطوة بخطوة على بناء واجهات المستخدم وإطلاق صفحات الويب التفاعلية بسرعة وسهولة.",
        },
        {
          title: "ريادة الأعمال وصناعة المحتوى",
          desc: "اكتساب مهارات توليد القيمة في العالم الرقمي، استكشاف الأفكار الريادية وإنتاج المحتوى الرقمي الجذاب.",
        },
      ],
    },
  },
  "held-ai-urban-transportation-shiraz": {
    en: {
      title: "Intelligent Traffic Management & Predictive Analytics for Urban Mobility Authority",
      categoryName: "Smart Cities & Urban Transport",
      date: "April 2026",
      year: "2026",
      location: "Transportation Operations & Traffic Command Center",
      city: "Operations Command Center",
      partner: "Urban Transportation & Mobility Authority",
      instructor: "Dr. Shahriar Karimi",
      audience: "Traffic Engineers, Smart City Specialists & Dispatch Directors",
      shortDesc: "Deploying deep learning for traffic flow optimization, signal control forecasting, and transit fleet dispatch.",
      fullDesc: "Technical training masterclass on processing camera feeds, real-time vehicle counting, automated congestion alleviation, and transit schedule optimization using neural networks.",
      topics: [
        "Computer vision frameworks for real-time intersection monitoring",
        "Time-series modeling for congestion bottlenecks and signal timing",
        "Automated public transit fleet balancing and passenger telemetry",
        "Edge AI computing for roadside traffic infrastructure",
      ],
      achievements: [
        "Pilot deployment of an automated intersection signal adjustment model",
        "Enhanced predictive visibility into rush-hour traffic choke points",
        "Comprehensive urban AI data governance blueprint",
      ],
      keyPoints: [
        {
          title: "Customization for Urban Transit",
          desc: "Adapting AI algorithms to passenger movement patterns, rush-hour peak periods, and citywide fleet demand distribution.",
        },
        {
          title: "Enterprise AI Municipal Implementation",
          desc: "Deployment blueprints for smart tooling across dispatch, monitoring, finance, citizen inquiry response, and fleet maintenance.",
        },
        {
          title: "Operational Tools & Predictive Models",
          desc: "Deploying tangible AI solutions for automated reporting, geospatial (GIS) telemetry processing, and data-driven executive leadership.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "إدارة المرور الذكية والتحليلات التنبؤية لهيئة النقل والحركة الحضرية",
      categoryName: "المدن الذكية والنقل الحضري",
      date: "أبريل ٢٠٢٦",
      year: "٢٠٢٦",
      location: "مركز التحكم والعمليات المرورية",
      city: "مركز القيادة الميدانية",
      partner: "هيئة النقل والمرور الحضرية",
      instructor: "د. شهريار كريمي",
      audience: "مهندسو المرور، خبراء المدن الذكية ومسؤولو تشغيل الأساطيل",
      shortDesc: "توظيف التعلم العميق لتحسين تدفق حركة السير، التنبؤ بضبط الإشارات الضوئية وتوجيه أساطيل النقل العام.",
      fullDesc: "ورشة فنية متقدمة حول معالجة بث الكاميرات المرورية، العد التلقائي للمركبات، حل الاختناقات المرورية آلياً وجدولة حافلات النقل بالشبكات العصبية.",
      topics: [
        "أطر الرؤية الحاسوبية لمراقبة التقاطعات المرورية لحظياً",
        "النمذجة التنبؤية للسلاسل الزمنية لتقدير أوقات الذروة",
        "إدارة وتوازن أسطول النقل العام بناءً على كثافة الركاب",
        "الحوسبة الطرفية (Edge AI) لأنظمة التحكم المروري الذكية",
      ],
      achievements: [
        "بناء نموذج تجريبي لضبط توقيت الإشارات الضوئية ذاتياً",
        "تعزيز دقة التنبؤ بالازدحامات وتوجيه الفرق الميدانية استباقياً",
        "وثيقة حوكمة شاملة لبيانات النقل الذكي للمدينة",
      ],
      keyPoints: [
        {
          title: "التخصيص للنقل الحضري",
          desc: "ملاءمة خوارزميات الذكاء الاصطناعي مع أنماط تنقل المواطنين، ساعات الذروة وتوزيع حافلات النقل في شوارع المدينة.",
        },
        {
          title: "النشر المؤسسي للذكاء الاصطناعي",
          desc: "خطة استقرار الأدوات الذكية في إدارات التشغيل، الرقابة الميدانية، الصيانة وخدمة المواطنين.",
        },
        {
          title: "الأدوات والنماذج التطبيقية",
          desc: "استخدام الأدوات الذكية لأتمتة إعداد التقارير، معالجة البيانات المكانية (GIS) ودعم اتخاذ القرار لمديري النقل.",
        },
      ],
    },
  },
  "held-ai-house-shiraz-launch": {
    en: {
      title: "Keynote & Applied Masterclasses at the Regional AI Hub Launch",
      categoryName: "Ecosystem Launch & Public Keynote",
      date: "March 2026",
      year: "2026",
      location: "Central Innovation & Technology Hall",
      city: "Innovation Center",
      partner: "AI Hub & Regional Innovation Center",
      instructor: "Dr. Mehran Shirzad",
      audience: "Tech Founders, University Researchers & Corporate Innovation Officers",
      shortDesc: "Inaugural keynote and practical workshops presenting autonomous agent ecosystems and regional AI commercialization pathways.",
      fullDesc: "DigiNoron was selected as the flagship academic partner to deliver the opening keynote and interactive masterclasses for hundreds of founders, researchers, and enterprise stakeholders celebrating the launch of the Regional AI Innovation Hub.",
      topics: [
        "The shift from static models to autonomous enterprise swarms",
        "Commercializing AI research in high-value local sectors",
        "On-Premise infrastructure deployment vs public cloud economics",
        "Fostering next-gen engineering talent in generative AI",
      ],
      achievements: [
        "Live technical keynote presented to over 400 technology leaders",
        "Formalization of cooperative training partnerships with 5 corporate entities",
        "Launch of the first regional AI Agent development cohort",
      ],
      keyPoints: [
        {
          title: "Unveiling the AI Mobile Ecosystem",
          desc: "Introducing the intelligent infrastructure and mobile app of the Regional Youth Hub with interactive features and youth user guidance.",
        },
        {
          title: "Generative Content Creation with AI",
          desc: "Hands-on techniques for rapid visual, textual, and audio content synthesis for digital branding, growth marketing, and social media.",
        },
        {
          title: "Custom AI Agent Development",
          desc: "How to engineer, prompt, and fine-tune autonomous agents tailored to address bespoke challenges for startups and enterprises.",
        },
      ],
    },
    fa: {},
    ar: {
      title: "الكلمة الرئيسية والورش التطبيقية في افتتاح مركز الابتكار وحاضنة الذكاء الاصطناعي",
      categoryName: "تدشين بيئة الابتكار والندوات العامة",
      date: "مارس ٢٠٢٦",
      year: "٢٠٢٦",
      location: "قاعة الابتكار والتكنولوجيا المركزية",
      city: "مركز الابتكار",
      partner: "دار الذكاء الاصطناعي ومركز الابتكار",
      instructor: "د. مهران شيرزاد",
      audience: "مؤسسو الشركات الناشئة، باحثو الجامعات ومديرو الابتكار بالشركات",
      shortDesc: "الكلمة الافتتاحية والورش العملية حول منظومات الوكلاء المستقلين ومسارات التسويق التجاري للذكاء الاصطناعي.",
      fullDesc: "اختير ديجي نورون كشريك أكاديمي رئيسي لإلقاء الكلمة الافتتاحية وتقديم ورش عمل تطبيقية لمئات المبتكرين والباحثين ومسؤولي المؤسسات بمناسبة افتتاح المركز الإقليمي للذكاء الاصطناعي.",
      topics: [
        "التحول من النماذج اللغوية البسیطة إلى أسراب الوكلاء المؤتمتة",
        "تحويل البحوث التقنية إلى منتجات تجارية ذات قيمة مضافة",
        "مقارنة تكاليف البنية التحتية المحلية (On-Premise) مقابل السحابية",
        "تمكين ورعاية الكوادر الهندسية الصاعدة في الذكاء الاصطناعي",
      ],
      achievements: [
        "إلقاء الكلمة الرئيسية أمام أكثر من ٤٠٠ شخصية من قادة التكنولوجيا",
        "توقيع مذكرات تفاهم تدريبية مع ٥ مؤسسات صناعية وتجارية",
        "إطلاق أول دفعة لتأهيل مطوري وكلاء الذكاء الاصطناعي بالمنطقة",
      ],
      keyPoints: [
        {
          title: "إطلاق تطبيق الذكاء الاصطناعي",
          desc: "استعراض البنية التحتية الذكية وتطبيق دار الشباب المخصص بخدمات تفاعلية وأدوات توجيهية لرواد الأعمال الصاعدين.",
        },
        {
          title: "صناعة المحتوى بالذكاء الاصطناعي",
          desc: "طرق عملية سريعة لإنتاج المحتوى البصري، النصي والصوتي للتسويق الرقمي وإدارة قنوات التواصل الاجتماعي.",
        },
        {
          title: "تخصيص وكلاء الذكاء الاصطناعي",
          desc: "كيفية برمجة وتطوير وكلاء أذكياء مستقلين لتلبية الاحتياجات التخصصية للشركات الناشئة والمؤسسات.",
        },
      ],
    },
  },
  "held-ai-commerce-managers": {
    en: {
      title: "Applied AI Course for Commercial Managers & Sales Leaders",
      categoryName: "Commerce & Sales",
      date: "November–December 2026",
      year: "2026",
      location: "DigiNoron Academy Training Hall (On-Premise)",
      city: "Tehran / In-Person",
      instructor: "Dr. Mehran Shirzad",
      audience: "Commercial Managers, Sales Heads, Marketing Specialists & Trade Unit Staff",
      shortDesc: "Practical AI course for commerce, sales & market research — from specialized agent & multi-agent design to organizational intelligence transformation methodology.",
      fullDesc: "This specialized hands-on program was delivered to empower commercial managers, sales leaders, and marketing specialists in organizations. Participants learned the practical applications of AI in commerce and sales, and explored intelligent approaches to marketing research and market studies. The curriculum covered designing specialized commerce agents, building multi-agent intelligent systems for commerce workflows, and presenting an organizational smartification methodology for the commerce division — enabling organizations to make faster decisions, forecast markets more accurately, and optimize commercial strategies.",
      topics: [
        "Practical AI applications in commerce & sales",
        "AI in marketing research & market studies",
        "Designing specialized commerce agents",
        "Designing specialized multi-agent systems for commerce",
        "Organizational smartification methodology for commerce",
      ],
      achievements: [
        "Empowering commercial managers to leverage AI tools in sales strategy",
        "Designing and deploying intelligent agents for automating commerce processes",
        "Using AI for marketing data analysis and strategic decision-making",
        "Preparing an organizational smartification roadmap for the commerce division",
      ],
      keyPoints: [
        {
          title: "AI in Commerce & Sales",
          desc: "Practical AI applications in market analysis, sales forecasting, and commercial strategy optimization."
        },
        {
          title: "Specialized Commerce Agents & Multi-Agents",
          desc: "Designing autonomous assistants to automate and support commerce workflows."
        },
        {
          title: "Organizational Smartification for Commerce",
          desc: "Methodology for deploying AI in commerce divisions and boosting sales team productivity."
        }
      ]
    },
    fa: {},
    ar: {
      title: "دورة تدريبية عملية في الذكاء الاصطناعي لمديري التجارة والمبيعات",
      categoryName: "التجارة والمبيعات",
      date: "نوفمبر–ديسمبر ٢٠٢٦",
      year: "٢٠٢٦",
      location: "قاعة تدريب أكاديمية ديجي نورون (حضورياً وتطبيقياً)",
      city: "طهران / حضوري",
      instructor: "د. مهران شيرزاد",
      audience: "مديرو المبيعات، مسؤولو التجارة، متخصصو التسويق وكوادر الوحدات التجارية",
      shortDesc: "دورة عملية في الذكاء الاصطناعي للتجارة والمبيعات وأبحاث السوق — من تصميم الوكلاء المتخصصين إلى مناهج التحول الذكي التنظيمي في قطاع التجارة.",
      fullDesc: "برنامج تدريبي متخصص وعملي بهدف تمكين مديري التجارة وقادة المبيعات ومتخصصي التسويق في المؤسسات. تعرف المشاركون على التطبيقات العملية للذكاء الاصطناعي في مجالات التجارة والمبيعات، وتعلموا مناهج ذكية في أبحاث السوق ودراسات السوق. تضمنت الدورة تصميم وكلاء تجاريين متخصصين، وبناء أنظمة متعددة الوكلاء الذكية لسير العمل التجاري، وتقديم منهجية التحول الذكي التنظيمي لقطاع التجارة — مما يمكن المؤسسات من اتخاذ قرارات أسرع، والتنبؤ بدقة أكبر بالسوق، وتحسين الاستراتيجيات التجارية.",
      topics: [
        "التطبيقات العملية للذكاء الاصطناعي في التجارة والمبيعات",
        "الذكاء الاصطناعي في أبحاث السوق ودراسات السوق",
        "تصميم وكلاء تجاريين متخصصين",
        "تصميم أنظمة متعددة الوكلاء الذكية للتجارة",
        "منهجية التحول الذكي التنظيمي لقطاع التجارة",
      ],
      achievements: [
        "تمكين مديري التجارة من الاستفادة من أدوات الذكاء الاصطناعي في استراتيجيات المبيعات",
        "تصميم ونشر وكلاء ذكيين لأتمتة العمليات التجارية",
        "استخدام الذكاء الاصطناعي في تحليل بيانات التسويق واتخاذ القرارات الاستراتيجية",
        "إعداد خارطة طريق للتحول الذكي التنظيمي لقطاع التجارة",
      ],
      keyPoints: [
        {
          title: "الذكاء الاصطناعي في التجارة والمبيعات",
          desc: "التطبيقات العملية للذكاء الاصطناعي في تحليل السوق، التنبؤ بالمبيعات وتحسين الاستراتيجيات التجارية."
        },
        {
          title: "الوكلاء التجاريون المتخصصون ومتعددو الوكلاء",
          desc: "تصميم مساعدين ذكيين مستقلين لأتمتة ودعم سير العمل التجاري."
        },
        {
          title: "التحول الذكي التنظيمي لقطاع التجارة",
          desc: "منهجية نشر الذكاء الاصطناعي في أقسام التجارة وزيادة إنتاجية فرق المبيعات."
        }
      ]
    },
  },
  "held-ai-holding-managers": {
    en: {
      title: "Applied AI Course for Commercial Managers of Holding Companies",
      categoryName: "Holdings & Commercial Management",
      date: "November–December 2026",
      year: "2026",
      location: "DigiNoron Academy Training Hall (On-Premise)",
      city: "Tehran / In-Person",
      instructor: "Dr. Mehran Shirzad",
      audience: "Commercial managers of holdings in hospitality, agriculture, livestock & investment industries",
      shortDesc: "Hands-on AI course focused on agents and multi-agents across commerce, sales, marketing research, and digital marketing — with practical tool testing in every module.",
      fullDesc: "This recent program was delivered for commercial managers of holdings operating in hospitality, agriculture, livestock, and investment industries. The course emphasized designing and applying AI agents and multi-agent systems across commerce, sales, marketing research, and digital marketing functions. Throughout the program, participants were introduced to practical AI tools and hands-on tested these tools in every module of the course.",
      topics: [
        "AI agents in commerce & sales functions",
        "Agents and multi-agents in marketing research & market studies",
        "Agents and multi-agents in digital marketing",
        "Practical AI tools introduction with hands-on testing in every module",
      ],
      achievements: [
        "Empowering commercial managers of holdings to design and deploy specialized AI agents",
        "Designing intelligent multi-agent systems for commerce, sales & marketing workflows",
        "Hands-on testing of practical AI tools in every course module by participants",
        "Preparing an AI-driven smartification roadmap for holding commerce divisions",
      ],
      keyPoints: [
        {
          title: "Commerce Agents & Multi-Agents",
          desc: "Designing specialized agents and multi-agent systems to automate commerce and sales workflows across holdings."
        },
        {
          title: "Marketing Research & Digital Marketing",
          desc: "Applying intelligent agents to marketing research, market studies, and digital marketing campaigns."
        },
        {
          title: "Hands-On Tool Testing",
          desc: "Participants explored practical AI tools and tested them live in every module of the course."
        }
      ]
    },
    fa: {},
    ar: {
      title: "دورة تدريبية عملية في الذكاء الاصطناعي لمديري التجارة في الشركات القابضة",
      categoryName: "الشركات القابضة والإدارة التجارية",
      date: "نوفمبر–ديسمبر ٢٠٢٦",
      year: "٢٠٢٦",
      location: "قاعة تدريب أكاديمية ديجي نورون (حضورياً وتطبيقياً)",
      city: "طهران / حضوري",
      instructor: "د. مهران شيرزاد",
      audience: "مديرو التجارة في الشركات القابضة لصناعات الفندقة والزراعة والثروة الحيوانية والاستثمار",
      shortDesc: "دورة عملية في الذكاء الاصطناعي تركز على الوكلاء وأنظمة الوكلاء المتعددين في التجارة والمبيعات وأبحاث السوق والتسويق الرقمي — مع اختبار تطبيقي للأدوات في كل وحدة.",
      fullDesc: "نُفذت هذه الدورة الأخيرة لمديري التجارة في الشركات القابضة العاملة في صناعات الفندقة والزراعة والثروة الحيوانية والاستثمار. ركزت الدورة على تصميم وتطبيق وكلاء الذكاء الاصطناعي وأنظمة الوكلاء المتعددين في مجالات التجارة والمبيعات وأبحاث السوق والتسويق الرقمي. كما تعرف المشاركون على مدار الدورة على الأدوات التطبيقية للذكاء الاصطناعي وقاموا باختبارها عملياً في كل وحدة من وحدات الدورة.",
      topics: [
        "وكلاء الذكاء الاصطناعي في مجالي التجارة والمبيعات",
        "الوكلاء وأنظمة الوكلاء المتعددين في أبحاث السوق ودراساته",
        "الوكلاء وأنظمة الوكلاء المتعددين في التسويق الرقمي",
        "التعرف على الأدوات التطبيقية للذكاء الاصطناعي واختبارها عملياً في كل وحدة",
      ],
      achievements: [
        "تمكين مديري التجارة في الشركات القابضة من تصميم ونشر وكلاء ذكاء اصطناعي متخصصين",
        "تصميم أنظمة وكلاء متعددين ذكية لسير العمل التجاري والمبيعات والتسويق",
        "الاختبار العملي للأدوات التطبيقية للذكاء الاصطناعي في كل وحدة من الدورة",
        "إعداد خارطة طريق للتحول الذكي لأقسام التجارة في الشركات القابضة بالذكاء الاصطناعي",
      ],
      keyPoints: [
        {
          title: "الوكلاء التجاريون وأنظمة الوكلاء المتعددين",
          desc: "تصميم وكلاء متخصصين وأنظمة وكلاء متعددة لأتمتة سير العمل التجاري والمبيعات في الشركات القابضة."
        },
        {
          title: "أبحاث السوق والتسويق الرقمي",
          desc: "تطبيق الوكلاء الأذكياء في أبحاث السوق ودراساته وحملات التسويق الرقمي."
        },
        {
          title: "الاختبار العملي للأدوات",
          desc: "استكشف المشاركون الأدوات التطبيقية للذكاء الاصطناعي واختبروها عملياً في كل وحدة من الدورة."
        }
      ]
    },
  },
  "held-ai-supply-chain-iziran": {
    en: {
      title: "Applied AI Course in Supply Chain Management",
      categoryName: "Supply Chain & Logistics",
      date: "November–December 2026 (8-Hour In-Person Course)",
      year: "2026",
      location: "DigiNoron Academy Training Hall (On-Premise)",
      city: "Tehran / In-Person",
      partner: "Iziran Co.",
      instructor: "Dr. Mehran Shirzad",
      audience: "Supply chain, procurement, warehousing & logistics managers and specialists",
      shortDesc: "Specialized 8-hour hands-on AI course in supply chain — from procurement, warehousing, demand and logistics management to intelligent pricing, agent-based model design, and overcoming AI implementation challenges.",
      fullDesc: "This specialized 8-hour hands-on course was delivered to empower supply chain managers and specialists. The program covered supply chain functions in procurement and warehouse management, and walked through the practical application of AI in demand management, logistics management, and pricing & price discovery. Participants also learned how to design agent-based models in the supply chain and evolve them into specialized multi-agent systems, and explored practical solutions for overcoming the challenges of implementing AI in the supply chain — enabling organizations to make faster decisions and optimize the entire supply chain with AI.",
      topics: [
        "Supply chain functions in procurement & warehouse management",
        "Using AI in demand management",
        "Logistics management with AI",
        "Pricing & price discovery with AI",
        "Designing agent-based models in the supply chain and evolving them into multi-agents",
        "Solutions for overcoming AI implementation challenges in the supply chain",
      ],
      achievements: [
        "Empowering supply chain managers and specialists to apply AI in procurement and warehousing",
        "Practical application of AI in demand management, logistics, and intelligent pricing",
        "Designing agent-based models and specialized supply chain multi-agent systems",
        "Preparing a roadmap for overcoming AI implementation challenges in the supply chain",
      ],
      keyPoints: [
        {
          title: "Smart Procurement & Warehousing",
          desc: "Applying AI to key supply chain functions including procurement, warehousing, and demand management."
        },
        {
          title: "Supply Chain Agents & Multi-Agents",
          desc: "Designing agent-based models for logistics and pricing and evolving them into specialized multi-agent systems."
        },
        {
          title: "Successful AI Implementation",
          desc: "Exploring practical solutions for overcoming the barriers and challenges of deploying AI in the organizational supply chain."
        }
      ]
    },
    fa: {},
    ar: {
      title: "دورة تدريبية عملية في الذكاء الاصطناعي لإدارة سلاسل الإمداد",
      categoryName: "سلاسل الإمداد والخدمات اللوجستية",
      date: "نوفمبر–ديسمبر ٢٠٢٦ (دورة حضورية ٨ ساعات)",
      year: "٢٠٢٦",
      location: "قاعة تدريب أكاديمية ديجي نورون (حضورياً وتطبيقياً)",
      city: "طهران / حضوري",
      partner: "شركة إيزيران",
      instructor: "د. مهران شيرزاد",
      audience: "مديرون وخبراء سلاسل الإمداد والمشتريات والمستودعات والخدمات اللوجستية",
      shortDesc: "دورة تخصصية عملية لمدة ٨ ساعات في الذكاء الاصطناعي لسلاسل الإمداد — من إدارة المشتريات والمستودعات والطلب والخدمات اللوجستية إلى التسعير الذكي وتصميم النماذج القائمة على الوكلاء وطرق تجاوز تحديات التنفيذ.",
      fullDesc: "نُفذت هذه الدورة التخصصية العملية لمدة ٨ ساعات بهدف تمكين مديري وخبراء سلاسل الإمداد. تناولت الدورة وظائف سلسلة الإمداد في مجالي إدارة المشتريات والمستودعات، وشرحت عملياً تطبيق الذكاء الاصطناعي في إدارة الطلب، وإدارة الخدمات اللوجستية، والتسعير واكتشاف الأسعار. كما تعلم المشاركون تصميم النماذج القائمة على الوكلاء في سلسلة الإمداد وتحويلها إلى أنظمة متعددة الوكلاء متخصصة، واستكشفت حلول عملية لتجاوز تحديات تنفيذ الذكاء الاصطناعي في سلاسل الإمداد — بما يمكّن المؤسسات من اتخاذ قرارات أسرع وتحسين سلسلة الإمداد بأكملها بالذكاء الاصطناعي.",
      topics: [
        "وظائف سلسلة الإمداد في إدارة المشتريات والمستودعات",
        "استخدام الذكاء الاصطناعي في إدارة الطلب",
        "إدارة الخدمات اللوجستية باستخدام الذكاء الاصطناعي",
        "التسعير واكتشاف الأسعار بالذكاء الاصطناعي",
        "تصميم النماذج القائمة على الوكلاء في سلسلة الإمداد وتحويلها إلى أنظمة متعددة الوكلاء",
        "حلول عملية لتجاوز تحديات تنفيذ الذكاء الاصطناعي في سلاسل الإمداد",
      ],
      achievements: [
        "تمكين مديري وخبراء سلاسل الإمداد من توظيف الذكاء الاصطناعي في المشتريات والمستودعات",
        "التطبيق العملي للذكاء الاصطناعي في إدارة الطلب والخدمات اللوجستية والتسعير الذكي",
        "تصميم نماذج قائمة على الوكلاء وأنظمة متعددة الوكلاء متخصصة لسلاسل الإمداد",
        "إعداد خارطة طريق لتجاوز تحديات تنفيذ الذكاء الاصطناعي في سلسلة الإمداد",
      ],
      keyPoints: [
        {
          title: "أتمتة المشتريات والمستودعات",
          desc: "توظيف الذكاء الاصطناعي في الوظائف الأساسية لسلسلة الإمداد بما يشمل إدارة المشتريات والمستودعات والطلب."
        },
        {
          title: "وكلاء وأنظمة متعددة الوكلاء لسلسلة الإمداد",
          desc: "تصميم نماذج قائمة على الوكلاء للخدمات اللوجستية والتسعير وتحويلها إلى أنظمة متعددة الوكلاء متخصصة."
        },
        {
          title: "تنفيذ ناجح للذكاء الاصطناعي",
          desc: "استعراض حلول عملية لتجاوز العقبات وتحديات استقرار الذكاء الاصطناعي في سلسلة الإمداد المؤسسية."
        }
      ]
    },
  },
};

export function getLocalizedHeldCourse(course: HeldCourse, locale: Locale): HeldCourse {
  if (locale === "fa") {
    return course;
  }

  const translation = HELD_COURSES_TRANSLATIONS[course.id]?.[locale];

  let instructorName = course.instructor;
  if (translation?.instructor) {
    instructorName = translation.instructor;
  } else if (course.instructor === "دکتر مهران شیرزاد") {
    instructorName = locale === "ar" ? "د. مهران شيرزاد" : "Dr. Mehran Shirzad";
  } else if (course.instructor === "دکتر شهریار کریمی") {
    instructorName = locale === "ar" ? "د. شهريار كريمي" : "Dr. Shahriar Karimi";
  } else if (course.instructor === "دکتر علی امیری") {
    instructorName = locale === "ar" ? "د. علي أميري" : "Dr. Ali Amiri";
  } else if (course.instructor === "گروه تخصصی دیجی نورون") {
    instructorName = locale === "ar" ? "فريق ديجي نورون المتخصص" : "DigiNoron Specialist Team";
  }

  if (!translation) {
    return {
      ...course,
      instructor: instructorName,
    };
  }

  return {
    ...course,
    title: translation.title || course.title,
    categoryName: translation.categoryName || course.categoryName,
    date: translation.date || course.date,
    year: translation.year || course.year,
    location: translation.location || course.location,
    city: translation.city || course.city,
    partner: translation.partner !== undefined ? translation.partner : course.partner,
    instructor: instructorName,
    audience: translation.audience || course.audience,
    shortDesc: translation.shortDesc || course.shortDesc,
    fullDesc: translation.fullDesc || course.fullDesc,
    topics: translation.topics || course.topics,
    achievements: translation.achievements || course.achievements,
    keyPoints: translation.keyPoints || course.keyPoints,
  };
}
