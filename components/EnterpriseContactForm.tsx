"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, Sparkles } from "lucide-react";
import { Locale } from "@/lib/i18n";

interface EnterpriseContactFormProps {
  locale?: Locale;
  initialServiceType?: string;
}

export default function EnterpriseContactForm({ locale = "en", initialServiceType = "blueprint" }: EnterpriseContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    serviceType: initialServiceType,
    message: "",
  });

  const getServiceLabel = (type: string) => {
    if (locale === "en") {
      switch (type) {
        case "blueprint":
          return "1. Strategic AI Transformation Blueprint (APQC)";
        case "agents":
          return "2. Custom AI Agents & Multi-Agent Swarms";
        case "bpa":
          return "3. Business Process Automation (BPA)";
        case "implementation":
          return "4. On-Premise Deployment & Infrastructure";
        case "transfer":
          return "5. Technology & Source Code Transfer";
        case "training":
          return "6. Corporate AI Training & Masterclasses";
        case "trade-ai":
          return "7. Smart International Trade AI (End-to-End)";
        case "trade-law":
          return "8. Trade Law & Smart Contract AI";
        case "trade-marketing":
          return "9. Global B2B Trade Marketing & Prospecting";
        case "trade-logistics":
          return "10. Smart Logistics & Customs Clearance AI";
        case "trade-settlement":
          return "11. Trade Finance & Cross-Border Settlement AI";
        case "legal-automation":
          return "12. Law Office Automation (Legal BPA)";
        case "legal-agents":
          return "13. Legal AI Agents & Multi-Agent Swarms";
        case "legal-training":
          return "14. AI Training for Lawyers & Legal Teams";
        case "medical-automation":
          return "15. Medical Practice & Hospital Automation (Healthcare BPA)";
        case "medical-agents":
          return "16. Clinical AI Agents & Multi-Agent Swarms";
        case "medical-training":
          return "17. AI Training for Physicians, Nurses & Hospital Staff";
        case "finance-automation":
          return "18. Banking & Finance Automation (Finance BPA)";
        case "finance-agents":
          return "19. Financial AI Agents & Multi-Agent Swarms";
        case "finance-training":
          return "20. AI Training for Banking & Finance Staff";
        case "beauty-automation":
          return "21. Beauty Salon Reception & Booking Automation (Salon BPA)";
        case "beauty-agents":
          return "22. Beauty Advisor AI Agents & Multi-Agent Swarms";
        case "beauty-training":
          return "23. AI Training for Salon Owners & Beauty Staff";
        case "hotel-automation":
          return "24. Hotel Reception, Direct Booking & Housekeeping Automation (Hotel BPA)";
        case "hotel-agents":
          return "25. Multilingual Concierge & Guest Loyalty AI Agents";
        case "hotel-training":
          return "26. AI Training for Hotel Managers & Front-Desk Staff";
        case "insurance-automation":
          return "27. Policy Issuance, Renewal & Underwriting Automation (Insurance BPA)";
        case "insurance-agents":
          return "28. Claims, Support & Fraud Detection AI Agents";
        case "insurance-training":
          return "29. AI Training for Insurers, Brokers & Agent Networks";
        case "petrochemical-automation":
          return "30. Process Unit Operations, Feed & Energy Optimization (Petrochemical BPA)";
        case "petrochemical-agents":
          return "31. Predictive Maintenance, Repair & Process Safety AI Agents";
        case "petrochemical-training":
          return "32. AI Training for Operators, Technicians & Process Engineers";
        default:
          return type;
      }
    } else if (locale === "ar") {
      switch (type) {
        case "blueprint":
          return "١. إعداد خريطة طريق التحول الذكي (APQC)";
        case "agents":
          return "٢. تصميم وتطوير وكلاء الذكاء الاصطناعي المستقلين";
        case "bpa":
          return "٣. أتمتة العمليات المؤسسية (BPA)";
        case "implementation":
          return "٤. النشر والتثبيت المحلي On-Premise";
        case "transfer":
          return "٥. نقل التكنولوجيا والشيفرة المصدرية";
        case "training":
          return "٦. التدريب والتأهيل المؤسسي للفرق";
        case "trade-ai":
          return "٧. التحول الذكي الشامل للتجارة الدولية";
        case "trade-law":
          return "٨. القانون التجاري والعقود الذكية بالذكاء الاصطناعي";
        case "trade-marketing":
          return "٩. التسويق الذكي واستكشاف الأسواق والمشترين الدوليين";
        case "trade-logistics":
          return "١٠. اللوجستيات الذكية والتخليص الجمركي وتصنيف HS";
        case "trade-settlement":
          return "١١. التمويل والتسوية المالية الدولية الذكية";
        case "legal-automation":
          return "١٢. أتمتة مكتب المحاماة (Legal BPA)";
        case "legal-agents":
          return "١٣. وكلاء الذكاء الاصطناعي القانونيين وأنظمة الوكلاء المتعددين";
        case "legal-training":
          return "١٤. تدريب الذكاء الاصطناعي للمحامين والفرق القانونية";
        case "medical-automation":
          return "١٥. أتمتة الممارسة الطبية والمستشفى (Healthcare BPA)";
        case "medical-agents":
          return "١٦. وكلاء الذكاء الاصطناعي السريريين وأنظمة الوكلاء المتعددين";
        case "medical-training":
          return "١٧. تدريب الذكاء الاصطناعي للأطباء، الممرضين وكادر المستشفى";
        case "finance-automation":
          return "١٨. أتمتة البنوك والمؤسسات المالية (Finance BPA)";
        case "finance-agents":
          return "١٩. وكلاء الذكاء الاصطناعي الماليون وأنظمة الوكلاء المتعددة";
        case "finance-training":
          return "٢٠. تدريب الذكاء الاصطناعي للكادر البنكي والمالي";
        case "beauty-automation":
          return "٢١. أتمتة الاستقبال والحجز لصالونات التجميل (Salon BPA)";
        case "beauty-agents":
          return "٢٢. وكلاء الاستشارات التجميلية وأنظمة الوكلاء المتعددة";
        case "beauty-training":
          return "٢٣. تدريب الذكاء الاصطناعي لمالكي الصالونات وفرق التجميل";
        case "hotel-automation":
          return "٢٤. أتمتة استقبال وحجز وخدمة الغرف في الفنادق (Hotel BPA)";
        case "hotel-agents":
          return "٢٥. وكلاء الكونسيرج متعددي اللغات وولاء الضيوف";
        case "hotel-training":
          return "٢٦. تدريب الذكاء الاصطناعي لمديري الفنادق وموظفي الاستقبال";
        case "insurance-automation":
          return "٢٧. أتمتة إصدار وتجديد وثائق التأمين والاكتتاب (Insurance BPA)";
        case "insurance-agents":
          return "٢٨. وكلاء المطالبات والدعم وكشف الاحتيال";
        case "insurance-training":
          return "٢٩. تدريب الذكاء الاصطناعي لشركات التأمين والوسطاء وشبكات الوكلاء";
        case "petrochemical-automation":
          return "٣٠. تحسين عمليات الوحدات واللقيم والطاقة في البتروكيماويات (Petrochemical BPA)";
        case "petrochemical-agents":
          return "٣١. وكلاء الصيانة التنبؤية والإصلاح وسلامة العمليات";
        case "petrochemical-training":
          return "٣٢. تدريب الذكاء الاصطناعي للمشغلين والفنيين ومهندسي العمليات";
        default:
          return type;
      }
    } else {
      switch (type) {
        case "blueprint":
          return "۱. طراحی سند راهبردی هوشمندسازی سازمانی و اطلس بهبود (APQC)";
        case "agents":
          return "۲. طراحی هوش مصنوعی و ایجنت‌های سازمانی (AI Agents)";
        case "bpa":
          return "۳. هوشمندسازی و اتوماسیون فرآیندهای کسب‌وکار (BPA)";
        case "implementation":
          return "۴. پیاده‌سازی و استقرار On-Premise";
        case "transfer":
          return "۵. انتقال تکنولوژی و سورس‌کد به سازمان";
        case "training":
          return "۶. کارگاه‌ها و آموزش‌های تخصصی سازمانی";
        case "trade-ai":
          return "۷. هوشمندسازی جامع بازرگانی و تجارت بین‌الملل";
        case "trade-law":
          return "۸. حقوق تجارت، تحریم‌ها و قراردادهای بین‌المللی با هوش مصنوعی";
        case "trade-marketing":
          return "۹. بازاریابی صادراتی و کشف خریداران جهانی با هوش مصنوعی";
        case "trade-logistics":
          return "۱۰. لجستیک، ترخیص کالا و کدهای تعرفه گمرکی هوشمند (HS Code)";
        case "trade-settlement":
          return "۱۱. تسویه مالی، مدیریت ارزی و LC با هوش مصنوعی";
        case "legal-automation":
          return "۱۲. اتوماسیون دفتر وکالت (Legal BPA)";
        case "legal-agents":
          return "۱۳. ایجنت‌های حقوقی و مولتی‌ایجنت‌های تخصصی وکالت";
        case "legal-training":
          return "۱۴. آموزش هوش مصنوعی برای وکلا و تیم‌های حقوقی";
        case "medical-automation":
          return "۱۵. اتوماسیون مطب، بیمارستان و مراکز درمانی (Healthcare BPA)";
        case "medical-agents":
          return "۱۶. ایجنت‌های پزشکی و مولتی‌ایجنت‌های تخصصی بالینی";
        case "medical-training":
          return "۱۷. آموزش هوش مصنوعی برای پزشکان، پرستاران و کادر بیمارستان";
        case "finance-automation":
          return "۱۸. اتوماسیون بانک و مؤسسه مالی (Finance BPA)";
        case "finance-agents":
          return "۱۹. ایجنت‌های مالی و مولتی‌ایجنت‌های تخصصی بانکداری";
        case "finance-training":
          return "۲۰. آموزش هوش مصنوعی برای کادر بانکی و مالی";
        case "beauty-automation":
          return "۲۱. پذیرش و نوبت‌دهی هوشمند سالن زیبایی (Salon BPA)";
        case "beauty-agents":
          return "۲۲. ایجنت‌های مشاور زیبایی و مولتی‌ایجنت‌های تخصصی";
        case "beauty-training":
          return "۲۳. آموزش هوش مصنوعی برای مالکان و کادر سالن‌های زیبایی";
        case "hotel-automation":
          return "۲۴. پذیرش، رزرو مستقیم و خانه‌داری هوشمند هتل (Hotel BPA)";
        case "hotel-agents":
          return "۲۵. ایجنت‌های کنسیرژ چندزبانه و بازگردانی مهمان";
        case "hotel-training":
          return "۲۶. آموزش هوش مصنوعی برای مدیران و کادر پذیرش هتل";
        case "insurance-automation":
          return "۲۷. صدور، تمدید و پذیره‌نویسی خودکار بیمه‌نامه (Insurance BPA)";
        case "insurance-agents":
          return "۲۸. ایجنت‌های خسارت، پشتیبانی و کشف تقلب بیمه";
        case "insurance-training":
          return "۲۹. آموزش هوش مصنوعی برای شرکت‌های بیمه، کارگزاری‌ها و شبکه فروش بیمه";
        case "petrochemical-automation":
          return "۳۰. بهینه‌سازی عملیات واحدها، خوراک و انرژی پتروشیمی (Petrochemical BPA)";
        case "petrochemical-agents":
          return "۳۱. ایجنت‌های نگهداری پیش‌بینانه، تعمیرات و ایمنی فرایند";
        case "petrochemical-training":
          return "۳۲. آموزش هوش مصنوعی برای اپراتورها، تکنسین‌ها و مهندسان فرایند";
        default:
          return type;
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone) return;
    setLoading(true);

    const now = new Date().toISOString();

    try {
      // 1. Direct AJAX to FormSubmit
      await fetch("https://formsubmit.co/ajax/diginoron@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `[DigiNoron - Enterprise (${locale.toUpperCase()})] Inbound: ${formData.name} (${formData.company || "Org"})`,
          _template: "table",
          _captcha: "false",
          "Submitted At": now,
          "Form Type": `Enterprise AI Inbound Form (${locale})`,
          "Representative": formData.name,
          "Organization / Company": formData.company || "N/A",
          "Direct Phone": formData.phone,
          "Selected Service": getServiceLabel(formData.serviceType),
          "Project Requirements": formData.message || "N/A",
        }),
      });

      // 2. Backup to Next.js API
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.name} (${formData.company || "No Company"})`,
          company: formData.company,
          phone: formData.phone,
          serviceType: getServiceLabel(formData.serviceType),
          message: formData.message,
          formType: `Enterprise AI Form (${locale})`,
        }),
      }).catch((err) => console.log("Backup API notice:", err));

    } catch (err) {
      console.error("Enterprise Form submit error:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-12 border border-cyan-500/30 shadow-2xl relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {locale === "en" ? "Initial Assessment & Free Enterprise Advisory" : locale === "fa" ? "ارزیابی اولیه و جلسه مشاوره رایگان سازمانی" : "تقييم أولي واستشارة مؤسسية مجانية"}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black">
          {locale === "en" ? "Ready to Transform Your Organization with AI?" : locale === "fa" ? "آماده هوشمندسازی سازمان خود هستید؟" : "هل أنتم مستعدون لقيادة التحول الذكي في مؤسستكم؟"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {locale === "en" ? "Provide your organization details and our senior AI architects will arrange an exploratory discovery session within 48 hours." : locale === "fa" ? "مشخصات سازمان خود را وارد کنید تا کارشناسان ارشد هوش مصنوعی دیجی نورون جهت بررسی فرآیندها و برگزاری جلسه دمو با شما تماس بگیرند." : "أدخل بيانات مؤسستك وسيتواصل معك كبار مهندسي الذكاء الاصطناعي لجدولة جلسة تشخيصية وعرض حي."}
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-slate-950/80 border border-slate-800 p-6 sm:p-8 rounded-2xl">
        {submitted ? (
          <div className="text-center py-10 space-y-4 animate-in fade-in">
            <CheckCircle2 className="w-14 h-14 text-cyan-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">
              {locale === "en" ? "Inquiry Registered Successfully!" : locale === "fa" ? "درخواست شما با موفقیت ثبت شد!" : "تم تسجيل طلبكم بنجاح!"}
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {locale === "en" ? "Our enterprise transformation team will contact you directly to schedule an architecture session." : locale === "fa" ? "کارشناسان دپارتمان هوشمندسازی سازمانی دیجی نورون ظرف ۲۴ الی ۴۸ ساعت آینده جهت هماهنگی جلسه با شما تماس خواهند گرفت." : "سيتواصل معكم فريق التحول المؤسسي في ديجي نورون لترتيب موعد الجلسة الفنية."}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", company: "", phone: "", serviceType: "blueprint", message: "" });
              }}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-xl text-xs font-bold transition-all pt-2"
            >
              {locale === "en" ? "Register Another Inquiry" : locale === "fa" ? "ثبت درخواست دیگر" : "تسجيل طلب آخر"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {locale === "en" ? "Representative Name" : locale === "fa" ? "نام و نام خانوادگی نماینده" : "اسم الممثل أو المسؤول"} <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={locale === "en" ? "e.g., Jane Doe" : locale === "fa" ? "مثال: علی احمدی" : "مثال: عبد الله السالم"}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {locale === "en" ? "Organization / Company Name" : locale === "fa" ? "نام شرکت / سازمان" : "اسم المؤسسة أو الشركة"} <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder={locale === "en" ? "e.g., Acme Technologies" : locale === "fa" ? "مثال: پتروشیمی / هلدینگ ..." : "مثال: شركة الابتكار المتقدمة"}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {locale === "en" ? "Direct Telephone / Mobile" : locale === "fa" ? "شماره تماس مستقیم یا همراه" : "رقم الهاتف المباشر أو المحمول"} <span className="text-rose-400">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder={locale === "en" ? "+1 234 567 8900" : "۰۹۱۲۳۴۵۶۷۸۹"}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono text-left"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {locale === "en" ? "Primary Service of Interest" : locale === "fa" ? "حوزه خدمت مورد نظر" : "الخدمة الأساسية المطلوبة"}
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="blueprint">
                  {locale === "en" ? "1. Strategic AI Transformation Roadmap (APQC)" : locale === "fa" ? "۱. طراحی سند راهبردی هوشمندسازی سازمانی (APQC)" : "١. إعداد خريطة طريق التحول الذكي (APQC)"}
                </option>
                <option value="agents">
                  {locale === "en" ? "2. Custom AI Agents & Multi-Agent Swarms" : locale === "fa" ? "۲. طراحی هوش مصنوعی و ایجنت‌های سازمانی (AI Agents)" : "٢. تطوير وكلاء الذكاء الاصطناعي المستقلين"}
                </option>
                <option value="bpa">
                  {locale === "en" ? "3. Business Process Automation (BPA)" : locale === "fa" ? "۳. هوشمندسازی و اتوماسیون فرآیندهای کسب‌وکار (BPA)" : "٣. أتمتة العمليات التجارية (BPA)"}
                </option>
                <option value="implementation">
                  {locale === "en" ? "4. On-Premise Deployment & Infrastructure" : locale === "fa" ? "۴. پیاده‌سازی و استقرار On-Premise" : "٤. النشر والتثبيت المحلي On-Premise"}
                </option>
                <option value="transfer">
                  {locale === "en" ? "5. Technology & Source Code Transfer" : locale === "fa" ? "۵. انتقال تکنولوژی و سورس‌کد به سازمان" : "٥. نقل التكنولوجيا والشيفرة المصدرية"}
                </option>
                <option value="training">
                  {locale === "en" ? "6. Corporate AI Training & Masterclasses" : locale === "fa" ? "۶. کارگاه‌ها و آموزش‌های تخصصی سازمانی" : "٦. التدريب والتأهيل المؤسسي للفرق"}
                </option>
                <option value="trade-ai">
                  {locale === "en" ? "7. Smart International Trade AI (End-to-End)" : locale === "fa" ? "۷. هوشمندسازی جامع بازرگانی و تجارت بین‌الملل" : "٧. التحول الذكي الشامل للتجارة الدولية"}
                </option>
                <option value="trade-law">
                  {locale === "en" ? "8. Trade Law & Smart Contract AI" : locale === "fa" ? "۸. حقوق تجارت، تحریم‌ها و قراردادهای بین‌المللی با هوش مصنوعی" : "٨. القانون التجاري وعقود التجارة بالذكاء الاصطناعي"}
                </option>
                <option value="trade-marketing">
                  {locale === "en" ? "9. Global B2B Trade Marketing & Prospecting" : locale === "fa" ? "۹. بازاریابی صادراتی و کشف خریداران جهانی با هوش مصنوعی" : "٩. التسويق الذكي واستكشاف الأسواق والمشترين الدوليين"}
                </option>
                <option value="trade-logistics">
                  {locale === "en" ? "10. Smart Logistics & Customs Clearance AI" : locale === "fa" ? "۱۰. لجستیک، ترخیص کالا و کدهای تعرفه گمرکی هوشمند (HS Code)" : "١٠. اللوجستيات الذكية والتخليص الجمركي وتصنيف HS"}
                </option>
                <option value="trade-settlement">
                  {locale === "en" ? "11. Trade Finance & Cross-Border Settlement AI" : locale === "fa" ? "۱۱. تسویه مالی، مدیریت ارزی و LC با هوش مصنوعی" : "١١. التمويل والتسوية المالية الدولية الذكية"}
                </option>
                <option value="legal-automation">
                  {locale === "en" ? "12. Law Office Automation (Legal BPA)" : locale === "fa" ? "۱۲. اتوماسیون دفتر وکالت (Legal BPA)" : "١٢. أتمتة مكتب المحاماة (Legal BPA)"}
                </option>
                <option value="legal-agents">
                  {locale === "en" ? "13. Legal AI Agents & Multi-Agent Swarms" : locale === "fa" ? "۱۳. ایجنت‌های حقوقی و مولتی‌ایجنت‌های تخصصی وکالت" : "١٣. وكلاء الذكاء الاصطناعي القانونيين وأنظمة الوكلاء المتعددين"}
                </option>
                <option value="legal-training">
                  {locale === "en" ? "14. AI Training for Lawyers & Legal Teams" : locale === "fa" ? "۱۴. آموزش هوش مصنوعی برای وکلا و تیم‌های حقوقی" : "١٤. تدريب الذكاء الاصطناعي للمحامين والفرق القانونية"}
                </option>
                <option value="medical-automation">
                  {locale === "en" ? "15. Medical Practice & Hospital Automation (Healthcare BPA)" : locale === "fa" ? "۱۵. اتوماسیون مطب، بیمارستان و مراکز درمانی (Healthcare BPA)" : "١٥. أتمتة الممارسة الطبية والمستشفى (Healthcare BPA)"}
                </option>
                <option value="medical-agents">
                  {locale === "en" ? "16. Clinical AI Agents & Multi-Agent Swarms" : locale === "fa" ? "۱۶. ایجنت‌های پزشکی و مولتی‌ایجنت‌های تخصصی بالینی" : "١٦. وكلاء الذكاء الاصطناعي السريريين وأنظمة الوكلاء المتعددين"}
                </option>
                <option value="medical-training">
                  {locale === "en" ? "17. AI Training for Physicians, Nurses & Hospital Staff" : locale === "fa" ? "۱۷. آموزش هوش مصنوعی برای پزشکان، پرستاران و کادر بیمارستان" : "١٧. تدريب الذكاء الاصطناعي للأطباء، الممرضين وكادر المستشفى"}
                </option>
                <option value="finance-automation">
                  {locale === "en" ? "18. Banking & Finance Automation (Finance BPA)" : locale === "fa" ? "۱۸. اتوماسیون بانک و مؤسسه مالی (Finance BPA)" : "١٨. أتمتة البنوك والمؤسسات المالية (Finance BPA)"}
                </option>
                <option value="finance-agents">
                  {locale === "en" ? "19. Financial AI Agents & Multi-Agent Swarms" : locale === "fa" ? "۱۹. ایجنت‌های مالی و مولتی‌ایجنت‌های تخصصی بانکداری" : "١٩. وكلاء الذكاء الاصطناعي الماليون وأنظمة الوكلاء المتعددة"}
                </option>
                <option value="finance-training">
                  {locale === "en" ? "20. AI Training for Banking & Finance Staff" : locale === "fa" ? "۲۰. آموزش هوش مصنوعی برای کادر بانکی و مالی" : "٢٠. تدريب الذكاء الاصطناعي للكادر البنكي والمالي"}
                </option>
                <option value="beauty-automation">
                  {locale === "en" ? "21. Beauty Salon Reception & Booking Automation (Salon BPA)" : locale === "fa" ? "۲۱. پذیرش و نوبت‌دهی هوشمند سالن زیبایی (Salon BPA)" : "٢١. أتمتة الاستقبال والحجز لصالونات التجميل (Salon BPA)"}
                </option>
                <option value="beauty-agents">
                  {locale === "en" ? "22. Beauty Advisor AI Agents & Multi-Agent Swarms" : locale === "fa" ? "۲۲. ایجنت‌های مشاور زیبایی و مولتی‌ایجنت‌های تخصصی" : "٢٢. وكلاء الاستشارات التجميلية وأنظمة الوكلاء المتعددة"}
                </option>
                <option value="beauty-training">
                  {locale === "en" ? "23. AI Training for Salon Owners & Beauty Staff" : locale === "fa" ? "۲۳. آموزش هوش مصنوعی برای مالکان و کادر سالن‌های زیبایی" : "٢٣. تدريب الذكاء الاصطناعي لمالكي الصالونات وفرق التجميل"}
                </option>
                <option value="hotel-automation">
                  {locale === "en" ? "24. Hotel Reception, Direct Booking & Housekeeping Automation (Hotel BPA)" : locale === "fa" ? "۲۴. پذیرش، رزرو مستقیم و خانه‌داری هوشمند هتل (Hotel BPA)" : "٢٤. أتمتة استقبال وحجز وخدمة الغرف في الفنادق (Hotel BPA)"}
                </option>
                <option value="hotel-agents">
                  {locale === "en" ? "25. Multilingual Concierge & Guest Loyalty AI Agents" : locale === "fa" ? "۲۵. ایجنت‌های کنسیرژ چندزبانه و بازگردانی مهمان" : "٢٥. وكلاء الكونسيرج متعددي اللغات وولاء الضيوف"}
                </option>
                <option value="hotel-training">
                  {locale === "en" ? "26. AI Training for Hotel Managers & Front-Desk Staff" : locale === "fa" ? "۲۶. آموزش هوش مصنوعی برای مدیران و کادر پذیرش هتل" : "٢٦. تدريب الذكاء الاصطناعي لمديري الفنادق وموظفي الاستقبال"}
                </option>
                <option value="insurance-automation">
                  {locale === "en" ? "27. Policy Issuance, Renewal & Underwriting Automation (Insurance BPA)" : locale === "fa" ? "۲۷. صدور، تمدید و پذیره‌نویسی خودکار بیمه‌نامه (Insurance BPA)" : "٢٧. أتمتة إصدار وتجديد وثائق التأمين والاكتتاب (Insurance BPA)"}
                </option>
                <option value="insurance-agents">
                  {locale === "en" ? "28. Claims, Support & Fraud Detection AI Agents" : locale === "fa" ? "۲۸. ایجنت‌های خسارت، پشتیبانی و کشف تقلب بیمه" : "٢٨. وكلاء المطالبات والدعم وكشف الاحتيال"}
                </option>
                <option value="insurance-training">
                  {locale === "en" ? "29. AI Training for Insurers, Brokers & Agent Networks" : locale === "fa" ? "۲۹. آموزش هوش مصنوعی برای شرکت‌های بیمه، کارگزاری‌ها و شبکه فروش بیمه" : "٢٩. تدريب الذكاء الاصطناعي لشركات التأمين والوسطاء وشبكات الوكلاء"}
                </option>
                <option value="petrochemical-automation">
                  {locale === "en" ? "30. Process Unit Operations, Feed & Energy Optimization (Petrochemical BPA)" : locale === "fa" ? "۳۰. بهینه‌سازی عملیات واحدها، خوراک و انرژی پتروشیمی (Petrochemical BPA)" : "٣٠. تحسين عمليات الوحدات واللقيم والطاقة في البتروكيماويات (Petrochemical BPA)"}
                </option>
                <option value="petrochemical-agents">
                  {locale === "en" ? "31. Predictive Maintenance, Repair & Process Safety AI Agents" : locale === "fa" ? "۳۱. ایجنت‌های نگهداری پیش‌بینانه، تعمیرات و ایمنی فرایند" : "٣١. وكلاء الصيانة التنبؤية والإصلاح وسلامة العمليات"}
                </option>
                <option value="petrochemical-training">
                  {locale === "en" ? "32. AI Training for Operators, Technicians & Process Engineers" : locale === "fa" ? "۳۲. آموزش هوش مصنوعی برای اپراتورها، تکنسین‌ها و مهندسان فرایند" : "٣٢. تدريب الذكاء الاصطناعي للمشغلين والفنيين ومهندسي العمليات"}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {locale === "en" ? "Brief Problem Statement / Objective" : locale === "fa" ? "شرح خلاصه چالش یا فرآیند مدنظر جهت هوشمندسازی" : "نبذة عن التحديات أو العمليات المراد أتمتتها"}
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={locale === "en" ? "Outline your operational goals, bottlenecks, or preferred tech stack..." : locale === "fa" ? "توضیح مختصری از اهداف، تعداد کاربران یا سیستم‌های فعلی سازمان..." : "توضيح موجز للأهداف التشغيلية أو الأنظمة الحالية..."}
                className="w-full px-3.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{locale === "en" ? "Submitting..." : locale === "fa" ? "در حال ثبت درخواست..." : "جارٍ الإرسال..."}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{locale === "en" ? "Submit Enterprise Request" : locale === "fa" ? "ثبت درخواست جلسه مشاوره سازمانی" : "إرسال طلب الاستشارة المؤسسية"}</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
