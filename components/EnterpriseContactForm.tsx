"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, Sparkles } from "lucide-react";
import { Locale } from "@/lib/i18n";

interface EnterpriseContactFormProps {
  locale?: Locale;
  initialServiceType?: string;
}

export default function EnterpriseContactForm({ locale = "en", initialServiceType = "blueprint" }: EnterpriseContactFormProps) {
  // Service dropdown was simplified to 3 options; legacy industry-specific
  // initialServiceType values (e.g. "medical-automation") map onto them.
  const initialType = initialServiceType?.includes("training") ? "training" : "enterprise";
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    serviceType: initialType,
    message: "",
  });

  const getServiceLabel = (type: string) => {
    if (locale === "en") {
      switch (type) {
        case "training":
          return "Corporate AI Training";
        case "consultation":
          return "Initial Consultation Session";
        default:
          return "Enterprise AI Solutions";
      }
    } else if (locale === "ar") {
      switch (type) {
        case "training":
          return "التدريب المؤسسي";
        case "consultation":
          return "طلب جلسة أولية";
        default:
          return "الحلول الذكية المؤسسية";
      }
    } else {
      switch (type) {
        case "training":
          return "آموزش سازمانی";
        case "consultation":
          return "درخواست جلسه اولیه";
        default:
          return "هوشمندسازی سازمانی";
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.phone) {
      setError(locale === "en" ? "Phone number is required." : locale === "ar" ? "الرجاء إدخال رقم الهاتف." : "لطفاً شماره تماس را وارد نمایید.");
      return;
    }

    setLoading(true);

    const now = new Date().toISOString();
    let formSubmitOk = false;
    let apiOk = false;

    // 1. Direct AJAX to FormSubmit
    try {
      const fsRes = await fetch("https://formsubmit.co/ajax/diginoron@gmail.com", {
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
      const fsData = await fsRes.json().catch(() => null);
      formSubmitOk = fsRes.ok && fsData?.success !== "false" && fsData?.success !== false;
      if (!formSubmitOk) {
        console.error("Enterprise FormSubmit rejected:", JSON.stringify(fsData));
      }
    } catch (err) {
      console.error("Enterprise Form submit error:", err);
    }

    // 2. Backup to Next.js API
    try {
      const apiRes = await fetch("/api/contact", {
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
      });
      const apiData = await apiRes.json().catch(() => null);
      apiOk = apiRes.ok && apiData?.success !== false;
      if (!apiOk) {
        console.error("Enterprise Backup API returned error:", JSON.stringify(apiData));
      }
    } catch (err) {
      console.log("Enterprise Backup API notice:", err);
    }

    setLoading(false);

    if (formSubmitOk || apiOk) {
      setSubmitted(true);
    } else {
      setError(
        locale === "en"
          ? "Failed to send your request. Please try again or contact us directly."
          : locale === "ar"
            ? "فشل إرسال طلبك. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة."
            : "ارسال درخواست با مشکل مواجه شد. لطفاً دوباره تلاش کنید یا مستقیماً با ما تماس بگیرید."
      );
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
        {error && (
          <div className="rounded-xl bg-rose-50/20 p-4 border border-rose-500/30 text-sm text-rose-400 text-center">
            {error}
          </div>
        )}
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
                setFormData({ name: "", company: "", phone: "", serviceType: initialType, message: "" });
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
                <option value="enterprise">
                  {locale === "en" ? "Enterprise AI Solutions" : locale === "fa" ? "هوشمندسازی سازمانی" : "الحلول الذكية المؤسسية"}
                </option>
                <option value="training">
                  {locale === "en" ? "Corporate AI Training" : locale === "fa" ? "آموزش سازمانی" : "التدريب المؤسسي"}
                </option>
                <option value="consultation">
                  {locale === "en" ? "Initial Consultation Session" : locale === "fa" ? "درخواست جلسه اولیه" : "طلب جلسة أولية"}
                </option>              </select>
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
