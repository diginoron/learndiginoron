import {
  HeartPulse,
  Zap,
  ShieldCheck,
  Phone,
  Bot,
  GraduationCap,
  Cpu,
  FileText,
  Users,
  Target,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  Pill,
  Microscope,
} from "lucide-react";
import ContactTeaser from "@/components/ContactTeaser";
import EnterpriseContactForm from "@/components/EnterpriseContactForm";
import { Locale, isValidLocale, getAlternateUrls } from "@/lib/i18n";
import { MEDICAL_TRANSLATIONS } from "@/data/translations/medical";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const alternates = getAlternateUrls("/services/medical-ai");
  const t = MEDICAL_TRANSLATIONS[locale] || MEDICAL_TRANSLATIONS.en;

  return {
    title: t.metaTitle,
    description: t.metaDesc,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDesc,
      url: alternates.canonical,
      siteName: "DigiNoron",
      locale: locale === "fa" ? "fa_IR" : locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
    },
    other: {
      "script:ld+json": JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: t.hero.titleStart + " " + t.hero.titleHighlight + " " + t.hero.titleEnd,
        description: t.metaDesc,
        provider: {
          "@type": "Organization",
          name: "DigiNoron",
          url: "https://www.diginoron.com",
        },
        areaServed: "Worldwide",
        serviceType: "Healthcare AI Automation, Clinical AI Agents, Multi-Agent Systems, Medical AI Training",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
        },
      }),
    },
  };
}

