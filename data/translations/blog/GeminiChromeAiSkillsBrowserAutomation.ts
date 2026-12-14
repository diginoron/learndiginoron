import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const geminiChromeAiSkillsBrowserAutomationTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Gemini in Chrome: Build, Automate & Personalize AI Skills with Reference Files for Your Team",
    excerpt: "Google rolled out three major updates to Gemini Skills in Chrome: build skills via natural language chat, automatic skill application based on page and task, and attach reference files (checklists, style guides, templates) — all with VirusTotal scanning and sensitivity confirmation. Desktop rollout active globally.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Google", "Gemini", "Chrome", "AI Skills", "Browser Automation", "Chrome Skills", "Enterprise AI"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>Google shipped three new capabilities for "Skills" in the Gemini side panel in Chrome: (1) Build skills by simply describing them in natural language — Gemini asks clarifying questions and creates the skill; (2) Automatic application — Gemini detects when a saved skill matches the current page and task and runs it without an explicit command (e.g., your writing-style skill for email drafts, your food-restriction skill for recipe checks); (3) Reference files — attach checklists, brand guides, or report templates to skills so Gemini uses them without long prompts.</strong> Every skill is scanned by VirusTotal for prompt injection, malware, and phishing before saving; Gemini asks for confirmation before sensitive actions (sending email, creating calendar events); skills use the open SKILL.md format, max 100 active skills, and no executable code (JavaScript/Python) is allowed. Per <a href="https://digitaltrends.com/computing/google-makes-it-easier-automate-browser-tasks-with-ai-skills-in-chrome/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Digital Trends (Dec 10, 2026)</a> and the <a href="https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">official Google blog</a>, the rollout is live for desktop users in all regions and languages where Gemini in Chrome is available.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Is your team leveraging browser-native AI automation? Book a specialized digital transformation consultation.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Is Gemini in Chrome and How Do Skills Work?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The Gemini side panel in Chrome is a browser-native AI assistant that sits alongside your open tabs and sees page content. A "Skill" is a reusable instruction that tells Gemini how to handle a specific task — for example, "write email replies in a formal tone with short paragraphs" or "compare prices and specs across open tabs into a summary table." Until now, creating skills required filling out manual forms; now Gemini turns the creation process itself into a natural conversation.
  </p>
  <p>
    The difference from traditional automation (macros, RPA bots) is "context awareness": Gemini skills understand the active page content, conversation history, and attached reference files, deciding when and how to act — not just blindly executing a fixed script.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Build Skills by Chatting — No Code, Just Natural Language</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The biggest change is "describe the skill to Gemini." You type (or speak) in the side panel: "I want a skill that reviews vendor contracts against our compliance checklist." Gemini asks a few clarifying questions: "Do you have the checklist as a file?", "What output format?" — then builds the skill. This abstraction removes the barrier for non-technical staff — no need to learn prompt syntax or the SKILL.md format.
  </p>
  <p>
    You can also start from Chrome's pre-built skills library and customize them via chat. The open <code class="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono">SKILL.md</code> format means skills are exportable, shareable across teams, and portable between compatible tools — no vendor lock-in.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Automatic Skill Application — Gemini Knows When to Run Which Skill</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The second capability is "Automatic Application." Gemini reads the name and description of each saved skill and, when the open page and user request match a skill, activates it automatically — no slash command (/), no menu selection. Hafsah Ismail, Chrome PM at Google, gives this example: "If you've built a skill from your writing samples, the next time you ask Gemini to draft an email, it will use that skill to make the draft sound like you — without you having to ask."
  </p>
  <p>
    You can toggle automatic application on/off per skill. Manual execution via typing slash (/) or the plus buttons still works. Control stays with the user; daily friction is just removed.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Reference Files — Checklists, Style Guides, Templates Attached to Skills</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The third capability is "Reference Files." You can now attach files (PDF, Markdown, Text) to a skill — for example, a vendor compliance checklist, brand guidelines, a weekly report template, or family dietary restrictions. These files live alongside the skill's core instructions, and Gemini reads them only when needed. Result: shorter prompts, greater consistency, and organizational knowledge managed at scale.
  </p>
  <p>
    Google explains that Gemini first sees only each skill's name and description; if relevant, it reads the full instructions and opens attached files only when necessary. This architecture optimizes latency and token usage. For organizations, it means a "team skill repository" where every member can use shared skills while institutional knowledge stays centralized in reference files.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Security & Privacy — VirusTotal, Sensitive-Action Confirmation, No Executable Code</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Google provides three trust layers for enterprise adoption: (1) Every skill is scanned by <strong>VirusTotal</strong> for prompt injection, malware links, and phishing before saving; (2) Gemini asks for explicit confirmation before sensitive actions — sending email, creating calendar events, changing settings; (3) Skills cannot contain executable code (JavaScript, Python, WASM) — only text instructions and reference files. The 100-skill limit also prevents abuse and clutter.
  </p>
  <p>
    For managed enterprise accounts, IT admins can control skill distribution. This security model makes skills viable for sensitive workflows — a focus of <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI solutions</a>.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison: Chrome Gemini Skills vs. Traditional Automation Tools</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Traditional RPA (UiPath, Power Automate) and browser macros operate on "recorded click sequences": brittle, high-maintenance when UI changes. Gemini Skills in Chrome decide based on "natural language understanding + page content" — more resilient to minor UI changes and they grasp business logic, not just click coordinates.
  </p>
  <p>
    Unlike standalone chatbots (ChatGPT, Claude) that live outside the browser, Chrome Skills execute inside the work environment — no copy-paste, no tab switching, no context shuffling. For knowledge workers spending 80% of their day in the browser, this is "native automation," not external automation.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why This Is an Inflection Point for Teams and Organizations</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skill outputs are personalized: the sales director's writing-style skill, legal's compliance-checklist skill, PM's project-report-template skill. When shared across a team, these form a "Shared Intelligence Layer" that makes tacit organizational knowledge explicit and repeatable. McKinsey's State of AI 2026 shows organizations that embed AI into daily workflows scale 2.3x faster.
  </p>
  <p>
    The message for leaders: Chrome Skills are a high-value, low-cost "on-ramp" for intelligent automation — not a replacement for heavy RPA platforms, but the ideal complement to accelerate workforce AI adoption. In <a href="/services/corporate" class="text-indigo-700 underline font-semibold">DigiNoron's corporate training programs</a>, we teach teams to design, deploy, and govern Gemini Skills in Chrome.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison Table: Gemini Chrome Skills vs. Common Automation Tools</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">Feature</th>
          <th class="p-3 text-right">Gemini Chrome Skills</th>
          <th class="p-3 text-right">Traditional RPA (UiPath, Power Automate)</th>
          <th class="p-3 text-right">Standalone Chatbots (ChatGPT, Claude)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Execution Environment</td>
          <td class="p-3">Native in browser (Chrome)</td>
          <td class="p-3">Desktop/server (UI Access required)</td>
          <td class="p-3">Web app / separate app (outside browser)</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Logic Definition</td>
          <td class="p-3">Natural language + reference files (chat with Gemini)</td>
          <td class="p-3">Flowcharts / click recording / VB/C# code</td>
          <td class="p-3">Manual prompt engineering in chat</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Context & Content Awareness</td>
          <td class="p-3">Yes — page content, tabs, conversation history</td>
          <td class="p-3">No — selectors, coordinates, element IDs</td>
          <td class="p-3">Only what you copy-paste</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Automatic Contextual Triggering</td>
          <td class="p-3">Yes — Gemini detects when skill matches page/task</td>
          <td class="p-3">No — fixed triggers or schedules</td>
          <td class="p-3">No — explicit command always required</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Enterprise Security</td>
          <td class="p-3">VirusTotal + sensitive-action confirmation + no code + IT controls</td>
          <td class="p-3">Centralized control, code signing, granular permissions</td>
          <td class="p-3">Platform-dependent; data leaves browser</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Employee Learning Curve</td>
          <td class="p-3">Very low (minutes, natural conversation)</td>
          <td class="p-3">High (weeks, technical specialization)</td>
          <td class="p-3">Medium (prompt engineering skill)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Sharing & Portability</td>
          <td class="p-3">Open SKILL.md format, export/import, team library</td>
          <td class="p-3">Proprietary formats, vendor lock-in</td>
          <td class="p-3">Limited to chat/prompt sharing</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Best For</td>
          <td class="p-3">Native browser automation, daily workflows, team knowledge</td>
          <td class="p-3">Complex cross-system processes, legacy systems, massive scale</td>
          <td class="p-3">Deep analysis, creativity, coding, open-ended research</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    Summary: Gemini Chrome Skills aren't "competitors" to heavy RPA — they are "Native Daily Automation" that lowers the entry barrier for millions of knowledge workers and makes team tacit knowledge explicit and repeatable.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want your team using Gemini Chrome Skills starting today? Training & deployment starts here.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Five Common Pitfalls in Understanding & Deploying Gemini Chrome Skills</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Thinking Skills Replace Enterprise RPA</p>
      <p>Skills are designed for native browser automation and daily workflows. For complex, cross-system, high-volume process automation, full RPA platforms remain necessary. Skills complement, not replace.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Expecting Fully Autonomous Decisions Without Oversight</p>
      <p>Gemini asks for confirmation before sensitive actions (email, calendar). Skills are "smart teammates," not "fully autonomous agents." Proper skill design includes human decision points for approval.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Neglecting Reference File Quality</p>
      <p>A skill is only as smart as its reference files. Outdated checklists, mismatched brand guides, or broken templates corrupt skill output. Versioning and periodic review of reference files are mandatory.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Assuming "Automatic Application" Means Loss of Control</p>
      <p>Every skill has an auto-apply toggle. Users can always turn it off, and manual execution via slash (/) always works. Final control stays with the user — only daily friction is removed.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Deploying Without a Team Skill Governance Strategy</p>
      <p>Without naming conventions, skill ownership, security review, and staff training, skills become "Skill Spaghetti" — duplicates, conflicts, orphaned skills. A Skill Governance Framework from day one is essential. We implement this in <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI consulting</a>.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently Asked (Voice Search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What are Gemini Skills in Chrome and how do they work?</p>
      <p>Skills are reusable instructions that tell Gemini how to handle specific tasks in the browser. You can now build them by chatting naturally, attach reference files, and Gemini auto-applies the relevant skill when the page and task match — no manual trigger needed.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do I create a skill in Chrome?</p>
      <p>Open the Gemini side panel, describe the skill you want (e.g., "skill to compare prices across open tabs"). Gemini asks clarifying questions and builds it. You can also customize pre-made skills from Chrome's library.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Are Chrome Skills secure for enterprise use?</p>
      <p>Yes. Every skill is scanned by VirusTotal for prompt injection, malware, and phishing. Gemini confirms before sensitive actions (email, calendar). Skills contain no executable code. For managed accounts, IT admins control distribution.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do Chrome Skills differ from ChatGPT or RPA?</p>
      <p>Skills run inside the browser (no copy-paste), understand page content and tabs, and auto-apply based on context. RPA works on click coordinates; chatbots live outside the workflow. Skills use open SKILL.md format and are team-shareable.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">For skill strategy design, team training, and secure enterprise deployment, contact DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">FAQ</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">When were these updates released and who has access?</p>
      <p>Google announced three Gemini Chrome Skills updates on December 10, 2026. Gradual rollout to desktop users in all regions and languages where Gemini in Chrome is supported has begun. If you have the Gemini side panel in Chrome, you'll receive the update automatically.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is SKILL.md and why does it matter?</p>
      <p>SKILL.md is an open, text-based format for defining skills (like Markdown but for skills). Its value is portability: export skills, share on GitHub, import into compatible tools, or manage in a team repo — no vendor lock-in.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do I turn off automatic application for a specific skill?</p>
      <p>In the Gemini side panel, go to Skills, select the skill, and toggle "Auto-apply" off. The skill remains manually executable via slash (/) or the menu.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What file types can be attached as reference files?</p>
      <p>Text files (Markdown, Text, JSON), PDFs, and lightweight documents. Size and count limits are in Chrome's developer docs. Files are read by Gemini only when needed, not permanently injected into prompts.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Do skills work on mobile/Android?</p>
      <p>As of the initial December 2026 rollout, updates are desktop-only. Google has indicated mobile support is on the roadmap but no exact date announced. For teams primarily on desktop, value is immediate.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      DigiNoron Specialist Team brings 5+ years of real-world AI projects — spanning petrochemical, water utilities, urban management, and large retail — producing articles and courses that prepare leaders, employees, and enthusiasts for informed decision-making in the AI era.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team Logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "When were these updates released and who has access?",
        answer: "Google announced three Gemini Chrome Skills updates on December 10, 2026. Gradual rollout to desktop users in all regions and languages where Gemini in Chrome is supported has begun. If you have the Gemini side panel in Chrome, you'll receive the update automatically."
      },
      {
        question: "What is SKILL.md and why does it matter?",
        answer: "SKILL.md is an open, text-based format for defining skills (like Markdown but for skills). Its value is portability: export skills, share on GitHub, import into compatible tools, or manage in a team repo — no vendor lock-in."
      },
      {
        question: "How do I turn off automatic application for a specific skill?",
        answer: "In the Gemini side panel, go to Skills, select the skill, and toggle 'Auto-apply' off. The skill remains manually executable via slash (/) or the menu."
      },
      {
        question: "What file types can be attached as reference files?",
        answer: "Text files (Markdown, Text, JSON), PDFs, and lightweight documents. Size and count limits are in Chrome's developer docs. Files are read by Gemini only when needed, not permanently injected into prompts."
      },
      {
        question: "Do skills work on mobile/Android?",
        answer: "As of the initial December 2026 rollout, updates are desktop-only. Google has indicated mobile support is on the roadmap but no exact date announced. For teams primarily on desktop, value is immediate."
      }
    ],
  },
  ar: {
    title: "جميناي في كروم: ابنِ مهاراتِ الذكاء الاصطناعي وأوتمتها وخصِّصها بملفات مرجعية لفريقك",
    excerpt: "أطلقت جوجل ثلاثة تحديثات كبرى لمهارات جميناي في كروم: بناء المهارة عبر الدردشة الطبيعية، التطبيق التلقائي للمهارة حسب الصفحة والمهمة، وإرفاق ملفات مرجعية (قوائم تحقق، أدلة أسلوب، قوالب) — كلها مع فحص فيروس توتال وتأكيد الحساسية. الطرح لسطح المكتب نشط عالمياً.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة للقراءة",
    tags: ["جوجل", "جميناي", "كروم", "مهارات الذكاء الاصطناعي", "أتمتة المتصفح", "مهارات كروم", "ذكاء اصطناعي للمؤسسات"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed" dir="rtl">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">إجابة سريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>أطلقت جوجل ثلاث قدرات جديدة لـ «المهارات» (Skills) في اللوحة الجانبية لجميناي في كروم: (۱) بناء المهارة بمجرد وصفها بلغة طبيعية — جميناي يطرح أسئلة توضيحية وينشئ المهارة؛ (۲) التطبيق التلقائي — جميناي يكتشف متى تتطابق مهارة محفوظة مع الصفحة والمهمة الحاليتين ويشغلها دون أمر صريح (مثلاً مهارة أسلوب الكتابة لمسودات الإيميل، مهارة القيود الغذائية لفحص الوصفات)؛ (۳) ملفات مرجعية — أرفق قوائم تحقق، أدلة علامة تجارية، أو قوالب تقارير بالمهارات ليستخدمها جميناي دون برومبتات طويلة.</strong> كل مهارة تُفحص بـ فيروس توتال (VirusTotal) لحقن البرومبت، البرمجيات الخبيثة، والتصيد قبل الحفظ؛ جميناي يطلب تأكيداً قبل الإجراءات الحساسة (إرسال إيميل، إنشاء حدث تقويم)؛ المهارات تستخدم صيغة SKILL.md المفتوحة، حد أقصى ١٠٠ مهارة نشطة، ولا يُسمح بأي كود تنفيذي (جافاسكريبت/بايثون). وفق <a href="https://digitaltrends.com/computing/google-makes-it-easier-automate-browser-tasks-with-ai-skills-in-chrome/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">ديجيتال تريندز (١٠ ديسمبر ٢٠٢٦)</a> و <a href="https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">مدونة جوجل الرسمية</a>، الطرح جارٍ لمستخدمي سطح المكتب في جميع المناطق واللغات التي يتوفر فيها جميناي في كروم.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل يستفيد فريقك من أتمتة المتصفح الأصلية بالذكاء الاصطناعي؟ احجز استشارة تحول رقمي متخصصة.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما هو جميناي في كروم وكيف تعمل المهارات (Skills)؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    اللوحة الجانبية لجميناي في كروم هي مساعد ذكاء اصطناعي أصلي للمتصفح يجلس بجانب تبوباتك المفتوحة ويرى محتوى الصفحة. «المهارة» (Skill) هي تعليمات قابلة لإعادة الاستخدام تخبر جميناي كيف يتعامل مع مهمة محددة — مثلاً «اكتب ردود الإيميل بلهجة رسمية وفقرات قصيرة» أو «قارن الأسعار والمواصفات عبر التبوبات المفتوحة في جدول ملخص». حتى الآن، إنشاء المهارات كان يتطلب ملء نماذج يدوية؛ الآن جميناي يحول عملية الإنشاء نفسها إلى محادثة طبيعية.
  </p>
  <p>
    الفرق عن الأتمتة التقليدية (الماكرات، بوتات RPA) هو «الوعي السياقي»: مهارات جميناي تفهم محتوى الصفحة النشطة، تاريخ المحادثة، والملفات المرجعية المرفقة، وتقرر متى وكيف تتصرف — لا مجرد تنفيذ أعمى لسكربت ثابت.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">بناء المهارات بالدردشة — بدون كود، فقط لغة طبيعية</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أكبر تغيير هو «صف المهارة لجميناي». تكتب (أو تقول) في اللوحة الجانبية: «أريد مهارة تراجع عقود الموردين وفق قائمة التحقق للامتثال لدينا». جميناي يطرح بضع أسئلة توضيحية: «هل لديك القائمة كملف؟»، «ما تنسيق المخرجات؟» — ثم يبني المهارة. هذه الطبقة التجريدية تزيل حاجز الدخول للموظفين غير التقنيين — لا حاجة لتعلم صياغة البرومبت أو تنسيق SKILL.md.
  </p>
  <p>
    يمكنك أيضاً البدء من مكتبة المهارات الجاهزة في كروم وتخصيصها بالدردشة. صيغة <code class="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono">SKILL.md</code> المفتوحة تعني أن المهارات قابلة للتصدير، المشاركة بين الفرق، والنقل بين الأدوات المتوافقة — لا قفلين بائع (Vendor Lock-in).
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">التطبيق التلقائي للمهارات — جميناي يعرف متى يشغل أي مهارة</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    القدرة الثانية هي «التطبيق التلقائي» (Automatic Application). جميناي يقرأ اسم ووصف كل مهارة محفوظة، وعندما تتطابق الصفحة المفتوحة وطلب المستخدم مع مهارة، يفعلها تلقائياً — دون أمر مائل (/) أو اختيار من القائمة. هَفصه إسماعيل (Hafsah Ismail)، مديرة منتج كروم في جوجل، تعطي هذا المثال: «إذا بنيت مهارة من نماذج كتابتك، في المرة القادمة التي تطلب فيها من جميناي صياغة إيميل، سيستخدم تلك المهارة لجعل المسودة تبدو بأسلوبك — دون أن تسأل.»
  </p>
  <p>
    يمكنك تشغيل/إيقاف التطبيق التلقائي لكل مهارة على حدة. التنفيذ اليدوي بكتابة المائل (/) أو أزرار الزائد لا يزال يعمل. السيطرة تبقى للمستخدم؛ احتكاك الروتين اليومي فقط أُزيل.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ملفات مرجعية — قوائم تحقق، أدلة أسلوب، قوالب مرفقة بالمهارة</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    القدرة الثالثة هي «ملفات مرجعية» (Reference Files). يمكنك الآن إرفاق ملفات (PDF، Markdown، نص) بمهارة — مثل قائمة تحقق امتثال الموردين، دليل العلامة التجارية، قالب تقرير أسبوعي، أو قائمة قيود غذائية للعائلة. هذه الملفات تُخزن بجانب تعليمات المهارة الأساسية، ويقرأها جميناي فقط عند الحاجة. النتيجة: برومبتات أقصر، ثبات أكبر، ومعرفة مؤسسية مدارة على نطاق واسع.
  </p>
  <p>
    جوجل تشرح أن جميناي يرى أولاً فقط اسم ووصف كل مهارة؛ إذا كانت ذات صلة، يقرأ التعليمات الكاملة ويفتح الملفات المرفقة فقط عند الضرورة. هذه العمارة تحسّن التأخير واستخدام التوكنات. للمنظمات، يعني ذلك «مستودع مهارات فريقية» حيث يستطيع كل عضو استخدام مهارات مشتركة بينما تبقى المعرفة المؤسسية متمركزة في الملفات المرجعية.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأمان والخصوصية — فيروس توتال، تأكيد الإجراءات الحساسة، بدون كود تنفيذي</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    جوجل توفر ثلاث طبقات ثقة للتبني المؤسسي: (۱) كل مهارة تُفحص بـ <strong>فيروس توتال</strong> (VirusTotal) لحقن البرومبت (Prompt Injection)، روابط البرمجيات الخبيثة، والتصيد قبل الحفظ؛ (۲) جميناي يطلب تأكيداً صريحاً قبل الإجراءات الحساسة — إرسال إيميل، إنشاء حدث تقويم، تغيير إعدادات؛ (۳) المهارات لا يمكن أن تحتوي كود تنفيذي (جافاسكريبت، بايثون، WASM) — فقط تعليمات نصية وملفات مرجعية. حد ١٠٠ مهارة نشطة يمنع إساءة الاستخدام والازدحام.
  </p>
  <p>
    للحسابات المؤسسية المدارة (Managed Accounts)، يمكن لمديري تقنية المعلومات التحكم في توزيع المهارات. هذا النموذج الأمني يجعل المهارات صالحة لسير العمل الحساسة — وهو ما تركز عليه <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">حلول الذكاء الاصطناعي المؤسسي من ديجي نورون</a>.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">مقارنة: مهارات جميناي كروم مقابل أدوات الأتمتة التقليدية</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    RPA التقليدية (UiPath، Power Automate) وماكرات المتصفح تعمل على «تسلسل نقرات مسجلة»: هشة، صيانة عالية عند تغير الواجهة. مهارات جميناي في كروم تقرر بناءً على «فهم اللغة الطبيعية + محتوى الصفحة» — أكثر مرونة أمام تغييرات الواجهة الطفيفة وتستوعب منطق العمل (Business Logic)، لا مجرد إحداثيات نقر.
  </p>
  <p>
    وعلى عكس الشات-بوتات المستقلة (ChatGPT، Claude) التي تعيش خارج المتصفح، مهارات كروم تنفذ داخل بيئة العمل — لا نسخ-لصق، لا تبديل تبوبات، لا خلط سياقات. لعمال المعرفة الذين يقضون ٨٠٪ من يومهم في المتصفح، هذه «أتمتة أصلية» (Native Automation)، لا أتمتة خارجية.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا هذه نقطة تحول للفرق والمؤسسات؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    مخرجات المهارات «مخصصة»: مهارة أسلوب كتابة مدير المبيعات، مهارة قائمة تحقق امتثال القانون، مهارة قالب تقرير مدير المشروع. عند مشاركتها على مستوى الفريق، تشكل «طبقة ذكاء مشتركة» (Shared Intelligence Layer) تجعل المعرفة الضمنية للمؤسسة صريحة وقابلة للتكرار. بحث ماكنزي (State of AI 2026) يُظهر أن المؤسسات التي تُدمج الذكاء الاصطناعي في سير العمل اليومية تتوسع ٢.٣ ضعف أسرع.
  </p>
  <p>
    الرسالة للقادة: مهارات كروم «منحدر دخول» (On-ramp) عالي القيمة ومنخفض التكلفة للأتمتة الذكية — ليس بديلاً لمنصات RPA الثقيلة، لكن مكمل مثالي لتسريع اعتماد القوى العاملة للذكاء الاصطناعي. في <a href="/ar/services/corporate" class="text-indigo-700 underline font-semibold">برامج التدريب المؤسسي من ديجي نورون</a> نعلّم الفرق تصميم، نشر، وحوكمة مهارات جميناي في كروم.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">جدول مقارنة: مهارات جميناي كروم مقابل أدوات الأتمتة الشائعة</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الميزة</th>
          <th class="p-3 text-right">مهارات جميناي كروم</th>
          <th class="p-3 text-right">RPA تقليدي (UiPath، Power Automate)</th>
          <th class="p-3 text-right">شات-بوتات مستقلة (ChatGPT، Claude)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">بيئة التنفيذ</td>
          <td class="p-3">أصلية في المتصفح (كروم)</td>
          <td class="p-3">سطح مكتب/خادم (يتطلب UI Access)</td>
          <td class="p-3">تطبيق ويب/منفصل (خارج المتصفح)</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">طريقة تعريف المنطق</td>
          <td class="p-3">لغة طبيعية + ملفات مرجعية (دردشة مع جميناي)</td>
          <td class="p-3">مخططات تدفق / تسجيل نقرات / كود VB/C#</td>
          <td class="p-3">هندسة برومبت يدوية في الشات</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">الوعي بالمحتوى والسياق</td>
          <td class="p-3">نعم — محتوى الصفحة، التبوبات، تاريخ المحادثة</td>
          <td class="p-3">لا — المحددات، الإحداثيات، معرفات العناصر</td>
          <td class="p-3">فقط ما تنسخ وتلصق</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">التشغيل التلقائي السياقي</td>
          <td class="p-3">نعم — جميناي يكتشف متى المهارة تناسب الصفحة/المهمة</td>
          <td class="p-3">لا — مشغلات (Triggers) ثابتة أو جدولة</td>
          <td class="p-3">لا — أمر صريح مطلوب دائماً</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">الأمان المؤسسي</td>
          <td class="p-3">فيروس توتال + تأكيد حساس + بدون كود + ضوابط IT</td>
          <td class="p-3">تحكم مركزي، توقيع كود، أذونات دقيقة</td>
          <td class="p-3">يعتمد على سياسة المنصة؛ البيانات تخرج من المتصفح</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">منحنى تعلم الموظف</td>
          <td class="p-3">منخفض جداً (دقائق، محادثة طبيعية)</td>
          <td class="p-3">عالي (أسابيع، تخصص تقني)</td>
          <td class="p-3">متوسط (مهارة هندسة البرومبت)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">المشاركة والنقلية</td>
          <td class="p-3">صيغة SKILL.md مفتوحة، تصدير/استيراد، مكتبة فريقية</td>
          <td class="p-3">صيغ احتكارية، قفلين بائع</td>
          <td class="p-3">محدود لمشاركة الشات/البرومبت</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">مناسب لـ</td>
          <td class="p-3">أتمتة متصفح أصلية، سير عمل يومية، معرفة فريقية</td>
          <td class="p-3">عمليات معقدة عبر أنظمة، أنظمة قديمة، نطاق واسع</td>
          <td class="p-3">تحليل عميق، إبداع، كود، بحث حر</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    ملخص الجدول: مهارات جميناي كروم ليست «منافساً» لـ RPA الثقيلة — بل «أتمتة يومية أصلية» (Native Daily Automation) تخفض حاجز الدخول لملايين عمال المعرفة وتجعل المعرفة الضمنية للفريق صريحة وقابلة للتكرار.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">تريد فريقك يستخدم مهارات جميناي كروم من اليوم؟ التدريب والنشر يبدأ هنا.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">خمسة أخطاء شائعة في فهم ونشر مهارات جميناي كروم</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الاعتقاد أن المهارات بديل لـ RPA المؤسسي</p>
      <p>المهارات مصممة لأتمتة المتصفح الأصلية وسير العمل اليومية. للأتمتة المعقدة، عبر الأنظمة، والكمية الضخمة، منصات RPA الكاملة لا تزال ضرورية. المهارات مكملة، لا بديلة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. توقع قرارات ذاتية تماماً دون إشراف</p>
      <p>جميناي يطلب تأكيداً قبل الإجراءات الحساسة (إيميل، تقويم). المهارات «زملاء أذكياء»، لا «وكلاء ذاتيين تماماً». تصميم مهارة سليم يتضمن نقاط قرار (Decision Points) للموافقة البشرية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. إهمال جودة الملفات المرجعية</p>
      <p>المهارة بذكاء ملفاتها المرجعية. قوائم تحقق قديمة، أدلة علامة تجارية غير متوافقة، أو قوالب معطلة، تُفسد مخرجات المهارة. إدارة النسخ (Versioning) والمراجعة الدورية للملفات المرجعية إلزامية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. الظن أن «التطبيق التلقائي» يعني فقدان السيطرة</p>
      <p>كل مهارة لها توغِل (Toggle) تطبيق تلقائي. المستخدم يستطيع دائماً إطفاء/تشغيل، والتنفيذ اليدوي بالمائل (/) لا يزال يعمل. السيطرة النهائية تبقى للمستخدم — احتكاك (Friction) الروتين فقط حُذف.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. نشر بدون استراتيجية حوكمة مهارات فريقية (Skill Governance)</p>
      <p>بدون تسمية قياسية، ملكية مهارة، مراجعة أمنية، وتدريب موظفين، المهارات تصبح «سباغيتي مهارات» (Skill Spaghetti) — مهارات مكررة، متضاربة، بلا مالك. إطار حوكمة مهارات (Skill Governance Framework) من اليوم الأول ضروري. ننفذ هذا في <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">استشارات الذكاء الاصطناعي المؤسسي من ديجي نورون</a>.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هي مهارات جميناي في كروم وكيف تعمل؟</p>
      <p>المهارات تعليمات قابلة للتكرار تخبر جميناي كيف يتعامل مع مهام محددة في المتصفح. الآن يمكنك بناؤها بالمحادثة الطبيعية، إرفاق ملفات مرجعية، وجميناي يطبق المهارة ذات الصلة تلقائياً عندما تتطابق الصفحة والمهمة — لا مشغل يدوي مطلوب.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف أنشئ مهارة في كروم؟</p>
      <p>افتح اللوحة الجانبية لجميناي، صف المهارة التي تريدها (مثلاً: «مهارة مقارنة أسعار في التبوبات المفتوحة»). جميناي يطرح أسئلة توضيحية ويبنيها. يمكنك أيضاً تخصيص مهارات جاهزة من مكتبة كروم.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل مهارات كروم آمنة للاستخدام المؤسسي؟</p>
      <p>نعم. كل مهارة تُفحص بفيروس توتال لحقن البرومبت، البرمجيات الخبيثة، والتصيد. جميناي يؤكد قبل الإجراءات الحساسة (إيميل، تقويم). المهارات لا كود تنفيذي فيها. للحسابات المدارة، مديرو IT يتحكمون بالتوزيع.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما الفرق بين مهارات كروم و ChatGPT أو RPA؟</p>
      <p>المهارات تنفذ داخل المتصفح (بدون نسخ-لصق)، تفهم محتوى الصفحة والتبوبات، وتطبق تلقائياً حسب السياق. RPA يعمل على إحداثيات النقر والشات-بوتات خارج سير العمل. المهارات بصيغة SKILL.md مفتوحة وقابلة للمشاركة الفريقية.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">لتصميم استراتيجية مهارات، تدريب الفريق، ونشر آمن للمؤسسة، تواصل مع ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة المتكررة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">متى صدرت هذه التحديثات ولمن هي متاحة؟</p>
      <p>أعلنت جوجل ثلاثة تحديثات لمهارات جميناي في كروم في ١٠ ديسمبر ٢٠٢٦. الطرح التدريجي لمستخدمي سطح المكتب في جميع المناطق واللغات التي يدعمها جميناي في كروم قد بدأ. إذا كانت اللوحة الجانبية لجميناي في كروم مفعلة لديك، ستحصل على التحديث تلقائياً.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هي صيغة SKILL.md ولماذا مهمة؟</p>
      <p>SKILL.md صيغة مفتوحة ونصية لتعريف المهارات (تشبه Markdown لكن للمهارات). قيمتها في القابلية للنقل (Portability): تصدر المهارة، تشارك على غيت‌هاب، تستورد في أدوات متوافقة، أو تدير في مستودع فريق — بدون قفلين بائع (Vendor Lock-in).</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف أوقف التطبيق التلقائي لمهارة محددة؟</p>
      <p>في اللوحة الجانبية لجميناي، اذهب للمهارات، اختر المهارة المطلوبة، وأطفئ توغِل «التطبيق التلقائي» (Auto-apply). المهارة تظل قابلة للتنفيذ يدوياً بالمائل (/) أو من القائمة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما أنواع الملفات التي يمكن إرفاقها كمرجع للمهارة؟</p>
      <p>ملفات نصية (Markdown، نص، JSON)، PDF، ووثائق خفيفة. حدود الحجم والعدد في وثائق مطوري كروم. الملفات تُقرأ من جميناي فقط عند الحاجة، لا تُحقن دائماً في البرومبت.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل المهارات تعمل على موبايل/أندرويد؟</p>
      <p>في الطرح الأولي (ديسمبر ٢٠٢٦) التحديثات لسطح المكتب فقط. جوجل أشارت أن دعم الموبايل في خارطة الطريق لكن لا تاريخ دقيق معلن. للفرق التي تعمل معظمها على سطح المكتب، القيمة فورية.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      فريق ديجي نورون المتخصص بخبرة ٥+ سنوات في مشاريع ذكاء اصطناعي حقيقية — تشمل البتروكيماويات، المرافق المائية، الإدارة الحضرية، وتجارة التجزئة الكبرى — ينتج مقالات ودورات تُعد القادة، الموظفين، والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "متى صدرت هذه التحديثات ولمن هي متاحة؟",
        answer: "أعلنت جوجل ثلاثة تحديثات لمهارات جميناي في كروم في ١٠ ديسمبر ٢٠٢٦. الطرح التدريجي لمستخدمي سطح المكتب في جميع المناطق واللغات التي يدعمها جميناي في كروم قد بدأ. إذا كانت اللوحة الجانبية لجميناي في كروم مفعلة لديك، ستحصل على التحديث تلقائياً."
      },
      {
        question: "ما هي صيغة SKILL.md ولماذا مهمة؟",
        answer: "SKILL.md صيغة مفتوحة ونصية لتعريف المهارات (تشبه Markdown لكن للمهارات). قيمتها في القابلية للنقل (Portability): تصدر المهارة، تشارك على غيت‌هاب، تستورد في أدوات متوافقة، أو تدير في مستودع فريق — بدون قفلين بائع (Vendor Lock-in)."
      },
      {
        question: "كيف أوقف التطبيق التلقائي لمهارة محددة؟",
        answer: "في اللوحة الجانبية لجميناي، اذهب للمهارات، اختر المهارة المطلوبة، وأطفئ توغِل «التطبيق التلقائي» (Auto-apply). المهارة تظل قابلة للتنفيذ يدوياً بالمائل (/) أو من القائمة."
      },
      {
        question: "ما أنواع الملفات التي يمكن إرفاقها كمرجع للمهارة؟",
        answer: "ملفات نصية (Markdown، نص، JSON)، PDF، ووثائق خفيفة. حدود الحجم والعدد في وثائق مطوري كروم. الملفات تُقرأ من جميناي فقط عند الحاجة، لا تُحقن دائماً في البرومبت."
      },
      {
        question: "هل المهارات تعمل على موبايل/أندرويد؟",
        answer: "في الطرح الأولي (ديسمبر ٢٠٢٦) التحديثات لسطح المكتب فقط. جوجل أشارت أن دعم الموبايل في خارطة الطريق لكن لا تاريخ دقيق معلن. للفرق التي تعمل معظمها على سطح المكتب، القيمة فورية."
      }
    ],
  },
};