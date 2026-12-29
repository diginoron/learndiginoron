import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const thesisAdvisorOrAiMiddlemanTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Thesis Advisor or AI Middleman? When a Professor Doesn't Read the Student's Thesis",
    excerpt: "What happens when a thesis advisor gets feedback from AI and passes it to the student without scientific review? Field evidence, a 2026 study, university policy, and the right path.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Higher Education","Thesis","Academic Advisor","AI in Education","Research Ethics","Scientific Feedback","Data Confidentiality"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>The core question:</strong> What is wrong when a thesis advisor hands a student's thesis to AI and forwards its suggested edits without scientific review? The short answer: when an AI-generated list of corrections is applied without checking whether it fits the research method, the study's aims, or the rest of the thesis, the student stops experiencing a guide and starts experiencing a middleman relaying chatbot answers. <a href="https://www.nytimes.com/2025/05/14/technology/chatgpt-college-professors.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">The New York Times (May 14, 2025)</a> documented the phenomenon in the field, and a <a href="https://www.tandfonline.com/doi/abs/10.1080/02602938.2026.2619902" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">2026 study by Tensen et al.</a> showed AI judgment itself is unstable. The problem is not using AI; it is delegating the responsibility for scholarly judgment.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Need a framework for responsible AI use in your university, faculty, or research group? Talk to DigiNoron's consultants.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation &amp; Order
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Is the Problem When a Professor's Feedback Smells Like a Chatbot?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The problem is delegating scholarly judgment, not using AI. When a professor hands the thesis text to a chatbot and forwards the generated list of corrections without review, their role becomes message relay; with the risk that the corrections conflict with the research method, the study's aims, or other sections, while the student, mindful of the advisor's position, feels forced to apply them.
  </p>
  <p>
    We encounter exactly this with some graduate students: the student sends part of their thesis to the advisor and, a while later, receives a long list of corrections that appear to have been generated directly by AI. Some of those corrections do not match the research method or the study's aims, yet the student pushes back, worried about their academic progress.
  </p>
  <p>
    Now imagine AI proposing a change of title, a change of research method, or a larger sample; while the student spent months collecting data and is working under an approved research plan. A few seconds of AI response, endorsed by the advisor without scrutiny, can become weeks or months of extra work.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Field Evidence: When a Professor's ChatGPT Transcript Was Left in the Assignment</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    This is not just a private experience of a few students. The New York Times reported on May 14, 2025 that students had objected to professors using AI for feedback; a student at Southern New Hampshire University found their professor's ChatGPT conversation transcript left inside the assignment feedback. The student had received an excellent grade, yet remained unhappy about the feedback's authenticity, and eventually switched universities.
  </p>
  <p>
    The details are instructive. The professor explained they had read the students' work and used AI only as a guide; that is, even where the use fit the declared rule, the leaked transcript destroyed the student's trust. Trust in educational feedback matters as much as the feedback itself: a student must know who, with what knowledge, and with what responsibility is judging their work.
  </p>
  <p>
    The key point for the general reader is that this story is not about the worst-case scenario; it is about a case where everything seemed to go "right": the student received plenty of support, yet did not know where their feedback had come from. Transparency is a precondition for accepting feedback.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">The 2026 Study: A Perfect 14 of 14 and the Fragility of Algorithmic Judgment</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The study by Tensen et al. (February 2026, Assessment and Evaluation in Higher Education) compared five generative models, including ChatGPT-5, Claude, and Gemini 2.5 Pro, in evaluating a doctoral confirmation text. One model assigned the full 14 of 14 score in every experimental condition, and changing how the request was phrased altered some models' evaluations; meaning AI judgment is neither stable nor impartial.
  </p>
  <p>
    In <a href="https://www.tandfonline.com/doi/abs/10.1080/02602938.2026.2619902" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">this single-case study</a>, five models — ChatGPT-o3, ChatGPT-5, ChatGPT-5 Thinking, Claude Opus 4.1, and Gemini 2.5 Pro — evaluated the text using five controlled prompts, including persona-based ones. When a grading model gives full marks, and a different score to the same request merely rephrased, that is a warning sign wherever the verdict carries consequences.
  </p>
  <p>
    The study is limited, and no broad conclusion should be drawn; but that limitation connects directly to our problem: if the models' outputs shift this much on a single text with a small rewording, handing them the final say in scholarly evaluation is not responsible. AI judgment can assist; it cannot be the standard.
  </p>
  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">The Real Cost of Unreviewed Corrections for the Student</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    A few seconds of AI suggestion can create weeks or months of extra work. If the model proposes changing the title, the research method, or the sample size, and the advisor endorses it without scrutiny, the student who spent months collecting data under an approved research plan must redesign the study. That cost is unfair and entirely avoidable.
  </p>
  <p>
    The cost is not only time. Applying inconsistent corrections erodes a young researcher's motivation, breaks the thesis's line of argument, and ultimately lowers the quality of the work; the opposite of what feedback exists for. A student who executes every correction without discussion effectively stops learning how scholarly judgment works.
  </p>
  <p>
    The remedy is not resisting AI; it is documentation. The student can log corrections in a short table: each correction, its basis in the approved plan, its effect on the timeline, and the questions to clarify with the advisor. Documented dialogue protects the student and helps the advisor see the tool's unsupported proposals.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Confidentiality of Research Data: The Question Few Ask</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Does the student even know their research content has been given to an AI service? Usually not; and this is the unresolved core of the story. Theses contain personal data, confidential interviews, novel ideas, and unpublished results. When an advisor sends the text to an external service, it is unclear who is responsible for confidentiality, or where that data is stored and processed.
  </p>
  <p>
    The issue is sharper in survey research, health data, and studies with ethics-committee conditions. Many ethics boards place clear limits on transferring data to external cloud services, and violating them can undermine the thesis's own validity. Confidentiality is not a side issue; it is part of research integrity.
  </p>
  <p>
    The minimum is transparency: if any part of the text goes to an AI tool, the student should know, identifiable data should be removed, and a service with clear data-retention terms should be used. For the organizational principles of secure data handling, read <a href="/blog/ai-implementation-starts-with-training" class="text-indigo-700 underline font-semibold">why AI implementation starts with training</a>.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Universities Rule: Sussex and LSE</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The University of Sussex bans supervisors and examiners from using generative AI to review students' research work (Appendix 6 of the 2026/27 research degree procedures, sections 8.1 and 9.2). The London School of Economics, in its AI-assisted marking and feedback guidance (November 2025), states that scholarly judgment must stay with the academic and AI must not replace it.
  </p>
  <p>
    These two policies confirm the same principle from two directions. <a href="https://www.sussex.ac.uk/internal/sussex-researcher-school/researcherdev/postgraduate-research-policies/submission" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Sussex</a> draws an explicit line for research degrees; the <a href="https://info.lse.ac.uk/staff/divisions/Eden-Centre/Assessment-and-Feedback-Toolkit/Marking-and-moderation" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">London School of Economics</a> permits limited help with design and feedback but insists staff personally study and evaluate the work. Neither denies AI a place in education; neither accepts it as a substitute for human judgment.
  </p>
  <p>
    The message for any student is clear: first, ask your own faculty's rules, and be explicit with your advisor about how feedback is produced early in your agreement. Transparency about the process protects the student and helps a committed advisor keep their tool use inside the right frame.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">The Right Place for AI: The Professor's Assistant, Not the Professor's Replacement</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    AI has value in assisting, not in judging. Spotting writing flaws, checking textual coherence, proposing new questions, and improving feedback quality are all useful; provided the professor personally tests each correction for accuracy, necessity, and logic. A professor's real value lies in knowledge, experience, and scholarly judgment. Remove that link, and the student needs a professor, not a middleman.
  </p>
  <p>
    The table below puts four possible roles side by side so the line between "assistant" and "middleman" is clear:
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Role</th>
          <th class="p-3 text-left">Who reviews?</th>
          <th class="p-3 text-left">Fit with the research method</th>
          <th class="p-3 text-left">Best for</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="p-3 font-bold">A responsible advisor</td><td class="p-3">The professor reads and judges personally</td><td class="p-3">Assured by expert judgment</td><td class="p-3">Every thesis and dissertation</td></tr>
        <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-bold">The AI middleman (this article's subject)</td><td class="p-3">AI, without the advisor's review</td><td class="p-3">Uncertain; conflicts likely</td><td class="p-3">No one; the riskiest case</td></tr>
        <tr class="border-t border-slate-200"><td class="p-3 font-bold">AI as the professor's assistant</td><td class="p-3">Model drafts, advisor fully reviews</td><td class="p-3">Good, if every correction is tested</td><td class="p-3">Writing, coherence, question ideas</td></tr>
        <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-bold">AI as an independent judge</td><td class="p-3">The model alone</td><td class="p-3">Uncertain; sensitive to phrasing</td><td class="p-3">Analysis support, not final verdicts</td></tr>
      </tbody>
    </table>
  </div>
  <p>
    Our view at DigiNoron: the right boundary is where responsibility stays. A professor who uses AI as a translator, tidier, or question-idea generator, and then personally works through the text and the method, benefits from the tool and keeps the student's trust; a professor who signs the tool's output fills their own empty chair.
  </p>
  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">AI can make research feedback faster and sharper; with the right framework. Let DigiNoron design your responsible-use framework.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation &amp; Order
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Five Common Mistakes That Burn Research Trust</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Applying the correction list word for word</p>
      <p>A correction that clashes with the approved plan, the research method, or other sections should be questioned, not executed. A tool's proposal is not a verdict; clarify it in a short session with your advisor.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Uploading confidential data to a public service</p>
      <p>Do not send confidential interviews, personal data, or unpublished results to external services without removing identifiers. Read your ethics conditions; violating them undermines the research itself.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Assuming a high grade means authentic feedback</p>
      <p>The New Hampshire case showed a student got an excellent grade on machine feedback. A grade's quality never substitutes for transparency about the feedback process.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Hiding AI use from the student</p>
      <p>If a tool is used in the feedback process, the student should know. Secrecy destroys trust and motivation even when the use itself was skillful.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Removing human conversation from supervision</p>
      <p>When all contact is replaced by one-way notes and correction lists, advising becomes inspection. Regular meetings and open questions are what no model can substitute.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Questions Students Ask</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is a professor allowed to give the thesis to AI?</p>
      <p>It depends on the university's rules. Sussex bans it for supervisors and examiners, and LSE says scholarly judgment stays with the academic. Where use is permitted, confidentiality and the student's knowledge are required.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What if the advisor's corrections don't fit my research?</p>
      <p>Document the mismatches respectfully and ask for a meeting. Compare each correction with the approved plan. A documented objection marks a professional researcher, not a troublemaking student.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is using AI to write a thesis banned?</p>
      <p>There is no single rule; every university sets its own policy. The common minimum: declare the use transparently, and keep the scholarly judgment, ideas, and conclusions the author's own work.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do I protect my research data?</p>
      <p>Strip identifiers and confidential interviews from any text you give a tool, use services with clear data-retention terms, and agree transparently with your advisor on how feedback is produced.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want your university or research organization to move forward with AI without sacrificing scholarly judgment or data confidentiality? Talk to us.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation &amp; Order
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is the real issue with professors using AI?</p>
      <p>Not the use itself, but delegating the responsibility for scholarly judgment. If the professor does not personally evaluate each correction's accuracy, necessity, and logic, and forwards the tool's output unreviewed, the guide's role becomes a middleman's, and research quality is at risk.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What did the 2026 study find about AI judgment?</p>
      <p>In Tensen et al.'s study, five generative models evaluated a doctoral confirmation text. One assigned the full 14 of 14 in every condition, and rephrasing the request changed some models' scores; a sign that model outputs are neither stable nor impartial.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What rules have universities set for professors?</p>
      <p>Sussex bans supervisors and examiners from using generative AI to review students' work. LSE permits limited assistance but insists staff personally study and evaluate the work, keeping scholarly judgment with the academic.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What does proper professor use of AI look like?</p>
      <p>As an assistant, not a judge: for drafting writing fixes, checking coherence, or suggesting new questions; with confidentiality respected, the student informed, and every correction personally tested before it is forwarded.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What right does a student have against unsuitable corrections?</p>
      <p>The right to ask for each correction's basis and compare it with the approved plan. A documented, respectful objection is not troublemaking; it is exactly the scholarly conduct graduate education is designed to build.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <div class="grid gap-6 sm:grid-cols-2">
      <div>
        <img src="/images/instructors/shirzad.jpg" alt="Dr. Mehran Shirzad" class="w-20 h-20 rounded-full object-cover border-2 border-indigo-200 mb-4" loading="lazy" />
        <h3 class="text-base font-bold text-slate-900">Dr. Mehran Shirzad</h3>
        <p class="text-sm font-semibold text-indigo-700">AI Strategist and Senior Organizational Transformation Consultant</p>
        <p class="text-sm text-slate-700 leading-relaxed mt-3">
          Dr. Mehran Shirzad is an AI strategist and senior organizational transformation consultant at DigiNoron. He works on the idea that AI should free humans from repetitive work so they have time to think, decide, and build, and that organizational transformation starts with people's skills.
        </p>
      </div>
      <div>
        <img src="/images/instructors/shahriar-karimi.jpg" alt="Dr. Shahriar Karimi" class="w-20 h-20 rounded-full object-cover border-2 border-indigo-200 mb-4" loading="lazy" />
        <h3 class="text-base font-bold text-slate-900">Dr. Shahriar Karimi</h3>
        <p class="text-sm font-semibold text-indigo-700">Expert in Data Architecture, Process Automation, and Enterprise AI</p>
        <p class="text-sm text-slate-700 leading-relaxed mt-3">
          Dr. Shahriar Karimi works on data architecture and enterprise AI at DigiNoron; from designing automated processes and intelligent agents to measuring their real productivity. He focuses on building native, controllable solutions for organizations.
        </p>
      </div>
    </div>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron logo" class="w-full max-w-xs mx-auto rounded-lg" loading="lazy" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "What is the real issue with professors using AI?",
        answer: "Not the use itself, but delegating the responsibility for scholarly judgment. If the professor does not personally evaluate each correction's accuracy, necessity, and logic, and forwards the tool's output unreviewed, the guide's role becomes a middleman's, and research quality is at risk."
      },
      {
        question: "What did the 2026 study find about AI judgment?",
        answer: "In Tensen et al.'s study (February 2026), five generative models evaluated a doctoral confirmation text. One assigned the full 14 of 14 in every condition, and rephrasing the request changed some models' scores; a sign that model outputs are neither stable nor impartial."
      },
      {
        question: "What rules have universities set for professors?",
        answer: "Sussex bans supervisors and examiners from using generative AI to review students' work. LSE permits limited assistance but insists staff personally study and evaluate the work, keeping scholarly judgment with the academic."
      },
      {
        question: "What does proper professor use of AI look like?",
        answer: "As an assistant, not a judge: for drafting writing fixes, checking coherence, or suggesting new questions; with confidentiality respected, the student informed, and every correction personally tested before it is forwarded."
      },
      {
        question: "What right does a student have against unsuitable corrections?",
        answer: "The right to ask for each correction's basis and compare it with the approved plan. A documented, respectful objection is not troublemaking; it is exactly the scholarly conduct graduate education is designed to build."
      },
    ],
  },
  ar: {
    title: "المشرف الأكاديمي أم وسيط الذكاء الاصطناعي؟ (حين لا يقرأ المشرف رسالة الطالب!)",
    excerpt: "ماذا يحدث إذا أخذ المشرف الأكاديمي ملاحظات الرسالة من الذكاء الاصطناعي ونقلها إلى الطالب دون مراجعة علمية؟ الأدلة الميدانية، ودراسة ٢٠٢٦، وسياسات الجامعات، والطريق الصحيح.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["التعليم العالي","الرسالة العلمية","المشرف الأكاديمي","الذكاء الاصطناعي في التعليم","أخلاقيات البحث","التقييم العلمي","سرية البيانات"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الجواب السريع:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>السؤال الأساسي:</strong> ما المشكلة إذا وضع المشرف الأكاديمي رسالة الطالب بين يدي الذكاء الاصطناعي وأرسل تعديلاته المقترحة إليه دون مراجعة علمية؟ الجواب المختصر: حين تُطبَّق قائمة التعديلات المولَّدة دون فحص مدى توافقها مع منهج البحث وأهدافه ومحتوى الأقسام الأخرى، لا يعيش الطالب مرشدًا بل يعيش وسيطًا ينقل جوابَي روبوت المحادثة. وتوثق <a href="https://www.nytimes.com/2025/05/14/technology/chatgpt-college-professors.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">نيويورك تايمز (١٤ مايو ٢٠٢٥)</a> الظاهرة في الميدان، وتُظهر <a href="https://www.tandfonline.com/doi/abs/10.1080/02602938.2026.2619902" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">دراسة ٢٠٢٦ لتنسن وزملائه</a> أن حكم الذكاء الاصطناعي نفسه غير مستقر. والمشكلة ليست في استخدام الذكاء الاصطناعي، بل في تفويض مسؤولية الحكم العلمي.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">تريد إطارًا للاستخدام المسؤول للذكاء الاصطناعي في جامعتك أو كلتك أو مجموعتك البحثية؟ تحدث إلى مستشاري ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واطلب الخدمة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما المشكلة حين تفوح من ملاحظات المشرف رائحة روبوت المحادثة؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    المشكلة هي تفويض الحكم العلمي، لا استخدام الذكاء الاصطناعي. حين يسلّم المشرف نص الرسالة إلى روبوت المحادثة ويرسل قائمة التعديلات المولَّدة دون مراجعة، يتحول دوره إلى وسيط ينقل الرسائل؛ مع خطر ألا تكون التعديلات متوافقة مع منهج البحث أو أهدافه أو محتوى الأقسام الأخرى، فيضطر الطالب، تقديرًا لمكانة المشرف، إلى تطبيقها.
  </p>
  <p>
    نواجه هذه المسألة نفسها مع بعض طلبة الدراسات العليا: يرسل الطالب جزءًا من رسالته إلى المشرف، ثم يتلقى بعد فترة قائمة طويلة من التعديلات تبدو وكأنها مولَّدة مباشرة بالذكاء الاصطناعي. بعضها لا يتطابق مع منهج البحث أو أهدافه، لكن الطالب لا يعترض خوفًا على مساره الدراسي.
  </p>
  <p>
    تخيّل أن يقترح الذكاء الاصطناعي تغيير العنوان أو المنهج أو زيادة حجم العينة؛ بينما أمضى الطالب شهورًا في جمع البيانات وسار وفق خطة معتمدة من الجامعة. جوابٌ يستغرق ثوانٍ، إذا أجازه المشرف دون تدقيق، قد يصبح أسابيع أو شهورًا من العمل الإضافي.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الدليل الميداني: حين بقيت محادثة المشرف مع تشات جي بي تي داخل التكليف</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    هذه الظاهرة ليست تجربة شخصية لبعض الطلبة فحسب. أفادت نيويورك تايمز في ١٤ مايو ٢٠٢٥ بأن طلبةً اعترضوا على استخدام الأساتذة للذكاء الاصطناعي في الملاحظات؛ فقد وجد طالب في جامعة ساوثرن نيوهامبشاير نص محادثة أستاذه مع تشات جي بي تي داخل ملاحظات تكليفه. وكان قد حصل على درجة ممتازة، لكنه ظل غير راضٍ عن أصالة الملاحظات، وانتقل في النهاية إلى جامعة أخرى.
  </p>
  <p>
    التفاصيل موعظة: أوضح الأستاذ أنه قرأ أعمال الطلبة واستخدم الذكاء الاصطناعي كدليل فقط؛ أي حتى حيث كان الاستخدام ضمن القاعدة المعلنة، كشف النص المنسِي الثقةَ بين الطالب وأستاذه. فالثقة في الملاحظات التعليمية لا تقل أهمية عن الملاحظات نفسها: يجب أن يعرف الطالب مَن يحكم على عمله، وبأي معرفة، وبأي مسؤولية.
  </p>
  <p>
    والنقطة المهمة للقارئ العادي أن هذه القصة ليست أسوأ الحالات الممكنة؛ بل حالة سار كل شيء على ما يرام ظاهريًا: تلقى الطالب دعمًا وافرًا، لكنه لم يعرف من أين جاءت ملاحظاته. فالشفافية شرط قبول الملاحظات.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">دراسة ٢٠٢٦: الدرجة الكاملة ١٤ من ١٤ وهشاشة الحكم الخوارزمي</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    قارنت دراسة تنسن وزملائه (فبراير ٢٠٢٦، Assessment and Evaluation in Higher Education) خمسة نماذج مولِّدة، بينها ChatGPT-5 وClaude وGemini 2.5 Pro، في تقييم نص مرحلة إجازة رسالة الدكتوراه. منح أحد النماذج الدرجة الكاملة ١٤ من ١٤ في جميع الحالات، وتغيير صياغة الطلب غيّر تقييم بعض النماذج؛ أي أن حكم الذكاء الاصطناعي ليس مستقرًا ولا محايدًا.
  </p>
  <p>
    في <a href="https://www.tandfonline.com/doi/abs/10.1080/02602938.2026.2619902" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">هذه الدراسة أحادية الحالة</a> جرّب خمسة نماذج هي ChatGPT-o3 وChatGPT-5 وChatGPT-5 Thinking وClaude Opus 4.1 وGemini 2.5 Pro التقييمَ بخمسة طلبات مضبوطة، منها طلبات بشخصيات مختلفة. أن يمنح نموذجٌ التقييم الدرجة الكاملة ثم يعطي الطلب نفسه بصياغة أخرى درجة مختلفة، إنذار في كل مكان يكون فيه الحكم مصيري.
  </p>
  <p>
    صحيح أن الدراسة محدودة ولا يصح تعميم نتيجتها؛ لكن هذا التحديد نفسه يتصل بمسألتنا مباشرة: إذا تذبذبت مخرجات النماذج إلى هذا الحد في نص واحد مع تغيير صغير في الصياغة، فتسليم الحكم النهائي إليها في التقييم العلمي ليس تصرفًا مسؤولًا. حكم الذكاء الاصطناعي قد يعين، لا أن يكون المعيار.
  </p>
  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">التكلفة الحقيقية للتعديلات غير المراجَعة على الطالب</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    اقتراحٌ يستغرق ثوانٍ قد يصنع أسابيع أو شهورًا من العمل الإضافي. إذا اقترح النموذج تغيير العنوان أو المنهج أو زيادة حجم العينة وأجازه المشرف دون تدقيق، فسيعيد الطالب الذي أمضى شهورًا في جمع البيانات وسارَ وفق خطة معتمدة تصميمَ البحث من جديد؛ تكلفة غير عادلة وقابلة للتجنب كليًا.
  </p>
  <p>
    والتكلفة ليست وقتًا فحسب. تطبيق تعديلات غير متسقة يستنزف دافع الباحث الشاب، ويقطع تسلسل حجة الرسالة، ويخفض جودة العمل في النهاية؛ عكس ما بُنيت الملاحظات لأجله. والطالب الذي ينفذ كل تعديل دون نقاش يتوقف فعليًا عن تعلم كيف يعمل الحكم العلمي.
  </p>
  <p>
    والحل ليس مقاومة الذكاء الاصطناعي بل التوثيق. يستطيع الطالب تسجيل التعديلات في جدول قصير: كل تعديل، وأساسه في الخطة المعتمدة، وأثره على الجدول الزمني، والأسئلة التي يجب توضيحها مع المشرف. فالحوار الموثق يحمي الطالب ويساعد المشرف على رؤية مقترحات الأداة غير المسندة.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">سرية بيانات البحث: سؤال قليل ما يُطرح</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    هل يعرف الطالب أصلًا أن محتوى بحثه صار بين يدي خدمة ذكاء اصطناعي؟ غالبًا لا؛ وهذه هي العقدة غير المحلولة من القصة. تحوي الرسائل بيانات شخصية ومقابلات سرية وأفكارًا مبتكرة ونتائج غير منشورة. وحين يرسل المشرف النص إلى خدمة خارجية، فلا يتضح مَن مسؤول عن السرية ولا أين تُخزَّن البيانات وتُعالَج.
  </p>
  <p>
    وتزداد المسألة حساسية في البحوث المسحية وبيانات الصحة والدراسات ذات شروط لجنة أخلاقيات البحث. كثير من اللجان تضع حدودًا صريحة لنقل البيانات إلى خدمات سحابية خارجية، ونقضها قد يهز مصداقية الرسالة نفسها. فالسرية ليست هامش القصة؛ بل جزء من نزاهة البحث.
  </p>
  <p>
    والحد الأدنى الممكن هو الشفافية: إذا سُلِّم جزء من النص إلى أداة ذكاء اصطناعي، فعليَ أن يعرف الطالب، وأن تُحذف البيانات القابلة للتعريف، وأن تُستخدم خدمة تكون شروط حفظ البيانات فيها واضحة. ولمبادئ حفظ البيانات آمنةً في المنظمات، اقرأ <a href="/ar/blog/ai-implementation-starts-with-training" class="text-indigo-700 underline font-semibold">مقال التدريب قبل تطبيق الذكاء الاصطناعي</a>.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">قاعدة الجامعات: ماذا تقول ساسكس وكلية لندن للاقتصاد؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    منعت جامعة ساسكس البريطانية المشرفين والمقيّمين من استخدام الذكاء الاصطناعي التوليدي لمراجعة أعمال الطلبة البحثية (الملحق ٦ من لوائح برامج الدراسات العليا البحثية ٢٠٢٦/٢٧، البندان ٨.١ و٩.٢). وأكدت كلية لندن للاقتصاد في دليل التصحيح والملاحظات بمساعدة الذكاء الاصطناعي (نوفمبر ٢٠٢٥) أن الحكم العلمي يبقى لدى الأستاذ وأن الذكاء الاصطناعي لا يحل محله.
  </p>
  <p>
    تؤكد السياستان المبدأ نفسه من اتجاهين: تضع <a href="https://www.sussex.ac.uk/internal/sussex-researcher-school/researcherdev/postgraduate-research-policies/submission" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">ساسكس</a> حظرًا صريحًا للبرامج البحثية، وتجيز <a href="https://info.lse.ac.uk/staff/divisions/Eden-Centre/Assessment-and-Feedback-Toolkit/Marking-and-moderation" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">كلية لندن للاقتصاد</a> مساعدة محدودة في التصميم والملاحظات مع إلزام العاملين الأكاديميين بدراسة الأعمال وتقييمها بأنفسهم. لا تنكر أيًّا منهما للذكاء الاصطناعي مكانًا في التعليم، ولا تقبل أيًّا منهما أن يحل بديلًا عن الحكم الإنساني.
  </p>
  <p>
    والرسالة واضحة لكل طالب: اسأل أولًا عن لوائح كليتك، وكن صريحًا مع المشرف في الاتفاق الأولي بشأن كيفية إنتاج الملاحظات. فالشفافية في العملية تحمي الطالب، وتساعد المشرف المتعهد على إبقاء استخدامه للأداة في الإطار الصحيح.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">المكان الصحيح للذكاء الاصطناعي: مساعد للمشرف، لا بديل عنه</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    للذكاء الاصطناعي قيمة في المعونة، لا في الحكم. فكشف عيوب الصياغة، وفحص تماسك النص، واقتراح أسئلة جديدة، وتحسين جودة الملاحظات، أعمال مفيدة؛ بشرط أن يفحص المشرف بنفسه صحة كل تعديل وضرورته ومنطقه. فالقيمة الحقيقية للمشرف في معرفته وخبرته وحكمه العلمي؛ وإذا حُذفت هذه الحلقة فالطالب لا يحتاج وسيطًا، بل يحتاج مشرفًا.
  </p>
  <p>
    يضع الجدول الآتي الأدوار الأربعة الممكنة جنبًا إلى جنب ليتبين الحد الفاصل بين «المساعد» و«الوسيط»:
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الدور</th>
          <th class="p-3 text-right">مَن يراجع؟</th>
          <th class="p-3 text-right">التوافق مع منهج البحث</th>
          <th class="p-3 text-right">الأنسب لـ</th>
        </tr>
      </thead>
      <tbody>
        <tr><td class="p-3 font-bold">مشرف مسؤول</td><td class="p-3">يقرأ المشرف النص ويحكم بنفسه</td><td class="p-3">مضمون بحكم خبير</td><td class="p-3">كل رسالة وأطروحة</td></tr>
        <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-bold">المشرف الوسيط (موضوع المقال)</td><td class="p-3">الذكاء الاصطناعي دون مراجعة المشرف</td><td class="p-3">غير مضمون؛ التعارض محتمل</td><td class="p-3">لا أحد؛ أخطر الحالات</td></tr>
        <tr class="border-t border-slate-200"><td class="p-3 font-bold">الذكاء الاصطناعي مساعدًا للمشرف</td><td class="p-3">يقترح النموذج، ويراجع المشرف كاملًا</td><td class="p-3">جيد إذا فُحص كل تعديل</td><td class="p-3">الصياغة والتماسك وأفكار الأسئلة</td></tr>
        <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-bold">الذكاء الاصطناعي حكمًا مستقلًا</td><td class="p-3">النموذج وحده</td><td class="p-3">غير مضمون؛ حساس لصياغة الطلب</td><td class="p-3">معونة التحليل، لا الحكم النهائي</td></tr>
      </tbody>
    </table>
  </div>
  <p>
    رؤيتنا في ديجي نورون: الحد الصحيح هو حيث تبقى المسؤولية. الأستاذ الذي يستخدم الذكاء الاصطناعي مترجمًا أو منسقًا أو مولدًا لأفكار الأسئلة ثم يعمل بنفسه على النص والمنهج، يستفيد من الأداة ويحفظ ثقة الطالب؛ والأستاذ الذي يوقع على مخرجات الأداة يسد كرسيَّه الفارغ بنفسه.
  </p>
  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">الذكاء الاصطناعي يستطيع أن يجعل الملاحظات البحثية أسرع وأدق؛ إذا كان الإطار صحيحًا. اترك تصميم إطار الاستخدام المسؤول لديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واطلب الخدمة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">خمسة أخطاء شائعة تحرق الثقة البحثية</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. تطبيق قائمة التعديلات حرفيًا</p>
      <p>التعديل الذي يخالف الخطة المعتمدة أو المنهج أو محتوى الأقسام الأخرى يجب أن يُسأل عنه، لا أن يُنفذ. فمقترح الأداة ليس حكمًا؛ وضّحه في جلسة قصيرة مع المشرف.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. رفع بيانات سرية إلى خدمة عمومية</p>
      <p>لا ترسل المقابلات السرية والبيانات الشخصية والنتائج غير المنشورة إلى خدمات خارجية دون حذف المعرفات. اقرأ شروط أخلاقيات بحثك؛ فنقضها يمس مصداقية البحث نفسه.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. افتراض أن الدرجة العالية تعني ملاحظات أصيلة</p>
      <p>أظهرت حالة نيوهامبشاير أن طالبًا حصل على درجة ممتازة عن ملاحظات آلية. فجودة الدرجة لا تعوض الشفافية بشأن عملية الملاحظات.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. إخفاء استخدام الذكاء الاصطناعي عن الطالب</p>
      <p>إذا استُخدمت أداة في عملية الملاحظات فعلى الطالب أن يعرف. فالإخفاء يدمر الثقة والدافع حتى لو كان الاستخدام نفسه ماهرًا.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. حذف الحوار الإنساني من عملية الإشراف</p>
      <p>حين يحل الاتصال أحادي الاتجاه وقوائم التعديلات محل كل شيء، يتحول الإشراف إلى تفتيش. فالاجتماعات المنتظمة والأسئلة المفتوحة هي ما لا تستطيع النماذج تعويضه.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">أسئلة يطرحها الطلبة</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل يجوز للمشرف أن يعطي الرسالة إلى الذكاء الاصطناعي؟</p>
      <p>يعتمد على لوائح الجامعة. فساسكس حظر ذلك على المشرفين والمقيّمين، وقالت كلية لندن للاقتصاد إن الحكم العلمي يبقى لدى الأستاذ. وحيث جاز الاستخدام، فالسرية وإخبار الطالب واجبان.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا أفعل إذا كانت تعديلات المشرف لا تناسب بحثي؟</p>
      <p>وثّق أوجه عدم التوافق بلباقة واطلب اجتماعًا. قارن كل تعديل بالخطة المعتمدة. فالاعتراض الموثق علامة باحث محترف، لا طالب مشاغب.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل يُمنع استخدام الذكاء الاصطناعي في كتابة الرسالة؟</p>
      <p>لا توجد قاعدة واحدة؛ لكل جامعة سياستها. والحد الأدنى المشترك: التصريح بالاستخدام بشفافية، وبقاء الحكم العلمي والأفكار والاستنتاجات من عمل المؤلف نفسه.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف أحمي بيانات بحثي؟</p>
      <p>احذف المعرفات والمقابلات السرية من أي نص تعطيه للأداة، واستخدم خدمات تكون شروط حفظ البيانات فيها واضحة، واتفقت مع المشرف شفافيةً على كيفية إنتاج الملاحظات.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">تريد جامعتك أو منظمتك البحثية أن تتقدم بالذكاء الاصطناعي دون أن تُقدَّم الحكم العلمي أو سرية البيانات فداءً؟ تحدث إلينا.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واطلب الخدمة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما المشكلة الحقيقية في استخدام الأساتذة للذكاء الاصطناعي؟</p>
      <p>ليست المشكلة الاستخدام نفسه، بل تفويض مسؤولية الحكم العلمي. إذا لم يقيّم الأستاذ بنفسه صحة كل تعديل وضرورته ومنطقه، ونقل مخرجات الأداة دون مراجعة، تحول دور المرشد إلى وسيط، وانتهجت جودة البحث الخطر.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا أظهرت دراسة ٢٠٢٦ عن حكم الذكاء الاصطناعي؟</p>
      <p>في دراسة تنسن وزملائه (فبراير ٢٠٢٦) قيّم خمسة نماذج مولِّدة نص مرحلة إجازة رسالة الدكتوراه. منح أحدها الدرجة الكاملة ١٤ من ١٤ في جميع الحالات، وتغيير صياغة الطلب غيّر درجات بعض النماذج؛ علامة على أن مخرجات النماذج ليست مستقرة ولا محايدة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما القواعد التي وضعتها الجامعات للأساتذة؟</p>
      <p>منعت ساسكس المشرفين والمقيّمين من استخدام الذكاء الاصطناعي التوليدي لمراجعة أعمال الطلبة. وتجيز كلية لندن للاقتصاد مساعدة محدودة لكنها تلزم العاملين الأكاديميين بدراسة الأعمال وتقييمها بأنفسهم.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف يكون استخدام المشرف الصحيح للذكاء الاصطناعي؟</p>
      <p>مساعدًا لا حكمًا: لاقتراح تصحيحات الصياغة أو فحص التماسك أو إلهام أسئلة جديدة؛ مع مراعاة السرية وإخبار الطالب وفحص المشرف لكل تعديل بنفسه قبل نقله.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما حق الطالب في مواجهة التعديلات غير الملائمة؟</p>
      <p>له أن يسأل عن أساس كل تعديل ويقارنه بالخطة المعتمدة. فالاعتراض الموثق واللبق ليس إثارةً للمشكلات؛ بل هو السلوك البحثي الذي صُممت الدراسات العليا أصلاً لبناءه.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <div class="grid gap-6 sm:grid-cols-2">
      <div>
        <img src="/images/instructors/shirzad.jpg" alt="الدكتور مهران شيرزاد" class="w-20 h-20 rounded-full object-cover border-2 border-indigo-200 mb-4" loading="lazy" />
        <h3 class="text-base font-bold text-slate-900">الدكتور مهران شيرزاد</h3>
        <p class="text-sm font-semibold text-indigo-700">استراتيجي الذكاء الاصطناعي ومستشار أول للتحول المؤسسي</p>
        <p class="text-sm text-slate-700 leading-relaxed mt-3">
          الدكتور مهران شيرزاد استراتيجي ذكاء اصطناعي ومستشار أول للتحول المؤسسي في ديجي نورون. يعمل على فكرة أن الذكاء الاصطناعي يجب أن يحرر الإنسان من العمل المتكرر ليمتلك وقتًا للتفكير والقرار والبناء، وأن التحول المؤسسي يبدأ من مهارات الناس.
        </p>
      </div>
      <div>
        <img src="/images/instructors/shahriar-karimi.jpg" alt="الدكتور شهريار كريمي" class="w-20 h-20 rounded-full object-cover border-2 border-indigo-200 mb-4" loading="lazy" />
        <h3 class="text-base font-bold text-slate-900">الدكتور شهريار كريمي</h3>
        <p class="text-sm font-semibold text-indigo-700">متخصص في معمارية البيانات وأتمتة العمليات والذكاء الاصطناعي المؤسسي</p>
        <p class="text-sm text-slate-700 leading-relaxed mt-3">
          يعمل الدكتور شهريار كريمي في ديجي نورون على معمارية البيانات والذكاء الاصطناعي المؤسسي؛ من تصميم العمليات الآلية والوكلاء الأذكياء إلى قياس إنتاجيتهم الفعلية. ويركز على بناء حلول محلية قابلة للضبط للمنظمات.
        </p>
      </div>
    </div>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار ديجي نورون" class="w-full max-w-xs mx-auto rounded-lg" loading="lazy" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "ما المشكلة الحقيقية في استخدام الأساتذة للذكاء الاصطناعي؟",
        answer: "ليست المشكلة الاستخدام نفسه، بل تفويض مسؤولية الحكم العلمي. إذا لم يقيّم الأستاذ بنفسه صحة كل تعديل وضرورته ومنطقه، ونقل مخرجات الأداة دون مراجعة، تحول دور المرشد إلى وسيط، وانتهجت جودة البحث الخطر."
      },
      {
        question: "ماذا أظهرت دراسة ٢٠٢٦ عن حكم الذكاء الاصطناعي؟",
        answer: "في دراسة تنسن وزملائه (فبراير ٢٠٢٦) قيّم خمسة نماذج مولِّدة نص مرحلة إجازة رسالة الدكتوراه. منح أحدها الدرجة الكاملة ١٤ من ١٤ في جميع الحالات، وتغيير صياغة الطلب غيّر درجات بعض النماذج؛ علامة على أن مخرجات النماذج ليست مستقرة ولا محايدة."
      },
      {
        question: "ما القواعد التي وضعتها الجامعات للأساتذة؟",
        answer: "منعت ساسكس المشرفين والمقيّمين من استخدام الذكاء الاصطناعي التوليدي لمراجعة أعمال الطلبة. وتجيز كلية لندن للاقتصاد مساعدة محدودة لكنها تلزم العاملين الأكاديميين بدراسة الأعمال وتقييمها بأنفسهم."
      },
      {
        question: "كيف يكون استخدام المشرف الصحيح للذكاء الاصطناعي؟",
        answer: "مساعدًا لا حكمًا: لاقتراح تصحيحات الصياغة أو فحص التماسك أو إلهام أسئلة جديدة؛ مع مراعاة السرية وإخبار الطالب وفحص المشرف لكل تعديل بنفسه قبل نقله."
      },
      {
        question: "ما حق الطالب في مواجهة التعديلات غير الملائمة؟",
        answer: "له أن يسأل عن أساس كل تعديل ويقارنه بالخطة المعتمدة. فالاعتراض الموثق واللبق ليس إثارةً للمشكلات؛ بل هو السلوك البحثي الذي صُممت الدراسات العليا أصلاً لبناءه."
      },
    ],
  },
};