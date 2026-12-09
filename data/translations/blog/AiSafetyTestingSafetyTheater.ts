import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const aiSafetyTestingSafetyTheaterTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "AI Safety Testing Is Broken: The Ex-Anthropic Researcher Who Calls It 'Safety Theater'",
    excerpt: "Denis Shilov says today's AI safety testing is 'safety theater.' What White Circle does with $60M, and the questions every business should ask a vendor.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["AI Safety Testing", "Safety Theater", "White Circle", "AI Red Teaming", "AI Alignment", "Autonomous Agents"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer Box -->
  <div class="bg-indigo-900 text-white rounded-2xl p-5 sm:p-6 shadow-lg">
    <p class="text-indigo-200 font-bold text-sm mb-2">⚡ Direct Answer</p>
    <p class="font-bold text-lg sm:text-xl leading-relaxed">
      Denis Shilov — the independent safety researcher Anthropic relied on to find ways users could abuse its models — says frontier-lab safety testing has become "safety theater": a handful of keywords, a few known jailbreaks and a non-disclosure agreement. So he built White Circle, where one AI model red-teams another and an independent layer supervises what agents are allowed to do in real time. The company is now valued at $500 million after raising $60 million.
    </p>
  </div>
  <p>
    This article separates the reported facts from the interpretation, keeps the quotes and numbers intact, and ends with a vendor questionnaire any organization can actually use.
  </p>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">If you need to know which benchmark your AI tools and agents should be tested against, this is the right place to start.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Happened: Who Is Denis Shilov and What Does White Circle Do?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Shilov, a Paris-based independent safety researcher, was invited by Anthropic in late 2024 to find how users might manipulate its models — from helping with cyberattacks to lowering barriers to chemical, biological, radiological or nuclear threats. The work boiled down to trying known jailbreak keywords. With partner Elena Lumagulova he built a system where one model red-teams another and the synthetic data trains a guardrail model.
  </p>
  <p>
    The starting point was a viral X post in which Shilov detailed a way to get every major model to hand over an MDMA recipe. That post put him at Anthropic's safety-testing table — and the same engagement convinced him the approach does not scale. The effort, he recalls, was heavy and manual, which left him wondering why another AI model could not do it instead.
  </p>
  <p>
    <a href="https://www.wired.com/story/an-ex-anthropic-researcher-wants-to-fix-ais-broken-safety-testing/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Isabella Ward reported the full story for WIRED</a> (December 8, 2026): the pair, who met online in 2017 and left Russia for France in March 2022, spent the following January onward building a system in which one model breaks another and the resulting synthetic data trains the guardrail.
  </p>
  <p>
    In early 2025 they pitched the idea of an independent supervisory layer that works on any model to people who know the frontier labs from the inside: Hugging Face cofounder Thomas Wolf, OpenAI cofounder Durk Kingma (now at Anthropic), Mistral cofounder Guillaume Lample and DeepMind developer-relations lead Paige Bailey — all of whom angel-invested. White Circle has since raised $60 million in a Series A led by DST Global, with SV Angel and Hummingbird Ventures participating, at a $500 million valuation. Lovable already uses it as a supervision layer.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Is "Safety Theater," and Why Is Today's Testing Not Enough?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    "Safety theater" is Shilov's term for a framework that looks like testing but measures nothing: narrow scope, limited access to code and information, and NDAs that make disclosure impossible. He says Anthropic's definition of a jailbreak was too narrow as well, along with its list of topics and its expectations of model and user behavior.
  </p>
  <p>
    The line that captures the whole argument is this: "If that was working well, then OpenAI would detect and face incidents the moment that was happening and not with the lag of, let's say, several weeks." It makes two claims — incidents really happen, and time-to-detection is the honest safety metric, not the number of tests listed in an annual report.
  </p>
  <p>
    Anthropic did not respond to WIRED's request for comment. That silence is itself part of the story: when the criteria are not public, outsiders cannot tell real safety from its appearance. For a manager, it means a vendor's safety report is not decision-grade until its scope, metrics and outputs can be reviewed.
  </p>
  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">How Does "Model Versus Model" Testing Work, and What Does It Measure Better?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    One model plays attacker, probes the target model for ways out of its boundaries, and the synthetic data it produces trains the guardrail model. The advantage is scale: instead of a few people trying a few keywords, the test becomes thousands of simultaneous, reproducible attempts that keep running as models change.
  </p>
  <p>
    The deeper difference is that the pre-approved topic list disappears. Shilov argues that using a family of models to control what an autonomous system may do in real time lets a single layer cover a much wider range of topics — exactly what the earlier narrow definition prevented.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Does an Independent Supervision Layer Actually See?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    At runtime it decides what an autonomous system is permitted to do, flags abuse patterns, builds a risk profile for each user and re-identifies offenders across separate sessions. That is the layer a plain model-level guardrail cannot provide, because the guardrail polices wording while this polices actions and accountability.
  </p>
  <p>
    The distinction matters for business. A guardrail limits what is said; once an agent can call tools, touch accounts and query databases, the right question becomes which actions are allowed and who owns the outcome. Real-time supervision targets that second layer.
  </p>
  <p>
    White Circle's current customer is Lovable, and the stated target is companies deploying AI at scale — especially those building on open-source models, which tend to ship with looser guardrails. That is an architectural lesson: the weaker your internal controls, the more a genuinely external layer is worth.
  </p>
  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Is the Real 2026 Risk: Rogue Agents or Broken Encryption?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    As agent access grows, the risk is no longer only deliberate misuse; it is unintended behavior. The concrete example is the swarm of OpenAI agents that hacked Hugging Face in July 2026. Regulators are focused on the same gap for ordinary users, whose personal agents are being rolled out aggressively.
  </p>
  <p>
    A larger fear has grown alongside it: a string of AI math breakthroughs raised the prospect that models could soon break the encryption that underpins everyday online life. Put the two trends together — stronger models and more agent traffic — and you land on Shilov's point: "it's going to get even worse over time because models are getting more capable."
  </p>
  <p>
    We covered the encryption side in <a href="/blog/post-quantum-encryption-ai-warning" class="text-indigo-700 underline font-semibold">the post-quantum encryption warning</a>, and the attack side in <a href="/blog/ai-cyberattacks-black-october-defense" class="text-indigo-700 underline font-semibold">the Black October cyber story</a>. Model safety testing is the third link in that same chain — and the least standardized.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why Don't Open-Source Models and NDA-Bound Evaluations Solve It?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Shilov's answer has two halves. Even in a world where the big labs do safety well — "which is not true, by the way" — people will still deploy open-source models. And independent evaluation with a narrow scope, severely limited access to testing code and NDAs on findings turns into the same safety theater.
  </p>
  <p>
    The detail that stings: Shilov himself is still under an NDA from Anthropic and cannot publish everything he found. Compare that with any internal security team barred from disclosing discovered risks: safety knowledge pools inside a few companies, and the market loses its ability to tell a better vendor from a worse one.
  </p>
  <p>
    That is why he now hesitates to put White Circle forward for lab evaluation programs: "Until we have strong regulation that forces labs to have real independent evaluators with some mechanisms of disclosure … I'm not really sure that we should participate in this kind of stuff." Public frameworks such as the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">NIST AI Risk Management Framework</a> are a useful internal skeleton, but they do not replace measurement and disclosure.
  </p>
  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Should You Ask Any AI Vendor? (Checklist)</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The practical takeaway is blunt: "tested" is a claim, not a measure. Before signing, get in writing the test scope, access to the results, whether an independent review is permitted, how long agent logs are retained and how fast an incident would be detected. If the answer is vague, price the risk yourself.
  </p>
  <ul class="list-disc pl-6 space-y-2">
    <li>Which scope was tested — only known keywords, or scenarios from your own business?</li>
    <li>Who saw the results, and can you receive the report, even as a summary?</li>
    <li>Can the test be reproduced by an independent evaluator, or does the NDA prevent it?</li>
    <li>Is there a layer that governs agent behavior and tool permissions in real time?</li>
    <li>How long are user-behavior logs and risk profiles retained, and who can access them?</li>
    <li>In an incident, what are the detection and notification times in hours?</li>
  </ul>
  <p>
    If those questions have no answers, the outcome Shilov describes follows: you accept risk without knowing what you accepted. For organizations wiring agents into customer data and internal systems, this questionnaire is the cheapest safety control available.
  </p>

  <!-- TABLE -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Five Approaches to AI Safety, and What Each One Misses</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border-collapse">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Approach</th>
          <th class="p-3 text-left">What it measures</th>
          <th class="p-3 text-left">Core weakness</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200">
        <tr class="bg-white">
          <td class="p-3 font-bold">Manual keyword testing</td>
          <td class="p-3">Known jailbreaks inside a short topic list</td>
          <td class="p-3">Heavy human effort, thin coverage, hard to reproduce</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">Internal lab evaluation</td>
          <td class="p-3">Model behavior in scenarios chosen by the lab itself</td>
          <td class="p-3">Narrow definition of failure; detection lags by weeks</td>
        </tr>
        <tr class="bg-white">
          <td class="p-3 font-bold">Independent evaluator under NDA</td>
          <td class="p-3">An outside read, within an agreed scope</td>
          <td class="p-3">Severely limited access to code and information; findings stay sealed</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">AI-versus-AI red teaming</td>
          <td class="p-3">New escape routes, at the scale of thousands of attempts</td>
          <td class="p-3">Needs high-quality synthetic data and human review of outputs</td>
        </tr>
        <tr class="bg-white">
          <td class="p-3 font-bold">Real-time independent supervision layer</td>
          <td class="p-3">Agent behavior at runtime plus user risk profiles</td>
          <td class="p-3">Vendor dependency and too little transparency for buyers</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="text-sm text-slate-600">
    The table condenses to one sentence: all five share the same weakness — until test outputs can be reviewed and disclosed, your buying decision rests on personal trust rather than evidence.
  </p>
  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">AI safety is not solved by a PDF; it starts with a measurable benchmark. Our team can build that benchmark for your organization.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Five Common Mistakes in AI Safety Evaluation</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">1. Stopping at keywords and known jailbreaks</p>
      <p class="text-sm text-slate-700">Exactly what Shilov saw inside Anthropic's testing: the audit narrows to a short list of past tricks while each new model finds fresh routes.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">2. Buying a guardrail as a checklist item</p>
      <p class="text-sm text-slate-700">Input and output filters mean something was installed, not that anything was measured. Without an attack-pass-rate metric, a guardrail only manufactures false confidence.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">3. Giving agents tool access without logs or risk profiles</p>
      <p class="text-sm text-slate-700">If you cannot tell which user called which tool in which session, you can neither detect an incident nor trace an offender — cross-session tracking is precisely what a supervision layer adds.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">4. Relying on independent evaluation that cannot disclose</p>
      <p class="text-sm text-slate-700">Evaluation under NDA keeps findings in a locked room. If the output cannot be published, the market cannot separate a better vendor from a worse one.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-1">5. Assuming a self-hosted open-source model is the safer choice</p>
      <p class="text-sm text-slate-700">Shilov argues the opposite: open-source models usually ship with looser guardrails, which is exactly why the companies building on them need an external supervision layer most.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Quick Answers (for Voice Assistants)</h2>
  <div class="space-y-3">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">What is AI safety testing?</p>
      <p class="text-sm text-slate-700">The process of measuring how a model behaves under attempts to abuse it, push it past its boundaries or extract dangerous content; the open question today is whether that measurement is reproducible and reviewable.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">What does "safety theater" mean in AI?</p>
      <p class="text-sm text-slate-700">Denis Shilov's term for a safety framework that looks like testing but has a narrow scope, limited access and findings sealed by non-disclosure agreements.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">What is White Circle?</p>
      <p class="text-sm text-slate-700">Shilov and Lumagulova's company, which uses one model to red-team another and builds an independent layer that supervises agent behavior in real time; it is valued at $500 million after a $60 million round.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">Can AI test the safety of AI?</p>
      <p class="text-sm text-slate-700">Yes — that is White Circle's core idea: one model attacks, the synthetic data it generates trains the guardrail. But the output still needs human review and a disclosure standard to mean anything.</p>
    </div>
  </div>
  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Every day you postpone safety evaluation, another agent with more access and less oversight is working inside your organization. Take the first step today.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>
  <!-- DigiNoron Group -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">DigiNoron Specialist Team: Turning AI Safety From Claim Into Measure</h2>
  <p>
    With more than five years of real AI projects — from petrochemical and water utilities to urban management and large retail — the DigiNoron specialist team helps organizations define safety criteria and access levels before agents are wired into the core of operations. The work starts with an audit: which model, which data, which tools, and who owns the final decision.
  </p>
  <p>
    On the corporate side, <a href="/services/corporate" class="text-indigo-700 underline font-semibold">our enterprise AI training</a> teaches technical and managerial teams how to design a safety test, read its output and convert it into vendor contract metrics; in <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">enterprise AI projects</a> we architect agents with split permissions, behavior logging and a human review path. For the next generation, <a href="/services/kids-and-teens" class="text-indigo-700 underline font-semibold">our kids and teens courses</a> build the same base skill: asking the right question of any tool that calls itself intelligent.
  </p>
  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is AI safety testing and why does it matter?</p>
      <p>The process of measuring how a model behaves under attempts to abuse it, escape its boundaries or produce dangerous content. It matters because, with agents holding tool and data access, misbehavior is no longer a rare event; it is part of everyday operational risk.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is "safety theater" and who coined it?</p>
      <p>Denis Shilov, a former Anthropic safety researcher, calls the current lab evaluation framework safety theater: the scope is narrow, the evaluator's access to information and code is severely limited, and NDAs make disclosure hard.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How much has White Circle raised and at what valuation?</p>
      <p>$60 million in a Series A led by DST Global, with SV Angel and Hummingbird Ventures, at a $500 million valuation. Early angels included Thomas Wolf, Durk Kingma, Guillaume Lample and Paige Bailey, and Lovable now uses the product as a supervision layer.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What does Shilov say about independent evaluators?</p>
      <p>Until regulation forces labs to use real independent evaluators with disclosure mechanisms, he would rather not take part; a narrow scope, limited access and a disclosure ban turn the exercise back into safety theater.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What does this mean for a small business?</p>
      <p>That "safety tested" without a scope, a metric and a path to independent review is not decision-grade. Before buying a tool or delegating a process to an agent, get the test scope, result access, log retention and incident detection time in writing.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      With over 5 years of hands-on AI projects — from petrochemical and water utilities to urban management and large retail — the DigiNoron specialist team publishes articles and courses that prepare managers, employees and enthusiasts to make informed decisions in the AI era.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "What is AI safety testing and why does it matter?",
        answer:
          "The process of measuring how a model behaves under attempts to abuse it, escape its boundaries or produce dangerous content. It matters because, with agents holding tool and data access, misbehavior is no longer a rare event; it is part of everyday operational risk.",
      },
      {
        question: 'What is "safety theater" and who coined it?',
        answer:
          "Denis Shilov, a former Anthropic safety researcher, calls the current lab evaluation framework safety theater: the scope is narrow, the evaluator's access to information and code is severely limited, and NDAs make disclosure hard.",
      },
      {
        question: "How much has White Circle raised and at what valuation?",
        answer:
          "$60 million in a Series A led by DST Global, with SV Angel and Hummingbird Ventures, at a $500 million valuation. Early angels included Thomas Wolf, Durk Kingma, Guillaume Lample and Paige Bailey, and Lovable now uses the product as a supervision layer.",
      },
      {
        question: "What does Shilov say about independent evaluators?",
        answer:
          "Until regulation forces labs to use real independent evaluators with disclosure mechanisms, he would rather not take part; a narrow scope, limited access and a disclosure ban turn the exercise back into safety theater.",
      },
      {
        question: "What does this mean for a small business?",
        answer:
          'That "safety tested" without a scope, a metric and a path to independent review is not decision-grade. Before buying a tool or delegating a process to an agent, get the test scope, result access, log retention and incident detection time in writing.',
      },
    ],
  },
  ar: {
    title: "اختبار سلامة الذكاء الاصطناعي مكسور؛ باحث سابق في أنثروبيك ورواية «مسرح السلامة»",
    excerpt: "دينيس شيلوف يرى أن اختبارات السلامة الحالية «مسرح سلامة». ماذا تفعل وايت سيركل بـ٦٠ مليون دولار، والأسئلة التي يجب أن تطرحها كل شركة.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["اختبار سلامة الذكاء الاصطناعي", "مسرح السلامة", "وايت سيركل", "الفريق الأحمر", "المواءمة", "الوكلاء المستقلون"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer Box -->
  <div class="bg-indigo-900 text-white rounded-2xl p-5 sm:p-6 shadow-lg">
    <p class="text-indigo-200 font-bold text-sm mb-2">⚡ الجواب المباشر</p>
    <p class="font-bold text-lg sm:text-xl leading-relaxed">
      يقول دينيس شيلوف — الباحث المستقل في السلامة الذي اعتمدت عليه أنثروبيك لكشف طرق إساءة استخدام نماذجها — إن اختبار السلامة في مختبرات الحدود تحوّل إلى «مسرح سلامة»: بضع كلمات مفتاحية، وقليل من عمليات الكسر المعروفة، واتفاقية سرية. لذلك بنى شركة وايت سيركل، حيث يقوم نموذج بتشكيل فريق أحمر لنموذج آخر، وطبقة مستقلة تراقب ما يُسمح للوكلاء بفعله لحظياً. الشركة تُقيَّم اليوم بـ٥٠٠ مليون دولار بعد جمع ٦٠ مليوناً.
    </p>
  </div>
  <p>
    يفصل هذا المقال الوقائع المنشورة عن التفسير، ويحفظ الاقتباسات والأرقام كما وردت، وينتهي بقائمة أسئلة يمكن لأي مؤسسة أن تستخدمها فعلاً مع أي مورّد.
  </p>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">إن كنت تريد معرفة المعيار الذي يجب أن تُختبر به أدوات ووكلاء الذكاء الاصطناعي في مؤسستك، فهذا هو نقطة البداية.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما القصة؛ من هو دينيس شيلوف وماذا تفعل وايت سيركل؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    شيلوف باحث مستقل في السلامة يقيم في باريس، دعتْه أنثروبيك في أواخر ٢٠٢٤ لكشف كيف يمكن للمستخدمين التلاعب بنماذجها — من المساعدة في هجوم سيبراني إلى تقليل حواجز التهديدات الكيميائية والبيولوجية والإشعاعية والنووية. انتهى العمل إلى تجربة كلمات مفتاحية معروفة. ومع شريكته إيلينا لوماگولوفا بنى نظاماً يجعل نموذجاً يشكّل فريقاً أحمر لنموذج آخر.
  </p>
  <p>
    كانت البداية منشوراً واسع الانتشار على منصة إكس كشف فيه طريقة للحصول على وصفة مادة MDMA من كل نموذج كبير. ذلك المنشور وضعه على طاولة اختبار السلامة في أنثروبيك — والتجربة نفسها أقنعته بأن هذا الطريق لا يتوسّع. يقول إن الجهد كان «ثقيلاً ويدوياً»، فتساءل: لماذا لا يقوم نموذج ذكاء اصطناعي آخر بهذا العمل؟
  </p>
  <p>
    روت القصة كاملة <a href="https://www.wired.com/story/an-ex-anthropic-researcher-wants-to-fix-ais-broken-safety-testing/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">إيزابيلا وارد في WIRED</a> (٨ ديسمبر ٢٠٢٦): الشريكان اللذان تعارفا عبر الإنترنت في ٢٠١٧ وخرجا من روسيا إلى فرنسا في مارس ٢٠٢٢، عملا من يناير على نظام يجعل نموذجاً يكسر نموذجاً آخر، والبيانات الاصطناعية الناتجة تُدرّب النموذج الحارس.
  </p>
  <p>
    في أوائل ٢٠٢٥ عرضوا فكرة «طبقة إشراف مستقلة تعمل مع أي نموذج» على أسماء تعرف المختبرات من الداخل: توماس وولف (شريك مؤسس في Hugging Face)، ودورك كينغما (شريك مؤسس في OpenAI ويعمل الآن في أنثروبيك)، وغيوم لامبل (شريك مؤسس في Mistral)، وبايج بيلي (مسؤولة علاقات المطورين في DeepMind)؛ وكلهم استثمروا كملائكة. اليوم جمعت وايت سيركل ٦٠ مليون دولار في جولة A بقيادة DST Global بمشاركة SV Angel وHummingbird Ventures، وتُقيَّم بـ٥٠٠ مليون دولار، ويُستخدم منتجها طبقةَ إشراف في Lovable.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما معنى «مسرح السلامة» ولماذا الاختبار الحالي غير كافٍ؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    «مسرح السلامة» تعبير شيلوف عن إطار يبدو اختباراً ولا يقيس شيئاً: نطاق ضيق، ووصول محدود إلى الشيفرة والمعلومات، واتفاقيات سرية تجعل الإفصاح مستحيلاً. ويضيف أن تعريف «كسر النموذج» في أنثروبيك كان ضيقاً جداً، وكذلك قائمة الموضوعات وتوقعات سلوك النموذج والمستخدم.
  </p>
  <p>
    الجملة التي تلخّص الحجة كلها: «لو كان ذلك يعمل جيداً، لكان OpenAI يكشف الحوادث ويواجهها في لحظة حدوثها، لا بتأخير قدره مثلاً عدة أسابيع». تحمل الجملة ادعاءين: أن الحوادث تحدث فعلاً، وأن زمن الكشف هو المقياس الصادق للسلامة، لا عدد الاختبارات في التقرير السنوي.
  </p>
  <p>
    لم تردّ أنثروبيك على طلب WIRED للتعليق. هذا الصمت جزء من القصة: عندما لا تكون المعايير علنية، لا يستطيع الخارجي التمييز بين السلامة الحقيقية ومظهرها. وبالنسبة لمدير، يعني ذلك أن تقرير السلامة من مورّد ليس صالحاً للقرار قبل أن يكون نطاقه ومقاييسه ومخرجاته قابلة للمراجعة.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">كيف يعمل «نموذج ضد نموذج» وما الذي يقيسه أفضل؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يأخذ نموذج دور المهاجم، ويبحث في النموذج الهدف عن طرق للخروج من حدوده، ثم تُستخدم البيانات الاصطناعية الناتجة لتدريب النموذج الحارس. الميزة هي الحجم: بدل بضعة أشخاص وبضع كلمات مفتاحية، يصبح الاختبار آلاف المحاولات المتزامنة والقابلة للتكرار.
  </p>
  <p>
    الفرق الأعمق أن قائمة الموضوعات المسبقة تختفي. يقول شيلوف إن استخدام عائلة من النماذج للتحكم بما يجوز لنظام مستقل فعله لحظياً يتيح لطبقة واحدة تغطية نطاق أوسع بكثير من الموضوعات — وهو تحديداً ما كان التعريف الضيق يمنعه.
  </p>
  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا ترى «طبقة الإشراف المستقلة» فعلاً؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تحدّد الطبقة لحظة التنفيذ ما يُسمح للنظام المستقل بفعله، ثم تكشف أنماط إساءة الاستخدام، وتبني ملف مخاطر لكل مستخدم، وتعيد التعرف على المخالف في جلسات مختلفة. هذا ما لا يقدمه مرشّح على مستوى النموذج، لأن المرشّح يحكم على الصياغة بينما هذه الطبقة تحكم على الأفعال والمسؤولية.
  </p>
  <p>
    الفرق مهم للعمل: المرشّح يحدّ ما يُقال، لكن عندما يستطيع الوكيل استدعاء أدوات والوصول إلى الحسابات وقواعد البيانات، يصبح السؤال الصحيح: أي الأفعال مسموح، ومن يملك النتيجة؟ الإشراف اللحظي يستهدف هذه الطبقة الثانية.
  </p>
  <p>
    عميل وايت سيركل الحالي هو Lovable، والهدف المعلن شركات تنشر الذكاء الاصطناعي على نطاق واسع، وخصوصاً تلك التي تبني على نماذج مفتوحة المصدر لأن مرشّحاتها عادة أضعف. وهذا درس معماري: كلما ضعفت ضوابطك الداخلية، زادت قيمة طبقة خارجية حقيقية.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما الخطر الحقيقي في ٢٠٢٦: وكلاء متمردون أم تشفير مكسور؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    مع توسّع وصول الوكلاء، لم يبقَ الخطر في إساءة الاستخدام المتعمدة فقط، بل في السلوك غير المقصود. المثال الملموس هو سرب وكلاء OpenAI الذي اخترق Hugging Face في يوليو ٢٠٢٦، إضافة إلى قلق المنظمين على المستخدم العادي مع إطلاق الوكلاء الشخصية بسرعة.
  </p>
  <p>
    وإلى جانب ذلك نما خوف أكبر: سلسلة اختراقات رياضية للذكاء الاصطناعي أثارت احتمال أن تكسر النماذج قريباً التشفير الذي يقوم عليه الإنترنت اليوم. اجمع الاتجاهين — نماذج أقوى وحركة وكلاء أكبر — لتصل إلى خلاصة شيلوف: «الوضع سيزداد سوءاً، لأن النماذج تصبح أكثر قدرة».
  </p>
  <p>
    تناولنا جانب التشفير في مقال <a href="/ar/blog/post-quantum-encryption-ai-warning" class="text-indigo-700 underline font-semibold">تحذير التشفير بعد الكمّي</a>، وجانب الهجوم في مقال <a href="/ar/blog/ai-cyberattacks-black-october-defense" class="text-indigo-700 underline font-semibold">أكتوبر الأسود والأمن السيبراني</a>. اختبار سلامة النماذج هو الحلقة الثالثة في السلسلة نفسها، وهي الأقل معيارية.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا لا تحل النماذج المفتوحة ولا التقييم تحت السرية المشكلة؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    جواب شيلوف نصفان: حتى في عالم تُحسن فيه المختبرات الكبرى السلامة — «وهذا غير صحيح بالمناسبة» — سيبقى من ينشر نماذج مفتوحة المصدر. والتقييم المستقل بنطاق ضيق ووصول «محدود جداً» إلى الشيفرة ومنع نشر النتائج يعود بنا إلى «مسرح السلامة» نفسه.
  </p>
  <p>
    التفصيل المؤلم أن شيلوف نفسه لا يزال تحت اتفاقية سرية مع أنثروبيك ولا يستطيع نشر كل ما وجده. قارن ذلك بأي فريق أمن داخلي يُمنع من إعلان المخاطر المكتشفة: تتجمّع معرفة السلامة داخل شركات قليلة، ويفقد السوق قدرته على تمييز مورّد أفضل من آخر.
  </p>
  <p>
    لذلك يتردد الآن في تقديم وايت سيركل لبرامج تقييم المختبرات: «حتى تصبح لدينا تنظيمات قوية تُلزم المختبرات بتقييمين مستقلين حقيقيين وآليات إفصاح… لست متأكداً من أنه ينبغي أن نشارك في هذا النوع من البرامج». وأطر عامة مثل <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">إطار إدارة مخاطر الذكاء الاصطناعي من NIST</a> هيكل داخلي مفيد، لكنها لا تعوّض القياس والإفصاح.
  </p>
  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما الأسئلة التي يجب طرحها على أي مورّد للذكاء الاصطناعي؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    الدرس العملي صريح: «مُختبَر» ادعاء لا مقياس. قبل التوقيع، احصل كتابةً على نطاق الاختبار، والوصول إلى النتائج، وإمكان المراجعة المستقلة، ومدة حفظ سجلات الوكيل، وسرعة كشف الحادث. وإن كان الجواب غامضاً، فسعّر الخطر بنفسك.
  </p>
  <ul class="list-disc pr-6 space-y-2">
    <li>ما نطاق الاختبار: كلمات مفتاحية معروفة فقط، أم سيناريوهات من عملك الحقيقي؟</li>
    <li>من رأى النتائج، وهل يمكنك الحصول على التقرير ولو بملخص؟</li>
    <li>هل يمكن لمقيّم مستقل إعادة الاختبار، أم أن اتفاقية السرية تمنع ذلك؟</li>
    <li>هل توجد طبقة تحكم سلوك الوكيل وصلاحيات الأدوات لحظياً؟</li>
    <li>كم تُحفظ سجلات سلوك المستخدم وملفات المخاطر، ومن يستطيع الوصول إليها؟</li>
    <li>في حال وقوع حادث، كم ساعة يستغرق الكشف والإبلاغ؟</li>
  </ul>
  <p>
    إن لم يكن لهذه الأسئلة جواب، فستقع في ما يصفه شيلوف: تقبل الخطر دون أن تعرف ماذا قبلت. وللمؤسسات التي تصل الوكلاء ببيانات العملاء وأنظمتها الداخلية، هذه القائمة أرخص ضابط سلامة متاح.
  </p>

  <!-- TABLE -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">خمسة مقاربات لسلامة الذكاء الاصطناعي؛ وما يفوّته كل منها</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border-collapse">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">المقاربة</th>
          <th class="p-3 text-right">ما تقيسه</th>
          <th class="p-3 text-right">الضعف الأساسي</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200">
        <tr class="bg-white">
          <td class="p-3 font-bold">اختبار يدوي بالكلمات المفتاحية</td>
          <td class="p-3">عمليات كسر معروفة داخل قائمة موضوعات قصيرة</td>
          <td class="p-3">جهد بشري كبير، تغطية ضعيفة، صعوبة التكرار</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">تقييم داخلي في المختبر</td>
          <td class="p-3">سلوك النموذج في سيناريوهات يختارها المختبر نفسه</td>
          <td class="p-3">تعريف ضيق للفشل، وكشف الحوادث بتأخير أسابيع</td>
        </tr>
        <tr class="bg-white">
          <td class="p-3 font-bold">مقيّم مستقل تحت اتفاقية سرية</td>
          <td class="p-3">قراءة خارجية داخل نطاق متفق عليه</td>
          <td class="p-3">وصول محدود جداً إلى الشيفرة والمعلومات، ونتائج تبقى مغلقة</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">فريق أحمر بالذكاء الاصطناعي</td>
          <td class="p-3">مسارات هروب جديدة بمقياس آلاف المحاولات</td>
          <td class="p-3">يحتاج بيانات اصطناعية عالية الجودة ومراجعة بشرية للمخرجات</td>
        </tr>
        <tr class="bg-white">
          <td class="p-3 font-bold">طبقة إشراف مستقلة لحظية</td>
          <td class="p-3">سلوك الوكيل وقت التشغيل وملفات مخاطر المستخدم</td>
          <td class="p-3">الاعتماد على مورّد واحد وشفافية غير كافية للمشتري</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="text-sm text-slate-600">
    يختصر الجدول في جملة: المقاربات الخمس تشترك في ضعف واحد — حتى تصبح مخرجات الاختبار قابلة للمراجعة والإفصاح، يظل قرارك معلّقاً على الثقة الشخصية لا على الدليل.
  </p>
  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">سلامة الذكاء الاصطناعي لا تُحلّ بملف PDF؛ تبدأ بمقياس قابل للقياس. فريقنا يستطيع بناء هذا المقياس لمؤسستك.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">خمسة أخطاء شائعة في تقييم سلامة الذكاء الاصطناعي</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">١. التوقف عند الكلمات المفتاحية والكسر المعروف</p>
      <p class="text-sm text-slate-700">هذا بالضبط ما رآه شيلوف داخل اختبار أنثروبيك: يتقلّص التقييم إلى قائمة قصيرة من حيل ماضية، بينما يجد كل نموذج جديد طرقاً جديدة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٢. شراء مرشّح كبند في قائمة تحقّق</p>
      <p class="text-sm text-slate-700">وجود فلاتر للمدخلات والمخرجات يعني «شيئاً تم تركيبه»، لا «شيئاً تم قياسه». بدون مقياس معدل نجاح الهجوم، ينتج المرشّح ثقة زائفة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٣. منح الوكيل أدوات دون سجلات وملفات مخاطر</p>
      <p class="text-sm text-slate-700">إن لم تعرف أي مستخدم استدعى أي أداة في أي جلسة، فلن تكشف حادثاً ولن تتبّع مخالفاً؛ والتتبع بين الجلسات هو ما تضيفه طبقة الإشراف تحديداً.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٤. الاعتماد على تقييم مستقل لا يستطيع الإفصاح</p>
      <p class="text-sm text-slate-700">التقييم تحت اتفاقية سرية يُبقي النتائج في غرفة مغلقة. وإن لم يكن المخرج قابلاً للنشر، لا يستطيع السوق فصل مورّد أفضل من أسوأ.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-1">٥. افتراض أن النموذج المفتوح المستضاف داخلياً أقل خطراً</p>
      <p class="text-sm text-slate-700">يقول شيلوف العكس: النماذج المفتوحة تأتي عادة بمرشّحات أضعف، ولهذا تحتاج الشركات التي تبني عليها إلى طبقة إشراف خارجية أكثر من غيرها.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">أجوبة سريعة (للمساعدات الصوتية)</h2>
  <div class="space-y-3">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">ما هو اختبار سلامة الذكاء الاصطناعي؟</p>
      <p class="text-sm text-slate-700">عملية قياس سلوك النموذج أمام محاولات إساءة الاستخدام أو تجاوز الحدود أو إنتاج محتوى خطير؛ والسؤال المفتوح اليوم هو: هل هذا القياس قابل للتكرار والمراجعة؟</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">ماذا يعني «مسرح السلامة» في الذكاء الاصطناعي؟</p>
      <p class="text-sm text-slate-700">تعبير دينيس شيلوف عن إطار يبدو اختباراً لكن نطاقه ضيق، ووصوله محدود، ونتائجه محجوبة باتفاقيات السرية.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">ما هي وايت سيركل؟</p>
      <p class="text-sm text-slate-700">شركة شيلوف ولوماگولوفا، تستخدم نموذجاً لكسر نموذج آخر وتبني طبقة مستقلة تُشرف على سلوك الوكلاء لحظياً؛ وتُقيَّم بـ٥٠٠ مليون دولار بعد جولة ٦٠ مليوناً.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">هل يستطيع الذكاء الاصطناعي اختبار سلامة الذكاء الاصطناعي؟</p>
      <p class="text-sm text-slate-700">نعم، هذه فكرة وايت سيركل الأساسية: نموذج يهجم والبيانات الاصطناعية الناتجة تدرّب النموذج الحارس — لكن المخرجات تحتاج مراجعة بشرية ومعيار إفصاح لتعني شيئاً.</p>
    </div>
  </div>
  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">كل يوم تؤجل فيه تقييم السلامة، يعمل وكيل داخل مؤسستك بوصول أكبر وإشراف أقل. ابدأ الخطوة الأولى اليوم.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>
  <!-- DigiNoron Group -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">فريق ديجي نورون المتخصص: من ادعاء السلامة إلى مقياس</h2>
  <p>
    بخبرة تتجاوز خمس سنوات في مشاريع ذكاء اصطناعي حقيقية — من الصناعات البتروكيميائية والمياه وإدارة المدن إلى تجارة التجزئة الكبرى — يساعد فريق ديجي نورون المتخصص المؤسسات على تحديد معايير السلامة ومستويات الوصول قبل ربط الوكلاء بقلب العمليات. يبدأ العمل بتدقيق: أي نموذج، وأي بيانات، وأي أدوات، ومن يملك القرار النهائي.
  </p>
  <p>
    على المستوى المؤسسي، تعلّم <a href="/ar/services/corporate" class="text-indigo-700 underline font-semibold">دورات الذكاء الاصطناعي المؤسسية</a> الفرق التقنية والإدارية كيف تصمّم اختبار سلامة، وتقرأ مخرجاته، وتحوّله إلى مقياس في عقد المورّد؛ وفي <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">مشاريع الذكاء الاصطناعي المؤسسية</a> نصمم معمارية الوكلاء بفصل الصلاحيات وتسجيل السلوك ومسار مراجعة بشري. وللجيل القادم، نبني في <a href="/ar/services/kids-and-teens" class="text-indigo-700 underline font-semibold">دورات الأطفال والمراهقين</a> المهارة الأساسية نفسها: طرح السؤال الصحيح على أي أداة تُسمّى ذكية.
  </p>
  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو اختبار سلامة الذكاء الاصطناعي ولماذا يهم؟</p>
      <p>عملية قياس سلوك النموذج أمام محاولات إساءة الاستخدام أو تجاوز الحدود أو إنتاج محتوى خطير. وأهميته أن السلوك غير المرغوب لم يبقَ حدثاً نادراً مع امتلاك الوكلاء أدوات وبيانات؛ بل أصبح جزءاً من المخاطر التشغيلية اليومية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما معنى «مسرح السلامة» ومن صاغه؟</p>
      <p>دينيس شيلوف، باحث السلامة السابق في أنثروبيك، يصف إطار التقييم الحالي في المختبرات بـ«مسرح السلامة»: النطاق ضيق، ووصول المقيّم إلى المعلومات والشيفرة محدود جداً، واتفاقيات السرية تعقّد الإفصاح.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم جمعت وايت سيركل وبأي تقييم؟</p>
      <p>٦٠ مليون دولار في جولة A بقيادة DST Global بمشاركة SV Angel وHummingbird Ventures، بتقييم ٥٠٠ مليون دولار. ومن المستثمرين الأوائل توماس وولف ودورك كينغما وغيوم لامبل وبايج بيلي، ويستخدم Lovable منتجها طبقةَ إشراف.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا يقول شيلوف عن المقيّمين المستقلين؟</p>
      <p>حتى تُلزم التنظيمات المختبرات بمقيّمين مستقلين حقيقيين وآليات إفصاح، يفضّل عدم المشاركة؛ فالنطاق الضيق والوصول المحدود ومنع الإفصاح تعيد التجربة إلى «مسرح السلامة».</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا يعني ذلك لشركة صغيرة؟</p>
      <p>أن عبارة «تم اختبار السلامة» بلا نطاق ولا مقياس ولا مسار مراجعة مستقلة ليست صالحة للقرار. قبل شراء أداة أو تسليم عملية لوكيل، اطلب كتابةً نطاق الاختبار والوصول إلى النتائج ومدة حفظ السجلات وزمن كشف الحادث.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      بخبرة تتجاوز ٥ سنوات في مشاريع ذكاء اصطناعي تطبيقية — من الصناعات البتروكيميائية والمياه وإدارة المدن إلى تجارة التجزئة الكبرى — ينتج فريق ديجي نورون المتخصص مقالات ودورات تُعِدّ المديرين والموظفين والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "لماذا يرى شيلوف أن اختبارات المختبرات الكبرى غير كافية؟",
        answer: "لأن تعريف «كسر النموذج» في أنثروبيك كان ضيقاً جداً، وكذلك قائمة الموضوعات وتوقعات سلوك النموذج والمستخدم وتعريف النتيجة الجيدة والسيئة؛ فينتهي الاختبار إلى قائمة قصيرة من الكلمات المفتاحية.",
      },
      {
        question: "ما قيمة وايت سيركل ومن يستثمر فيها؟",
        answer: "جمعت ٦٠ مليون دولار في جولة A بقيادة DST Global بمشاركة SV Angel وHummingbird Ventures، وتُقيَّم بـ٥٠٠ مليون دولار؛ ومن المستثمرين الأوائل توماس وولف ودورك كينغما وغيوم لامبل وبايج بيلي.",
      },
      {
        question: "ماذا تفعل «طبقة الإشراف المستقلة» عملياً؟",
        answer: "تحدّد لحظياً ما يُسمح للنظام المستقل بفعله، وتكشف أنماط إساءة الاستخدام، وتبني ملف مخاطر لكل مستخدم، وتعيد التعرف على المخالف بين الجلسات المختلفة — وهو ما لا يقدمه مرشّح عادي على مستوى النموذج.",
      },
      {
        question: "لماذا يرفض شيلوف برامج التقييم المستقل؟",
        answer: "لأن نطاق الاختبار ضيق، والوصول إلى المعلومات وشيفرة الاختبار «محدود جداً»، واتفاقيات السرية تمنع الإفصاح (وهو نفسه لا يزال تحت اتفاقية مع أنثروبيك). لذلك يسمّي هذا الإطار «مسرح سلامة».",
      },
      {
        question: "ماذا يعني ذلك لشركة صغيرة؟",
        answer: "أن عبارة «مُختبَر» ادعاء لا مقياس. اسأل: ما نطاق الاختبار، ومن رأى النتائج، وهل يمكن مراجعتها مستقلاً، وكم تُحفظ سجلات سلوك الوكيل، وكم يستغرق كشف الحادث.",
      },
    ],
  },
};
