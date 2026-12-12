import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const newYorkAiPolicySludgeTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "New York Used AI to Clean Up 'Policy Sludge': 18 Million Words of Rules in Six Months, Not Seven Years",
    excerpt: "New York State used AI to review about 18 million words of regulations in under six months — work estimated at 5–7 years for human staff — identifying 516 rules and 145 fees to eliminate or revise.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["New York", "AI in Government", "Kathy Hochul", "Policy Sludge", "Claude Code", "Tech News"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>New York State used artificial intelligence to review roughly 18 million words of its own rules and regulations in under six months — work its own government estimated would take human staff 5 to 7 years — and identified 516 rules and 145 fees to eliminate or revise.</strong> Governor Kathy Hochul called the effort the "Regulatory Reset"; the state used Anthropic's Claude Code plus STARA, a purpose-built tool from Stanford's Regulation, Evaluation and Governance Lab, and estimates the changes will save New Yorkers about 5 million hours every year. As <a href="https://www.wired.com/story/new-york-is-using-ai-to-clean-up-policy-sludge/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (December 9, 2026)</a> reports, the real lesson is not just speed: what made this work was AI combined with humans in the loop at every single step — and full transparency about the method.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Is your organization drowning in outdated processes and rulebooks? Start with a specialist consultation.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What exactly was New York's "Regulatory Reset"?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    It was a statewide effort in which New York reviewed its vast regulatory landscape with AI to find outdated, redundant or burdensome rules. Less than six months earlier, Governor Kathy Hochul had signed an executive order telling state agencies to get rid of obsolete regulations; the report she announced on December 9, 2026 is the result: 516 rules and 145 fees identified for elimination or revision, after reviewing about 18 million words of legal text. Per <a href="https://www.wired.com/story/new-york-is-using-ai-to-clean-up-policy-sludge/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED</a>, Hochul is already pitching the project as a template for other governors.
  </p>
  <p>
    A key point for non-technical readers: this was not an "automated, overnight" job. Hochul says that when she first raised the idea, she was told examining 18 million words with state staff would take five to seven years — and she replied, given four-year terms: "That's not going to work." AI did not replace humans here; it made a multi-year review possible within the lifetime of a single governor's term.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">18 million words in six months — how fast is that really?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Roughly ten to fourteen times faster than the traditional route: work estimated at 5–7 years for a human team reached a practical report in under six months using AI and a purpose-built tool. Hochul says the changes will save New Yorkers about 5 million hours a year — hours currently spent navigating obsolete procedures. For scale, Stanford's lab had tested the same approach in 2025 on about 60 million words of San Francisco's legal codes.
  </p>
  <p>
    Put another way: a full-time employee just reading those 18 million words — with no analysis or meetings — would take years at an optimistic pace. But the real point of the number is not "speed"; it is that before AI, such reviews simply did not happen: the cost outweighed the benefit, and rules from the 1950s kept living alongside the world of 2026.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What is "policy sludge," and what does it look like?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    "Policy sludge" is the term Daniel Ho — Stanford professor of law and computer science who directs the Regulation, Evaluation, and Governance Lab — uses for the buildup of old and redundant regulations that gum up the workings of government. The real examples in the report speak for themselves: an in-person requirement for appealing parking tickets on SUNY campuses, rules allowing communication with state agencies only by mail, telephone, telegram or telegraph, and four separate $25 fees for a frozen-dessert vendor.
  </p>
  <p>
    Ho's explanation is subtle: some rules are effectively dead — nobody practices them anymore — but others come from a different era and are still genuinely enforced, and those consume enormous time and resources. Sludge is not just paperwork; it is a hidden tax on the time of citizens and civil servants.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What tools were used — and why wasn't it a supercharged Ctrl+F?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The state used Anthropic's Claude Code, and Daniel Ho's team built STARA (the Statutory Research Assistant) at <a href="https://reglab.stanford.edu/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Stanford's Regulation, Evaluation, and Governance Lab</a> — a purpose-built tool that applies the ground principles of legal text, such as terms of art, cross-references and context, to any model's output. Atharv Gupta, a senior associate at Recoding America — the nonprofit that helped New York on the project — warns: "You can't just feed thousands of pages into your Claude or ChatGPT and ask it to find every instance of a thing. It's not just a supercharged 'Ctrl+F.' Regulatory text is complicated."
  </p>
  <p>
    This is the lesson for any organization considering AI document review: output quality in sensitive text depends on tool design, not just model power. STARA had already been tested in 2025 with the San Francisco City Attorney's Office on some 60 million words — meaning the method is repeatable, not a one-off stroke of luck. When your own organization reviews its documents and processes with AI, exactly this design choice separates "shallow search" from "trustworthy analysis."
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Where were the humans in this project?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Everywhere. Before the analysis began, a survey portal collected some 4,000 suggestions from state agencies and constituents across New York, helping the team target the right regulations. Once the model surfaced problem rules, the lists went to the agencies and government workers themselves for feedback. Gupta's summary: "There were humans in the loop at every single step." You can ask AI for pro-and-con arguments on every finding, he says, but all of that is "superpowered guesswork" until someone does the legwork of checking how the rules actually play out in practice.
  </p>
  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">How is New York's approach different from DOGE?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Transparency and method. Last year, Elon Musk's so-called Department of Government Efficiency (DOGE) built an AI tool to flag policies for rescission at the Department of Housing and Urban Development (HUD): its designer was an undergraduate with no government experience, the model's training method was never disclosed, and staffers said they were forced to justify the existence of any policy the AI flagged. Hochul rejects the comparison outright: "I don't see a parallel between the hostility toward the premise of government that DOGE unleashed and our analysis. We believe government is important in people's lives."
  </p>
  <p>
    The lesson for organizations is clear: the difference between a successful AI project and a failed one is usually not a fancier model — it is data governance, transparency about the method, and feedback from the people who actually run the processes. New York had exactly those three things; DOGE did not.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What happens next — and what is the lesson for organizations?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    New York plans to run the same process on boards and commissions that have outlived their purposes. And Hochul, who becomes national policy head of the Democratic Governors Association next year, has promised to hand other governors the template at their February meeting: "I want to give other governors our template, and show, 'Here's what I would do to help streamline your government and help restore a little faith in it again.'" The practical message for managers: every organization has its own process sludge — rulebooks, forms and checklists nobody dares ask "why" about anymore.
  </p>
  <p>
    If we take away just one thing from this report, it is this: AI creates value when it ships with three companions — a method designed for the specific domain (like STARA), humans in the loop at every step, and full transparency about the approach. That is precisely the philosophy we follow in our <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">enterprise AI projects</a> and our <a href="/blog/ai-business-transformation-2027" class="text-indigo-700 underline font-semibold">AI business transformation</a> playbook.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison: manual review, DOGE at HUD, and the New York model</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Aspect</th>
          <th class="p-3 text-left">Traditional manual review</th>
          <th class="p-3 text-left">DOGE at HUD</th>
          <th class="p-3 text-left">New York model (Regulatory Reset)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Time</td>
          <td class="p-3">5–7 years for 18 million words</td>
          <td class="p-3">Fast, but with no disclosed process</td>
          <td class="p-3">Under 6 months from order to report</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Analysis method</td>
          <td class="p-3">Manual reading of legal texts</td>
          <td class="p-3">In-house tool with undisclosed training</td>
          <td class="p-3">Claude Code + purpose-built STARA (legal-text principles)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Role of humans</td>
          <td class="p-3">Everything; capped by team capacity</td>
          <td class="p-3">Staffers forced to justify every flagged policy</td>
          <td class="p-3">Humans in the loop at every step + 4,000 public suggestions</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Transparency</td>
          <td class="p-3">High but slow</td>
          <td class="p-3">Low; model details never disclosed</td>
          <td class="p-3">High; public report + Stanford partnership</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Result</td>
          <td class="p-3">Usually never happens (cost > benefit)</td>
          <td class="p-3">Controversy and staff distrust</td>
          <td class="p-3">516 rules + 145 fees to cut/revise; ~5M hours saved yearly</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    Table summary: the New York model differs from the traditional route in "speed and feasibility," and from the DOGE experience in "transparency and humans in the loop." None of the three ingredients alone was enough; it was the combination that made the result defensible.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want your organization's processes and documents reviewed the right way — with humans in the loop? Get a free consultation.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>
  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Five common mistakes when reading this news</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Assuming AI became the decision-maker</p>
      <p>AI only surfaced candidates; decisions came after feedback from agencies and staff. The project team itself says unverified model output is "superpowered guesswork."</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Assuming anyone could do this with ChatGPT</p>
      <p>Legal text is complicated: without a tool designed around legal principles (like STARA) — terms of art, cross-references, context — you will not get trustworthy output.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Comparing it superficially to any "government automation"</p>
      <p>The key difference from the DOGE-HUD experience was method: transparency, university partnership, and agency feedback. Without those, the same kind of tool ends in controversy and distrust.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Ignoring the listening phase</p>
      <p>Before any analysis, 4,000 suggestions were collected from agencies and constituents. Without that phase, even the most accurate AI runs on the wrong track.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Thinking this only applies to governments</p>
      <p>Companies have process sludge too: outdated rulebooks, duplicate forms, useless checklists. New York's lesson is replicable in any large organization — from process reviews to documentation.</p>
    </div>
  </div>
  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently asked questions (voice search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What exactly did New York do with AI?</p>
      <p>It reviewed about 18 million words of state regulations in under six months and identified 516 rules and 145 fees to eliminate or revise — work estimated at 5–7 years for human staff.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Which AI model did New York use?</p>
      <p>Anthropic's Claude Code, plus STARA — a purpose-built Statutory Research Assistant from Stanford's Regulation, Evaluation and Governance Lab that applies legal-text principles to any model's output.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What does "policy sludge" mean?</p>
      <p>The buildup of old, redundant or burdensome rules that slow government down — like an in-person requirement for parking-ticket appeals or four separate $25 fees for a frozen-dessert vendor.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How much will this save residents?</p>
      <p>Hochul's office estimates the changes will save New Yorkers about 5 million hours each year — time previously spent navigating obsolete procedures.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Ready to design a "humans-in-the-loop" AI project for your own organization? Talk to us.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Book a Specialist Consultation
    </a>
  </div>
  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently asked questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What did New York's "Regulatory Reset" achieve?</p>
      <p>It identified 516 rules and 145 fees to eliminate or revise from about 18 million words of regulations, in under six months — with an estimated 5 million hours of yearly savings for residents.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Did the AI delete rules on its own?</p>
      <p>No; AI only surfaced rules suspected of being obsolete or redundant. Every finding went to agencies and government workers for feedback before any decision — humans were in the loop at every step.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What was Stanford's role?</p>
      <p>Daniel Ho, a Stanford professor of law and computer science, built STARA, which applies legal-text principles — terms of art, cross-references, context — to any model's output; the same tool tested in 2025 on 60 million words of San Francisco's codes.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How was this different from DOGE's HUD experience?</p>
      <p>At DOGE-HUD the tool was built by an undergraduate, the training method was undisclosed, and staffers felt pressured to justify flagged policies. New York had a transparent method, a university and nonprofit partnership, and 4,000 public suggestions as its starting point.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Can private organizations do the same?</p>
      <p>Yes; the playbook is replicable: start by listening to staff and customers, use a method tuned to your domain, keep humans in the loop at every step, and stay transparent about the approach — from reviewing rulebooks to simplifying internal processes.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      The DigiNoron Specialist Team — with 5+ years of hands-on AI projects across oil, water, urban management and large retail — produces articles and courses that prepare managers, employees and enthusiasts for informed decision-making in the AI era.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        question: "What did New York's \"Regulatory Reset\" achieve?",
        answer: "It identified 516 rules and 145 fees to eliminate or revise from about 18 million words of regulations, in under six months — with an estimated 5 million hours of yearly savings for residents.",
      },
      {
        question: "Did the AI delete rules on its own?",
        answer: "No; AI only surfaced rules suspected of being obsolete or redundant, and every finding went through agency and staff feedback before any decision — humans were in the loop at every step.",
      },
      {
        question: "Which tools did New York use?",
        answer: "Anthropic's Claude Code plus STARA, built by Stanford's Regulation, Evaluation and Governance Lab — the same tool previously tested on 60 million words of San Francisco's legal codes.",
      },
      {
        question: "What does \"policy sludge\" mean?",
        answer: "The buildup of old, redundant or burdensome rules that slow government down — like an in-person parking-ticket appeal requirement or four separate $25 fees for a frozen-dessert vendor.",
      },
      {
        question: "How was this different from the DOGE experience?",
        answer: "Transparency and method: DOGE-HUD used an undergraduate-built tool with undisclosed methods, while New York had a university partnership, 4,000 public suggestions and humans in the loop at every step.",
      },
    ],
  },
  ar: {
    title: "نيويورك تنظّف «رواسب القوانين» بالذكاء الاصطناعي: ١٨ مليون كلمة في ستة أشهر بدل سبع سنوات",
    excerpt: "استخدمت ولاية نيويورك الذكاء الاصطناعي لمراجعة نحو ١٨ مليون كلمة من اللوائح في أقل من ستة أشهر — عملٌ قُدِّر بـ٥ إلى ٧ سنوات للكوادر البشرية — وحدّدت ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل.",
    categoryName: "أخبار واتجاهات الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["نيويورك", "الذكاء الاصطناعي في الحكومة", "كاثي هوتشول", "رواسب السياسات", "Claude Code", "أخبار التقنية"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed" dir="rtl">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>استخدمت ولاية نيويورك الذكاء الاصطناعي لمراجعة نحو ١٨ مليون كلمة من قوانينها ولوائحها في أقل من ستة أشهر — وهو عملٌ قُدِّر أن كوادرها البشرية ستحتاج إليه من ٥ إلى ٧ سنوات — وحدّدت ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل.</strong> أطلقت الحاكمة كاثي هوتشول على المشروع اسم «إعادة ضبط اللوائح» (Regulatory Reset)؛ واستخدمت الولاية أداة Claude Code من شركة Anthropic وأداة STARA المبنية خصيصًا من مختبر Regulation, Evaluation and Governance في جامعة ستانفورد، وتقدّر أن هذه التغييرات ستوفّر نحو ٥ مليون ساعة سنويًا لسكان نيويورك. وفق تقرير <a href="https://www.wired.com/story/new-york-is-using-ai-to-clean-up-policy-sludge/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (٩ ديسمبر ٢٠٢٦)</a>، الدرس الأهم ليس السرعة فحسب؛ بل أن نجح الذكاء الاصطناعي لأنه اقترن بـ«إنسان في الحلقة عند كل خطوة» وبشفافية كاملة في المنهجية.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تغرق مؤسستكم أيضًا في الإجراءات واللائحات المتقادمة؟ ابدأوا باستشارة متخصصة.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      استشارة متخصصة وطلب خدمة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا كان «إعادة ضبط اللوائح» في نيويورك بالضبط؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    مشروعٌ راجعت فيه الولاية مشهدَها التنظيمي الشاسع بالذكاء الاصطناعي بحثًا عن قواعد متقادمة أو مكررة أو مُعقِّدة. قبل أقل من ستة أشهر، كانت الحاكمة كاثي هوتشول قد وقّعت أمرًا تنفيذيًا يطالب الوكالات الحكومية بالتخلص من اللوائح المتقادمة؛ والتقرير الذي أعلنته في ٩ ديسمبر ٢٠٢٦ هو ثمرة ذلك: تحديد ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل، بعد مراجعة نحو ١٨ مليون كلمة من النصوص القانونية. ووفق <a href="https://www.wired.com/story/new-york-is-using-ai-to-clean-up-policy-sludge/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED</a>، تقدّم هوتشول المشروع بالفعل كنموذج لبقية الحكام.
  </p>
  <p>
    نقطة مهمة للقارئ غير التقني: هذا لم يكن عملًا «آليًا بين ليلة وضحاها». تقول هوتشول إنها حين طرحت الفكرة أول مرة أُبلغت أن مراجعة ١٨ مليون كلمة بموظفي الحكومة ستستغرق من ٥ إلى ٧ سنوات — فردّت بروح الدعابة: «بما أن ولايتنا أربع سنوات، فهذا لن يصبح بحال.» فالذكاء الاصطناعي هنا لم يحلّ محل البشر؛ بل فتح طريقًا يجعل مراجعةً متعددة السنوات ممكنةً خلال ولاية حاكمة واحدة.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">١٨ مليون كلمة في ستة أشهر؛ كم سرعة ذلك فعلًا؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أسرع بنحو عشرة إلى أربعة عشر مرة من الطريقة التقليدية: عملٌ قُدِّر بـ٥ إلى ٧ سنوات لفريق بشري وصل إلى تقرير عملي في أقل من ستة أشهر بالذكاء الاصطناعي وأداة مبنية خصيصًا. تقول هوتشول إن التغييرات ستوفّر نحو ٥ مليون ساعة سنويًا لسكان نيويورك — ساعاتُ تُستهلك اليوم في إجراءات متقادمة. ولإدراك المقياس: مختبر ستانفورد جرّب المنهج نفسه عام ٢٠٢٥ على نحو ٦٠ مليون كلمة من قوانين سان فرانسيسكو.
  </p>
  <p>
    قارن بذلك: لو قرأ موظف متفرغ كامل هذه الـ١٨ مليون كلمة وحدها — دون تحليل أو اجتماعات — لاستغرق ذلك سنوات حتى بالمعدل المتفائل. لكن النقطة الحقيقية ليست «السرعة»؛ بل أن الذكاء الاصطناعي جعل مراجعاتٍ من هذا النوع ممكنةً أصلًا: كانت تكلفتها أعلى من نفعتها فلم تُنفَّذ، وابتلت قوانين الخمسينيات إلى جانب عالم ٢٠٢٦.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما هو «رواسب السياسات» (Policy Sludge) وكيف تبدو؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    «رواسب السياسات» مصطلح يستخدمه دانيال هو — أستاذ القانون وعلوم الحاسوب في ستانفورد ومدير مختبر Regulation, Evaluation and Governance — لوصف تراكم القوانين القديمة والمكررة التي تعيق عمل الحكومة. الأمثلة الواقعية في التقرير بلاغية: اشتراط الحضور الشخصي للاعتراض على مخالفات ركن في حرم جامعة ولاية نيويورك (SUNY)، وقواعد تسمح بالتواصل مع الوكالات الحكومية بالبريد أو الهاتف أو البرق أو التلغراف فقط، وأربعة رسوم منفصلة بقيمة ٢٥ دولارًا لبائع الآيس كريم المتجول.
  </p>
  <p>
    شرح «هو» دقيق: بعض القواعد ميتة عمليًا — لم يعد أحد يمارسها — لكن بعضها جاء من حقبة أخرى وما يزال يُطبَّق فعلًا، وهذه تستهلك وقتًا وموارد هائلة. فالرواسب ليست ورقية عمل فقط؛ بل ضريبة خفية على وقت المواطنين والموظفين.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما الأدوات المستخدمة، ولماذا لم يكن الأمر مجرد «Ctrl+F خارق»؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    استخدمت الولاية أداة Claude Code من Anthropic، وبنت فريق دانيال هو، في <a href="https://reglab.stanford.edu/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">مختبر Regulation, Evaluation and Governance بجامعة ستانفورد</a>، أداة STARA (مساعد البحث التشريعي) — أداةً تطبّق المبادئ الأساسية للنصوص القانونية، كالمصطلحات الفنية والإحالات المتقاطعة والسياق، على مخرجات أي نموذج. ويحذّر آثار غوبتا، زميل أول في منظمة Recoding America غير الربحية التي شاركت نيويورك في المشروع: «لا يمكنك إطلاق آلاف الصفحات في Claude أو ChatGPT وطلب إيجاد كل حالة؛ فهذا ليس مجرد Ctrl+F خارق. النص القانوني معقّد.»
  </p>
  <p>
    وهذا درسٌ لكل مؤسسة تفكر في مراجعة وثائقها بالذكاء الاصطناعي: جودة المخرجات في النصوص الحساسة تتوقف على تصميم الأداة، لا على قوة النموذج وحدها. جرِبت STARA عام ٢٠٢٥ مع مكتب محامي مدينة سان فرانسيسكو على نحو ٦٠ مليون كلمة — أي أن المنهج قابل للتكرار وليس حظًا يمر مرة واحدة. وحين تراجع مؤسستكم وثائقها وإجراءاتها بالذكاء الاصطناعي، فإن خيار التصميم هذا تحديدًا هو ما يفصل بين «بحث سطحي» و«تحليل موثوق».
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">أين كان موقع البشر في هذا المشروع؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    في كل مكان. قبل بدء التحليل، جمع بوابة استبيانات نحو ٤٠٠٠ مقترح من الوكالات الحكومية والمواطنين عبر الولاية، ليعرف الفريق أي اللوائح يستهدف. وبعد أن أبرز النموذج القواعد الإشكالية، ذهبت القوائم إلى الوكالات والموظفين أنفسهم لأخذ آرائهم. يلخّص غوبتا: «كان البشر في الحلقة عند كل خطوة على الإطلاق.» ويضيف أنه يمكن أن تطلبَ من الذكاء الاصطناعي كتابة حجج المؤيد والمعارض لكل إيجاد، لكن كل ذلك في النهاية «تخمينٌ مدعّم بالقوة»؛ فالمعاينة الفعلية للقواعد في الواقع هي الاختبار الحقيقي.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما الفرق بين مقاربة نيويورك وتجربة DOGE المثيرة للجدل؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    الشفافية والمنهجية. في العام الماضي، بنى فريق «وزارة كفاءة الحكومة» (DOGE) التي أطلقها إيلون ماسك أداةً لتحديد السياسات القابلة للإلغاء في وزارة الإسكان والتطوير الحضري (HUD): مصممها طالب جامعي بلا تجربة حكومية، ولم يُعلَن قط كيف دُرِّب النموذج، وقال الموظفون إنهم أُجبروا على تبرير وجود أي سياسة علّمتها الأداة. ترفض هوتشول المقارنة جذريًا: «لا أرى أي موازاة بين العداء لجوهر الحكومة الذي أطلقه DOGE وتحليلنا. نحن نؤمن بأن الحكومة مهمة في حياة الناس.»
  </p>
  <p>
    والدرس للمؤسسات واضح: الفرق بين مشروع ذكاء اصطناعي ناجح وفاشل ليس عادةً نموذجًا أفخم؛ بل حوكمة البيانات، وشفافية المنهجية، وأخذ آراء مَن ينفّذون الإجراءات فعليًا. وكانت نيويورك تملك هذه الثلاثة التي افتقدها DOGE.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">وماذا بعد؟ وما درس المؤسسات من ذلك؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    خطوة نيويورك التالية: تطبيق المنهج نفسه على مجالس وهيئات فلتت أغراضها. وهوتشول — التي تصبح العام المقبل مسؤولة السياسات الوطنية في اتحاد الحكام الديمقراطيين — وعدت بتقديم النموذج للحكام الآخرين في اجتماع فبراير: «أريد أن أعطيهم نموذجنا وأريهم ما سأفعله لتبسيط الحكومة واستعادة شيئًا من الثقة بها.» والرسالة العملية للمدراء: لكل مؤسسة «رواسب إجرائية» خاصة بها — لائحات ونماذج وقوائم تحقق متقادمة لم يعد أحد يسأل «لماذا» عنها.
  </p>
  <p>
    وإذا أردنا أن نتعلم شيئًا واحدًا من هذا التقرير فهو: أن قيمة الذكاء الاصطناعي تظهر حين يرافقه ثلاثة أشياء — منهجية مصممة لمجال محدد (مثل STARA)، وإنسان في الحلقة عند كل خطوة، وشفافية كاملة حول المنهج. وهذا بالضبط ما نتبعه في <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">مشاريع الذكاء الاصطناعي المؤسسي</a> وفي <a href="/ar/blog/ai-business-transformation-2027" class="text-indigo-700 underline font-semibold">نهجنا للتحول المؤسسي بالذكاء الاصطناعي</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">جدول مقارنة: المراجعة التقليدية، تجربة DOGE، ونموذج نيويورك</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">وجه المقارنة</th>
          <th class="p-3 text-right">المراجعة التقليدية (بشري)</th>
          <th class="p-3 text-right">تجربة DOGE في HUD</th>
          <th class="p-3 text-right">نموذج نيويورك (Regulatory Reset)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">الوقت</td>
          <td class="p-3">٥ إلى ٧ سنوات لـ١٨ مليون كلمة</td>
          <td class="p-3">سريع لكن دون منهج معلَن</td>
          <td class="p-3">أقل من ٦ أشهر من الأمر إلى التقرير</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">أسلوب التحليل</td>
          <td class="p-3">قراءة يدوية للنصوص القانونية</td>
          <td class="p-3">أداة داخلية بتدريب غير معلن</td>
          <td class="p-3">Claude Code + أداة STARA المخصصة (مبادئ النص القانوني)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">دور البشر</td>
          <td class="p-3">كل شيء؛ محدود بطاقة الفريق</td>
          <td class="p-3">موظفون مُجبرون على تبرير كل سياسة موسومة</td>
          <td class="p-3">إنسان في الحلقة عند كل خطوة + ٤٠٠٠ مقترح شعبي</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">شفافية المنهج</td>
          <td class="p-3">عالية لكن بطيئة</td>
          <td class="p-3">منخفضة؛ تفاصيل النموذج لم تُعلن أبدًا</td>
          <td class="p-3">عالية؛ تقرير عمومي + شراكة جامعة ستانفورد</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">النتيجة</td>
          <td class="p-3">غالبًا لا تحدث (التكلفة أكبر من النفع)</td>
          <td class="p-3">جدل وانعدام ثقة الموظفين</td>
          <td class="p-3">٥١٦ قاعدة و١٤٥ رسمًا للإلغاء/التعديل؛ ~٥ مليون ساعة توفير سنوي</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    خلاصة الجدول: يختلف نموذج نيويورك عن الطريقة التقليدية بـ«السرعة وقابلية التنفيذ»، وعن تجربة DOGE بـ«الشفافية والإنسان في الحلقة». ولا يكفي أي مكونٍ منها وحده؛ بل اجتماعه هو ما جعل النتيجة قابلة للدفاع.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">تريدون مراجعة إجراءات ووثائق مؤسستكم بالطريقة الصحيحة — مع «إنسان في الحلقة»؟ احصلوا على استشارة مجانية.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      استشارة متخصصة وطلب خدمة
    </a>
  </div>
  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">خمسة أخطاء شائعة عند قراءة هذا الخبر</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الظن بأن الذكاء الاصطناعي صار متخذ القرار</p>
      <p>الذكاء الاصطناعي فقط أبرز المرشحات؛ أما القرارات فجاءت بعد آراء الوكالات والموظفين. فريق المشروع نفسه يقول إن مخرجات النموذج بلا تحقق «تخمين مدعّم بالقوة».</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. الظن بأن أي شخص يستطيع فعل ذلك بـChatGPT</p>
      <p>النص القانوني معقّد: بدون أداة مصممة وفق مبادئ النصوص التشريعية (مثل STARA) — مصطلحات فنية وإحالات متقاطعة وسياق — لن تحصلوا على مخرجات موثوقة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. المقارنة السطحية بأي «أتمتة حكومية» أخرى</p>
      <p>الفرق الجوهري مع تجربة DOGE في HUD كان المنهج: شفافية وشراكة جامعية وآراء الوكالات. بدون ذلك ينتهي النوع نفسه من الأدوات إلى الجدل وانعدام الثقة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. تجاهل مرحلة الإنصات</p>
      <p>قبل أي تحليل، جُمعت ٤٠٠٠ مقترح من الوكالات والمواطنين. بدون تلك المرحلة، يعمل أدقّ ذكاء اصطناعي على المسار الخطأ.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. الظن بأن الأمر يخص الحكومات فقط</p>
      <p>الشركات أيضًا لديها «رواسب إجرائية»: لائحات متقادمة ونماذج مكررة وقوائم تحقق بلا فائدة. درس نيويورك قابل للتطبيق في أي مؤسسة كبيرة — من مراجعة الإجراءات إلى التوثيق.</p>
    </div>
  </div>
  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الأكثر تكرارًا (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا فعلت نيويورك بالذكاء الاصطناعي بالضبط؟</p>
      <p>راجعت نحو ١٨ مليون كلمة من لوائح الولاية في أقل من ستة أشهر وحدّدت ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل — عملٌ قُدِّر بـ٥ إلى ٧ سنوات للكوادر البشرية.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">أي نموذج ذكاء اصطناعي استخدمته نيويورك؟</p>
      <p>أداة Claude Code من Anthropic، إضافة إلى STARA — مساعد بحث تشريعي مبني خصيصًا من مختبر Regulation, Evaluation and Governance في ستانفورد يطبّق مبادئ النص القانوني على مخرجات أي نموذج.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا يعني مصطلح «رواسب السياسات»؟</p>
      <p>تراكم قواعد قديمة أو مكررة أو مُعقِّدة تبطئ عمل الحكومة — مثل اشتراط الحضور الشخصي للاعتراض على مخالفة ركن أو أربعة رسوم منفصلة بقيمة ٢٥ دولارًا لبائع الآيس كريم.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم سيوفر هذا المشروع للسكان؟</p>
      <p>تقدّر مكتب الحاكمة هوتشول أن التغييرات ستوفّر نحو ٥ مليون ساعة سنويًا لسكان نيويورك — وقت كان يُستهلك سابقًا في إجراءات متقادمة.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">جاهزون لتصميم مشروع ذكاء اصطناعي بطريقة «الإنسان في الحلقة» لمؤسستكم؟ تحدثوا إلينا.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      استشارة متخصصة وطلب خدمة
    </a>
  </div>
  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا حقق مشروع «إعادة ضبط اللوائح» في نيويورك؟</p>
      <p>حدّد ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل من بين نحو ١٨ مليون كلمة من اللوائح، في أقل من ستة أشهر — مع تقدير ٥ مليون ساعة توفير سنويًا لسكان الولاية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل حذف الذكاء الاصطناعي القوانين بنفسه؟</p>
      <p>لا؛ الذكاء الاصطناعي فقط أبرز القواعد المشتبه بتقادمها أو تكرارها. وذهب كل إيجاد إلى الوكالات والموظفين لأخذ آرائهم قبل أي قرار — فالإنسان كان في الحلقة عند كل خطوة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما دور جامعة ستانفورد؟</p>
      <p>بنى دانيال هو، أستاذ القانون وعلوم الحاسوب في ستانفورد، أداة STARA التي تطبّق مبادئ النصوص القانونية (مصطلحات فنية وإحالات متقاطعة وسياق) على مخرجات أي نموذج؛ وهي الأداة نفسها التي جُرّبت عام ٢٠٢٥ على ٦٠ مليون كلمة من قوانين سان فرانسيسكو.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">بماذا اختلفت هذه التجربة عن DOGE في وزارة الإسكان الأمريكية؟</p>
      <p>في DOGE-HUD بنى الأداة طالب جامعي، ولم يُعلن منهج التدريب، وتعرّض الموظفون لضغط تبرير السياسات الموسومة. أما نيويورك فكان منهجها شفافًا، وتشاركت فيها جامعة ومنظمة غير ربحية، وبدأت بـ٤٠٠٠ مقترح شعبي.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل تستطيع المؤسسات الخاصة فعل الشيء نفسه؟</p>
      <p>نعم؛ النموذج قابل للتكرار: ابدأوا بالإنصات للموظفين والعملاء، واستخدموا منهجًا مضبوطًا على مجال مؤسستكم، وأبقوا الإنسان في الحلقة عند كل خطوة، وابقوا شفافين بشأن المنهج — من مراجعة اللائحات إلى تبسيط الإجراءات الداخلية.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      فريق ديجي نورون المتخصص — بخبرة تتجاوز ٥ سنوات في مشاريع ذكاء اصطناعي حقيقية في صناعات النفط والمياه والإدارة الحضرية والتجزئة الكبرى — ينتج مقالات ودورات تُعِدّ المدراء والموظفين والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        question: "ماذا حقق مشروع «إعادة ضبط اللوائح» في نيويورك؟",
        answer: "حدّد ٥١٦ قاعدة و١٤٥ رسمًا للإلغاء أو التعديل من بين نحو ١٨ مليون كلمة من اللوائح، في أقل من ستة أشهر — مع تقدير ٥ مليون ساعة توفير سنويًا لسكان الولاية.",
      },
      {
        question: "هل حذف الذكاء الاصطناعي القوانين بنفسه؟",
        answer: "لا؛ الذكاء الاصطناعي فقط أبرز القواعد المشتبه بتقادمها أو تكرارها، وذهب كل إيجاد إلى آراء الوكالات والموظفين قبل أي قرار — فالإنسان كان في الحلقة عند كل خطوة.",
      },
      {
        question: "ما الأدوات التي استخدمتها نيويورك؟",
        answer: "أداة Claude Code من Anthropic وأداة STARA المبنية من مختبر Regulation, Evaluation and Governance في ستانفورد — الأداة نفسها التي جُرّبت سابقًا على ٦٠ مليون كلمة من قوانين سان فرانسيسكو.",
      },
      {
        question: "ماذا يعني مصطلح «رواسب السياسات» (Policy Sludge)؟",
        answer: "تراكم قوانين قديمة أو مكررة أو مُعقِّدة تبطئ عمل الحكومة — مثل اشتراط الحضور الشخصي للاعتراض على مخالفة ركن أو أربعة رسوم منفصلة بقيمة ٢٥ دولارًا لبائع الآيس كريم.",
      },
      {
        question: "بماذا اختلفت هذه التجربة عن تجربة DOGE؟",
        answer: "الشفافية والمنهجية: في DOGE-HUD كانت الأداة من صنع طالب جامعي بمنهج غير معلن، بينما كان في نيويورك شراكة جامعية و٤٠٠٠ مقترح شعبي وإنسان في الحلقة عند كل خطوة.",
      },
    ],
  },
};