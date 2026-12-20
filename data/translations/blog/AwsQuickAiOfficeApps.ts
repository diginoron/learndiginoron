import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const awsQuickAiOfficeAppsTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Amazon Takes On Microsoft 365 and Google Docs: How Serious Are AWS's AI-Native Docs, Sheets and Slides?",
    excerpt: "Amazon unveiled Quick Docs, Quick Sheets and Quick Slides inside AWS Quick — a direct assault on Microsoft 365 and Google Workspace. Details, pricing and what it means for your organization.",
    categoryName: "AI Trends & Insights",
    readTime: "12 min read",
    tags: ["AWS Quick", "Amazon", "Microsoft 365", "Google Workspace", "AI Agents", "AI Productivity", "DigiNoron"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-sky-900 mb-2">Quick answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>Amazon has unveiled three AI-native applications — Quick Docs, Quick Sheets and Quick Slides — inside its AWS Quick work assistant; a direct assault on the decades-old fortress of Microsoft 365 and Google Workspace.</strong> According to <a href="https://www.geekwire.com/2026/amazon-takes-on-microsoft-365-and-google-docs-with-its-own-ai-native-docs-spreadsheets-and-slides/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">GeekWire (November 30, 2026)</a>, the difference from Office-plus-Copilot comes down to one sentence: here AI isn't "bolted onto a legacy product" — the files were designed from the ground up for humans and AI agents to work together in the same document. The agent works inside your file, its edits show up as suggestions, and you approve them. The real question, as a Gartner analyst puts it: are your employees ready to work with an AI "teammate"?
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Tools change, but your organization's readiness doesn't — unless you train it. To prepare your teams for working with AI agents, consult DigiNoron's specialists.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What is AWS Quick, and what exactly did Amazon launch?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    AWS Quick is Amazon's AI work assistant, and it now has three native apps: Quick Docs for documents, Quick Sheets for spreadsheets and Quick Slides for presentations. Unveiled on the eve of this year's re:Invent conference, they turn the Quick bundle into a direct competitor to Microsoft 365 and Google Workspace.
  </p>
  <p>
    The story, as told by Swami Sivasubramanian, AWS's VP of agentic AI, is telling: Quick customers kept exporting output into Word or Excel, sharing those files and importing the changes back — friction that slowed down everything people and agents could otherwise do together. Amazon's answer was to build the apps "from the ground up for people and AI agents to work together," rather than bolting AI onto a legacy experience. Quick itself has traveled a winding road: it launched in October 2025 as Amazon Quick Suite, became Amazon Quick, and was renamed AWS Quick this month. It connects to email, calendars, Slack and Salesforce; got a desktop app in April; background agents in June; and add-ins for Word, Excel, PowerPoint and Outlook in August.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What does "AI-native" actually mean here — and how is it different from Copilot?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    In Quick, the agent works inside your file, almost like a teammate: it takes assignments, suggests edits and shows where it's working. With Office, you send the file to the AI; with Quick, the AI moves into the file. Every change records whether a person or an agent made it.
  </p>
  <p>
    The demo details reported by GeekWire are worth savoring: Jose Kunnackal, who leads product for Quick, assigned comments in a Quick Docs file to a colleague and to Quick itself. The AI rewrote a section "in his voice" — drawing on the emails, Slack messages and SharePoint content it's connected to — and its edits appeared as tracked changes he could accept or reject. Documents are private by default until their owner shares them, and Quick gets its own cursor so you can always see where the agent is working. The same document can become a deck in Quick Slides in one click. That "visibility of where the agent works" is the subtlest part of the design, and it's exactly the principle we stress in <a href="/blog/google-fake-internet-chrome-ai-agents" class="text-sky-700 underline font-semibold">agent training and testing</a>: trust must be visible, not assumed.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">The real numbers: how much time do these tools actually save?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Three figures from AWS: its own finance team cut the time to set targets for each major customer from six hours to about 10 minutes; GoDaddy saves about 35,000 hours a year; and the docs app's underlying technology is now used by more than 150,000 Amazon employees each month.
  </p>
  <p>
    These numbers deserve caution, but their pedigree is the interesting part: AWS's finance team builds giant financial models, and Quick Sheets runs on a calculation engine written in Rust precisely to handle them — a core that AI agents wrote! Amazon's internal story is just as telling: the internal version of the docs app spread to tens of thousands of employees within weeks, and Sivasubramanian says he has "a suspicion this will naturally take off in a big way." A more human example: his team stayed up late in Slack debating a technical question and agreed to regroup at 8 a.m.; at 4:30 Quick had found three relevant research papers and prepared a summary slide deck. The proactive assistant now in preview does exactly this systematically — it watches for changes affecting your work and prepares the follow-up.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">The battlefield: Microsoft, Google and the Anthropic thread</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Microsoft reported more than 30 million paid Copilot seats in July — only about 7% of its roughly 450 million commercial Microsoft 365 users — and Google is building Gemini into Workspace. The golden detail: Anthropic's models power parts of both Copilot and AWS Quick, and Amazon has invested billions in the same company.
  </p>
  <p>
    That common thread shows how tangled the AI-office market has become: your rival is simultaneously your model supplier — and sells its own product, too. Amazon's timing is no accident either: the announcement came just weeks after a global Microsoft 365 outage cut off Outlook and other services in more than 70 countries, right when trust in "one vendor for everything" is wounded. Microsoft, for its part, unveiled Copilot Cowork in March — built on Anthropic's Claude Cowork technology — alongside a new $99-per-user-per-month Microsoft 365 tier. The stage is now a triangle: Microsoft with its colossal install base, Google with Workspace integration, and Amazon with the audacity of a ground-up redesign. What remains unclear is who can translate any leg of this triangle into a working architecture inside <a href="/services/enterprise-ai" class="text-sky-700 underline font-semibold">your organization's AI transformation</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">The Gartner view: why big organizations won't switch — and what will change anyway</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Jason Wong, the Gartner analyst briefed on the news, says large companies won't replace Microsoft 365 or Google Workspace with Quick or similar tools from Anthropic, OpenAI and Zoom anytime soon; small businesses might. The bigger question for large companies: are their employees ready to work with AI as a teammate?
  </p>
  <p>
    Wong's argument has two layers. The technical one: established office products have accumulated decades of governance, security and management at scale that new entrants lack. The conceptual one: he calls the idea that business software must be rebuilt for AI "an oversimplification" — like SaaS apps and mainframe apps before them, "office productivity apps will still be used, but the main way of interacting with those apps will certainly change." This is exactly the lesson from <a href="/blog/ai-skills-gap-workers" class="text-sky-700 underline font-semibold">the AI skills gap research</a>: 79% of businesses want entry-level hires with mid-level AI skills, yet fewer than half of young adults feel qualified. The giants are fighting over tools; you win or lose on team skills. That's why we treat <a href="/blog/executive-ai-training-for-managers" class="text-sky-700 underline font-semibold">executive AI training</a> as a prerequisite for any agent project, not an optional add-on.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Under the hood: the "Swarmi" software factory and how apps get built now</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    These apps were built by what Sivasubramanian calls a software factory: swarms of AI agents doing much of the work, steered by a handful of engineers, a product manager and a UX leader. In a nod to his first name, the team calls the agent swarm "Swarmi."
  </p>
  <p>
    This may be the most consequential part of the story for practitioners. One scene Sivasubramanian recounts: he checked in early one Saturday and found Kunnackal arguing with the agents — as he might with a colleague — because they hadn't gotten a design element of the spreadsheet app right. Quick Sheets supports more than 500 functions, lookups and pivot tables, running on a Rust calculation engine whose core the AI agents wrote. The other announcements: Quick comes to select HP AI PCs starting in 2027, with some AI work running on the device itself; a handoff turns bug reports and Slack threads into a spec for AWS's Kiro coding agent; a voice mode is coming; and a catalog of industry-specific agents will cover seven fields, from financial services and legal to life sciences. The message is clear: the "agent swarm + human conductor" pattern is becoming the default way software gets built — the same shift we prepare organizations for in <a href="/services/corporate" class="text-sky-700 underline font-semibold">corporate AI training</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Availability, pricing — and Amazon's checkered workplace-software record</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-sky-600">
    Quick Docs enters preview in December 2026 and Quick Sheets and Quick Slides follow in January 2027; all included in <a href="https://aws.amazon.com/quick-suite/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">Quick's existing pricing</a> — $20 per user/month Professional, $40 Enterprise — with file import and export to and from Word, Excel and PowerPoint.
  </p>
  <p>
    Fairness requires noting that Amazon's record in workplace software is mixed: it shut down WorkDocs in 2025, killed Chime this year, and will end WorkMail in 2027; its big application success, Amazon Connect, has grown into a billion-dollar business. Amazon is itself a major Microsoft 365 customer — a deal Business Insider reported at $1 billion over five years — and when GeekWire asked whether it plans to move its own employees off M365, Sivasubramanian said Amazon employees have always been able to choose their tools, comparing it to building DynamoDB: "I didn't wave a magic wand and say everybody moved to Dynamo from your Oracle database." Our bottom line: these apps are serious, but measure their maturity over time; put Word/Excel/PowerPoint exportability in your migration contracts; and start choosing your path with <a href="/services/enterprise-ai" class="text-sky-700 underline font-semibold">DigiNoron's enterprise AI services</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison table: AWS Quick vs Microsoft 365 Copilot vs Google Workspace</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-sky-900 text-white">
          <th class="p-3 text-left">Criterion</th>
          <th class="p-3 text-left">AWS Quick</th>
          <th class="p-3 text-left">Microsoft 365 Copilot</th>
          <th class="p-3 text-left">Google Workspace + Gemini</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">AI approach</td>
          <td class="p-3">AI-native: apps built from the ground up for human + agent collaboration in one file</td>
          <td class="p-3">Copilot added to established Word/Excel/PowerPoint apps</td>
          <td class="p-3">Gemini integrated into existing Docs/Sheets</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">Paying coverage</td>
          <td class="p-3">New entrant; internal docs tech used by 150,000+ Amazon employees/month</td>
          <td class="p-3">30M+ paid Copilot seats (~7% of 450M M365 users)</td>
          <td class="p-3">Massive Workspace base with gradual Gemini rollout</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Reference pricing</td>
          <td class="p-3">$20/user/mo Professional; $40 Enterprise; new apps included</td>
          <td class="p-3">New $99/user/mo tier (March 2026)</td>
          <td class="p-3">Tiered by Workspace plan</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">New-app availability</td>
          <td class="p-3">Docs preview from Dec 2026; Sheets & Slides from Jan 2027</td>
          <td class="p-3">Shipped + Copilot Cowork on Claude technology</td>
          <td class="p-3">Shipped in Workspace</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Best suited for</td>
          <td class="p-3">AWS-centric teams, small businesses, agent-driven workflows</td>
          <td class="p-3">Large organizations needing governance and scale</td>
          <td class="p-3">Organizations in the Google ecosystem</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0fdf4 0%, #e8f7ee 100%); border-radius: 12px; border: 1px solid #c9ecd6;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #14532d;">Picking the right tool is 20% of the journey; the other 80% is preparing your people. Get DigiNoron's expert consultation on your smartification and team-training path.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #16a34a; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(22,163,74,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">5 common mistakes organizations make with this new wave</h2>
  <div class="space-y-4">
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">1. Assuming "AI-native" means ready to replace everything</p>
      <p class="text-sm text-slate-700">Gartner's analyst is explicit: large organizations won't drop M365 or Workspace anytime soon because of the governance and management features they've accumulated. Pilot the new tools on low-risk projects, not on your organization's document backbone.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">2. Deploying agents without training the team</p>
      <p class="text-sm text-slate-700">Gartner's key question is employee readiness to work with AI as a teammate. Without training in delegating, verifying and reviewing agent changes, a shared human-agent file becomes a messy room fast.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">3. Ignoring Amazon's software track record</p>
      <p class="text-sm text-slate-700">WorkDocs and Chime were shut down and WorkMail is winding down by 2027. Connect every new tool — even from the giants — to critical workflows only with a clear exit path (export to Word/Excel/PowerPoint).</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">4. Copying other people's productivity numbers</p>
      <p class="text-sm text-slate-700">"Six hours to 10 minutes" came from AWS's own finance team with a redesigned process, not from installing software. Without process redesign and data governance, those numbers won't reproduce in your organization.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">5. Building single-vendor lock-in</p>
      <p class="text-sm text-slate-700">Anthropic's models power both Copilot and Quick, and the market is still unstable. Design your architecture so you can swap models and apps — deep dependence on one platform is the next casualty of a 70-country outage.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently asked questions (voice search)</h2>
  <div class="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
    <p><strong>Will Amazon replace Microsoft Office?</strong><br>Per Gartner, not in large organizations — at least not soon; the governance and management features of M365 and Workspace run deep. But smaller businesses and AWS-centric teams may try Quick as a substitute.</p>
    <p><strong>What is AWS Quick and how much does it cost?</strong><br>It's Amazon's AI work assistant for email, calendars, Slack and documents: $20 per user per month on the Professional plan and $40 for Enterprise. The new Docs, Sheets and Slides apps are included at no extra cost.</p>
    <p><strong>How is Quick different from Microsoft Copilot?</strong><br>Copilot was added to the old Office apps, but Quick's apps were built from the ground up for humans and agents working in one file; the agent works with its own cursor, makes suggestions, and every change is recorded as human-made or agent-made.</p>
    <p><strong>When can I try Quick Docs?</strong><br>Quick Docs enters preview in December 2026, with Quick Sheets and Quick Slides in January 2027. Files can be imported from and exported to Word, Excel and PowerPoint.</p>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f5f0ff 0%, #ede6fa 100%); border-radius: 12px; border: 1px solid #d9ccf5;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #3b0764;">In a war of giants, the winner is the organization whose people know how to work with agents. Bring that skill into your organization with DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #7c3aed; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.25);">
      Request a Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently asked questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is AWS Quick?</p>
      <p>It's Amazon's AI work assistant that launched in October 2025 as Amazon Quick Suite and was renamed AWS Quick this month; it connects to email, calendars, Slack and Salesforce and uses AI to answer questions, research topics and take action. Three apps — documents, spreadsheets and presentations — have now joined it.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">When do Amazon's Quick Docs and Quick Sheets ship?</p>
      <p>Per AWS, Quick Docs enters preview in December 2026 and Quick Sheets and Quick Slides in January 2027. The apps are included in Quick's existing pricing, and files can be imported from and exported to Word, Excel and PowerPoint.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How much does AWS Quick cost?</p>
      <p>Quick launched last year at $20 per user per month for its Professional plan and $40 for Enterprise, and the new apps are included in that pricing. For comparison, Microsoft introduced a $99-per-user-per-month Microsoft 365 tier in March.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Will AWS Quick replace Word and Excel in large organizations?</p>
      <p>Per Gartner analyst Jason Wong, not anytime soon; large organizations reject a quick swap because of the governance and management features built into Microsoft 365 and Google Workspace. Smaller businesses have a better shot at substituting — but the real question is employee readiness to work with AI.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What's the biggest lesson in this news for managers?</p>
      <p>The giants' war means AI tools will get cheap and pervasive fast — but competitive advantage lies in team skill, not tools. AI-native files only create value when employees know what to delegate to the agent, what to verify, and how to connect output to a real workflow.</p>
    </div>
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
      The DigiNoron Specialist Team — university faculty members and industry data engineers with 5+ years of AI project delivery — produces articles and courses grounded in real enterprise practice.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-sky-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-md mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        question: "What is AWS Quick?",
        answer: "Amazon's AI work assistant, launched October 2025 as Amazon Quick Suite and renamed AWS Quick this month; it connects to email, calendars, Slack and Salesforce and uses AI to answer questions, research topics and take action. Three apps — documents, spreadsheets and presentations — have now been added to it."
      },
      {
        question: "When do Amazon's Quick Docs and Quick Sheets launch?",
        answer: "Per AWS, Quick Docs enters preview in December 2026 and Quick Sheets and Quick Slides in January 2027. The apps are included in Quick's existing pricing, and files can be imported from and exported to Word, Excel and PowerPoint."
      },
      {
        question: "How much does AWS Quick cost?",
        answer: "Quick launched last year at $20 per user per month for its Professional plan and $40 for Enterprise, with the new apps included at no extra cost. For comparison, Microsoft introduced a $99-per-user-per-month Microsoft 365 tier in March."
      },
      {
        question: "Will AWS Quick replace Word and Excel in large organizations?",
        answer: "Per Gartner analyst Jason Wong, not anytime soon; large organizations reject a quick swap because of the governance and management features in Microsoft 365 and Google Workspace. Smaller businesses have a better shot at substituting — but the bigger question is employee readiness to work with AI as a teammate."
      },
      {
        question: "What is the biggest lesson in this news for managers?",
        answer: "The giants' war means AI tools will get cheap and pervasive fast, but competitive advantage lies in team skill, not tools. AI-native files only create value when employees know what to delegate to the agent, what to verify, and how to connect the output to a real workflow."
      }
    ],
  },
  ar: {
    title: "أمازون تتحدى مايكروسوفت 365 و Google Docs: ما مدى جدية مستندات وجداول AWS Quick المبنية على الذكاء الاصطناعي؟",
    excerpt: "أطلقت أمازون Quick Docs و Quick Sheets و Quick Slides داخل AWS Quick في مواجهة مباشرة مع Microsoft 365 و Google Workspace. التفاصيل والأسعار وما يعنيه ذلك لمؤسستك.",
    categoryName: "أخبار و اتجاهات الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["AWS Quick", "أمازون", "مايكروسوفت 365", "مساحة عمل جوجل", "وكلاء الذكاء الاصطناعي", "التحول الذكي", "ديجي نورون"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-sky-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>أعلنت أمازون عن ثلاثة تطبيقات مبنية على الذكاء الاصطناعي من الأساس — Quick Docs و Quick Sheets و Quick Slides — داخل مساعد العمل AWS Quick؛ في هجوم مباشر على قلعة Microsoft 365 و Google Workspace الممتدة لعقود.</strong> وفقاً لتقرير <a href="https://www.geekwire.com/2026/amazon-takes-on-microsoft-365-and-google-docs-with-its-own-ai-native-docs-spreadsheets-and-slides/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">GeekWire (٣٠ نوفمبر ٢٠٢٦)</a>، الفرق الجوهري عن «أوفيس زائد Copilot» في جملة واحدة: هنا لم يُلصق الذكاء الاصطناعي بمنتج قديم، بل صُممت الملفات من الأساس ليعمل الإنسان والوكيل الذكي معاً في الملف نفسه — الوكيل يعمل داخل ملفك، وتعديلاته تظهر كاقتراحات، وأنت توافق عليها. السؤال الحقيقي، كما يقول محلل غارتنر: هل موظفوك مستعدون للعمل مع «زميل» من الذكاء الاصطناعي؟
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">الأدوات تتغير، لكن جهوزية مؤسستك لا تتغير إلا بالتدريب. لتهيئة فرقك للعمل مع وكلاء الذكاء الاصطناعي، استشر خبراء ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما هو AWS Quick وماذا أطلقت أمازون بالضبط؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    AWS Quick هو مساعد العمل الذكي من أمازون، وأصبح يضم الآن ثلاثة تطبيقات أصلية: Quick Docs للمستندات وQuick Sheets للجداول وQuick Slides للعروض التقديمية. أُعلن عنها عشية مؤتمر re:Invent هذا العام، وهي تحول حزمة Quick إلى منافس مباشر لـ Microsoft 365 وGoogle Workspace.
  </p>
  <p>
    الحكاية بلسان سواتشيفاسوبرامانيان، نائب رئيس AWS للذكاء الاصطناعي الوكيل، مفيدة: كان عملاء Quick يصدّرون المخرجات باستمرار إلى Word أو Excel، ويشاركون تلك الملفات ثم يستوردون التعديلات من جديد — احتكاكٌ يبطئ كل ما يمكن للبشر والوكلاء فعله معاً. كان جواب أمازون بناء التطبيقات «من الأساس ليعمل البشر ووكلاء الذكاء الاصطناعي معاً» بدلاً من «إلصاق الذكاء الاصطناعي بتجربة قديمة». وقد قطع Quick طريقاً متعرجاً: انطلق في أكتوبر 2025 باسم Amazon Quick Suite، ثم صار Amazon Quick، وأعيدت تسميته AWS Quick هذا الشهر؛ ويتصل بالبريد والتقويم وSlack وSalesforce، وأصدر تطبيق سطح مكتب في أبريل، ووكلاء خلفية في يونيو، وإضافات لـ Word وExcel وPowerPoint وOutlook في أغسطس.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا يعني «مبني على الذكاء الاصطناعي» هنا — وما الفرق العملي عن Copilot؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    في Quick يعمل الوكيل داخل ملفك نفسه، كأنه زميل فريق: يتلقى المهام، ويقترح تعديلات، ويُظهر أين يعمل. في أوفيس ترسل أنت الملف إلى الذكاء الاصطناعي؛ وفي Quick يدخل الذكاء الاصطناعي إلى الملف. ويسجل كل تغيير من قام به: إنسان أم وكيل.
  </p>
  <p>
    تفاصيل العرض التقديمي للصحفيين تستحق التأمل: جوز كونااكال، مدير منتج Quick، كتب تعليقات في ملف Quick Docs لزميل له ولـ Quick نفسه؛ فأعاد الذكاء الاصطناعي صياغة فقرة «بصوته هو» — اعتماداً على رسائل البريد ومحادثات Slack ومحتوى SharePoint المتصلة به — وظهرت التعديلات كتغييرات متتبعة يمكنه قبولها أو رفضها. المستندات خاصة افتراضياً حتى يشاركها مالكها، ويمتلك Quick مؤشراً خاصاً به لترى دائماً أين يعمل الوكيل. ويمكن للوثيقة نفسها أن تتحول بنقرة واحدة إلى عرض تقديمي في Quick Slides. إن «رؤية موقع عمل الوكيل» هي أدق لمسات التصميم، وهي المبدأ نفسه الذي نؤكد عليه في <a href="/ar/blog/google-fake-internet-chrome-ai-agents" class="text-sky-700 underline font-semibold">تدريب الوكلاء واختبارهم</a>: الثقة يجب أن تكون مرئية لا مفترضة.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأرقام الحقيقية: كم توفّر هذه الأدوات فعلاً؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    ثلاثة أرقام من AWS: خفض فريقها المالي وقت تحديد الأهداف لكل عميل كبير من ست ساعات إلى نحو ١٠ دقائق؛ وفّرت GoDaddy نحو ٣٥ ألف ساعة سنوياً؛ وتُستخدم تقنية تطبيق المستندات شهرياً بأكثر من ١٥٠ ألف موظف أمازون.
  </p>
  <p>
    تستحق هذه الأرقام الحذر، لكن أصلها هو الأكثر إثارة: يبني الفريق المالي لـ AWS نماذج مالية ضخمة، ويعمل Quick Sheets على محرك حسابات مكتوب بلغة Rust خصيصاً لخدمتها — كتب الوكلاء أنفسهم نواته! قصة أمازون الداخلية مفهومة كذلك: انتشرت النسخة الداخلية من تطبيق المستندات خلال أسابيع بين عشرات الآلاف من الموظفين، ويقول سواتشيفاسوبرامانيان إن «لديه شعور بأنها ستنتشر طبيعياً على نطاق واسع». ومثال إنساني أكثر: أجلت فريقه نقاشاً فنياً في Slack حتى الثامنة صباحاً، وعند الرابعة والنصف كان Quick قد وجد ثلاث أوراق بحثية ذات صلة وأعدّ عرضاً تقديمياً يلخصها. والمساعد الاستباقي في المعاينة يفعل ذلك ذاته بشكل منهجي: يراقب التغييرات المؤثرة في عملك ويجهز المتابعة.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ساحة المعركة: مايكروسوفت وجوجل وخيط Anthropic</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    أبلغت مايكروسوفت في يوليو عن أكثر من ٣٠ مليون مقعد Copilot مدفوع — نحو ٧٪ فقط من قرابة ٤٥٠ مليون مستخدم تجاري لـ Microsoft 365 — وتبني جوجل Gemini داخل Workspace. والتفصيلة الذهبية: نماذج Anthropic تغذي أجزاءً من Copilot وأجزاءً من Quick معاً، وقد استثمرت أمازون مليارات في الشركة نفسها.
  </p>
  <p>
    يُظهر هذا الخيط المشترك مدى تشابك سوق الذكاء الاصطناعي المكتبي: منافسك هو في الوقت نفسه مورّد نماذجك — ويبيع منتَجه مباشرة أيضاً. وتوقيت أمازون ليس صدفة: جاء الإعلان أسابيع قليلة بعد انقطاع عالمي لـ Microsoft 365 في أكثر من ٧٠ بلداً قطع Outlook وغيرها، في لحظة جريح فيها الثقة بـ«مورد واحد لكل شيء». وقد كشفت مايكروسوفت في مارس عن Copilot Cowork — المبني على تقنية Claude Cowork من Anthropic — إلى جانب فئة جديدة بسعر ٩٩ دولاراً للمستخدم شهرياً. المسرح الآن مثلث: مايكروسوفت بقاعدتها التثبيتية الضخمة، وجوجل بتكامل Workspace، وأمازون بجرأة إعادة التصميم من الأساس. ويبقى الغامض: من يستطيع ترجمة أي ضلع من هذا المثلث إلى معمارية عملية داخل <a href="/ar/services/enterprise-ai" class="text-sky-700 underline font-semibold">تحول مؤسستك نحو الذكاء الاصطناعي</a>؟
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">رأي غارتنر: لماذا لا تستبدل المؤسسات الكبرى أدواتها؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    يقول جيسون وونغ، محلل غارتنر الذي اطّلع على الخبر، إن الشركات الكبرى لن تستبدل Microsoft 365 أو Google Workspace بـ Quick أو أدوات مشابهة من Anthropic وOpenAI وZoom قريباً؛ والشركات الصغيرة ربما. والسؤال الأكبر: هل موظفوها مستعدون للعمل مع الذكاء الاصطناعي بوصفه زميل فريق؟
  </p>
  <p>
    يجادل وونغ على مستويين. تقني: راكمت المنتجات المكتبية العريقة عقوداً من مزايا الحوكمة والأمن والإدارة على نطاق واسع لا يملكها القادمون الجدد. ومفاهيمي: يصف فكرة «إعادة بناء البرمجيات المكتبية للذكاء الاصطناعي» بأنها «تبسيط مفرط»، ويتنبأ — كما حدث مع الانتقال من الحواسيب المركزية إلى SaaS — أن تبقى التطبيقات نفسها قيد الاستخدام لكن «الطريقة الرئيسية للتفاعل معها ستتغير حتماً». وهذا بالضبط درس <a href="/ar/blog/ai-skills-gap-workers" class="text-sky-700 underline font-semibold">بحث فجوة مهارات الذكاء الاصطناعي</a>: ٧٩٪ من الشركات تريد موظفين بمهارات ذكاء اصطناعي متوسطة، بينما يقل عدد الشباب الذين يشعرون بالتأهيل عن النصف. الغيت تتحارب على الأدوات؛ وأنت تربح أو تخسر بمهارة فريقك. لذلك نعتبر <a href="/ar/blog/executive-ai-training-for-managers" class="text-sky-700 underline font-semibold">تدريب المديرين على الذكاء الاصطناعي</a> شرطاً مسبقاً لأي مشروع وكلاء، لا ملحقاً اختيارياً.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">تحت الغطاء: مصنع البرمجيات «Swarmi» وكيف تُبنى التطبيقات الآن</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    بُنيت هذه التطبيقات عبر ما يسميه سواتشيفاسوبرامانيان «مصنع برمجيات»: أسرابٌ من وكلاء الذكاء الاصطناعي تنجز الجزء الأكبر من العمل، ويوجهها حفنة مهندسين ومدير منتج ومدير تجربة مستخدم. وتخليداً لاسمه الأول، أطلق الفريق على السرب اسم «Swarmi».
  </p>
  <p>
    قد يكون هذا أهم جزء من الخبر للممارسين. يقول سواتشيفاسوبرامانيان: وصل مبكراً صباح سبت فوجد كونااكال يجادل الوكلاء — كما يجادل زميلاً — لأنهم لم يتقنوا عنصراً تصميمياً في تطبيق الجداول. يدعم Quick Sheets أكثر من ٥٠٠ دالة وعمليات بحث وجداول محورية، ويعمل على محرك حسابات بلغة Rust كتب الوكلاء نواته. ومن بقية الإعلانات: سيصل Quick إلى حواسيب HP AI المختارة اعتباراً من ٢٠٢٧ مع تشغيل جزء من العمل على الجهاز نفسه؛ وتحويل تقارير الأخطاء وخيوط Slack إلى مواصفة لوكيل البرمجة Kiro؛ وإضافة نمط صوتي؛ وإطلاق كتالوج وكلاء متخصصين لسبعة مجالات تشمل الخدمات المالية والقانونية وعلوم الحياة. الرسالة واضحة: نمط «سرب الوكلاء + مهندس قائد» يصبح الطريقة الافتراضية لبناء البرمجيات — وهو التحول نفسه نجهز المؤسسات له في <a href="/ar/services/corporate" class="text-sky-700 underline font-semibold">التدريب المؤسسي على الذكاء الاصطناعي</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">التوفر والأسعار — وسجل أمازون المتقلب في برمجيات العمل</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-sky-600">
    يدخل Quick Docs المعاينة في ديسمبر ٢٠٢٦ ويتبعه Quick Sheets وQuick Slides في يناير ٢٠٢٧؛ وكلها مشمولة بـ<a href="https://aws.amazon.com/quick-suite/" target="_blank" rel="noopener noreferrer" class="text-sky-700 underline font-semibold">أسعار Quick الحالية</a> — ٢٠ دولاراً للمستخدم شهرياً للاحترافية و٤٠ دولاراً للمؤسسات — مع استيراد وتصدير الملفات من وإلى Word وExcel وPowerPoint.
  </p>
  <p>
    والإنصاف يقتضي الذكر بأن سجل أمازون في برمجيات بيئة العمل متقلب: أغلقت WorkDocs عام ٢٠٢٥ وأنهت Chime هذا العام وستنهي WorkMail عام ٢٠٢٧؛ أما نجاحها التطبيقي الأكبر فهو Amazon Connect الذي أصبح عملاً بمليار دولار. وأمازون نفسها عميل كبير لـ Microsoft 365 — صفقة أفادت Business Insider بقيمة مليار دولار على خمس سنوات — وعندما سألتها GeekWire عما إذا كانت ستخرج موظفيها من M365، قال سواتشيفاسوبرامانيان إن موظفي أمازون كانوا دائماً أحراراً في اختيار أدواتهم، مشيراً إلى تجربة بناء DynamoDB: «لم أرفع عصا سحرية فانتقل الجميع من Oracle إلى Dynamo». خلاصتنا: هذه التطبيقات جادة، لكن قِس نضجها مع الوقت؛ وثّق إمكانية التصدير إلى Word/Excel/PowerPoint في عقود الهجرة لديك؛ وابدأ اختيار مسارك مع <a href="/ar/services/enterprise-ai" class="text-sky-700 underline font-semibold">خدمات الذكاء الاصطناعي المؤسسي من ديجي نورون</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">جدول مقارنة: AWS Quick في مواجهة Microsoft 365 Copilot وGoogle Workspace</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-sky-900 text-white">
          <th class="p-3 text-right">المعيار</th>
          <th class="p-3 text-right">AWS Quick</th>
          <th class="p-3 text-right">Microsoft 365 Copilot</th>
          <th class="p-3 text-right">Google Workspace + Gemini</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">نهج الذكاء الاصطناعي</td>
          <td class="p-3">مبني على الذكاء الاصطناعي من الأساس لتعاون الإنسان والوكيل في ملف واحد</td>
          <td class="p-3">إضافة Copilot إلى تطبيقات Word/Excel/PowerPoint العريقة</td>
          <td class="p-3">دمج Gemini في Docs/Sheets الحالية</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">تغطية الاشتراكات المدفوعة</td>
          <td class="p-3">وافد جديد؛ تقنية المستندات تُستخدم داخلياً بـ ١٥٠+ ألف موظف أمازون شهرياً</td>
          <td class="p-3">+٣٠ مليون مقعد Copilot مدفوع (~٧٪ من ٤٥٠ مليون مستخدم)</td>
          <td class="p-3">قاعدة ضخمة مع طرح Gemini التدريجي</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">السعر المرجعي</td>
          <td class="p-3">٢٠ دولاراً/مستخدم/شهر احترافية؛ ٤٠ دولاراً للمؤسسات؛ التطبيقات الجديدة مشمولة</td>
          <td class="p-3">فئة جديدة بـ ٩٩ دولاراً/مستخدم/شهر (مارس ٢٠٢٦)</td>
          <td class="p-3">حسب خطط Workspace</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-3 font-bold">توفر التطبيقات الجديدة</td>
          <td class="p-3">Docs معاينة من ديسمبر ٢٠٢٦؛ Sheets وSlides من يناير ٢٠٢٧</td>
          <td class="p-3">صدرت + Copilot Cowork بتقنية Claude</td>
          <td class="p-3">متاحة في Workspace</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">الأنسب لـ</td>
          <td class="p-3">الفرق المتمحورة حول AWS والشركات الصغيرة وسير عمل الوكلاء</td>
          <td class="p-3">المؤسسات الكبرى المحتاجة إلى حوكمة ونطاق</td>
          <td class="p-3">المؤسسات داخل منظومة جوجل</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0fdf4 0%, #e8f7ee 100%); border-radius: 12px; border: 1px solid #c9ecd6;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #14532d;">اختيار الأداة الصحيحة ٢٠٪ من الطريق؛ والـ ٨٠٪ الباقية تهيئة بشركم. احصل على استشارة ديجي نورون المتخصصة لمسار التحول الذكي وتدريب فريقك.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #16a34a; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(22,163,74,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">٥ أخطاء شائعة ترتكبها المؤسسات مع هذه الموجة الجديدة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">١. افتراض أن «مبني على الذكاء الاصطناعي» يعني جاهزية الاستبدال</p>
      <p class="text-sm text-slate-700">محلل غارتنر صريح: المؤسسات الكبرى لن تتخلى عن M365 أو Workspace قريباً بفضل مزايا الحوكمة والإدارة الراكمية. جرّب الأدوات الجديدة في مشاريع منخفضة المخاطر، لا في العمود الفقري لمستندات مؤسستك.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">٢. نشر الوكلاء دون تدريب الفريق</p>
      <p class="text-sm text-slate-700">السؤال الجوهري عند غارتنر هو جهوزية الموظفين للعمل مع الذكاء الاصطناعي بوصفه زميلاً. بدون تدريب على التفويض والتحقق ومراجعة تغييرات الوكيل، سيتحول الملف المشترك سريعاً إلى غرفة فوضى.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">٣. تجاهل السجل البرمجي لأمازون</p>
      <p class="text-sm text-slate-700">أُغلقت WorkDocs وChime وWorkMail في طريقها إلى الإنهاء. اربط كل أداة جديدة — حتى من العمالقة — بسير العمل الحيوي فقط مع مسار خروج واضح (تصدير إلى Word/Excel/PowerPoint).</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">٤. نسخ أرقام إنتاجية الآخرين</p>
      <p class="text-sm text-slate-700">«من ست ساعات إلى ١٠ دقائق» نتيجة الفريق المالي لـ AWS نفسه مع عملية أعيد تصميمها، لا سحر تثبيت برنامج. بدون إعادة تصميم العمليات وحوكمة البيانات لن تتكرر تلك الأرقام في مؤسستك.</p>
    </div>
    <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
      <p class="font-bold text-red-900 mb-1">٥. بناء احتكار لمورد واحد</p>
      <p class="text-sm text-slate-700">نماذج Anthropic تغذي Copilot وQuick معاً، والسوق ما يزال غير مستقر. صمم معماريتك بحيث تبقى إمكانية تبديل النماذج والتطبيقات ممكنة — فالاعتماد العميق على منصة واحدة هو الضحية القادمة لانقطاع يطال ٧٠ بلداً.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الأكثر تكراراً (البحث الصوتي)</h2>
  <div class="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
    <p><strong>هل ستستبدل أمازون مايكروسوفت أوفيس؟</strong><br>حسب غارتنر، ليس في المؤسسات الكبرى — على الأقل ليس قريباً؛ فمزايا الحوكمة والإدارة في M365 وWorkspace عميقة. لكن الشركات الصغيرة والفرق المتمحورة حول AWS قد تجرّب Quick كبديل.</p>
    <p><strong>ما هو AWS Quick وكم يكلف؟</strong><br>هو مساعد العمل الذكي من أمازون للبريد والتقويم وSlack والمستندات: ٢٠ دولاراً للمستخدم شهرياً في خطة Professional و٤٠ دولاراً للمؤسسات. والتطبيقات الجديدة Docs وSheets وSlides مشمولة دون تكلفة إضافية.</p>
    <p><strong>ما الفرق بين Quick وCopilot من مايكروسوفت؟</strong><br>أُضيف Copilot إلى تطبيقات أوفيس القديمة، أما تطبيقات Quick فُبنيت من الأساس ليعمل البشر والوكلاء في ملف واحد؛ فالوكيل يعمل بمؤشره الخاص، ويقترح، ويُسجَّل كل تغيير إنساناً كان أو وكيلاً.</p>
    <p><strong>متى أستطيع تجربة Quick Docs؟</strong><br>يدخل Quick Docs المعاينة في ديسمبر ٢٠٢٦، ويتبعه Quick Sheets وQuick Slides في يناير ٢٠٢٧. ويمكن استيراد الملفات وتصديرها من وإلى Word وExcel وPowerPoint.</p>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f5f0ff 0%, #ede6fa 100%); border-radius: 12px; border: 1px solid #d9ccf5;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #3b0764;">في حرب العمالقة، الرابح هو المؤسسة التي يعرف فريقها كيف يعمل مع الوكلاء. أدخل هذه المهارة إلى مؤسستك مع ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #7c3aed; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(124,58,237,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو AWS Quick؟</p>
      <p>هو مساعد العمل الذكي من أمازون الذي انطلق في أكتوبر ٢٠٢٥ باسم Amazon Quick Suite وأعيدت تسميته AWS Quick هذا الشهر؛ يتصل بالبريد والتقويم وSlack وSalesforce ويستخدم الذكاء الاصطناعي للإجابة عن الأسئلة وإجراء البحث واتخاذ الإجراءات. وقد أُضيفت إليه للتو ثلاثة تطبيقات: مستندات وجداول وعروض تقديمية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">متى يصدر Quick Docs وQuick Sheets من أمازون؟</p>
      <p>حسب AWS، يدخل Quick Docs المعاينة في ديسمبر ٢٠٢٦ ويتبعه Quick Sheets وQuick Slides في يناير ٢٠٢٧. التطبيقات مشمولة بأسعار Quick الحالية، ويمكن استيراد الملفات وتصديرها من وإلى Word وExcel وPowerPoint.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم يكلف AWS Quick؟</p>
      <p>انطلق Quick العام الماضي بخطة احترافية بسعر ٢٠ دولاراً للمستخدم شهرياً وخطة مؤسسية بـ ٤٠ دولاراً، والتطبيقات الجديدة مشمولة دون تكلفة إضافية. وللمقارنة، أطلقت مايكروسوفت في مارس فئة Microsoft 365 بسعر ٩٩ دولاراً للمستخدم شهرياً.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل سيحل AWS Quick محل Word وExcel في المؤسسات الكبرى؟</p>
      <p>حسب محلل غارتنر جيسون وونغ، ليس قريباً؛ فالمؤسسات الكبرى ترفض الاستبدال السريع بسبب مزايا الحوكمة والإدارة المدمجة في Microsoft 365 وGoogle Workspace. والشركات الصغيرة أقدر على الاستبدال — لكن السؤال الأكبر يبقى جهوزية الموظفين للعمل مع الذكاء الاصطناعي.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما أكبر درس في هذا الخبر للمديرين؟</p>
      <p>حرب العمالقة تعني أن أدوات الذكاء الاصطناعي ستصبح رخيصة وشائعة سريعاً، لكن الميزة التنافسية في مهارة الفريق لا في الأدوات. لا تصنع الملفات المبنية على الذكاء الاصطناعي قيمة إلا إذا عرف الموظفون ماذا يفوضون للوكيل، وماذا يتحققون، وكيف يربطون المخرجات بسير عمل حقيقي.</p>
    </div>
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
      يضم فريق ديجي نورون المتخصص أعضاء هيئة تدريس جامعية ومهندسي بيانات من الصناعة، بخبرة تتجاوز ٥ سنوات في تنفيذ مشاريع الذكاء الاصطناعي، ويكتب مقالات ودورات قائمة على الممارسة المؤسسية الحقيقية.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-sky-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-md mx-auto rounded-lg" />
    </div>
  </div>

</div>`,
    faq: [
      {
        question: "ما هو AWS Quick؟",
        answer: "مساعد العمل الذكي من أمازون، انطلق في أكتوبر ٢٠٢٥ باسم Amazon Quick Suite وأعيدت تسميته AWS Quick هذا الشهر؛ يتصل بالبريد والتقويم وSlack وSalesforce ويستخدم الذكاء الاصطناعي للإجابة عن الأسئلة وإجراء البحث واتخاذ الإجراءات. وقد أُضيفت إليه ثلاثة تطبيقات جديدة: المستندات والجداول والعروض التقديمية."
      },
      {
        question: "متى يصدر Quick Docs وQuick Sheets من أمازون؟",
        answer: "حسب AWS، يدخل Quick Docs المعاينة في ديسمبر ٢٠٢٦ ويتتبعه Quick Sheets وQuick Slides في يناير ٢٠٢٧. التطبيقات مشمولة بأسعار Quick الحالية، ويمكن استيراد الملفات وتصديرها من وإلى Word وExcel وPowerPoint."
      },
      {
        question: "كم يكلف AWS Quick؟",
        answer: "انطلق Quick العام الماضي بـ ٢٠ دولاراً للمستخدم شهرياً في خطة Professional و٤٠ دولاراً للمؤسسات، مع مشمولية التطبيقات الجديدة دون تكلفة إضافية. وللمقارنة، أطلقت مايكروسوفت في مارس فئة Microsoft 365 بـ ٩٩ دولاراً للمستخدم شهرياً."
      },
      {
        question: "هل سيحل AWS Quick محل Word وExcel في المؤسسات الكبرى؟",
        answer: "حسب محلل غارتنر جيسون وونغ، ليس قريباً؛ ترفض المؤسسات الكبرى الاستبدال السريع بسبب مزايا الحوكمة والإدارة في Microsoft 365 وGoogle Workspace. الشركات الصغيرة أقدر على الاستبدال — لكن السؤال الأكبر يبقى جهوزية الموظفين للعمل مع الذكاء الاصطناعي بوصفه زميل فريق."
      },
      {
        question: "ما أكبر درس في هذا الخبر للمديرين؟",
        answer: "حرب العمالقة تعني أن أدوات الذكاء الاصطناعي ستصبح رخيصة وشائعة سريعاً، لكن الميزة التنافسية في مهارة الفريق لا في الأدوات. لا تصنع الملفات المبنية على الذكاء الاصطناعي قيمة إلا إذا عرف الموظفون ماذا يفوضون للوكيل، وماذا يتحققون، وكيف يربطون المخرجات بسير عمل حقيقي."
      }
    ],
  },
};