export default async function MedicalAIPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const isLtr = locale === "en";
  const t = MEDICAL_TRANSLATIONS[locale] || MEDICAL_TRANSLATIONS.en;

  const getPillarStyle = (accent: string) => {
    switch (accent) {
      case "indigo":
        return {
          cardBorder: "border-indigo-200 hover:border-indigo-400",
          iconBg: "bg-indigo-600 text-white shadow-indigo-600/25",
          badgeBg: "bg-indigo-50 text-indigo-800 border-indigo-200",
          numBadge: "bg-indigo-100 text-indigo-900",
          specDot: "text-indigo-600",
          topBar: "from-indigo-500 to-purple-600",
          tabActive: "bg-indigo-600 text-white",
          tabHover: "hover:bg-indigo-50 hover:text-indigo-700",
        };
      case "emerald":
        return {
          cardBorder: "border-emerald-200 hover:border-emerald-400",
          iconBg: "bg-emerald-600 text-white shadow-emerald-600/25",
          badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
          numBadge: "bg-emerald-100 text-emerald-900",
          specDot: "text-emerald-600",
          topBar: "from-emerald-500 to-teal-600",
          tabActive: "bg-emerald-600 text-white",
          tabHover: "hover:bg-emerald-50 hover:text-emerald-700",
        };
      case "amber":
        return {
          cardBorder: "border-amber-200 hover:border-amber-400",
          iconBg: "bg-amber-500 text-slate-950 shadow-amber-500/25",
          badgeBg: "bg-amber-50 text-amber-900 border-amber-200",
          numBadge: "bg-amber-100 text-amber-950",
          specDot: "text-amber-600",
          topBar: "from-amber-500 to-orange-500",
          tabActive: "bg-amber-600 text-white",
          tabHover: "hover:bg-amber-50 hover:text-amber-700",
        };
      case "cyan":
        return {
          cardBorder: "border-cyan-200 hover:border-cyan-400",
          iconBg: "bg-cyan-600 text-white shadow-cyan-600/25",
          badgeBg: "bg-cyan-50 text-cyan-800 border-cyan-200",
          numBadge: "bg-cyan-100 text-cyan-900",
          specDot: "text-cyan-600",
          topBar: "from-cyan-500 to-blue-600",
          tabActive: "bg-cyan-600 text-white",
          tabHover: "hover:bg-cyan-50 hover:text-cyan-700",
        };
      case "purple":
        return {
          cardBorder: "border-purple-200 hover:border-purple-400",
          iconBg: "bg-purple-600 text-white shadow-purple-600/25",
          badgeBg: "bg-purple-50 text-purple-800 border-purple-200",
          numBadge: "bg-purple-100 text-purple-900",
          specDot: "text-purple-600",
          topBar: "from-purple-500 to-fuchsia-600",
          tabActive: "bg-purple-600 text-white",
          tabHover: "hover:bg-purple-50 hover:text-purple-700",
        };
      case "blue":
        return {
          cardBorder: "border-blue-200 hover:border-blue-400",
          iconBg: "bg-blue-600 text-white shadow-blue-600/25",
          badgeBg: "bg-blue-50 text-blue-800 border-blue-200",
          numBadge: "bg-blue-100 text-blue-900",
          specDot: "text-blue-600",
          topBar: "from-blue-500 to-cyan-600",
          tabActive: "bg-blue-600 text-white",
          tabHover: "hover:bg-blue-50 hover:text-blue-700",
        };
      case "rose":
        return {
          cardBorder: "border-rose-200 hover:border-rose-400",
          iconBg: "bg-rose-600 text-white shadow-rose-600/25",
          badgeBg: "bg-rose-50 text-rose-800 border-rose-200",
          numBadge: "bg-rose-100 text-rose-900",
          specDot: "text-rose-600",
          topBar: "from-rose-500 to-pink-600",
          tabActive: "bg-rose-600 text-white",
          tabHover: "hover:bg-rose-50 hover:text-rose-700",
        };
      case "pink":
        return {
          cardBorder: "border-pink-200 hover:border-pink-400",
          iconBg: "bg-pink-600 text-white shadow-pink-600/25",
          badgeBg: "bg-pink-50 text-pink-800 border-pink-200",
          numBadge: "bg-pink-100 text-pink-900",
          specDot: "text-pink-600",
          topBar: "from-pink-500 to-rose-600",
          tabActive: "bg-pink-600 text-white",
          tabHover: "hover:bg-pink-50 hover:text-pink-700",
        };
      default:
        return {
          cardBorder: "border-slate-200 hover:border-slate-400",
          iconBg: "bg-slate-600 text-white shadow-slate-600/25",
          badgeBg: "bg-slate-50 text-slate-800 border-slate-200",
          numBadge: "bg-slate-100 text-slate-900",
          specDot: "text-slate-600",
          topBar: "from-slate-500 to-slate-600",
          tabActive: "bg-slate-600 text-white",
          tabHover: "hover:bg-slate-50 hover:text-slate-700",
        };
    }
  };

  const pillarIcons = {
    automation: HeartPulse,
    agents: Microscope,
    training: GraduationCap,
  };

  return (
    <div className="space-y-20 py-10">
      {/* HERO SECTION */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white p-8 sm:p-14 rounded-3xl border border-emerald-500/30 shadow-2xl relative overflow-hidden">
            {/* Ambient background glows */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                  <HeartPulse className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                  {t.hero.titleStart}{" "}
                  <span className="text-gradient-cyan">{t.hero.titleHighlight}</span>{" "}
                  {t.hero.titleEnd}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  {t.hero.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#consultation-form"
                    className="px-7 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black rounded-xl shadow-lg shadow-emerald-500/25 text-sm transition-all hover:scale-105"
                  >
                    {t.hero.ctaConsultation}
                  </a>
                  <a
                    href={locale === "fa" ? "tel:02188252497" : "tel:+61451410352"}
                    className="px-6 py-4 bg-slate-800/80 border border-slate-700 hover:bg-slate-800 text-white text-sm font-bold rounded-xl flex items-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span dir="ltr">{t.hero.phone}</span>
                  </a>
                </div>
              </div>

              {/* Stats Showcase Box */}
              <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-bold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span>{locale === "en" ? "Healthcare AI Benchmarks" : locale === "fa" ? "شاخص‌های عملکردی سلامت هوشمند" : "مؤشرات الأداء للرعاية الصحية الذكية"}</span>
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {t.hero.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between"
                    >
                      <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                        {stat.value}
                      </div>
                      <div className="text-xs font-bold text-slate-200 mt-1">
                        {stat.label}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                        {stat.desc}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{locale === "en" ? "HIPAA/GDPR/Ministry of Health Compliant & On-Premise Ready" : locale === "fa" ? "مطابق HIPAA/GDPR/وزارت بهداشت و آماده On-Premise" : "متوافق مع HIPAA/GDPR/وزارة الصحة وجاهز للنشر المحلي"}</span>
                  <span className="text-emerald-400 font-mono font-bold">100% Patient Data Sovereignty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PILLARS SECTION WITH TABS */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold shadow-2xs">
            <HeartPulse className="w-4 h-4 text-emerald-700" />
            <span>{t.pillarsSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {t.pillarsSection.title}{" "}
            <span className="text-gradient-cyan">{t.pillarsSection.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            {t.pillarsSection.subtitle}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label={t.pillarsSection.tabLabels.all}>
          <button
            data-tab="all"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isLtr ? "border-l-2" : "border-r-2"} border-transparent bg-emerald-600 text-white`}
            role="tab"
            aria-selected="true"
            aria-controls="panel-all"
            id="tab-all"
          >
            {t.pillarsSection.tabLabels.all}
          </button>
          {t.pillars.map((pillar) => (
            <button
              key={pillar.id}
              data-tab={pillar.id}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isLtr ? "border-l-2" : "border-r-2"} border-transparent bg-slate-100 text-slate-700 hover:bg-slate-200`}
              role="tab"
              aria-selected="false"
              aria-controls={`panel-${pillar.id}`}
              id={`tab-${pillar.id}`}
            >
              {t.pillarsSection.tabLabels[pillar.id as keyof typeof t.pillarsSection.tabLabels] || pillar.title}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div className="space-y-8" role="tabpanel" id="panel-all" aria-labelledby="tab-all">
          {t.pillars.map((pillar, idx) => {
            const style = getPillarStyle(pillar.accentColor);
            const IconComp = pillarIcons[pillar.id as keyof typeof pillarIcons] || HeartPulse;

            return (
              <div
                key={pillar.id}
                id={`panel-${pillar.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${pillar.id}`}
                className={`glass-panel bg-white rounded-3xl border ${style.cardBorder} shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${idx === 0 ? "block" : "hidden"}`}
                data-tab-panel={pillar.id}
              >
                {/* Top Gradient Accent Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${style.topBar}`} />

                <div className="p-6 sm:p-7 lg:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      {/* Header Row: Icon + Number & English Technical Term */}
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className={`p-3 rounded-2xl shadow-md ${style.iconBg} hover:scale-105 transition-transform`}>
                            <IconComp className="w-6 h-6" />
                          </div>
                          <span
                            dir="ltr"
                            className={`px-3 py-1 rounded-xl text-xs font-mono font-extrabold border ${style.badgeBg}`}
                          >
                            {pillar.englishTitle}
                          </span>
                        </div>

                        <span className={`w-10 h-10 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${style.numBadge}`}>
                          {pillar.number}
                        </span>
                      </div>

                      {/* Badge & Tagline */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${style.badgeBg}`}>
                          {pillar.badge}
                        </span>
                        <span className="text-xs text-slate-600 font-medium">{pillar.tagline}</span>
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>

                    {/* Quick Stats / Highlights */}
                    <div className="lg:col-span-5 bg-slate-50/90 p-5 rounded-2xl border border-slate-200/80 space-y-3">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {t.pillarsSection.axesLabels.impact}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        {pillar.businessImpact}
                      </p>
                    </div>
                  </div>

                  {/* 5 Axes Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-slate-100">
                    {[
                      { key: "agents", label: t.pillarsSection.axesLabels.agents, icon: Bot, desc: pillar.agents.desc, items: pillar.agents.items },
                      { key: "multiAgents", label: t.pillarsSection.axesLabels.multiAgents, icon: Users, desc: pillar.multiAgents.desc, items: pillar.multiAgents.items },
                      { key: "processOptimization", label: t.pillarsSection.axesLabels.processOptimization, icon: Cpu, desc: pillar.processOptimization.desc, items: pillar.processOptimization.items },
                      { key: "training", label: t.pillarsSection.axesLabels.training, icon: GraduationCap, desc: pillar.training.desc, items: pillar.training.items },
                      { key: "dashboards", label: t.pillarsSection.axesLabels.dashboards, icon: Target, desc: pillar.dashboards.desc, items: pillar.dashboards.items },
                    ].map((axis, aIdx) => (
                      <div
                        key={axis.key}
                        className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 hover:border-emerald-200 transition-colors group"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`p-2 rounded-xl ${style.iconBg}`}>
                            <axis.icon className="w-4 h-4" />
                          </div>
                          <h4 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 leading-snug">
                            {axis.label}
                          </h4>
                        </div>
                        <p className="text-[10px] text-slate-500 mb-2 leading-snug">
                          {axis.desc}
                        </p>
                        <ul className="space-y-1">
                          {axis.items.slice(0, 2).map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-1.5 text-[10px] text-slate-600 leading-snug">
                              <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${style.specDot}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                          {axis.items.length > 2 && (
                            <li className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium">
                              <span>+{axis.items.length - 2} {locale === "en" ? "more" : locale === "fa" ? "سایر" : "أكثر"}</span>
                            </li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Key Deliverables */}
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                      {t.pillarsSection.axesLabels.deliverables}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {pillar.keyDeliverables.map((deliverable, dIdx) => (
                        <span
                          key={dIdx}
                          className="px-3 py-1.5 bg-slate-50/80 border border-slate-200/60 rounded-xl text-[10px] font-bold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MULTI-AGENT ORCHESTRATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-purple-800 text-xs font-bold shadow-2xs">
            <Users className="w-4 h-4 text-purple-700" />
            <span>{t.multiAgentOrchestration.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {t.multiAgentOrchestration.title}{" "}
            <span className="text-gradient-cyan">{t.multiAgentOrchestration.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            {t.multiAgentOrchestration.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {t.multiAgentOrchestration.steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 hover:border-emerald-300 hover:shadow-lg transition-all space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center font-black text-lg shadow-emerald-500/25">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                    {step.agentName}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                    {step.role}
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.action}
                </p>
              </div>
              {/* Connector line */}
              {idx < t.multiAgentOrchestration.steps.length - 1 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-emerald-300 to-transparent hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold shadow-2xs">
            <Target className="w-4 h-4 text-rose-700" />
            <span>{t.comparison.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {t.comparison.title}{" "}
            <span className="text-gradient-cyan">{t.comparison.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            {t.comparison.subtitle}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm" role="table">
            <thead>
              <tr className="bg-slate-900 text-white text-xs font-bold">
                <th className="p-3 sm:p-4 text-center sticky left-0 z-10">{t.comparison.headers.feature}</th>
                <th className="p-3 sm:p-4 text-center">{t.comparison.headers.traditional}</th>
                <th className="p-3 sm:p-4 text-center">{t.comparison.headers.diginoron}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {t.comparison.rows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                  <td className="p-3 sm:p-4 font-bold text-slate-900 whitespace-nowrap">
                    {row.metric}
                  </td>
                  <td className="p-3 sm:p-4 text-slate-600 text-xs leading-relaxed">
                    {row.traditional}
                  </td>
                  <td className="p-3 sm:p-4 text-emerald-700 text-xs font-medium leading-relaxed">
                    {row.diginoron}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* TECH & SECURITY */}
      <section id="security" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{t.techSecurity.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {t.techSecurity.title}{" "}
            <span className="text-gradient-cyan">{t.techSecurity.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            {t.techSecurity.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.techSecurity.features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-lg transition-all space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-700 shadow-emerald-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base leading-snug">
                  {feature.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold shadow-2xs">
            <FileText className="w-4 h-4 text-amber-700" />
            <span>{t.faq.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {t.faq.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.faq.items.map((item, idx) => (
            <details
              key={idx}
              className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-300 hover:shadow-lg transition-all"
            >
              <summary className="flex items-start gap-3 cursor-pointer list-none font-bold text-slate-900 text-sm leading-snug">
                <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-mono text-xs">
                  {idx + 1}
                </span>
                <span>{item.q}</span>
                <span className="ml-auto flex-shrink-0 text-emerald-500 transition-transform group-open:rotate-180">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </summary>
              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ENTERPRISE LEAD INBOUND FORM */}
      <section id="consultation-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <EnterpriseContactForm locale={locale} initialServiceType="medical-automation" />
      </section>

      {/* GENERAL CONTACT TEASER */}
      <ContactTeaser locale={locale} />

      {/* JSON-LD Structured Data for FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}