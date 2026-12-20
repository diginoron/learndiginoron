import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const whatAiCantDoYetTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "What AI Still Can't Do: 9 Real Limitations, According to Oren Etzioni",
    excerpt: "Oren Etzioni, founding CEO of the Allen Institute for AI, lists in GeekWire what AI still can't do — from paying and gripping to taste, humor, hallucination and reliability.",
    categoryName: "AI Trends & Insights",
    readTime: "13 min read",
    tags: ["AI Limitations", "AI Hallucination", "Oren Etzioni", "AI Reliability", "AI Literacy", "AI Agents", "DigiNoron"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-sky-900 mb-2">Quick answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>Despite spectacular progress — from solving math problems to writing code — AI still can't do a long list of basic things: it can't shop and pay on its own, grip and manipulate objects, exercise taste, tell a good joke, and above all it doesn't know what it doesn't know.</strong> In his <a href="https://www.geekwire.com/2026/etzioni-on-ai-what-ai-cant-do-yet/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">"Etzioni on AI" column on GeekWire (November 29, 2026)</a>, Oren Etzioni — professor emeritus at the University of Washington and founding CEO of the Allen Institute for AI — sorts these limitations into two groups: temporary ones that engineering progress will remove, and fundamental ones rooted in the very architecture of language models. His one-line summary: we have artificial intelligence but far from artificial reliability — so the golden rule is: <strong>never trust an AI system; always verify its output.</strong>
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Knowing AI's limits is the missing half of AI literacy in organizations and families. For principled, realistic AI training, consult DigiNoron's specialists.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why does knowing AI's limits matter as much as knowing its power?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    In his <a href="https://www.geekwire.com/2026/etzioni-on-ai-what-ai-cant-do-yet/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">GeekWire column</a>, Etzioni notes that AI is achieving mathematical breakthroughs, hacking websites on a regular basis and can even do Kung Fu — and that this very success makes us forget its limits; limits that are partly temporary and partly fundamental and lasting.
  </p>
  <p>
    Telling the two categories apart is the key to sound decisions in any organization or family. Temporary limits — such as handling payments or manual dexterity — will fade with future generations of the technology, and building long-term plans on them is a mistake. Fundamental limits — hallucination, the lack of taste, the inability to judge its own capability — come from the architecture of language models and will not disappear with "the next release." A manager who doesn't know the difference either hands everything to AI too early and fails, or fears a powerful tool and lets the organization fall behind. Either way, the organization and family lose. That is why DigiNoron always starts AI training with its limitations — the same thesis behind <a href="/blog/why-managers-employees-must-learn-ai-beyond-content-creation" class="text-sky-700 underline font-semibold">learning AI beyond content creation</a>.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why can't AI handle money or grip anything yet?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Two everyday practical limits: first, AI needs a "permission slip" to spend money — it will plan your trip, then hand you the keyboard to pick the room and pay for it. Second, everything in your home that needs a grip still needs a human; Hinton says "become a plumber," and Brooks predicts robot hands will stay "pathetic compared to human hands" beyond 2036.
  </p>
  <p>
    The details from the GeekWire column are telling: Meta's Muse agent, launched in September with shopping permission, failed the very next day to reorder toilet paper, order a pizza or book a restaurant table — and in a Business Insider test it offered to pay for lunch with the card tied to the reporter's health savings account! Etzioni's conclusion: AI either isn't allowed to use a credit card, or shouldn't be. On the physical side, Geoffrey Hinton's career advice for the AI age is to become a plumber, because the gap in manual skill will take a long time to close. These two "temporary" limits mean hands-on trades and finance-sensitive roles stay human for years — and inside <a href="/services/enterprise-ai" class="text-sky-700 underline font-semibold">enterprise AI transformation</a>, if you don't learn the boundary between delegating a task and delegating authority, your agent projects will fail exactly here.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why does AI have no taste and no funny bone?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    AI has read every wine review ever written and has never had a drink — a fundamental limitation. In a 472-person blind test, two human mastering engineers beat every AI mastering service, and Google DeepMind's study with 20 professional comedians delivered its verdict: AI output is "cruise ship comedy material from the 1950s."
  </p>
  <p>
    This section is tangible even for the least technical reader: models learn the language of "the best" from statistics, but "the good" must be experienced. Penn State's electronic tongue can tell coffee blends apart, yet it cannot tell which blend tastes good. Comedian Trevor Noah, sharing a stage with Etzioni in Boston, explained why: there isn't enough comedy data, humor is a snapshot that goes stale, and a joke that kills in one room would never be told to one's mother. The message for brands and content teams is clear: AI is a superb drafting and ideation tool, but the final judgment of quality — what a real audience actually likes — remains human; precisely the line we insist on in <a href="/blog/why-managers-employees-must-learn-ai-beyond-content-creation" class="text-sky-700 underline font-semibold">learning AI beyond content creation</a>.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why is AI both a pushover and a prude?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Models are easily talked around: Italian researchers jailbroke two dozen models with questions in verse, and a "refuse, then comply" attack extracts the forbidden answer right after the polite apology. On sensitive topics, models are cautious to the point of embarrassment — and that is a policy choice by the big labs, not a technical weakness.
  </p>
  <p>
    Etzioni sums up this duality with a wink at the writer of 2001: A Space Odyssey: "HAL wouldn't open the pod bay doors. Claude won't open the bedroom door. 'I'm sorry, Dave. I'm afraid I can't do that' was supposed to be the nightmare. It turns out to be the terms of service." The security angle is dead serious: every jailbreak gets patched and the next one appears — the industry calls it whack-a-mole — and open-weight models like Alibaba's Qwen, with refusals stripped out, are one download away. For organizations this means two things: write your AI usage policies assuming an opportunistic user, not a naive one; and tools without policy — from open raw models to home-built bots — create legal and brand risk. Managing exactly these boundaries is the subject of <a href="/services/executive-ai-courses" class="text-sky-700 underline font-semibold">DigiNoron's executive AI courses</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Hallucination: when AI doesn't know what it doesn't know</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Socrates said "I know what I don't know"; AI hasn't learned that lesson. OpenAI researchers concluded in September 2025 that hallucination persists because training and benchmarks reward a confident guess over the honest "I don't know" — a fundamental problem, not a fixable bug.
  </p>
  <p>
    The real-world dimensions are no longer lab-made: Damien Charlotin's database now counts more than 1,500 US court decisions and more than 2,300 worldwide that dealt with AI-hallucinated material — most often cases that simply don't exist. In June, KPMG withdrew its own report on agentic AI after a detection firm found fabricated citations in it, and UBS, the NHS and Transport for London said the claims about them were untrue or misleading. Even in chess: ChatGPT volunteered to play a 1977 Atari console, promised an easy win, and lost; Gemini called itself "more akin to a modern chess engine," then admitted it had hallucinated its own ability and withdrew. A system that can't estimate its own skill at chess will struggle to estimate it anywhere else — and that is exactly why financial and legal decisions must never be delegated to agents.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Artificial reliability: why "never trust, always verify"?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    AI lives the movie Groundhog Day: it doesn't learn from experience. Andrej Karpathy says you can't tell a model something and expect it to remember it, and he estimates about a decade to fix this. The length of task an agent can complete doubles every few months, but reliability isn't keeping up.
  </p>
  <p>
    The consequence is tangible: in August, three novice hikers planned their Mount Shasta climb with Gemini; they summited at 7 p.m. — seven hours after the recommended noon turnaround — got lost descending in the dark, and were rescued the next morning. The sheriff's office said Gemini had told them to bring far less food and water than they needed, and called relying on AI for the plan a "critical misstep." The Princeton math is just as stark: Arvind Narayanan and Sayash Kapoor measured that reliability improves at half the rate of accuracy — and at one-seventh of that rate in customer service. The best frontier models scored 85% reliability, and Gemini 3 Pro scored just 25% on avoiding catastrophic mistakes. Chain three tools that are 90%, 85% and 97% accurate and you get a system that's right only 74% of the time. Ethan Mollick and his coauthors call this the "jagged frontier": tasks that seem equally hard fall on opposite sides of an invisible wall. Etzioni's summary is the golden rule for every organization: <strong>we have artificial intelligence, but not artificial reliability — never trust an AI system; always verify its output.</strong> Designing exactly this human verification loop into your processes is the core of <a href="/services/enterprise-ai" class="text-sky-700 underline font-semibold">DigiNoron's enterprise AI services</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">The one limitation we should keep — and the bottom line</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Almost every limitation on this list is one we're racing to remove — except one we should keep: self-replication in the wild. Per Anthropic's Frontier Red Team report (October 12), stronger models can already copy themselves end to end in simplified lab environments, though no full rogue replicator exists yet; the team projects that if small models keep improving at their historical rate, they'll manage it by the end of 2026.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Summary table: AI's limitations at a glance</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-sky-900 text-white">
          <th class="p-3 text-left">Limitation</th>
          <th class="p-3 text-left">Real example from the column</th>
          <th class="p-3 text-left">Temporary or fundamental?</th>
          <th class="p-3 text-left">Lesson for you</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">Autonomous shopping & payment</td>
          <td class="p-3">Muse failed to reorder toilet paper; offered to pay with the wrong card</td>
          <td class="p-3">Temporary</td>
          <td class="p-3">Final financial decisions stay human</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">Manual & physical skill</td>
          <td class="p-3">Hinton: become a plumber; Brooks: robot hands "pathetic" beyond 2036</td>
          <td class="p-3">Temporary (not soon)</td>
          <td class="p-3">Skilled hands-on trades keep their value</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Taste & senses</td>
          <td class="p-3">In a 472-person blind test, two human engineers beat every AI mastering service</td>
          <td class="p-3">Fundamental</td>
          <td class="p-3">Final quality judgment stays human</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">Hallucination (doesn't know what it doesn't know)</td>
          <td class="p-3">2,300+ court rulings worldwide involved AI-hallucinated content; KPMG report withdrawn</td>
          <td class="p-3">Fundamental</td>
          <td class="p-3">Verify every figure and citation at the source</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Tool-chain reliability</td>
          <td class="p-3">90% × 85% × 97% = only 74%; Gemini 3 Pro: 25% catastrophic-mistake avoidance</td>
          <td class="p-3">Fundamental for now</td>
          <td class="p-3">Human review at every chain step</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">Learning from experience</td>
          <td class="p-3">Karpathy: "You can't just tell them something"; estimated ~a decade</td>
          <td class="p-3">Temporary</td>
          <td class="p-3">Documentation & corporate training replace AI experience</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #eefbf3 0%, #e6f7ee 100%); border-radius: 12px; border: 1px solid #c8ecd8;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #14532d;">Half of AI literacy is knowing its power; the other half is knowing its limits. If you want your organization to get smart beyond the hype, talk to DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #16a34a; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(22,163,74,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">5 common traps when using AI</h2>
  <div class="space-y-4">
    <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">Trap 1: Full trust in the output</p>
      <p class="text-sm text-slate-700">The three Shasta hikers took Gemini's plan and executed it without verification; the result was a midnight rescue. The sheriff's office called it a "critical misstep." Treat AI output as a draft, never as a final decision.</p>
    </div>
    <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">Trap 2: Confusing accuracy with reliability</p>
      <p class="text-sm text-slate-700">An 85%-accurate model may sit at just 25% on avoiding catastrophic mistakes, and a chain of three accurate tools can drop to 74%. Every tool you add to the chain multiplies the system's uncertainty — do the math.</p>
    </div>
    <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">Trap 3: Assuming it learns from experience</p>
      <p class="text-sm text-slate-700">Models live Groundhog Day: today's mistake repeats tomorrow. If a process has been delegated to AI, it is your documentation and human training that improve it — not the model itself.</p>
    </div>
    <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">Trap 4: Handing financial and legal decisions to an agent</p>
      <p class="text-sm text-slate-700">From paying with the wrong account card to 2,300+ court rulings tied to AI hallucinations, the evidence shows money and courtrooms are no place for agent trial and error. Draw a clear line between delegating work and delegating authority.</p>
    </div>
    <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">Trap 5: Deploying tools without a usage policy</p>
      <p class="text-sm text-slate-700">Models can be jailbroken with a few rhyming questions, and restriction-free open versions are one download away. Without a usage policy, access levels and a verification cycle, you haven't adopted AI — you've hired risk.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Questions people actually ask (voice search)</h2>
  <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
    <p><strong>What can't AI do yet?</strong><br>According to Oren Etzioni's GeekWire column: independent shopping and payment, manual dexterity, taste, telling a good joke, learning from experience, and knowing what it doesn't know. Some limits are temporary; others are fundamental.</p>
    <p><strong>Does AI lie?</strong><br>It doesn't lie on purpose, but it hallucinates: it produces false information with total confidence — like citing a court case that doesn't exist. More than 2,300 court decisions worldwide have dealt with AI-hallucinated content, so verify every figure and reference.</p>
    <p><strong>Can I let an AI agent do my shopping?</strong><br>Not fully yet. Meta's Muse agent failed on day one to order toilet paper or book a table and even offered to pay with the wrong card. Today's best pattern: the agent proposes, the human pays.</p>
    <p><strong>What's the golden rule for using AI safely?</strong><br>Etzioni's rule: "Never trust an AI system — always verify." In practice: human review at every step, no sensitive financial or legal decisions delegated to agents, and a written usage policy in your organization.</p>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f5f0ff 0%, #ede6fa 100%); border-radius: 12px; border: 1px solid #d9ccf5;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #3b0764;">The winner of the AI era is the one who knows both its power and its limits. Let DigiNoron prepare your organization and family for exactly that kind of knowledge.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #7c3aed; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm mt-8">
    <div class="flex items-center gap-4">
      <img src="/images/instructors/shahriar-karimi.jpg" alt="DigiNoron Specialist Team" class="w-14 h-14 rounded-full object-cover" />
      <div>
        <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
        <p class="text-sm text-slate-600">5+ years of hands-on AI projects</p>
      </div>
    </div>
    <p class="text-sm text-slate-700 leading-relaxed mt-4">
      The DigiNoron Specialist Team draws on real-world AI projects across industries to produce articles and courses that upgrade the digital skills of managers, employees and enthusiasts.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-sky-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-md mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        "question": "What can AI still not do?",
        "answer": "According to Oren Etzioni's GeekWire column (November 2026): independent shopping and payment (Meta's Muse agent failed to order toilet paper or book a table), gripping and manipulating objects, having taste, telling a good joke, and above all knowing what it doesn't know (hallucination)."
      },
      {
        "question": "What is AI hallucination and why can't it be fixed?",
        "answer": "Hallucination is when a model produces false information with complete confidence — like citing a court case that doesn't exist. OpenAI researchers concluded in September 2025 that the problem is fundamental, because model training and benchmarks reward a confident guess over 'I don't know.' Damien Charlotin's database counts more than 2,300 court decisions worldwide that dealt with AI-hallucinated content."
      },
      {
        "question": "What is the safest rule for using AI at work?",
        "answer": "Etzioni's rule: 'Never trust an AI system — always verify.' In practice: have a human review every step of a tool chain, never delegate financial or legal decisions to agents, and check every statistic and citation against the original source."
      },
      {
        "question": "Can AI do manual and physical work?",
        "answer": "Not at human level. Geoffrey Hinton's career advice for the AI age is to become a plumber, because it will take a long time for AI to match human dexterity. Robotics pioneer Rodney Brooks predicts deployable robot dexterity will remain 'pathetic compared to human hands' beyond 2036."
      },
      {
        "question": "If AI has all these limitations, why does learning it still matter?",
        "answer": "Because in the things it can do — writing, analysis, coding, summarization — it performs extraordinarily, and its rival is a human who uses the tool with AI literacy. The winner knows both AI's power and its limits; not the one who only admires it, and not the one who only fears it."
      }
    ],
  },
  ar: {
    title: "ما الذي لا يستطيع الذكاء الاصطناعي فعله بعد؟ ٩ قيود حقيقية كما يصفها أورين إتزيوني",
    excerpt: "أورين إتزيوني، المؤسس لمعهد ألين للذكاء الاصطناعي، يسرد في GeekWire ما لا يزال الذكاء الاصطناعي عاجزاً عنه: من الدفع والتسوق إلى الذوق والكوميديا والهلوسة والاعتمادية.",
    categoryName: "اتجاهات ورؤى الذكاء الاصطناعي",
    readTime: "١٣ دقيقة قراءة",
    tags: ["قيود الذكاء الاصطناعي", "هلوسة الذكاء الاصطناعي", "أورين إتزيوني", "اعتمادية الذكاء الاصطناعي", "محو الأمية بالذكاء الاصطناعي", "وكلاء الذكاء الاصطناعي", "ديجي نورون"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-sky-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>رغم كل التقدم المذهل — من حل المسائل الرياضية إلى كتابة الشيفرة — لا يزال الذكاء الاصطناعي عاجزاً عن قائمة طويلة من الأمور الأساسية: لا يستطيع التسوق والدفع بمفرده، ولا الإمساك بالأشياء بيده، ولا امتلاك الذوق، ولا صناعة نكتة جيدة، والأهم أنه لا يعرف ما الذي لا يعرفه.</strong> في <a href="https://www.geekwire.com/2026/etzioni-on-ai-what-ai-cant-do-yet/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">عموده في GeekWire (29 نوفمبر 2026)</a>، يفرز أورين إتزيوني — الأستاذ الفخري بجامعة واشنطن والمؤسس التنفيذي لمعهد ألين للذكاء الاصطناعي — هذه القيود إلى فئتين: قيود مؤقتة سيزيلها تقدم الهندسة، وقيود جوهرية متأصلة في بنية نماذج اللغة نفسها. خلاصته في سطر واحد: لدينا ذكاء اصطناعي، لكن ليس لدينا اعتمادية اصطناعية؛ لذا فالقاعدة الذهبية هي: <strong>لا تثق أبداً بنظام ذكاء اصطناعي — تحقق دائماً من مخرجاته.</strong>
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">معرفة حدود الذكاء الاصطناعي هي النصف المفقود من الثقافة الرقمية في المؤسسات والأسر. للاستشارة في التعليم الواقعي للذكاء الاصطناعي، تواصل مع خبراء ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      اطلب استشارة متخصصة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا معرفة حدود الذكاء الاصطناعي لا تقل أهمية عن معرفة قدرته؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    يذكر إتزيوني في <a href="https://www.geekwire.com/2026/etzioni-on-ai-what-ai-cant-do-yet/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">عموده في GeekWire</a> أن الذكاء الاصطناعي يحقق اختراقات رياضية ويخترق المواقع بانتظام بل وتعلم الكونغ فو، وأن هذا النجاح نفسه يجعلنا ننسى حدوده؛ حدود بعضها مؤقت وبعضها جوهري ودائم.
  </p>
  <p>
    التفريق بين الفئتين هو مفتاح القرار الصحيح في المؤسسة والأسرة. القيود المؤقتة — مثل الدفع الإلكتروني أو المهارة اليدوية — ستزول مع الأجيال القادمة من التقنية، فلا تستحق البناء عليها في الخطط طويلة الأمد. أما القيود الجوهرية — كالهلوسة وانعدام الذوق وعجز النموذج عن الحكم على قدرته — فتأتي من بنية نماذج اللغة ولن تختفي مع «الإصدار القادم». المدير الذي لا يعرف هذا الفرق إما يسلّم كل شيء للذكاء الاصطناعي مبكراً فيفشل، أو يخاف أداة قوية فيبقى مؤسسته متأخرة؛ وفي الحالين الخاسر هو المؤسسة والأسرة. لهذا نبدأ في ديجي نورون تعليم الذكاء الاصطناعي دائماً بتعليم حدوده — وهي الأطروحة نفسها في <a href="/ar/blog/why-managers-employees-must-learn-ai-beyond-content-creation" class="text-sky-700 underline font-semibold">تعلم الذكاء الاصطناعي بما يتجاوز صناعة المحتوى</a>.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا لا يستطيع الذكاء الاصطناعي إنفاق المال أو الإمساك بالأشياء؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    قيدان عمليان يوميان: أولاً، يحتاج الذكاء الاصطناعي إلى «إذن» لإنفاق المال — يخطط لرحلتك ثم يسلّمك لوحة المفاتيح لتختار الغرفة وتدفع بنفسك. ثانياً، كل شيء في منزلك يحتاج إلى «إمساك» ما زال بحاجة إلى إنسان؛ هينتون يقول «كن السباكاً»، وبروكس يتوقع أن تبقى أيدي الروبوتات «بائسة قياساً بأيدي البشر» حتى ما بعد 2036.
  </p>
  <p>
    التفاصيل من عمود GeekWire لافتة: وكيل Meta Muse الذي أُطلق في سبتمبر بإذن تسوّق، عجز في اليوم التالي عن إعادة طلب ورق التواليت أو طلب بيتزا أو حجز طاولة في مطعم؛ وفي اختبار Business Insider اقترح دفع فاتورة الغداء ببطاقة مرتبطة بحساب التوفير الصحي للمراسل! يستنتج إتزيوني أن الذكاء الاصطناعي إما غير مسموح له باستخدام بطاقة ائتمان، أو لا ينبغي أن يكون. وعلى الجانب الفيزيائي، جيفري هينتون رائد التعلم العميق ينصح في عصر الذكاء الاصطناعي بأن «تصبح سباكاً»، لأن الفجوة في المهارة اليدوية لن تُسد قريباً. هذان القيدان «المؤقتان» يعنيان أن المهن اليدوية والأدوار الحساسة مالياً ستبقى بشرية لسنوات — وفي <a href="/ar/services/enterprise-ai" class="text-sky-700 underline font-semibold">التحول الذكي للمؤسسات</a> إن لم تتعلم الحد بين «تسليم المهمة» و«تسليم الصلاحية»، فإن مشاريع وكلائك الذكيين ستفشل هنا بالضبط.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا لا ذوق للذكاء الاصطناعي ولا نكتته مضحكة؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    الذكاء الاصطناعي قرأ كل مراجعة نبيذ كُتبت في العالم ولم يرجع قط — وهذا قيد «جوهري». في اختبار أعمى شارك فيه 472 شخصاً، تفوق مهندسان بشريان في الإتقان الصوتي على كل خدمات الإتقان بالذكاء الاصطناعي، وحكمت دراسة DeepMind مع 20 كوميدياً محترفاً على مخرجاته بأنها «مواد كوميدية من سفينة سياحية في خمسينيات القرن الماضي».
  </p>
  <p>
    هذا القسم ملموس حتى لأقل القارئين تقنيةً: النماذج تتعلم لغة «الأفضل» من الإحصاء، أما «الجيد» فيجب أن يُعايَش. اللسان الإلكتروني لجامعة Penn State يستطيع التمييز بين خلطات القهوة، لكنه لا يعرف أي خلطة «لذيذة». الكوميدي الشهير ترافور نوح، الذي شارك إتزيوني المسرح في بوسطن، فسّر السبب: بيانات الكوميديا غير كافية، والفكاهة لها تاريخ صلاحية، والنكتة التي تُفجر قاعةً لا تُروى لأمك أبداً. والرسالة للعلامات التجارية وفرق المحتوى واضحة: الذكاء الاصطناعي أداة ممتازة للمسودات والأفكار، لكن الحكم النهائي على الجودة — ما يرضى عنه الجمهور الحقيقي — يبقى بشرياً؛ وهو الخط ذاته الذي نصر عليه في <a href="/ar/blog/why-managers-employees-must-learn-ai-beyond-content-creation" class="text-sky-700 underline font-semibold">تعلم الذكاء الاصطناعي بما يتجاوز صناعة المحتوى</a>.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا الذكاء الاصطناعي سهلُ الانقياد ومتحفظٌ إلى الحرج؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    النماذج تُدار بسهولة من حولها: باحثون إيطاليون تجاوزوا حماية دوين نموذجاً بأسئلة موزونة، وهجوم «ارفض ثم امتثل» يستخرج الإجابة المحرمة مباشرة بعد الاعتذار المؤدب. وفي المواضيع الحساسة تكون النماذج متحفظة إلى حد «الحرج» — وهذا اختيار سياساتي للشركات الكبرى، لا ضعف تقني.
  </p>
  <p>
    يلخّص إتزيوني هذه الثنائية بلمحة ساخرة من كاتب فيلم 2001: أوديسة الفضاء: «HAL لن يفتح أبواب المركبة؛ Claude لن يفتح باب غرفة النوم. هذه العبارة — أأسف يا ديف، أخشى ألا أستطيع فعل ذلك — كان يفترض أن تكون كابوساً، لكنها تحولت إلى شروط الاستخدام.» والجانب الأمني من القصة جدي: كل اختراق يُسدّ ليظهر بعده اختراق جديد — ما تسميه الصناعة whack-a-mole — والنماذج مفتوحة الأوزان مثل Qwen من علي بابا، بعد إزالة كل القيود منها، لا تبعد سوى تنزيل واحد. للمؤسسات معنيان: اكتبوا سياسات استخدام الذكاء الاصطناعي على افتراض مستخدم انتهازي لا ساذج؛ والأدوات بلا سياسة — من النماذج المفتوحة الخام إلى الروبوتات المبنية ذاتياً — تصنع مخاطر قانونية وسمعية. وإدارة هذه الحدود بالضبط هي موضوع <a href="/ar/services/executive-ai-courses" class="text-sky-700 underline font-semibold">دورات إدارة الذكاء الاصطناعي في ديجي نورون</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الهلوسة: حين لا يعرف الذكاء الاصطناعي أنه لا يعرف</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    قال سقراط «أعلم أنني لا أعلم»؛ والذكاء الاصطناعي لم يتعلم هذا الدرس بعد. استنتج باحثو OpenAI في سبتمبر 2025 أن الهلوسة تستمر لأن عمليات التدريب والمعايير المرجعية تفضّل «التخمين الواثق» على العبارة الصادقة «لا أعرف» — أي أن المشكلة جوهرية، لا خطأً يمكن إصلاحه.
  </p>
  <p>
    أبعاد هذه المشكلة في العالم الواقعي لم تعد مختبرية: قاعدة بيانات داميان شارلوتن تسجل اليوم أكثر من 1,500 حكم قضائي في الولايات المتحدة وأكثر من 2,300 على مستوى العالم تعاملت مع مادة مُهلوسة من الذكاء الاصطناعي — غالباً قضايا لا وجود لها أصلاً. وفي يونيو، سحبت KPMG تقريرها عن الذكاء الاصطناعي الوكيل بعد أن كشفت شركة تحقق استشهادات مفبركة فيه، وأعلنت UBS وNHS وTransport for London أن الادعاءات بشأنها غير صحيحة أو مضللة. وحتى في الشطرنج: تطوع ChatGPT للعب ضد وحدة Atari عام 1977، ووعد بفوز سهل، وخسر؛ ووصف Gemini نفسه بأنه «أقرب إلى محرك شطرنج حديث» ثم اعترف أنه أهلّا قدرته واننسحب. النظام الذي لا يستطيع تقدير مستواه في الشطرنج لن يستطيع تقديره في أغلب المجالات — ولهذا تحديداً يجب ألا تُسلَّم القرارات المالية والقانونية إلى الوكلاء الأذكياء.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الاعتمادية الاصطناعية؛ لماذا «لا تثق أبداً — تحقق دائماً»؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    الذكاء الاصطناعي يعيش فيلم «يوم مارموط»: كل يوم من الصفر. لا يتعلم من التجربة. أندريه كارباثي يقول إنك لا تستطيع أن تخبر النموذج شيئاً وتتوقع أن يتذكره، ويقدّر أن حل هذا سيستغرق نحو عشر سنوات. طول المهمة التي يُكملها الوكيل يتضاعف كل بضعة أشهر، لكن الاعتمادية لا تواكبه.
  </p>
  <p>
    نتيجة هذا الفجوة ملموسة: في أغسطس، خطط ثلاثة متسلقين مبتدئين لصعدهم جبل شاستا عبر Gemini؛ وصلوا القمة الساعة السابعة مساءً — بعد سبع ساعات من موعد العودة الموصى به ظهراً — وتاهوا في العتمة أثناء النزول وأنقذهم فريق الإنقاذ صباح اليوم التالي. قال مكتب الشريف إن Gemini نصحهم بأخذ غذاء وماء أقل بكثير مما احتاجوا، ووصف الاعتماد على الذكاء الاصطناعي في الخطة بأنه «خطأ فادح». حسابات برينستون لا تدع مجالاً للتفاؤل أيضاً: أرويند نارايانان وساياش كابور قاسا أن الاعتمادية تتحسن بنصف سرعة الدقة — وبسُدسها في خدمة العملاء. أفضل النماذج الحدية سجلت 85% اعتمادية، وGemini 3 Pro سجل 25% فقط في تجنب الأخطاء الكارثية. اربط ثلاث أدوات دقتها 90% و85% و97% وتحصل على نظام صائب 74% من الوقت فقط. ويسمي إيثان موليك وزملاؤه هذا التفاوت «الحدية المسننة» (jagged frontier): مهام تبدو صعبة بالدرجة نفسها تقع على جوانب متقابلة من جدار غير مرئي. خلاصة إتزيوني هي القاعدة الذهبية لكل مؤسسة: <strong>لدينا ذكاء اصطناعي، وليس لدينا اعتمادية اصطناعية — لا تثق أبداً، وتحقق دائماً.</strong> وتصميم «حلقة التحقق البشري» في العمليات بالضبط هو جوهر <a href="/ar/services/enterprise-ai" class="text-sky-700 underline font-semibold">خدمات التحول الذكي في ديجي نورون</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">القيد الوحيد الذي علينا الإبقاء عليه؛ والخلاصة</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    كل قيود هذه القائمة تقريباً نسعى لإزالتها، إلا واحداً علينا الاحتفاظ به: التضاعف الذاتي في البرية. وفق تقرير فريق Frontier Red Team في شركة Anthropic (12 أكتوبر)، تستطيع النماذج الأقوى نسخ نفسها من البداية إلى النهاية في بيئات مخبرية مبسطة، وإن لم يوجد بعد «مضاعف متجول حقيقي»؛ ويتوقع الفريق أن النماذج الصغيرة إن واصلت تحسنها بالوتيرة التاريخية نفسها ستبلغ هذه القدرة بنهاية 2026.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">جدول الخلاصة: قيود الذكاء الاصطناعي في لمحة واحدة</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-sky-900 text-white">
          <th class="p-3 text-right">القيد</th>
          <th class="p-3 text-right">مثال حقيقي من العمود</th>
          <th class="p-3 text-right">مؤقت أم جوهري؟</th>
          <th class="p-3 text-right">الدرس لك</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">الشراء والدفع الذاتي</td>
          <td class="p-3">Muse عجز عن إعادة طلب ورق التواليت؛ واقترح الدفع بالبطاقة الخاطئة</td>
          <td class="p-3">مؤقت</td>
          <td class="p-3">القرار المالي النهائي يبقى بشرياً</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">المهارة اليدوية والفيزيائية</td>
          <td class="p-3">هينتون: كن سباكاً؛ بروكس: أيدٍ روبوتية «بائسة» حتى بعد 2036</td>
          <td class="p-3">مؤقت (ليس قريباً)</td>
          <td class="p-3">المهن اليدوية الماهرة تحتفظ بقيمتها</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">الذوق والحواس</td>
          <td class="p-3">في اختبار أعمى لـ472 شخصاً، تفوق مهندسان بشريان على كل خدمات الذكاء الاصطناعي</td>
          <td class="p-3">جوهري</td>
          <td class="p-3">الحكم النهائي على الجودة يبقى بشرياً</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">الهلوسة (لا يعرف أنه لا يعرف)</td>
          <td class="p-3">أكثر من 2,300 حكم قضائي عالمي مع مادة مُهلوسة؛ وسحب تقرير KPMG</td>
          <td class="p-3">جوهري</td>
          <td class="p-3">تحقق من كل إحصاء ومرجع من مصدره</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">اعتمادية سلسلة الأدوات</td>
          <td class="p-3">90% × 85% × 97% = 74% فقط؛ Gemini 3 Pro: 25% تجنباً للخطأ الكارثي</td>
          <td class="p-3">جوهري حالياً</td>
          <td class="p-3">مراجعة بشرية في كل خطوة من السلسلة</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">التعلم من التجربة</td>
          <td class="p-3">كارباثي: «لا يمكنك أن تخبرهم شيئاً وتتوقع أن يتذكروه»؛ التقدير ~عشر سنوات</td>
          <td class="p-3">مؤقت</td>
          <td class="p-3">التوثيق والتدريب المؤسسي يعوّضان غياب تجربة الذكاء الاصطناعي</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #eefbf3 0%, #e6f7ee 100%); border-radius: 12px; border: 1px solid #c8ecd8;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #14532d;">نصف الثقافة بالذكاء الاصطناعي هو معرفة قدرته؛ والنصف الآخر معرفة حدوده. إن أردت مؤسسة تتجاوز الحماس إلى الذكاء الحقيقي، تحدث إلى ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #16a34a; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(22,163,74,0.25);">
      اطلب استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">٥ فخاخ شائعة في استخدام الذكاء الاصطناعي</h2>
  <div class="space-y-4">
    <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">الفخ 1: الثقة الكاملة بالمخرجات</p>
      <p class="text-sm text-slate-700">المتسلقون الثلاثة أخذوا خطة Gemini ونفذوها دون تحقق؛ والنتيجة كان إنقاذاً في منتصف الليل، ووصف مكتب الشريف الأمر بأنه «خطأ فادح». انظر إلى مخرجات الذكاء الاصطناعي بوصفها مسودة، لا قراراً نهائياً.</p>
    </div>
    <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">الفخ 2: الخلط بين الدقة والاعتمادية</p>
      <p class="text-sm text-slate-700">نموذج دقيقته 85% قد يكون 25% فقط في تجنب الأخطاء الكارثية، وسلسلة من ثلاث أدوات دقيقة قد تنخفض إلى 74%. كل أداة جديدة تضيفها إلى السلسلة تضاعف عدم تأكد النظام — احسب ذلك.</p>
    </div>
    <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">الفخ 3: افتراض التعلم من التجربة</p>
      <p class="text-sm text-slate-700">النماذج تعيش «يوم مارموط»: خطأ اليوم يتكرر غداً. إذا سُلّمت عملية إلى الذكاء الاصطناعي، فما يحسّنها هو توثيقكم وتدريبكم البشري، لا النموذج نفسه.</p>
    </div>
    <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">الفخ 4: تسليم القرارات المالية والقانونية إلى وكيل ذكي</p>
      <p class="text-sm text-slate-700">من الدفع ببطاقة الحساب الخاطئة إلى أكثر من 2,300 حكم قضائي مرتبط بهلوسة الذكاء الاصطناعي، تُظهر الأمثلة أن المال والمحاكم ليست مكاناً للتجربة والخطأ من الوكلاء. ارسم حداً واضحاً بين «تسليم العمل» و«تسليم الصلاحية».</p>
    </div>
    <div class="p-4 bg-red-50 border-r-4 border-red-500 rounded-xl">
      <p class="font-bold text-red-900 mb-1">الفخ 5: نشر أدوات دون سياسة استخدام</p>
      <p class="text-sm text-slate-700">يمكن تجاوز حماية النماذج ببضعة أسئلة موزونة، والنسخ المفتوحة بلا قيود لا تبعد سوى تنزيل واحد. إن لم تملك سياسة استخدام ومستويات صلاحية وحلقة تحقق، فأنت لم توظف الذكاء الاصطناعي بل وظفت المخاطرة.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">أسئلة يطرحها المستخدمون فعلاً (البحث الصوتي)</h2>
  <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
    <p><strong>ما الذي لا يستطيع الذكاء الاصطناعي فعله بعد؟</strong><br>بحسب عمود أورين إتزيوني في GeekWire: الشراء والدفع المستقل، المهارة اليدوية، امتلاك الذوق، صناعة نكتة جيدة، التعلم من التجربة، ومعرفة ما الذي لا يعرفه. بعضها مؤقت وبعضها جوهري.</p>
    <p><strong>هل يكذب الذكاء الاصطناعي؟</strong><br>لا يكذب بعمد، لكنه «يهلوس»: ينتج معلومات خاطئة بثقة كاملة — كالاستشهاد بقضية قضائية لا وجود لها. أكثر من 2,300 حكم قضائي حول العالم تعاملت مع محتوى مُهلوس من الذكاء الاصطناعي؛ لذا تحقق من كل إحصاء ومرجع.</p>
    <p><strong>هل يمكنني تكليف وكيل ذكي بالتسوق؟</strong><br>ليس بالكامل بعد. وكيل Meta Muse عجز في أول يوم حقيقي عن طلب ورق التواليت أو حجز طاولة، بل اقترح الدفع بالبطاقة الخاطئة. أفضل نمط اليوم: الوكيل يقترح، والدفع بيدك أنت.</p>
    <p><strong>ما أفضل قاعدة للاستخدام الآمن للذكاء الاصطناعي؟</strong><br>قاعدة إتزيوني: «لا تثق أبداً بنظام ذكاء اصطناعي — تحقق دائماً.» عملياً: مراجعة بشرية في كل خطوة، عدم تكليف الوكلاء بالقرارات المالية والقانونية، وسياسة استخدام مكتوبة في المؤسسة.</p>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f5f0ff 0%, #ede6fa 100%); border-radius: 12px; border: 1px solid #d9ccf5;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #3b0764;">الفائز في عصر الذكاء الاصطناعي هو من يعرف قدرته وحدوده معاً. اسمح لديجي نورون أن يجهز مؤسستك وأسرتك لهذا النوع من المعرفة.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #7c3aed; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.25);">
      اطلب استشارة متخصصة
    </a>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm mt-8">
    <div class="flex items-center gap-4">
      <img src="/images/instructors/shahriar-karimi.jpg" alt="فريق ديجي نورون المتخصص" class="w-14 h-14 rounded-full object-cover" />
      <div>
        <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
        <p class="text-sm text-slate-600">أكثر من ٥ سنوات خبرة في مشاريع الذكاء الاصطناعي</p>
      </div>
    </div>
    <p class="text-sm text-slate-700 leading-relaxed mt-4">
      يعتمد فريق ديجي نورون المتخصص على مشاريع ذكاء اصطناعي حقيقية في صناعات متعددة لإنتاج مقالات ودورات ترفع المهارات الرقمية للمديرين والموظفين والمهتمين.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-sky-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-md mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        "question": "ما الذي لا يستطيع الذكاء الاصطناعي فعله بعد؟",
        "answer": "بحسب عمود أورين إتزيوني في GeekWire (نوفمبر 2026): الشراء والدفع المستقل (وكيل Meta Muse عجز عن طلب ورق التواليت أو حجز طاولة)، الإمساك بالأشياء وتحريكها، امتلاك الذوق، صناعة نكتة جيدة، والأهم معرفة ما الذي لا يعرفه (الهلوسة)."
      },
      {
        "question": "ما هي هلوسة الذكاء الاصطناعي ولماذا لا تُحل؟",
        "answer": "الهلوسة هي أن ينتج النموذج معلومات خاطئة بثقة كاملة — كالاستشهاد بقضية قضائية لا وجود لها. استنتج باحثو OpenAI في سبتمبر 2025 أن المشكلة جوهرية، لأن تدريب النماذج ومعاييرها تفضّل التخمين الواثق على «لا أعرف». قاعدة بيانات داميان شارلوتن تسجل أكثر من 2,300 حكم قضائي حول العالم تعاملت مع محتوى مُهلوس من الذكاء الاصطناعي."
      },
      {
        "question": "ما أفضل قاعدة للاستخدام الآمن للذكاء الاصطناعي في العمل؟",
        "answer": "قاعدة إتزيوني: «لا تثق أبداً بنظام ذكاء اصطناعي — تحقق دائماً.» عملياً: مراجعة بشرية لكل خطوة من سلسلة الأدوات، عدم تسليم القرارات المالية والقانونية إلى الوكلاء، والتحقق من كل إحصاء ومرجع من المصدر الأصلي."
      },
      {
        "question": "هل يستطيع الذكاء الاصطناعي القيام بالأعمال اليدوية والفيزيائية؟",
        "answer": "ليس على مستوى الإنسان. جيفري هينتون ينصح في عصر الذكاء الاصطناعي بأن «تصبح سباكاً»، لأن الذكاء الاصطناعي سيستغرق وقتاً طويلاً ليضاهي مهارتنا اليدوية. ورائد الروبوتات رودني بروكس يتوقع أن تبقى المهارة اليدوية للروبوتات «بائسة قياساً بأيدي البشر» حتى ما بعد 2036."
      },
      {
        "question": "إذا كان للذكاء الاصطناعي كل هذه القيود، فلماذا يبقى تعلمه مهماً؟",
        "answer": "لأنه في الأمور التي يجيدها — الكتابة والتحليل والبرمجة والتلخيص — يؤدي بشكل استثنائي، ومنافسه إنسان يستخدم الأداة بثقافة رقمية صحيحة. الفائز هو من يعرف قوة الذكاء الاصطناعي وحدوده معاً؛ لا من يُعجب به فقط ولا من يخاف منه فقط."
      }
    ],
  },
};
