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
    titleHighlight: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
}

export const BEAUTY_TRANSLATIONS: Record<Locale, BeautyTranslations> = {
  en: {
    metaTitle: "Beauty & Aesthetics AI | DigiNoron",
    metaDesc: "Transform beauty salons, med-spas, and aesthetic clinics with AI-powered personalization, intelligent booking, treatment planning agents, and staff training. Elevate client experience while maximizing revenue per chair.",
    hero: {
      badge: "Beauty Industry AI Transformation",
      titleStart: "Intelligent Beauty,",
      titleHighlight: " Redefined by AI",
      titleEnd: "",
      description: "From hyper-personalized treatment journeys to AI-driven inventory intelligence, DigiNoron equips salons, med-spas, and aesthetic clinics with autonomous agents that anticipate client needs, optimize every chair's revenue, and turn one-time visitors into lifetime advocates — all while your team focuses on the art of beauty.",
      ctaConsultation: "Free Consultation",
      ctaDirectLine: "Direct Line:",
      phone: "+61 451 410 352",
      stats: [
        { value: "3.2x", label: "Revenue per Chair", desc: "AI-optimized scheduling & upsell" },
        { value: "85%", label: "Retention Boost", desc: "Predictive rebooking & loyalty" },
        { value: "40%", label: "Inventory Waste Cut", desc: "Smart demand forecasting" },
        { value: "24/7", label: "Booking & Concierge", desc: "AI agents never sleep" },
      ],
    },
    pillarsSection: {
      badge: "Three Growth Engines",
      title: "Beauty Intelligence",
      titleHighlight: " Powered by AI",
      subtitle: "Each pillar blends autonomous agents, multi-agent collaboration, process optimization, specialized training, and real-time dashboards — crafted for salons, med-spas, and aesthetic clinics.",
      tabLabels: {
        all: "All",
        automation: "Automation",
        agents: "AI Agents",
        training: "Training",
      },
      axesLabels: {
        agents: "AI Agents",
        multiAgents: "Multi-Agent Teams",
        processOptimization: "Process Optimization",
        training: "AI Training",
        dashboards: "Growth Dashboards",
        deliverables: "Key Deliverables",
        impact: "Business Impact",
      },
    },
    pillars: [
      {
        id: "salon-operations",
        number: "01",
        title: "Salon & Spa Operations Intelligence",
        englishTitle: "Salon Ops AI",
        tagline: "Smart scheduling, dynamic pricing, inventory brain, and client journey orchestration",
        badge: "Revenue Core",
        summary: "Turn every chair into a profit center. AI agents orchestrate bookings, predict no-shows, dynamically price slots, manage product inventory with precision, and craft personalized client journeys from first inquiry to loyal advocate.",
        accentColor: "rose",
        agents: {
          title: "Specialized Salon Operations Agents",
          desc: "Agents that run the daily rhythm of your beauty business",
          items: [
            "Smart Scheduler Agent — fills gaps, predicts no-shows, optimizes chair utilization",
            "Dynamic Pricing Agent — demand-based slot pricing, peak/off-peak optimization",
            "Inventory Brain Agent — product usage forecasting, auto-reorder, waste elimination",
            "Client Journey Agent — personalized reminders, birthday/anniversary touches, loyalty triggers",
            "Resource Allocation Agent — staff-to-chair matching, break optimization, overtime control",
            "Revenue Per Chair Agent — real-time upsell prompts, package recommendations, membership conversion",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Salon Orchestration",
          desc: "Collaborative teams that run the salon like a symphony",
          items: [
            "Daily Operations Orchestra — schedule → inventory → staff → client flow → revenue reconciliation",
            "Client Lifetime Value Team — acquisition → first visit → retention → referral → advocacy",
            "Product Intelligence Swarm — usage tracking → trend detection → reorder → retail upsell",
            "Seasonal Campaign Fleet — holiday packages → flash sales → gift cards → membership drives",
          ],
        },
        processOptimization: {
          title: "Salon Process Optimization",
          desc: "Measurable lifts across every operational metric",
          items: [
            "Chair utilization: 65% → 92% (smart scheduling + dynamic pricing)",
            "No-show rate: 18% → 3% (predictive reminders + deposit optimization)",
            "Retail revenue: 2.5x increase (AI-timed product recommendations)",
            "Inventory waste: 40% reduction (demand forecasting + auto-reorder)",
            "Staff efficiency: 30% more billable hours (optimal resource allocation)",
          ],
        },
        training: {
          title: "AI Training for Beauty Professionals",
          desc: "Programs that turn stylists, therapists, and managers into AI-empowered artists",
          items: [
            "AI-Enhanced Client Consultation — digital skin/hair analysis, treatment visualization",
            "Smart Retail Mastery — AI-powered product matching, conversation scripts, upsell confidence",
            "Salon Manager AI Toolkit — dashboard reading, predictive scheduling, revenue optimization",
            "Social Content Co-Pilot — AI-generated before/after, Reels scripts, trend spotting",
            "Owner/Founder AI Strategy — multi-location scaling, franchise readiness, exit valuation",
          ],
        },
        dashboards: {
          title: "Salon Growth Command Center",
          desc: "Real-time pulse on every chair, client, and product",
          items: [
            "Chair Revenue Heatmap — hourly, daily, weekly utilization & revenue per chair",
            "Client Health Score — visit frequency, spend trend, churn risk, lifetime value",
            "Inventory Intelligence — turnover rate, dead stock alerts, reorder precision",
            "Team Performance — individual revenue, retail attach rate, client retention",
          ],
        },
        keyDeliverables: [
          "Production-ready salon AI agents (5-8 per engagement)",
          "Multi-agent daily operations orchestration layer",
          "Inventory intelligence system with demand forecasting",
          "Client journey automation with predictive rebooking",
          "Staff training completion certificates & AI playbooks",
          "Owner dashboard with real-time chair revenue & client health",
        ],
        businessImpact: "Typical outcomes: 3-4x revenue per chair, 80%+ retention rate, 40% inventory waste elimination, 24/7 autonomous booking, 2.5x retail attach rate, full visibility into every growth lever.",
      },
      {
        id: "medspa-aesthetics",
        number: "02",
        title: "Med-Spa & Aesthetic Clinic Intelligence",
        englishTitle: "MedSpa AI",
        tagline: "Treatment planning, safety protocols, regulatory compliance, and clinical outcomes tracking",
        badge: "Clinical Excellence",
        summary: "Elevate medical aesthetics with AI that ensures treatment safety, personalizes protocol design, manages regulatory compliance, and tracks clinical outcomes — so practitioners focus on artistry while AI handles the science of safety and consistency.",
        accentColor: "emerald",
        agents: {
          title: "Specialized Med-Spa Clinical Agents",
          desc: "Agents trained on aesthetic medicine protocols, safety, and compliance",
          items: [
            "Treatment Planner Agent — personalized protocol design, contraindication screening, consent automation",
            "Safety & Compliance Agent — FDA/CE device tracking, adverse event monitoring, regulatory filings",
            "Clinical Outcomes Agent — before/after standardization, progress tracking, efficacy analytics",
            "Injectables Intelligence Agent — dosing optimization, anatomy mapping, vascular safety zones",
            "Laser/Device Agent — parameter optimization, treatment scheduling, maintenance logs",
            "Patient Coordinator Agent — pre/post care instructions, recovery tracking, satisfaction surveys",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Clinical Orchestration",
          desc: "Collaborative teams for end-to-end aesthetic patient journeys",
          items: [
            "Consultation-to-Treatment Orchestra — assessment → planning → consent → treatment → follow-up",
            "Safety Surveillance Fleet — real-time adverse event detection, device calibration, compliance audits",
            "Outcomes Research Team — pooled anonymized data, protocol refinement, peer benchmarking",
            "Regulatory Readiness Unit — inspection prep, documentation automation, audit trails",
          ],
        },
        processOptimization: {
          title: "Med-Spa Process Optimization",
          desc: "Clinical excellence meets operational efficiency",
          items: [
            "Consultation-to-treatment time: 45 min → 15 min (AI pre-assessment + auto-consent)",
            "Compliance documentation: 90% automated (device logs, consent forms, adverse event reports)",
            "Treatment consistency: 99% protocol adherence (AI-guided parameter selection)",
            "Patient satisfaction: 4.8/5+ (personalized journeys + proactive follow-up)",
            "Revenue per provider: 35% increase (optimized scheduling + package conversion)",
          ],
        },
        training: {
          title: "AI Training for Aesthetic Practitioners",
          desc: "Clinical-grade programs for doctors, nurses, and aestheticians",
          items: [
            "AI-Assisted Treatment Planning — safety-first protocol design, contraindication mastery",
            "Injectables Mastery with AI — anatomy visualization, dosing calculators, complication prevention",
            "Laser & Energy Devices — parameter optimization, skin typing AI, safety protocols",
            "Regulatory & Compliance — FDA/Health Canada/EMA alignment, documentation automation",
            "Clinical Outcomes Research — data collection, analysis, publication-ready case studies",
          ],
        },
        dashboards: {
          title: "Clinical Excellence Dashboards",
          desc: "Real-time visibility into safety, outcomes, and compliance",
          items: [
            "Patient Safety Monitor — adverse events, near-misses, device calibrations, consent completion",
            "Treatment Outcomes Tracker — efficacy scores, patient satisfaction, retention by modality",
            "Compliance Command Center — regulatory filings, inspection readiness, audit trail integrity",
            "Provider Performance — clinical volume, outcomes, safety incidents, revenue per hour",
          ],
        },
        keyDeliverables: [
          "Production med-spa AI agents (4-7 per engagement)",
          "Multi-agent clinical orchestration with safety gates",
          "Automated compliance & adverse event reporting system",
          "Treatment protocol library with AI-guided personalization",
          "Clinical training certifications for all providers",
          "Medical director dashboard with safety & outcomes KPIs",
        ],
        businessImpact: "Typical outcomes: 99% protocol adherence, zero compliance gaps, 35% provider revenue lift, 4.8+ patient satisfaction, 50% faster consultation-to-treatment, publication-ready outcomes data.",
      },
      {
        id: "beauty-retail-ecommerce",
        number: "03",
        title: "Beauty Retail & E-Commerce Intelligence",
        englishTitle: "Beauty Retail AI",
        tagline: "Product recommendation engines, subscription optimization, influencer ROI, and omnichannel unification",
        badge: "Retail Growth",
        summary: "Transform product sales from afterthought to revenue engine. AI agents power hyper-personalized recommendations, optimize subscription lifecycles, measure true influencer impact, and unify in-salon, online, and marketplace channels into a single intelligent commerce brain.",
        accentColor: "amber",
        agents: {
          title: "Specialized Beauty Commerce Agents",
          desc: "Agents that turn every client interaction into a retail opportunity",
          items: [
            "Personalization Engine — skin/hair profile matching, ingredient intelligence, routine builder",
            "Subscription Optimizer — churn prediction, box personalization, pause/resume intelligence",
            "Influencer Intelligence Agent — true ROI tracking, affiliate attribution, campaign optimization",
            "Omnichannel Inventory Agent — unified stock across salon, web, Amazon, social commerce",
            "Bundle Architect — dynamic kit creation, seasonal collections, gift set optimization",
            "Review & UGC Agent — sentiment analysis, review generation, social proof amplification",
          ],
        },
        multiAgents: {
          title: "Multi-Agent Commerce Networks",
          desc: "Collaborative systems for end-to-end beauty retail dominance",
          items: [
            "Retail Revenue Orchestra — recommendation → purchase → subscription → retention → advocacy",
            "Product Launch Swarm — trend detection → formulation input → pre-sell → launch → iterate",
            "Channel Harmony Team — salon POS ↔ e-commerce ↔ marketplace ↔ social shop sync",
            "Loyalty & Lifetime Value Fleet — points, tiers, referrals, VIP experiences, win-back campaigns",
          ],
        },
        processOptimization: {
          title: "Beauty Commerce Optimization",
          desc: "From shelf to cart to subscription — intelligent every step",
          items: [
            "Retail attach rate: 15% → 45% (AI-powered personalized recommendations at point of service)",
            "Subscription retention: 6-month → 18+ months (churn prediction + proactive personalization)",
            "Influencer ROI: 3x improvement (true attribution + performance-based contracts)",
            "Omnichannel sync: 99.9% inventory accuracy (unified brain across all channels)",
            "Average order value: 40% increase (smart bundling + routine completion)",
          ],
        },
        training: {
          title: "AI Training for Beauty Retail Teams",
          desc: "Commercial excellence for front-desk, e-commerce managers, and brand partners",
          items: [
            "AI-Powered Retail Consultation — diagnosis-to-purchase flow, ingredient education, routine building",
            "E-Commerce AI Mastery — personalization engines, subscription economics, marketplace optimization",
            "Influencer & Affiliate Intelligence — vetting, tracking, contract structures, performance dashboards",
            "Omnichannel Operations — inventory unification, order routing, customer data platform (CDP)",
            "Brand Partner AI Strategy — co-branded personalization, exclusive drops, data sharing agreements",
          ],
        },
        dashboards: {
          title: "Beauty Commerce Command Center",
          desc: "Unified view of every product, channel, and customer",
          items: [
            "Revenue Attribution — by channel, by service, by product, by influencer, by client segment",
            "Subscription Health — MRR, churn, LTV, pause/resume trends, cohort analysis",
            "Inventory Intelligence — sell-through, weeks of supply, dead stock, reorder optimization",
            "Influencer Performance — true CAC, ROAS, content engagement, audience overlap",
          ],
        },
        keyDeliverables: [
          "Production beauty commerce AI agents (5-7 per engagement)",
          "Multi-agent retail orchestration across all channels",
          "Personalization engine with skin/hair profiling",
          "Subscription management system with churn prevention",
          "Influencer intelligence platform with true attribution",
          "Founder/GM dashboard with unified commerce P&L",
        ],
        businessImpact: "Typical outcomes: 3-4x retail revenue, 18+ month subscription lifecycles, 3x influencer ROI, unified omnichannel operations, 40% AOV increase, data asset for brand partnerships or exit valuation.",
      },
    ],
    multiAgentOrchestration: {
      badge: "Multi-Agent Orchestration",
      title: "Beauty Industry",
      titleHighlight: " AI Symphony",
      description: "DigiNoron's beauty multi-agent orchestration coordinates specialized agents across operations, clinical, and commerce — enabling salons, med-spas, and beauty brands to run as intelligent, self-optimizing ecosystems where every client touchpoint drives lifetime value.",
      steps: [
        { step: "01", agentName: "Client Intelligence Agent", role: "Profile & Intent", action: "Builds unified client profile — preferences, history, skin/hair analysis, purchase patterns, social signals" },
        { step: "02", agentName: "Service & Retail Matcher", role: "Personalization", action: "Matches client to optimal treatment + product combination, prices dynamically, generates personalized offer" },
        { step: "03", agentName: "Scheduling & Resource Agent", role: "Orchestration", action: "Books optimal slot, assigns best provider, prepares room/inventory, sends personalized pre-visit instructions" },
        { step: "04", agentName: "Experience Execution Agent", role: "In-Moment", action: "Guides provider with real-time prompts, captures before/after, triggers retail recommendations, logs clinical notes" },
        { step: "05", agentName: "Post-Visit Intelligence Agent", role: "Retention & Growth", action: "Sends personalized aftercare, schedules rebooking, triggers subscription/refill, requests review, updates profile" },
        { step: "06", agentName: "Strategic Optimization Agent", role: "Continuous Evolution", action: "Analyzes cohort trends, identifies new revenue opportunities, optimizes pricing, suggests new services/products" },
      ],
    },
    comparison: {
      badge: "Traditional vs. AI-Native Beauty",
      title: "Salon & Med-Spa Operations",
      titleHighlight: " Comparison",
      subtitle: "How DigiNoron's beauty AI transforms the client journey and business economics compared to conventional management",
      headers: {
        feature: "Capability",
        traditional: "Traditional Approach",
        diginoron: "DigiNoron Beauty AI",
      },
      rows: [
        { metric: "Chair Utilization", traditional: "65-70% (static schedule, walk-in gaps)", diginoron: "90%+ (dynamic pricing, predictive fill, smart waitlist)" },
        { metric: "No-Show Rate", traditional: "15-20% (manual reminders)", diginoron: "2-4% (AI predictive reminders, deposit optimization, auto-rebook)" },
        { metric: "Retail Attach Rate", traditional: "10-15% (ad-hoc recommendations)", diginoron: "40-50% (AI personalization at every touchpoint)" },
        { metric: "Client Retention (6mo)", traditional: "30-40% (loyalty cards)", diginoron: "80%+ (predictive rebooking, personalized journeys, churn prevention)" },
        { metric: "Inventory Waste", traditional: "25-35% (guess-based ordering)", diginoron: "<5% (demand forecasting, auto-reorder, expiry tracking)" },
        { metric: "Treatment Consistency", traditional: "Provider-dependent, variable", diginoron: "99% protocol adherence (AI-guided parameters, safety checks)" },
        { metric: "Compliance Documentation", traditional: "Manual, error-prone, audit stress", diginoron: "90% automated (device logs, consent, adverse events, regulatory filings)" },
        { metric: "Subscription Revenue", traditional: "Single-tier, high churn", diginoron: "Dynamic tiers, 18+ month LTV (churn prediction, personalization)" },
        { metric: "Influencer ROI", traditional: "Vanity metrics, guesswork", diginoron: "True attribution, performance-based contracts, 3x ROAS" },
        { metric: "Owner Visibility", traditional: "Monthly reports, rear-view mirror", diginoron: "Real-time chair revenue, client health, predictive forecasts" },
      ],
    },
    techSecurity: {
      badge: "Technology & Trust",
      title: "Beauty-First",
      titleHighlight: " AI Architecture",
      description: "Built for the intimate, visual, and personal nature of beauty — client data sovereignty, visual asset protection, HIPAA/GDPR for med-spas, and seamless integration with salon POS, booking, and e-commerce platforms.",
      features: [
        { title: "Client Data Sovereignty & Privacy", desc: "On-premise or private cloud deployment. Zero data egress. PII encryption, before/after photo vault with access controls, GDPR/CCPA/PIPEDA compliance. Client owns their beauty journey data." },
        { title: "Visual Asset Intelligence & Protection", desc: "AI-powered before/after standardization, watermarking, rights management. Secure cloud vault for clinical photography. HIPAA-compliant for med-spa clinical images." },
        { title: "Salon & Med-Spa Platform Integration", desc: "Pre-built connectors for Square, Vagaro, Mindbody, Fresha, Booker, Boulevard, Zenoti, Phorest, Shopify, WooCommerce, Amazon, Instagram Shopping, TikTok Shop." },
        { title: "HIPAA & Medical-Grade Compliance", desc: "For med-spas: BAAs, encrypted PHI, audit trails, access controls, breach notification workflows, device calibration logs, FDA/Health Canada adverse event reporting." },
        { title: "Explainable Beauty AI (XAI)", desc: "Every recommendation — treatment, product, pricing — has transparent reasoning. Ingredient rationale, contraindication logic, personalized 'why this for you' explanations for client trust." },
        { title: "Multi-Location & Franchise Ready", desc: "Centralized brand brain with location autonomy. Shared client profiles, standardized protocols, comparative benchmarking, franchise disclosure document (FDD) data automation." },
        { title: "Continuous Learning from Every Interaction", desc: "Federated learning across locations (opt-in). Model improves from aggregated anonymized outcomes. New trends, techniques, products auto-detected and incorporated." },
        { title: "Brand Voice & Aesthetic Preservation", desc: "AI adapts to your brand's visual language, tone of voice, service philosophy. Not generic — your AI sounds like you, recommends like you, sells like you." },
      ],
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "Beauty Industry",
      titleHighlight: " AI FAQ",
      items: [
        { q: "Can this work for a single-location boutique salon?", a: "Absolutely. Our agents scale down beautifully. A solo practitioner gets the same intelligent scheduling, retail personalization, and client journey automation as a 50-location chain — just configured for your volume and budget." },
        { q: "How does the AI handle before/after photos and client privacy?", a: "Clinical-grade image vault: encrypted at rest, access-controlled, HIPAA-ready for med-spas. AI analyzes photos for treatment planning and progress tracking only. Clients control consent granularly. No training on identifiable images without explicit opt-in." },
        { q: "Will AI replace my stylists/therapists?", a: "Never. AI handles the science — scheduling, inventory, compliance, personalization logic — so your artists focus on the art. The best salons use AI to amplify human creativity, not substitute it. Your team becomes AI-empowered, not AI-replaced." },
        { q: "What POS/booking systems do you integrate with?", a: "Square, Vagaro, Mindbody, Fresha, Booker, Boulevard, Zenoti, Phorest, Salon Iris, Rosy, and custom APIs. If you use it, we connect to it. Two-way sync for appointments, client profiles, inventory, and transactions." },
        { q: "How long until we see ROI?", a: "Most salons see measurable lift in chair utilization and retail attach within 4-6 weeks. Med-spas see compliance time savings immediately. Full transformation (retention, LTV, subscription revenue) typically 3-6 months. We track leading indicators weekly." },
        { q: "Can the AI recommend specific products for each client?", a: "Yes. The personalization engine builds skin/hair profiles from consultation data, purchase history, and optional analysis photos. It matches ingredients to concerns, avoids contraindications, and creates complete routines — not just single product pushes." },
        { q: "How do you handle multi-location or franchise operations?", a: "Centralized brand intelligence with location-level autonomy. Shared client profiles (with consent), standardized protocol library, comparative benchmarking across locations, automated franchise reporting. Each location gets its own dashboard; HQ gets the unified view." },
        { q: "Is there a long-term contract or lock-in?", a: "Month-to-month after initial setup. We believe in earning your business every month. Data export is always available. Model weights trained on your data can be exported. No vendor lock-in — we're partners, not landlords." },
      ],
    },
    cta: {
      title: "Ready to Make Every Chair Your Most Profitable Asset?",
      description: "Join forward-thinking salons, med-spas, and beauty brands using DigiNoron's beauty AI to maximize revenue, retain clients for life, and operate with clinical precision. Your first consultation is on us.",
      button: "Book Free Consultation",
    },
  },
  fa: {
    metaTitle: "هوش مصنوعی صنعت زیبایی و آرایشگاه | دیجی نورون",
    metaDesc: "تبدیل سالن‌های زیبانی، مد اسپا و کلینیک‌های زیبایی با شخصی‌سازی مبتنی بر هوش مصنوعی، رزرو هوشمند، ایجنت‌های برنامه‌ریزی درمانی و آموزش کادر. تجربه مشتری را ارتقا دهید و درآمد هر صندلی را بیشینه کنید.",
    hero: {
      badge: "تحول هوشمند صنعت زیبایی",
      titleStart: "زیبایی هوشمند،",
      titleHighlight: " با هوش مصنوعی 재탄생",
      titleEnd: "",
      description: "از مسیرهای درمانی فوق‌شخصی‌سازی شده تا هوش انباردهی مبتنی بر هوش مصنوعی، دیجی نورون سالن‌ها، مد اسپاها و کلینیک‌های زیبایی را با ایجنت‌های خودمختار مجهز می‌کند که نیازهای مشتری را پیش‌بینی می‌کنند، درآمد هر صندلی را بهینه می‌سازند و بازدیدکنندگان یک‌باره را به طرفداران مداوم تبدیل می‌کنند — در حالی که تیم شما بر روی هنر زیبایی تمرکز دارد.",
      ctaConsultation: "مشاوره رایگان",
      ctaDirectLine: "خط مستقیم:",
      phone: "۰۲۱۸۸۲۵۲۴۹۷",
      stats: [
        { value: "۳.۲x", label: "افزایش درآمد هر صندلی", desc: "زمان‌بندی و آپسل هوشمند" },
        { value: "۸۵٪", label: "افزایش حفظ مشتری", desc: "رزرو مجدد پیش‌بینی‌گرانه و وفاداری" },
        { value: "۴۰٪", label: "کاهش هدررفت انبار", desc: "پیش‌بینی تقاضای هوشمند" },
        { value: "۲۴/۷", label: "رزرو و کنسییرژ", desc: "ایجنت‌های هوش مصنوعی هرگز نمی‌خوابند" },
      ],
    },
    pillarsSection: {
      badge: "سه موتور رشد",
      title: "هوش زیبایی",
      titleHighlight: " با قدرت هوش مصنوعی",
      subtitle: "هر رکن ایجنت‌های خودمختار، همکاری مولتی‌ایجنت، بهینه‌سازی فرآیند، آموزش تخصصی و داشبوردهای بلادرنگ را 한데 می‌کند — مخصوص سالن‌ها، مد اسپاها و کلینیک‌های زیبایی.",
      tabLabels: {
        all: "همه",
        automation: "اتوماسیون",
        agents: "ایجنت‌ها",
        training: "آموزش",
      },
      axesLabels: {
        agents: "ایجنت‌های هوش مصنوعی",
        multiAgents: "تیم‌های مولتی‌ایجنت",
        processOptimization: "بهینه‌سازی فرآیند",
        training: "آموزش هوش مصنوعی",
        dashboards: "داشبوردهای رشد",
        deliverables: "تحویل‌های کلیدی",
        impact: "تأثیر بر کسب‌وکار",
      },
    },
    pillars: [
      {
        id: "salon-operations",
        number: "۰۱",
        title: "هوش عملیات سالن و اسپا",
        englishTitle: "Salon Ops AI",
        tagline: "زمان‌بندی هوشمند، قیمت‌گذاری پویا، مغز انباردهی، و ارکستراسیون سفر مشتری",
        badge: "هسته درآمدی",
        summary: "هر صندلی را به یک مرکز سود تبدیل کنید. ایجنت‌های هوش مصنوعی رزروها را ارکستراسیون می‌کنند، عدم حضور را پیش‌بینی می‌کنند، قیمت اسلات‌ها را به صورت پویا تعیین می‌کنند، موجودی محصول را با دقت مدیریت می‌کنند و سفرهای شخصی‌سازی شده مشتری را از اولین استعلام تا طرفدار وفادار می‌سازند.",
        accentColor: "rose",
        agents: {
          title: "ایجنت‌های تخصصی عملیات سالن",
          desc: "ایجنت‌هایی که ریتم روزانه کسب‌وکار زیبایی شما را هدایت می‌کنند",
          items: [
            "ایجنت زمان‌بندی هوشمند — پر کردن شکاف‌ها، پیش‌بینی عدم حضور، بهینه‌سازی بهره‌وری صندلی",
            "ایجنت قیمت‌گذاری پویا — قیمت اسلات مبتنی بر تقاضا، بهینه‌سازی اوج/کم‌تقاضا",
            "ایجنت مغز انباردهی — پیش‌بینی مصرف محصول، سفارش خودکار، حذف هدررفت",
            "ایجنت سفر مشتری — یادآوری‌های شخصی، تولد/سالگرد، محرک‌های وفاداری",
            "ایجنت تخصیص منابع — تطبیق کادر با صندلی، بهینه‌سازی استراحت‌ها، کنترل اضافه‌کاری",
            "ایجنت درآمد در هر صندلی — پیامدهای آپسل بلادرنگ، پیشنهاد بسته‌ها، تبدیل به عضویت",
          ],
        },
        multiAgents: {
          title: "ارکستراسیون مولتی‌ایجنت سالن",
          desc: "تیم‌های همکاری‌کننده که سالن را مثل یک سمفونی اجرا می‌کنند",
          items: [
            "ارکسترای عملیات روزانه — زمان‌بندی → انباردهی → کادر → جریان مشتری → تسویه درآمد",
            "تیم ارزش عمر مشتری — جذب → اولین بازدید → حفظ → ارجاع → حمایتی",
            "روزمند هوش محصول — ردیابی مصرف → تشخیص روند → سفارش مجدد → آپسل خرده‌فروشی",
            "نبرد کمپین‌های فصلی — بسته‌های تعطیلات → فروش‌های سریع → کارت هدیه → محرک‌های عضویت",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی فرآیندهای سالن",
          desc: "بهبودهای قابل اندازه‌گیری در هر معیار عملیاتی",
          items: [
            "بهره‌وری صندلی: ۶۵٪ → ۹۲٪ (زمان‌بندی هوشمند + قیمت‌گذاری پویا)",
            "نرخ عدم حضور: ۱۸٪ → ۳٪ (یادآوری پیش‌بینی‌گرانه + بهینه‌سازی عربون)",
            "درآمد خرده‌فروشی: افزایش ۲.۵ برابری (پیشنهادهای محصول با زمان‌بندی هوش مصنوعی)",
            "هدررفت انبار: کاهش ۴۰٪ (پیش‌بینی تقاضا + سفارش خودکار)",
            "بهره‌وری کادر: ۳۰٪ ساعت قابل‌صورتحساب بیشتر (تخصیص بهینه منابع)",
          ],
        },
        training: {
          title: "آموزش هوش مصنوعی برای متخصصان زیبایی",
          desc: "برنامه‌هایی که آرایشگران، تراپیست‌ها و مدیران را به هنرمندانی مجهز به هوش مصنوعی تبدیل می‌کنند",
          items: [
            "مشاوره مشتری تقویت‌شده با هوش مصنوعی — تحلیل دیجیتال پوست/مو، دیدارسازی درمانی",
            "است-art خرده‌فروشی هوشمند — تطبیق محصول با کمک AI، اسکریپت‌های مکالمه، اعتماد آپسل",
            "دستگاه ابزار مدیر سالن با هوش مصنوعی — خواندن داشبورد، زمان‌بندی پیش‌بینی‌گرانه، بهینه‌سازی درآمد",
            "هم‌ساز محتوای اجتماعی — قبل/بعد تولید شده توسط AI، اسکریپت ریلز، رصد ترند",
            "استراتژی AI برای مالک/بنیان‌گذار — مقیاس‌دهی چندشاخه، آمادگی فرنشایزی، ارزودی خروج",
          ],
        },
        dashboards: {
          title: "مرکز فرماندهی رشد سالن",
          desc: "انگشت بر نبض هر صندلی، مشتری و محصول در لحظه",
          items: [
            "نقشه حرارتی درآمد صندلی — بهره‌وری و درآمد در هر صندلی به تفکیک ساعتی، روزانه، هفتگی",
            "امتیاز سلامت مشتری — فراوانی بازدید، روند هزینه، ریسک'abandonment'، ارزش عمر",
            "هوش انباردهی — نرخ گردش، هشدار انبار مرده، دقت سفارش مجدد",
            "عملکرد تیم — درآمد فردی، نرخ پیوست خرده‌فروشی، حفظ مشتری",
          ],
        },
        keyDeliverables: [
          "ایجنت‌های هوش مصنوعی سالن آماده تولید (۵-۸ در هر مشارکت)",
          "لایه ارکستراسیون مولتی‌ایجنت عملیات روزانه",
          "سیستم هوش انباردهی با پیش‌بینی تقاضا",
          "اتوماسیون سفر مشتری با رزرو مجدد پیش‌بینی‌گرانه",
          "گواهی اتمام آموزش کادر و کتابچه‌های AI",
          "داشبورد مالک با درآمد صندلی و سلامت مشتری بلادرنگ",
        ],
        businessImpact: "نتایج معمول: ۳-۴ برابری درآمد در هر صندلی، نرخ حفظ ۸۰٪+، حذف ۴۰٪ هدررفت انبار، رزرو خودمختار ۲۴/۷، ۲.۵ برابری نرخ پیوست خرده‌فروشی، دید کامل در هر槓桿 رشد.",
      },
      {
        id: "medspa-aesthetics",
        number: "۰۲",
        title: "هوش مد اسپا و کلینیک زیبایی",
        englishTitle: "MedSpa AI",
        tagline: "برنامه‌ریزی درمانی، پروتکل‌های ایمنی، انطباق مقرراتی، و ردیابی نتایج بالینی",
        badge: "برتری بالینی",
        summary: "ارتقای زیبایی پزشکی با هوش مصنوعی که ایمنی درمان را تضمین می‌کند، طراحی پروتکل را شخصی‌سازی می‌کند، انطباق مقرراتی را مدیریت می‌کند و نتایج بالینی را ردیابی می‌کند — تا متخصصان بر هنر تمرکز کنند و هوش مصنوعی علم ایمنی و ثبات را بر عهده بگیرد.",
        accentColor: "emerald",
        agents: {
          title: "ایجنت‌های تخصصی بالینی مد اسپا",
          desc: "ایجنت‌های آموزش‌دیده بر روی پروتکل‌های زیبایی پزشکی، ایمنی و انطباق",
          items: [
            "ایجنت برنامه‌ریزی درمانی — طراحی پروتکل شخصی، اسکرینينغ تضاد، اتوماسیون رضایت‌نامه",
            "ایجنت ایمنی و انطباق — ردیابی دستگاه FDA/CE، پایش رویدادهای Nebenwirkung، ثبت‌های مقرراتی",
            "ایجنت نتایج بالینی — استانداردسازی قبل/بعد، ردیابی پیشرفت، آنالیتیک اثربخشی",
            "ایجنت هوش تزریق‌ها — بهینه‌سازی دوز، نقشه‌سازی آناتومی، نواحی ایمنی واسکولار",
            "ایجنت لیزر/دستگاه — بهینه‌سازی پارامترها، برنامه‌ریزی درمانی، لاگ‌های نگهداری",
            "ایجنت هماهنگ‌کننده بیمار — دستورالعمل‌های پیش/پس از درمان، ردیابی بهبود، نظرسنجی رضایت",
          ],
        },
        multiAgents: {
          title: "ارکستراسیون مولتی‌ایجنت بالینی",
          desc: "تیم‌های همکاری‌کننده برای سفر بیمار زیبایی پزشکی انتها به انتها",
          items: [
            "ارکسترای مشاوره تا درمان — ارزیابی → برنامه‌ریزی → رضایت‌نامه → درمان → پیگیری",
            "نبرد پایش ایمنی — تشخیص بلادرنگ رویدادهای Nebenwirkung، کالیبراسیون دستگاه، حسابرسی انطباق",
            "تیم تحقیق نتایج — داده‌های ناشناس pooled، اصلاح پروتکل، бенچمارک همتایان",
            "واحد آمادگی مقرراتی — آمادگی بازرسی، اتوماسیون مستندسازی، ردپارسی حسابرسی",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی فرآیندهای مد اسپا",
          desc: "برتری بالینی در خدمت کارایی عملیاتی",
          items: [
            "زمان مشاوره تا درمان: ۴۵ دقیقه → ۱۵ دقیقه (پیش‌ارزیابی AI + رضایت‌نامه خودکار)",
            "مستندسازی انطباق: ۹۰٪ خودکار (لاگ‌های دستگاه، فرم‌های رضایت، گزارش‌های Nebenwirkung)",
            "ثبات درمانی: ۹۹٪ انطباق پروتکل (انتخاب پارامتر راهنمایی‌شده توسط AI)",
            "رضایت بیمار: ۴.۸/۵+ (سفرهای شخصی‌سازی شده + پیگیری پیش‌پیش)",
            "درآمد در هر متخصص: ۳۵٪ افزایش (زمان‌بندی بهینه + تبدیل بسته)",
          ],
        },
        training: {
          title: "آموزش هوش مصنوعی برای متخصصان زیبایی پزشکی",
          desc: "برنامه‌های سطح بالینی برای پزشکان، پرستاران و تراپیست‌های زیبایی",
          items: [
            "برنامه‌ریزی درمانی با کمک هوش مصنوعی — طراحی پروتکل ایمنی-اول، تسلط تضادها",
            "تسلط تزریق‌ها با هوش مصنوعی — دیدارسازی آناتومی، محاسبه‌گر دوز، پیشگیری از عوارض",
            "لیزر و دستگاه‌های انرژی — بهینه‌سازی پارامتر، تایپ‌بندی پوست با AI، پروتکل‌های ایمنی",
            "مقرراتی و انطباق — انطباق FDA/Health Canada/EMA، اتوماسیون مستندسازی",
            "تحقیق نتایج بالینی — گردآوری داده، تحلیل، مطالعه‌های موردی قابل انتشار",
          ],
        },
        dashboards: {
          title: "داشبوردهای برتری بالینی",
          desc: "نمایش بلادرنگ ایمنی، نتایج و انطباق",
          items: [
            "پایش ایمنی بیمار — رویدادهای Nebenwirkung،near-missها، کالیبراسیون دستگاه، تکمیل رضایت‌نامه",
            "ردیابی نتایج درمانی — امتیاز اثربخشی، رضایت بیمار، حفظ بر اساس روش درمانی",
            "مرکز فرماندهی انطباق — ثبت‌های مقرراتی، آمادگی بازرسی، یکپارچگی ردپارسی حسابرسی",
            "عملکرد متخصص — حجم بالینی، نتایج، حوادث ایمنی، درآمد در هر ساعت",
          ],
        },
        keyDeliverables: [
          "ایجنت‌های هوش مصنوعی مد اسپا آماده تولید (۴-۷ در هر مشارکت)",
          "ارکستراسیون مولتی‌ایجنت بالینی با دروازه‌های ایمنی",
          "سیستم گزارش‌دهی خودکار انطباق و رویدادهای Nebenwirkung",
          "کتابخانه پروتکل درمانی با شخصی‌سازی راهنمایی‌شده توسط AI",
          "گواهی‌های آموزشی بالینی برای همه متخصصان",
          "داشبورد مدیر پزشکی با KPIهای ایمنی و نتایج",
        ],
        businessImpact: "نتایج معمول: ۹۹٪ انطباق پروتکل، صفر شکاف انطباق، ۳۵٪ افزایش درآمد متخصص، رضایت ۴.۸+ بیمار، ۵۰٪ سریع‌تر مشاوره تا درمان، داده‌های نتایج قابل انتشار.",
      },
      {
        id: "beauty-retail-ecommerce",
        number: "۰۳",
        title: "هوش خرده‌فروشی و تجارت الکترونیک زیبایی",
        englishTitle: "Beauty Retail AI",
        tagline: "موتورهای توصیه محصول، بهینه‌سازی اشتراک، ROI اینفلوئنسر، و یکپارچه‌سازی چندکاناله",
        badge: "رشد خرده‌فروشی",
        summary: "تبدیل فروش محصول از تبعه به موتور درآمد. ایجنت‌های هوش مصنوعی توصیه‌های فوق‌شخصی‌سازی شده، بهینه‌سازی چرخه حیات اشتراک، اندازه‌گیری تأثیر واقعی اینفلوئنسرها، و یکپارچه‌سازی کانال‌های در سالن، آنلاین و مارکت‌پلیس در یک مغز تجاری هوشمند واحد را قدرت می‌بخشند.",
        accentColor: "amber",
        agents: {
          title: "ایجنت‌های تخصصی تجارت زیبایی",
          desc: "ایجنت‌هایی که هر تعامل مشتری را به فرصت خرده‌فروشی تبدیل می‌کنند",
          items: [
            "موتور شخصی‌سازی — تطبیق پروفایل پوست/مو، هوش ماده، سازنده روتین",
            "بهینه‌سازی اشتراک — پیش‌بینی تشرن، شخصی‌سازی باکس، هوش توقف/استئناف",
            "ایجنت هوش اینفلوئنسر — ردیابی ROI واقعی، اتریبیوشن afiliate، بهینه‌سازی کمپین",
            "ایجنت انباردهی چندکاناله — موجودی یکپارچه در سالن، وب، آمازون، sosyal commerce",
            "معمار بسته — ساخت کیت پویا، koleksyon‌های فصلی، بهینه‌سازی ست هدیه",
            "ایجنت نظرات و UGC — تحلیل احساس، تولید نظر، تقویت اثبات اجتماعی",
          ],
        },
        multiAgents: {
          title: "شبکه‌های مولتی‌ایجنت بازاری زیبایی",
          desc: "سیستم‌های همکاری‌کننده برای برتری خرده‌فروشی زیبایی انتها به انتها",
          items: [
            "ارکسترای درآمد خرده‌فروشی — توصیه → خرید → اشتراک → حفظ → حمایتی",
            "روزمند راه‌اندازی محصول — تشخیص ترند → ورودی فرمولاسیون → پیش‌فروش → راه‌اندازی → تکرار",
            "تیم هماهنگی کانال — POS سالن ↔ تجارت الکترونیک ↔ مارکت‌پلیس ↔ فروش اجتماعی sync",
            "نبرد ارزش عمر و وفاداری — امتیازها، سطح‌ها، ارجاع‌ها، تجربه‌های VIP، کمپین‌های win-back",
          ],
        },
        processOptimization: {
          title: "بهینه‌سازی بازاری زیبایی",
          desc: "از قفسه تا سبد خرید تا اشتراک — هوشمند در هر گام",
          items: [
            "نرخ پیوست خرده‌فروشی: ۱۵٪ → ۴۵٪ (توصیه‌های شخصی‌سازی شده AI در نقطه خدمت)",
            "حفظ اشتراک: ۶ ماهه → ۱۸+ ماه (پیش‌بینی تشرن + شخصی‌سازی پیش‌پیش)",
            "ROI اینفلوئنسر: بهبود ۳ برابری (اتریبیوشن واقعی + قراردادها مبتنی بر عملکرد)",
            "همگام‌سازی چندکاناله: دقت موجودی ۹۹.۹٪ (مغز یکپارچه در همه کانال‌ها)",
            "ارزش متوسط سفارش: ۴۰٪ افزایش (بندل‌سازی هوشمند + تکمیل روتین)",
          ],
        },
        training: {
          title: "آموزش هوش مصنوعی برای تیم‌های خرده‌فروشی زیبایی",
          desc: "برتری تجاری برای دپارتمان، مدیران تجارت الکترونیک و شرکای برند",
          items: [
            "مشاوره خرده‌فروشی با قدرت هوش مصنوعی — جریان تشخیص تا خرید، آموزش ماده، ساخت روتین",
            "تسلط تجارت الکترونیک با هوش مصنوعی — موتورهای شخصی‌سازی، اقتصاد اشتراک، بهینه‌سازی مارکت‌پلیس",
            "هوش اینفلوئنسر و afiliate — وتی، ردیابی، ساختار قراردادها، داشبوردهای عملکرد",
            "عملیات چندکاناله — یکپارچه‌سازی انبار، مسیریابی سفارش، پلتفرم داده مشتری (CDP)",
            "استراتژی AI برای شرکای برند — شخصی‌سازی هم‌برند، انتشارهای انحصاری، توافق‌نامه‌های اشتراک داده",
          ],
        },
        dashboards: {
          title: "مرکز فرماندهی بازاری زیبایی",
          desc: "نمایش یکپارچه هر محصول، کانال و مشتری",
          items: [
            "انباشت درآمد — بر اساس کانال، خدمت، محصول، اینفلوئنسر،_segment مشتری",
            "سلامت اشتراک — MRR، churn، LTV، روندهای توقف/استئناف، تحلیل کوهورت",
            "هوش انباردهی — فروش خروجی، هفته‌های موجودی، انبار مرده، بهینه‌سازی سفارش مجدد",
            "عملکرد اینفلوئنسر — CAC واقعی، ROAS، تعامل محتوا، تداخل مخاطب",
          ],
        },
        keyDeliverables: [
          "ایجنت‌های هوش مصنوعی بازاری زیبایی آماده تولید (۵-۷ در هر مشارکت)",
          "ارکستراسیون مولتی‌ایجنت خرده‌فروشی در همه کانال‌ها",
          "موتور شخصی‌سازی با پروفایل‌سازی پوست/مو",
          "سیستم مدیریت اشتراک با پیشگیری از تشرن",
          "پلتفرم هوش اینفلوئنسر با اتریبیوشن واقعی",
          "داشبورد بنیان‌گذار/GM با P&L بازاری یکپارچه",
        ],
        businessImpact: "نتایج معمول: ۳-۴ برابری درآمد خرده‌فروشی، چرخه حیات اشتراک ۱۸+ ماهه، ۳ برابری ROI اینفلوئنسر، عملیات چندکاناله یکپارچه، ۴۰٪ افزایش AOV، دارایی داده برای شراکت برند یا ارزودی خروج.",
      },
    ],
    multiAgentOrchestration: {
      badge: "ارکستراسیون مولتی‌ایجنت",
      title: "صنعت زیبایی",
      titleHighlight: " سمفونی AI",
      description: "ارکستراسیون مولتی‌ایجنت زیبایی دیجی نورون ایجنت‌های تخصصی را در سراسر عملیات، بالینی و بازاری هماهنگ می‌کند — سالن‌ها، مد اسپاها و برندهای زیبایی را به اکوسیستم‌های هوشمند، خودبهینه‌کننده تبدیل می‌کند که هر نقطه تماس مشتری، ارزش عمر را هدایت می‌کند.",
      steps: [
        { step: "۰۱", agentName: "ایجنت هوش مشتری", role: "پروفایل و نیت", action: "سازماندهی پروفایل یکپارچه مشتری — ترجیحات، تاریخچه، تحلیل پوست/مو، الگوهای خرید، سیگنال‌های اجتماعی" },
        { step: "۰۲", agentName: "ایجنت تطبیق خدمت و محصول", role: "شخصی‌سازی", action: "تطبیق مشتری با ترکیب بهینه درمانی + محصول، قیمت‌گذاری پویا، تولید پیشنهاد شخصی" },
        { step: "۰۳", agentName: "ایجنت زمان‌بندی و منبع", role: "ارکستراسیون", action: "رزرو اسلات بهینه، تخصیص بهترین متخصص، آماده‌سازی اتاق/موجودی، ارسال دستورالعمل‌های پیش‌بازدید شخصی" },
        { step: "۰۴", agentName: "ایجنت اجرای تجربه", role: "در لحظه", action: "راهنمایی متخصص با پیامدهای بلادرنگ، ثبت قبل/بعد، محرک توصیه‌های خرده‌فروشی، ثبت یادداشت‌های بالینی" },
        { step: "۰۵", agentName: "ایجنت هوش پس‌بازدید", role: "حفظ و رشد", action: "ارسال مراقبت‌های پس از مراجعه شخصی، برنامه‌ریزی رزرو مجدد، محرک اشتراک/تکمیل، درخواست نظر، به‌روزرسانی پروفایل" },
        { step: "۰۶", agentName: "ایجنت بهینه‌سازی راهبردی", role: "تکامل مداوم", action: "تحلیل روندهای کوهورت، شناسایی فرصت‌های درآمدی جدید، بهینه‌سازی قیمت، پیشنهاد خدمات/محصولات جدید" },
      ],
    },
    comparison: {
      badge: "سنتی در برابر AI-Native زیبایی",
      title: "عملیات سالن و مد اسپا",
      titleHighlight: " مقایسه",
      subtitle: "چگونه هوش مصنوعی زیبایی دیجی نورون سفر مشتری و اقتصاد کسب‌وکار را در مقایسه با مدیریت سنتی تبدیل می‌کند",
      headers: {
        feature: "قابلیت",
        traditional: "رویکرد سنتی",
        diginoron: "هوش مصنوعی زیبایی دیجی نورون",
      },
      rows: [
        { metric: "بهره‌وری صندلی", traditional: "۶۵-۷۰٪ (برنامه ثابت، شکاف‌های بازدید مستقیم)", diginoron: "۹۰٪+ (قیمت‌گذاری پویا، پرکردن پیش‌بینی‌گرانه، لیست انتظار هوشمند)" },
        { metric: "نرخ عدم حضور", traditional: "۱۵-۲۰٪ (یادآوری دستی)", diginoron: "۲-۴٪ (یادآوری پیش‌بینی‌گرانه AI، بهینه‌سازی عربون، رزرو مجدد خودکار)" },
        { metric: "نرخ پیوست خرده‌فروشی", traditional: "۱۰-۱۵٪ (پیشنهادهای کاربردی)", diginoron: "۴۰-۵۰٪ (شخصی‌سازی AI در هر نقطه تماس)" },
        { metric: "حفظ مشتری (۶ ماهه)", traditional: "۳۰-۴۰٪ (کارت‌های وفاداری)", diginoron: "۸۰٪+ (رزرو مجدد پیش‌بینی‌گرانه، سفرهای شخصی، پیشگیری از تشرن)" },
        { metric: "هدررفت انبار", traditional: "۲۵-۳۵٪ (سفارش مبتنی بر حدس)", diginoron: "<۵٪ (پیش‌بینی تقاضا، سفارش خودکار، ردیابی انقضا)" },
        { metric: "ثبات درمانی", traditional: "وابسته به متخصص، متغیر", diginoron: "۹۹٪ انطباق پروتکل (پارامترهای راهنمایی‌شده AI، چک‌های ایمنی)" },
        { metric: "مستندسازی انطباق", traditional: "دستی، مستعد خطا، استرس حسابرسی", diginoron: "۹۰٪ خودکار (لاگ‌های دستگاه، رضایت‌نامه، رویدادهای Nebenwirkung، ثبت‌های مقرراتی)" },
        { metric: "درآمد اشتراک", traditional: " تکسطح، churn بالا", diginoron: "سطوح پویا، LTV ۱۸+ ماهه (پیش‌بینی تشرن، شخصی‌سازی)" },
        { metric: "ROI اینفلوئنسر", traditional: "معیارهای چشمی، حدس", diginoron: "اتریبیوشن واقعی، قراردادها مبتنی بر عملکرد، ۳ برابری ROAS" },
        { metric: "نمایی مالک", traditional: "گزارش‌های ماهانه، آینه عقب‌نظر", diginoron: "درآمد صندلی بلادرنگ، سلامت مشتری، پیش‌بینی‌های پیش‌پیش" },
      ],
    },
    techSecurity: {
      badge: "تکنولوژی و اعتماد",
      title: "معماری AI",
      titleHighlight: " Beauty-First",
      description: "ساخته شده برای طبیعت حمیم، بصری و شخصی زیبایی — سیادت داده مشتری، حفاظت از دارایی‌های بصری، HIPAA/GDPR برای مد اسپاها، و یکپارچه‌سازی بی‌درز با POS سالن، رزرو و پلتفرم‌های تجارت الکترونیک.",
      features: [
        { title: "سیادت و حریم خصوصی داده مشتری", desc: "استقرار On-Premise یا ابر خصوصی. صفر خروج داده. رمزنگاری PII، هault عکس قبل/بعد با کنترل دسترسی، انطباق GDPR/CCPA/PIPEDA. مشتری صاحب داده سفر زیبایی خود است." },
        { title: "هوش و حفاظت دارایی بصری", desc: "استانداردسازی قبل/بعد با قدرت هوش مصنوعی، واترمارکینگ، مدیریت حقوق. هault امن ابری برای عکاسی بالینی. انطباق HIPAA برای تصاویر بالینی مد اسپا." },
        { title: "یکپارچگی با پلتفرم‌های سالن و مد اسپا", desc: "کانکتورهای پیش‌ساخته برای Square، Vagaro، Mindbody، Fresha، Booker، Boulevard، Zenoti، Phorest، Shopify، WooCommerce، آمازون، اینستاگرام شاپینگ، تیکتاک شاپ." },
        { title: "انطباق HIPAA و سطح پزشکی", desc: "برای مد اسپاها: BAAها، PHI رمزنگاری‌شده، ردپارسی حسابرسی، کنترل دسترسی، گردش کار اطلاع‌رسانی نقض، لاگ‌های کالیبراسیون دستگاه، گزارش‌دهی رویدادهای Nebenwirkung FDA/Health Canada." },
        { title: "هوش مصنوعی زیبایی قابل توضیح (XAI)", desc: "هر توصیه — درمانی، محصول، قیمت‌گذاری — استدلال شفاف دارد. استدلال ماده، منطق تضاد، توضیح‌های شخصی‌سازی شده 'چرا این برای تو' برای اعتماد مشتری." },
        { title: "آماده چندموقعه و فرنشایز", desc: "مغز برند متمرکز با خودمختاری موقعه. پروفایل‌های مشتری مشترک (با رضایت)، کتابخانه پروتکل استاندارد، بنچمارک مقایسه‌ای در سراسر مکان‌ها، اتوماسیون داده‌های سند افشای فرنشایز (FDD)." },
        { title: "یادگیری مداوم از هر تعامل", desc: "یادگیری فدراسیونی در سراسر مکان‌ها (opt-in). مدل از نتایج ناشناس تجمع‌شده بهبود می‌یابد. ترندها، تکنیک‌ها، محصولات جدید به صورت خودکار تشخیص داده و ادغام می‌شوند." },
        { title: "حفظ صدای برند و زیبایی‌شناسی", desc: "هوش مصنوعی با زبان بصری، لحن صدا و فلسفه خدمت برند شما سازگار می‌شود. نه جنریک — AI شما مثل شما صدا می‌دهد، مثل شما توصیه می‌دهد، مثل شما می‌فروشد." },
      ],
    },
    faq: {
      badge: "پرسش‌های متداول",
      title: "صنعت زیبایی",
      titleHighlight: " AI FAQ",
      items: [
        { q: "آیا این برای یک سالن بوتیک تک‌موقعه هم کار می‌کند؟", a: "بله، قطعاً. ایجنت‌های ما به زیبایی مقیاس‌پذیر هستند. یک متخصص منفرد همان زمان‌بندی هوشمند، شخصی‌سازی خرده‌فروشی و اتوماسیون سفر مشتری را دریافت می‌کند که یک زنجیره ۵۰ شعبه‌ای می‌گیرد — فقط برای حجم و بودجه شما پیکربندی شده." },
        { q: "هوش مصنوعی چگونه عکس‌های قبل/بعد و حریم خصوصی مشتری را مدیریت می‌کند؟", a: "هault سطح بالینی: رمزنگاری در حالت покش، کنترل دسترسی، آماده HIPAA برای مد اسپاها. AI عکس‌ها را فقط برای برنامه‌ریزی درمانی و ردیابی پیشرفت تحلیل می‌کند. مشتریان رضایت را به صورت دقیق کنترل می‌کنند. هیچ آموزش روی عکس‌های قابل شناسایی بدون opt-in صریح." },
        { q: "آیا AI آرایشگران/تراپیست‌های من را جایگزین می‌کند؟", a: "هرگز. AI علم را مدیریت می‌کند — زمان‌بندی، انبار، انطباق، منطق شخصی‌سازی — تا هنرمندان شما بر روی هنر تمرکز کنند. بهترین سالن‌ها از AI برای تقویت خلاقیت انسانی استفاده می‌کنند، نه جایگزینی. تیم شما به توانمندشده با AI تبدیل می‌شود، نه جایگزین شده توسط AI." },
        { q: "با چه سیستم‌های POS/رزرو یکپارچه می‌شوید؟", a: "Square، Vagaro، Mindbody، Fresha، Booker، Boulevard، Zenoti، Phorest، Salon Iris، Rosy، و APIهای سفارشی. اگر شما از آن استفاده می‌کنید، ما به آن متصل می‌شویم. همگام‌سازی دوطرفه برای نوبت‌ها، پروفایل‌های مشتری، انبار و تراکنش‌ها." },
        { q: "چقدر طول می‌کشد تا ROI ببینیم؟", a: "اکثر سالن‌ها در ۴-۶ هفته افزایش قابل‌قياس در بهره‌وری صندلی و پیوست خرده‌فروشی می‌بینند. مد اسپاها بلافاصله صرفه‌جویی زمان انطباق را می‌بینند. تحول کامل (حفظ، LTV، درآمد اشتراک) معمولاً ۳-۶ ماه. ما شاخص‌های پیش‌رو را هفتگی ردیابی می‌کنیم." },
        { q: "آیا AI می‌تواند محصول خاصی برای هر مشتری توصیه کند؟", a: "بله. موتور شخصی‌سازی پروفایل پوست/مو را از داده‌های مشاوره، تاریخچه خرید و عکس‌های تحلیلی اختیاری می‌سازد. مواد را به نگرانی‌ها تطبیق می‌دهد، تضادها را اجتناب می‌کند و روتین کامل می‌سازد — نه فقط پوش одно उत्पाद." },
        { q: "چگونه عملیات چندموقعه یا فرنشایزی را مدیریت می‌کنید؟", a: "هوش برند متمرکز با خودمختاری سطح موقعیت. پروفایل‌های مشتری مشترک (با رضایت)، کتابخانه پروتکل استاندارد، بنچمارک مقایسه‌ای در سراسر مکان‌ها، گزارش‌دهی فرنشایزی خودکار. هر مکان داشبورد خود را دارد؛ HQ دید یکپارچه را." },
        { q: "آیا قرارداد بلندمدت یا قفل‌سازی وجود دارد؟", a: "ماه به ماه بعد از راه‌اندازی اولیه. ما باور داریم کسب‌وکار شما را هر ماه باید بدست آوریم. صادرات داده همیشه در دسترس است. وزن‌های مدل آموزش‌دیده روی داده‌های شما قابل صادرات هستند. قفل‌سازی فروشنده وجود ندارد — ما شراکت هستیم، نه مالک." },
      ],
    },
    cta: {
      title: "آیا برای تبدیل هر صندلی به سودآورترین دارایی خود آماده هستید؟",
      description: "به سالن‌ها، مد اسپاها و برندهای زیبایی پیشرو بپیوندید که از هوش مصنوعی زیبایی دیجی نورون برای بیشینه‌سازی درآمد، حفظ مشتری برای عمر و عملیات با دقت بالینی استفاده می‌کنند. مشاوره اول ماکول ماست.",
      button: "رزرو مشاوره رایگان",
    },
  },
  ar: {
    metaTitle: "الذكاء الاصطناعي لصناعة الجمال | ديجي نورون",
    metaDesc: "تحويل صالونات التجميل، المنتجعات الطبية، وعيادات التجميل بالتصنيف الشخصي المدعوم بالذكاء الاصطناعي، الحجز الذكي، وكلاء التخطيط العلاجي، وتدريب الموظفين. ارفع تجربة العميل إلى أقصى حد مع زيادة الإيرادات لكل كرسي.",
    hero: {
      badge: "التحول الذكي لصناعة الجمال",
      titleStart: "جمال ذكي،",
      titleHighlight: " معاد تعريفه بالذكاء الاصطناعي",
      titleEnd: "",
      description: "من رحلات العلاج المخصصة فائقاً إلى ذكاء المخزون المدعوم بالذكاء الاصطناعي، تزود ديجي نورون الصالونات، المنتجعات الطبية، وعيادات التجميل بوكلاء مستقلين يتوقعون احتياجات العملاء، يحسّنون إيرادات كل كرسي، ويحولون الزوار لمرة واحدة إلى مدافعين مدى الحياة — بينما يركز فريقك على فن الجمال.",
      ctaConsultation: "استشارة مجانية",
      ctaDirectLine: "الخط المباشر:",
      phone: "+61 451 410 352",
      stats: [
        { value: "٣.٢x", label: "إيرادات لكل كرسي", desc: "جدولة ذكية وبيع إضافي محسّن" },
        { value: "٨٥٪", label: "تعزيز الاحتفاظ", desc: "إعادة حجز تنبؤية وولاء" },
        { value: "٤٠٪", label: "تقليل هدر المخزون", desc: "تنبؤ ذكي بالطلب" },
        { value: "٢٤/٧", label: "الحجز والكونسيرج", desc: "الوكلاء لا ينامون أبداً" },
      ],
    },
    pillarsSection: {
      badge: "ثلاثة محركات للنمو",
      title: "ذكاء الجمال",
      titleHighlight: " المدعوم بالذكاء الاصطناعي",
      subtitle: "يجمع كل ركن بين الوكلاء المستقلين، التعاون متعدد الوكلاء، تحسين العمليات، التدريب المتخصص، ولوحات التحكم الفورية — مصممة للصالونات، المنتجعات الطبية، وعيادات التجميل.",
      tabLabels: {
        all: "الكل",
        automation: "الأتمتة",
        agents: "الوكلاء",
        training: "التدريب",
      },
      axesLabels: {
        agents: "وكلاء الذكاء الاصطناعي",
        multiAgents: "فرق الوكلاء المتعددين",
        processOptimization: "تحسين العمليات",
        training: "تدريب الذكاء الاصطناعي",
        dashboards: "لوحات نمو",
        deliverables: "المخرجات الرئيسية",
        impact: "تأثير الأعمال",
      },
    },
    pillars: [
      {
        id: "salon-operations",
        number: "٠١",
        title: "ذكاء عمليات الصالون والمنتجع",
        englishTitle: "Salon Ops AI",
        tagline: "جدولة ذكية، تسعير ديناميكي، عقل المخزون، وتنسيق رحلة العميل",
        badge: "جوهر الإيرادات",
        summary: "حول كل كرسي إلى مركز ربح. الوكلاء بالذكاء الاصطناعي ينسقون الحجوزات، يتوقعون الغياب، يسعرون الفتحات ديناميكياً، يديرون مخزون المنتجات بدقة، ويصنعون رحلات عملاء مخصصة من أول استفسار إلى مدافع مخلص.",
        accentColor: "rose",
        agents: {
          title: "وكلاء عمليات صالون متخصصون",
          desc: "وكلاء يديرون الإيقاع اليومي لأعمال جمالك",
          items: [
            "وكيل الجدولة الذكية — يملأ الفجوات، يتوقع الغياب، يحسّن استخدام الكراسي",
            "وكيل التسعير الديناميكي — تسعير الفتحات بناءً على الطلب، تحسين أوقات الذروة/الركود",
            "وكيل عقل المخزون — تنبؤ استهلاك المنتجات، إعادة طلب آلي، إلغاء الهدر",
            "وكيل رحلة العميل — تذكيرات شخصية، لمسات أعياد الميلاد/الذكرى، محفزات الولاء",
            "وكيل تخصيص الموارد — مطابقة الطاقم بالكراسي، تحسين الاستراحات، التحكم في العمل الإضافي",
            "وكيل الإيرادات لكل كرسي — مطالبات البيع الإضافي الفورية، توصيات الباقات، تحويل العضوية",
          ],
        },
        multiAgents: {
          title: "تنسيق الوكلاء المتعددين للصالون",
          desc: "فرق تعاونية تدير الصالون كسمفونية",
          items: [
            "أوركسترا العمليات اليومية — الجدولة → المخزون → الطاقم → تدفق العميل → تسوية الإيرادات",
            "فريق قيمة العميل مدى الحياة — الاستحواذ → الزيارة الأولى → الاحتفاظ → الإحالة → المناصرة",
            "سرب ذكاء المنتج — تتبع الاستخدام → اكتشاف الاتجاهات → إعادة الطلب → البيع الإضافي بالتجزئة",
            "أسطول الحملات الموسمية — باقات العطلات → المبيعات السريعة → بطاقات الهدايا → حملات العضوية",
          ],
        },
        processOptimization: {
          title: "تحسين عمليات الصالون",
          desc: "تحسينات قابلة للقياس عبر كل المقاييس التشغيلية",
          items: [
            "استخدام الكراسي: ٦٥٪ → ٩٢٪ (جدولة ذكية + تسعير ديناميكي)",
            "معدل الغياب: ١٨٪ → ٣٪ (تذكيرات تنبؤية + تحسين العربون)",
            "إيرادات التجزئة: زيادة ٢.٥ ضعف (توصيات منتجات بوقت مناسب من الذكاء الاصطناعي)",
            "هدر المخزون: تقليل ٤٠٪ (تنبؤ الطلب + إعادة طلب آلي)",
            "كفاءة الطاقم: ٣٠٪ ساعات قابلة للفوترة إضافية (تخصيص موارد أمثل)",
          ],
        },
        training: {
          title: "تدريب الذكاء الاصطناعي لمتخصصي الجمال",
          desc: "برامج تحول المصففين، المعالجين، والمديرين إلى فنانين مدعومين بالذكاء الاصطناعي",
          items: [
            "استشارة عميل محسّنة بالذكاء الاصطناعي — تحليل رقمي للبشرة/الشعر، تصوّر العلاج",
            "إتقان البيع بالتجزئة الذكي — مطابقة منتجات بالذكاء الاصطناعي، نصوص المحادثة، ثقة البيع الإضافي",
            "مجموعة أدوات مدير الصالون بالذكاء الاصطناعي — قراءة لوحة التحكم، جدولة تنبؤية، تحسين الإيرادات",
            "شريك محتوى اجتماعي — قبل/بعد مولد بالذكاء الاصطناعي، نصوص الريلز، رصد الاتجاهات",
            "استراتيجية الذكاء الاصطناعي للمالك/المؤسس — توسع متعدد المواقع، جاهزية الامتياز، تقييم الخروج",
          ],
        },
        dashboards: {
          title: "مركز قيادة نمو الصالون",
          desc: "نبض فوري لكل كرسي، عميل، ومنتج",
          items: [
            "خريطة حرارية لإيرادات الكراسي — استخدام وإيرادات بالساعة، يومياً، أسبوعياً لكل كرسي",
            "درجة صحة العميل — تكرار الزيارات، اتجاه الإنفاق، مخاطر الانسحاب، القيمة مدى الحياة",
            "ذكاء المخزون — معدل الدوران، تنبيهات المخزون الميت، دقة إعادة الطلب",
            "أداء الفريق — الإيرادات الفردية، معدل المرفقات بالتجزئة، الاحتفاظ بالعملاء",
          ],
        },
        keyDeliverables: [
          "وكلاء ذكاء اصطناعي للصالون جاهزون للإنتاج (٥-٨ لكل مشاركة)",
          "طبقة تنسيق الوكلاء المتعددين للعمليات اليومية",
          "نظام ذكاء المخزون مع تنبؤ الطلب",
          "أتمتة رحلة العميل مع إعادة حجز تنبؤية",
          "شهادات إتمام تدريب الطاقم وكتيبات الذكاء الاصطناعي",
          "لوحة تحكم المالك مع إيرادات الكراسي الفورية وصحة العميل",
        ],
        businessImpact: "نتائج نموذجية: ٣-٤ أضعاف الإيرادات لكل كرسي، معدل احتفاظ ٨٠٪+، إلغاء ٤٠٪ هدر المخزون، حجز ذاتي ٢٤/٧، ٢.٥ ضعف معدل المرفقات بالتجزئة، رؤية كاملة في كل رافعة نمو.",
      },
      {
        id: "medspa-aesthetics",
        number: "٠٢",
        title: "ذكاء المنتجعات الطبية وعيادات التجميل",
        englishTitle: "MedSpa AI",
        tagline: "تخطيط العلاج، بروتوكولات السلامة، الامتثال التنظيمي، وتتبع النتائج السريرية",
        badge: "التميز السريري",
        summary: "ارفع التجميل الطبي بالذكاء الاصطناعي الذي يضمن سلامة العلاج، يخصص تصميم البروتوكولات، يدير الامتثال التنظيمي، ويتتبع النتائج السريرية — حتى يركز الممارسون على البراعة بينما يتولى الذكاء الاصطناعي علم السلامة والثبات.",
        accentColor: "emerald",
        agents: {
          title: "وكلاء منتجعات طبية سريرية متخصصون",
          desc: "وكلاء مدربون على بروتوكولات الطب التجميلي، السلامة، والامتثال",
          items: [
            "وكيل مخطط العلاج — تصميم بروتوكول شخصي، فحص موانع الاستعمال، أتمتة الموافقة",
            "وكيل السلامة والامتثال — تتبع أجهزة FDA/CE، مراقبة الأحداث الضارة، الإيداعات التنظيمية",
            "وكيل النتائج السريرية — توحيد قبل/بعد، تتبع التقدم، تحليلات الفعالية",
            "وكيل ذكاء الحقن — تحسين الجرعة، رسم التشريح، مناطق السلامة الوعائية",
            "وكيل الليزر/الأجهزة — تحسين المعلمات، جدولة العلاج، سجلات الصيانة",
            "وكيل منسق المريض — تعليمات ما قبل/بعد العلاج، تتبع التعافي، استطلاعات الرضا",
          ],
        },
        multiAgents: {
          title: "تنسيق الوكلاء المتعددين السريري",
          desc: "فرق تعاونية لرحلات المرضى التجميلية الشاملة",
          items: [
            "أوركسترا الاستشارة للعلاج — التقييم → التخطيط → الموافقة → العلاج → المتابعة",
            "أسطول مراقبة السلامة — اكتشاف الأحداث الضارة فورياً، معايرة الأجهزة، تدقيق الامتثال",
            "فريق أبحاث النتائج — بيانات مجهولة الهوية مجمعة، تحسين البروتوكولات، قياس أداء النظير",
            "وحدة جاهزية تنظيمية — استعداد للتفتيش، أتمتة التوثيق، سلامة مسار التدقيق",
          ],
        },
        processOptimization: {
          title: "تحسين عمليات المنتجعات الطبية",
          desc: "التميز السريري يلتقي الكفاءة التشغيلية",
          items: [
            "وقت الاستشارة للعلاج: ٤٥ دقيقة → ١٥ دقيقة (تقييم مسبق بالذكاء الاصطناعي + موافقة آلية)",
            "توثيق الامتثال: ٩٠٪ آلي (سجلات الأجهزة، نماذج الموافقة، تقارير الأحداث الضارة)",
            "ثبات العلاج: ٩٩٪ التزام بالبروتوكول (اختيار المعلمات الموجه بالذكاء الاصطناعي)",
            "رضا المريض: ٤.٨/٥+ (رحلات مخصصة + متابعة استباقية)",
            "إيرادات لكل مزود: زيادة ٣٥٪ (جدولة محسّنة + تحويل الباقات)",
          ],
        },
        training: {
          title: "تدريب الذكاء الاصطناعي لممارسي التجميل",
          desc: "برامج بدرجة سريرية للأطباء، الممرضين، والمعالجين التجميليين",
          items: [
            "تخطيط علاجي بمساعدة الذكاء الاصطناعي — تصميم بروتوكول السلامة أولاً، إتقان موانع الاستعمال",
            "إتقان الحقن بالذكاء الاصطناعي — تصوّر التشريح، حاسبات الجرعة، منع المضاعفات",
            "الليزر وأجهزة الطاقة — تحسين المعلمات، تصنيف البشرة بالذكاء الاصطناعي، بروتوكولات السلامة",
            "تنظيمي وامتثال — مواءمة FDA/Health Canada/EMA، أتمتة التوثيق",
            "أبحاث النتائج السريرية — جمع البيانات، التحليل، دراسات حالة جاهزة للنشر",
          ],
        },
        dashboards: {
          title: "لوحات تحكم التميز السريري",
          desc: "رؤية فورية للسلامة، النتائج، والامتثال",
          items: [
            "مراقب سلامة المريض — الأحداث الضارة، الحوادث القريبة، معايرة الأجهزة، إكمال الموافقة",
            "متتبع نتائج العلاج — درجات الفعالية، رضا المريض، الاحتفاظ حسب الطريقة",
            "مركز قيادة الامتثال — الإيداعات التنظيمية، جاهزية التفتيش، سلامة مسار التدقيق",
            "أداء المزود — الحجم السريري، النتائج، حوادث السلامة، الإيرادات لكل ساعة",
          ],
        },
        keyDeliverables: [
          "وكلاء ذكاء اصطناعي للمنتجعات الطبية جاهزون للإنتاج (٤-٧ لكل مشاركة)",
          "تنسيق الوكلاء المتعددين السريري مع بوابات السلامة",
          "نظام تقارير الامتثال والأحداث الضارة الآلي",
          "مكتبة بروتوكولات العلاج مع التخصيص الموجه بالذكاء الاصطناعي",
          "شهادات تدريب سريرية لجميع المزودين",
          "لوحة تحكم المدير الطبي مع مؤشرات أداء السلامة والنتائج",
        ],
        businessImpact: "نتائج نموذجية: ٩٩٪ التزام بالبروتوكول، صفر فجوات امتثال، زيادة ٣٥٪ في إيرادات المزود، رضا مريض ٤.٨+، ٥٠٪ أسرع من استشارة للعلاج، بيانات نتائج جاهزة للنشر.",
      },
      {
        id: "beauty-retail-ecommerce",
        number: "٠٣",
        title: "ذكاء تجارة التجزئة والتجارة الإلكترونية للجمال",
        englishTitle: "Beauty Retail AI",
        tagline: "محركات توصية المنتجات، تحسين الاشتراكات، عائد الاستثمار للمؤثرين، وتوحيد القنوات المتعددة",
        badge: "نمو التجزئة",
        summary: "حول مبيعات المنتجات من فكرة لاحقة إلى محرك إيرادات. وكلاء الذكاء الاصطناعي يدعمون التوصيات فائقة التخصيص، يحسّنون دورة حياة الاشتراكات، يقيسون تأثير المؤثرين الحقيقي، ويوحدون قنوات الصالون، الإنترنت، والأسواق في عقل تجاري ذكي واحد.",
        accentColor: "amber",
        agents: {
          title: "وكلاء تجارة جمال متخصصون",
          desc: "وكلاء يحولون كل تفاعل عميل إلى فرصة تجزئة",
          items: [
            "محرك التخصيص — مطابقة ملف البشرة/الشعر، ذكاء المكونات، باني الروتين",
            "محسّن الاشتراكات — تنبؤ 이탈، تخصيص الصندوق، ذكاء الإيقاف/الاستئناف",
            "وكيل ذكاء المؤثرين — تتبع العائد الحقيقي، إسناد الشركاء، تحسين الحملات",
            "وكيل مخزون القنوات المتعددة — مخزون موحد عبر الصالون، الويب، أمازون، التجارة الاجتماعية",
            "معماري الحزم — إنشاء مجموعات ديناميكي، مجموعات موسمية، تحسين مجموعات الهدايا",
            "وكيل المراجعات والمحتوى المنشئ من المستخدمين — تحليل المشاعر، توليد المراجعات، تضخيم الإثبات الاجتماعي",
          ],
        },
        multiAgents: {
          title: "شبكات الوكلاء المتعددين للتجارة",
          desc: "أنظمة تعاونية لهيمنة تجارة التجزئة للجمال الشاملة",
          items: [
            "أوركسترا إيرادات التجزئة — التوصية → الشراء → الاشتراك → الاحتفاظ → المناصرة",
            "سرب إطلاق المنتج — اكتشاف الاتجاه → مدخل التركيب → البيع المسبق → الإطلاق → التكرار",
            "فريق تناغم القنوات — POS الصالون ↔ التجارة الإلكترونية ↔ الأسواق ↔ متجر التواصل الاجتماعي مزامنة",
            "أسطول الولاء والقيمة مدى الحياة — النقاط، المستويات، الإحالات، تجارب VIP، حملات استعادة العملاء",
          ],
        },
        processOptimization: {
          title: "تحسين تجارة الجمال",
          desc: "من الرف إلى السلة إلى الاشتراك — ذكي في كل خطوة",
          items: [
            "معدل المرفقات بالتجزئة: ١٥٪ → ٤٥٪ (توصيات مخصصة بالذكاء الاصطناعي في نقطة الخدمة)",
            "الاحتفاظ بالاشتراكات: ٦ أشهر → ١٨+ شهر (تنبؤ 이탈 + تخصيص استباقي)",
            "عائد المؤثرين: تحسن ٣ أضعاف (إسناد حقيقي + عقود قائمة على الأداء)",
            "مزامنة القنوات المتعددة: دقة مخزون ٩٩.٩٪ (عقل موحد عبر جميع القنوات)",
            "متوسط قيمة الطلب: زيادة ٤٠٪ (تجميع ذكي + إكمال الروتين)",
          ],
        },
        training: {
          title: "تدريب الذكاء الاصطناعي لفرق تجارة الجمال",
          desc: "تميز تجاري لموظفي الاستقبال، مدراء التجارة الإلكترونية، وشركاء العلامات التجارية",
          items: [
            "استشارة تجزئة بمساعدة الذكاء الاصطناعي — تدفق التشخيص للشراء، تعليم المكونات، بناء الروتين",
            "إتقان التجارة الإلكترونية بالذكاء الاصطناعي — محركات التخصيص، اقتصاد الاشتراكات، تحسين الأسواق",
            "ذكاء المؤثرين والشركاء — الفحص، التتبع، هياكل العقود، لوحات الأداء",
            "عمليات القنوات المتعددة — توحيد المخزون، توجيه الطلبات، منصة بيانات العملاء (CDP)",
            "استراتيجية الذكاء الاصطناعي لشركاء العلامات — تخصيص مشترك للعلامة، إصدارات حصرية، اتفاقيات مشاركة البيانات",
          ],
        },
        dashboards: {
          title: "مركز قيادة تجارة الجمال",
          desc: "عرض موحد لكل منتج، قناة، وعميل",
          items: [
            "إسناد الإيرادات — حسب القناة، الخدمة، المنتج، المؤثر، شريحة العميل",
            "صحة الاشتراكات — MRR، 이탈، LTV، اتجاهات الإيقاف/الاستئناف، تحليل الكوهرت",
            "ذكاء المخزون — معدل البيع، أسابيع المخزون، المخزون الميت، تحسين إعادة الطلب",
            "أداء المؤثرين — CAC الحقيقي، ROAS، تفاعل المحتوى، تداخل الجمهور",
          ],
        },
        keyDeliverables: [
          "وكلاء ذكاء اصطناعي لتجارة الجمال جاهزون للإنتاج (٥-٧ لكل مشاركة)",
          "تنسيق الوكلاء المتعددين للتجزئة عبر جميع القنوات",
          "محرك التخصيص مع تصنيف البشرة/الشعر",
          "نظام إدارة الاشتراكات مع منع 이탈",
          "منصة ذكاء المؤثرين مع إسناد حقيقي",
          "لوحة تحكم المؤسس/مدير عام مع قائمة الأرباح والخسائر الموحدة للتجارة",
        ],
        businessImpact: "نتائج نموذجية: ٣-٤ أضعاف إيرادات التجزئة، دورة حياة اشتراكات ١٨+ شهر، ٣ أضعاف عائد المؤثرين، عمليات قنوات متعددة موحدة، زيادة ٤٠٪ في متوسط قيمة الطلب، أصل بيانات لشراكات العلامات أو تقييم الخروج.",
      },
    ],
    multiAgentOrchestration: {
      badge: "تنسيق الوكلاء المتعددين",
      title: "صناعة الجمال",
      titleHighlight: " سيمفونية الذكاء الاصطناعي",
      description: "تنسيق الوكلاء المتعددين لصناعة الجمال في ديجي نورون ينسق الوكلاء المتخصصين عبر العمليات، السريري، والتجاري — مما يمكّن الصالونات، المنتجعات الطبية، وعلامات الجمال من العمل كأنظمة ذكية ذاتية التحسين حيث تدفع كل نقطة تواصل مع العميل القيمة مدى الحياة.",
      steps: [
        { step: "٠١", agentName: "وكيل ذكاء العميل", role: "الملف والنية", action: "يبني ملف عميل موحد — التفضيلات، التاريخ، تحليل البشرة/الشعر، أنماط الشراء، الإشارات الاجتماعية" },
        { step: "٠٢", agentName: "وكيل مطابقة الخدمة والمنتج", role: "التخصيص", action: "يطابق العميل مع مزيج العلاج + المنتج الأمثل، يسعر ديناميكياً، يولد عرضاً شخصياً" },
        { step: "٠٣", agentName: "وكيل الجدولة والموارد", role: "التنسيق", action: "يحجز الفتحة المثلى، يعين أفضل مزود، يجهز الغرفة/المخزون، يرسل تعليمات ما قبل الزيارة مخصصة" },
        { step: "٠٤", agentName: "وكيل تنفيذ التجربة", role: "في اللحظة", action: "يرشد المزود بمطالبات فورية، يلتقط قبل/بعد، يحفّز توصيات التجزئة، يسجل ملاحظات سريرية" },
        { step: "٠٥", agentName: "وكيل ذكاء ما بعد الزيارة", role: "الاحتفاظ والنمو", action: "يرسل رعاية لاحقة مخصصة، يحدد إعادة حجز، يحفّز الاشتراك/إعادة التعبئة، يطلب تقييم، يحدث الملف" },
        { step: "٠٦", agentName: "وكيل التحسين الاستراتيجي", role: "التطور المستمر", action: "يحلل اتجاهات الكوهرت، يحدد فرص إيرادات جديدة، يحسّن التسعير، يقترح خدمات/منتجات جديدة" },
      ],
    },
    comparison: {
      badge: "التقليدي مقابل AI-Native للجمال",
      title: "عمليات الصالون والمنتجع الطبي",
      titleHighlight: " مقارنة",
      subtitle: "كيف يحوّل الذكاء الاصطناعي للجمال في ديجي نورون رحلة العميل واقتصاديات الأعمال مقارنة بالإدارة التقليدية",
      headers: {
        feature: "القدرة",
        traditional: "النهج التقليدي",
        diginoron: "الذكاء الاصطناعي للجمال في ديجي نورون",
      },
      rows: [
        { metric: "استخدام الكراسي", traditional: "٦٥-٧٠٪ (جدول ثابت، فجوات الزيارات المباشرة)", diginoron: "٩٠٪+ (تسعير ديناميكي، ملء تنبئي، قائمة انتظار ذكية)" },
        { metric: "معدل الغياب", traditional: "١٥-٢٠٪ (تذكيرات يدوية)", diginoron: "٢-٤٪ (تذكيرات تنبؤية بالذكاء الاصطناعي، تحسين العربون، إعادة حجز آلي)" },
        { metric: "معدل المرفقات بالتجزئة", traditional: "١٠-١٥٪ (توصيات عرضية)", diginoron: "٤٠-٥٠٪ (تخصيص بالذكاء الاصطناعي في كل نقطة تواصل)" },
        { metric: "الاحتفاظ بالعميل (٦ أشهر)", traditional: "٣٠-٤٠٪ (بطاقات الولاء)", diginoron: "٨٠٪+ (إعادة حجز تنبؤية، رحلات مخصصة، منع 이탈)" },
        { metric: "هدر المخزون", traditional: "٢٥-٣٥٪ (طلب مبني على التخمين)", diginoron: "<٥٪ (تنبؤ الطلب، إعادة طلب آلي، تتبع انتهاء الصلاحية)" },
        { metric: "ثبات العلاج", traditional: "يعتمد على المزود، متغير", diginoron: "٩٩٪ التزام بالبروتوكول (معلمات موجهة بالذكاء الاصطناعي، فحوصات سلامة)" },
        { metric: "توثيق الامتثال", traditional: "يدوي، عرضة للخطأ، ضغط التدقيق", diginoron: "٩٠٪ آلي (سجلات الأجهزة، الموافقة، الأحداث الضارة، الإيداعات التنظيمية)" },
        { metric: "إيرادات الاشتراكات", traditional: "طبقة واحدة، 이탈 عالٍ", diginoron: "طبقات ديناميكية، LTV ١٨+ شهر (تنبؤ 이탈، تخصيص)" },
        { metric: "عائد المؤثرين", traditional: "مقاييس وهمية، تخمين", diginoron: "إسناد حقيقي، عقود قائمة على الأداء، ٣ أضعاف ROAS" },
        { metric: "رؤية المالك", traditional: "تقارير شهرية، مرآة نظر للخلف", diginoron: "إيرادات كراسي فورية، صحة العملاء، تنبؤات استباقية" },
      ],
    },
    techSecurity: {
      badge: "التكنولوجيا والثقة",
      title: "معمارية الذكاء الاصطناعي",
      titleHighlight: " Beauty-First",
      description: "مصممة للطبيعة الحميمة، البصرية، والشخصية للجمال — سيادة بيانات العميل، حماية الأصول البصرية، HIPAA/GDPR للمنتجعات الطبية، وتكامل سلس مع نقاط البيع للصالون، الحجز، ومنصات التجارة الإلكترونية.",
      features: [
        { title: "سيادة بيانات العميل والخصوصية", desc: "نشر محلي (On-Premise) أو سحابة خاصة. صفر إخراج بيانات. تشفير PII، خزنة صور قبل/بعد مع ضوابط وصول، امتثال GDPR/CCPA/PIPEDA. العميل يملك بيانات رحلة جماله." },
        { title: "ذكاء الأصول البصرية وحمايتها", desc: "توحيد قبل/بعد مدعوم بالذكاء الاصطناعي، علامات مائية، إدارة حقوق. خزنة سحابة آمنة للتصوير السريري. امتثال HIPAA لصور المنتجعات الطبية السريرية." },
        { title: "التكامل مع منصات الصالون والمنتجع الطبي", desc: "موصلات مبنية مسبقاً لـ Square، Vagaro، Mindbody، Fresha، Booker، Boulevard، Zenoti، Phorest، Shopify، WooCommerce، أمازون، إنستغرام للتسوق، تيك توك شوب." },
        { title: "الامتثال HIPAA والدرجة الطبية", desc: "للمنتجعات الطبية: اتفاقيات BAA، PHI مشفرة، مسارات تدقيق، ضوابط وصول، سير عمل إشعار الاختراق، سجلات معايرة الأجهزة، إبلاغ FDA/Health Canada بالأحداث الضارة." },
        { title: "الذكاء الاصطناعي القابل للتفسير للجمال (XAI)", desc: "كل توصية — علاج، منتج، تسعير — لها استدلال شفاف. منطق المكونات، منطق موانع الاستعمال، تفسيرات مخصصة 'لماذا هذا لك' لثقة العميل." },
        { title: "جاهزية المواقع المتعددة والامتياز", desc: "عقل علامة تجارية مركزي مع استقلالية الموقع. ملفات عملاء مشتركة (بموافقة)، مكتبة بروتوكولات موحدة، مقارنة أداء عبر المواقع، أتمتة بيانات وثيقة الإفصاح عن الامتياز (FDD)." },
        { title: "التعلم المستمر من كل تفاعل", desc: "التعلم الموحد عبر المواقع (اختياري). النموذج يتحسن من النتائج المجهولة المجمعة. اتجاهات، تقنيات، منتجات جديدة تكتشف وتدمج تلقائياً." },
        { title: "الحفاظ على صوت العلامة والجماليات", desc: "الذكاء الاصطناعي يتكيف مع لغة علامتك البصرية، نبرة الصوت، فلسفة الخدمة. ليس عاماً — ذكاءك الاصطناعي يبدو مثلك، يوصي مثلك، يبيع مثلك." },
      ],
    },
    faq: {
      badge: "الأسئلة المتكررة",
      title: "صناعة الجمال",
      titleHighlight: " FAQ بالذكاء الاصطناعي",
      items: [
        { q: "هل يمكن أن يعمل هذا لصالون بوتيك وحيد الموقع؟", a: "بالتأكيد. وكلاؤنا يتقلصون بجمال. الممارس الفردي يحصل على نفس الجدولة الذكية، تخصيص التجزئة، وأتمتة رحلة العميل كسلسلة ٥٠ موقعاً — مجرد تكوين لحجمك وميزانيتك." },
        { q: "كيف يتعامل الذكاء الاصطناعي مع صور قبل/بعد وخصوصية العميل؟", a: "خزنة صور بدرجة سريرية: مشفرة في السكون، مضبوطة الوصول، جاهزة لـ HIPAA للمنتجعات الطبية. الذكاء الاصطناعي يحلل الصور للتخطيط العلاجي وتتبع التقدم فقط. العملاء يتحكمون بالموافقة بدقة. لا تدريب على صور قابلة للتعريف دون موافقة صريحة." },
        { q: "هل سيحل الذكاء الاصطناعي محل مصففي/معالجي؟", a: "أبداً. الذكاء الاصطناعي يتعامل مع العلم — الجدولة، المخزون، الامتثال، منطق التخصيص — حتى يركز فنانونك على الفن. أفضل الصالونات تستخدم الذكاء الاصطناعي لتضخيم الإبداع البشري، لا استبداله. فريقك يصبح مدعوماً بالذكاء الاصطناعي، لا مستبدلاً به." },
        { q: "ما أنظمة نقاط البيع/الحجز التي تتكاملون معها؟", a: "Square، Vagaro، Mindbody، Fresha، Booker، Boulevard، Zenoti، Phorest، Salon Iris، Rosy، و APIs مخصصة. إذا كنت تستخدمه، نحن نتصل به. مزامنة ثنائية الاتجاه للمواعيد، ملفات العملاء، المخزون، والمعاملات." },
        { q: "كم من الوقت حتى نرى عائد الاستثمار؟", a: "معظم الصالونات ترى ارتفاعاً قابلاً للقياس في استخدام الكراسي وتجزئة المرفقات خلال ٤-٦ أسابيع. المنتجعات الطبية ترى توفيراً في وقت الامتثال فوراً. التحول الكامل (الاحتفاظ، LTV، إيرادات الاشتراكات) عادةً ٣-٦ أشهر. نحن نتتبع المؤشرات القيادية أسبوعياً." },
        { q: "هل يمكن للذكاء الاصطناعي التوصية بمنتجات محددة لكل عميل؟", a: "نعم. محرك التخصيص يبني ملفات البشرة/الشعر من بيانات الاستشارة، تاريخ الشراء، وصور التحليل الاختيارية. يطابق المكونات مع المخاوف، يتجنب موانع الاستعمال، وينشئ روتينات كاملة — لا مجرد دفع منتج واحد." },
        { q: "كيف تتعاملون مع عمليات متعددة المواقع أو امتياز؟", a: "ذكاء علامة تجارية مركزي مع استقلالية مستوى الموقع. ملفات عملاء مشتركة (بموافقة)، مكتبة بروتوكولات موحدة، مقارنة أداء عبر المواقع، تقارير امتياز آلية. كل موقع يحصل على لوحة تحكم خاصة؛ المقر الرئيسي يحصل على الرؤية الموحدة." },
        { q: "هل يوجد عقد طويل الأمد أو قفل؟", a: "شهري بعد الإعداد الأولي. نؤمن بكسب عملك كل شهر. تصدير البيانات متاح دائماً. أوزان النموذج المدربة على بياناتك قابلة للتصدير. لا قفل بائع — نحن شركاء، لا ملاك." },
      ],
    },
    cta: {
      title: "هل أنت مستعد لجعل كل كرسي أصلك الأكثر ربحية؟",
      description: "انضم إلى الصالونات، المنتجعات الطبية، وعلامات الجمال المتطلعة للمستقبل التي تستخدم ذكاء ديجي نورون الاصطناعي للجمال لزيادة الإيرادات، الاحتفاظ بالعملاء مدى الحياة، والعمل بدقة سريرية. استشارتك الأولى علينا.",
      button: "احجز استشارة مجانية",
    },
  },
};