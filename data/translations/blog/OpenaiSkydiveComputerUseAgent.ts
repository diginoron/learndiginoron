import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const openaiSkydiveComputerUseAgentTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "OpenAI Skydive: When AI Takes Control of Your Computer Just by Talking",
    excerpt: "OpenAI's Skydive turns the computer into a voice-controlled agent that clicks, types, and navigates apps. WIRED found it fast and impressive, but warned about the access and risks.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Artificial Intelligence", "OpenAI", "Skydive", "AI Agents", "Computer Use", "Cybersecurity", "Digital Privacy"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>What is OpenAI's Skydive?</strong> Skydive is a new interface in the ChatGPT desktop app that turns spoken or typed instructions into actions on your computer: it sees the screen, clicks, types, and works through apps one step after another. OpenAI says it is more than 10x faster than its previous computer-use capability, but WIRED, after testing it on a Mac and an iPhone, wrote that the tool is both astonishing and dangerous. Source: <a href="https://www.wired.com/story/i-let-openai-skydive-loose-on-my-iphone-and-i-could-barely-keep-up/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (December 20, 2026)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to know where AI agents fit in your team? Talk to DigiNoron's experts.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation and a Quote
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Is OpenAI's Skydive, and How Does It Work?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skydive is a new interface in the ChatGPT desktop app that turns spoken or typed words into actions on your computer: it sees the screen, clicks, and types across apps. OpenAI says that instead of taking repeated screenshots, it watches a live video feed of the screen and audio, making it more than 10x faster than its earlier computer-use capability.
  </p>
  <p>
    In its <a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">official "Meet Skydive" announcement</a> (December 14, 2026), OpenAI describes the product as a new interface for your computer: just say or type what you want and watch Skydive carry it out in real time. You can change direction mid-task, add context, or take back control yourself. Skydive can also draw text, simple visuals, or annotations over your screen, for example circling the button you should click.
  </p>
  <p>
    The key difference from earlier generations is how it "sees." Previous computer-use models ran in a loop: take a screenshot, decide what to do, then request a fresh screenshot to see the result. WIRED recalls that ChatGPT Agent in the summer of 2025 struggled to play online chess in a browser, clicking randomly in the wrong places, and that OpenAI had already tried an earlier agent called Operator in 2025. With Skydive, a live video feed of the whole desktop and a stream of audio go straight to the model so it can watch the results while it acts. The change sounds simple, but OpenAI says it is what makes the tool so much faster and more responsive.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Fast Is Skydive, and What Do the Official Numbers Say?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    OpenAI says Skydive's response time is 17x faster at the Default tier and 26x faster at the Fastest tier than its existing computer-use feature running the same model. On the OSWorld 2.1 benchmark, each task takes about two minutes instead of 11, with similar accuracy, while the reported median human time for the same task is 1.6 hours.
  </p>
  <p>
    OpenAI published these figures in its own announcement, and the comparison is against the same model and the previous computer-use capability: GPT-6.1 Terra on the Fast tier. The company says it measured speed by testing how quickly the model sees new information and clicks based on what it sees. On OSWorld 2.1, a benchmark that asks AI to complete real tasks in desktop software, Skydive's accuracy was similar to the earlier feature, but time per task fell from 11 minutes to about two.
  </p>
  <p>
    Those numbers come with caveats. OpenAI notes that Skydive still has to wait for apps and websites to respond, just as a person does; if a page loads slowly or an app takes a while to render, Skydive slows down too. Some apps may also limit how fast users can operate them. So "10x faster" is a lab comparison with the previous generation, not a promise that every task in every app will finish ten times faster.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Did WIRED See When It Tested Skydive on a Mac and an iPhone?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    WIRED's writer mirrored an iPhone onto a Mac and ran four tests: scrolling a TikTok feed and answering messages, making a 37-second CapCut video, haggling on Depop for $70 leather boots and getting them for $50, and beating the first three Candy Crush levels. The speed was striking, though the results were not flawless.
  </p>
  <p>
    Reece Rogers, who wrote the <a href="https://www.wired.com/story/i-let-openai-skydive-loose-on-my-iphone-and-i-could-barely-keep-up/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED report</a>, tested Skydive on a MacBook with his iPhone mirrored onto it. On TikTok, Skydive opened the feed, scrolled through videos, liked some comments, and even replied to direct messages; when Rogers asked to watch the video under the one it had just answered, it scrolled up and found the right clip. In CapCut, it picked five recent clips from a night out and produced a 37-second montage with hype music and "Game Night" text; the edit was imperfect, but impressive for one initial request.
  </p>
  <p>
    On Depop, Skydive first found three pairs of men's size 13 leather boots and added them to the cart. When Rogers asked for Doc Martens instead, it removed the earlier picks and added the new ones. For the $70 pair he wanted, it sent a $50 offer at his request, and the seller accepted, saving him $20. On Candy Crush, after walking through the login, it beat the first three levels in about three minutes with high scores. One hiccup: a brief system pop-up asking for Bluetooth access appeared and vanished so fast that Rogers could not register what Skydive clicked. When he mentioned it aloud, Skydive, normally silent, showed a text pop-up on the MacBook: "I clicked close." Rogers also wrote that he would not feel comfortable recommending the tool to readers, given how many access requests he approved during setup.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">When Did Skydive Launch, and Which Plans Include It?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skydive launched on December 14, 2026 in the ChatGPT desktop app for macOS and arrived on Windows on December 18. According to OpenAI's help center, Pro 100 and higher plans outside the EEA, the UK, and Switzerland include it, as does Business Premium globally; Plus subscribers can try it during the holidays for up to 60 minutes a week.
  </p>
  <p>
    OpenAI's <a href="https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">official help center guide</a> lays out access: on a Mac you need macOS 26 or later; Pro 100, Pro 200, and Pro 500 plans include Skydive outside the European Economic Area, the United Kingdom, and Switzerland, while a Premium seat in Business works in every region, including those three. People with a Standard seat in Business can request a Premium seat. Plus subscribers outside those regions can try a holiday promotion of up to 60 minutes per week at Default speed; if they do not upgrade, access ends on January 2, 2027, at 10 a.m. PT.
  </p>
  <p>
    WIRED describes Skydive as available on macOS and Windows for subscribers to OpenAI's $100-a-month tier, with $20-a-month subscribers able to test it for one hour a week until the new year. Usage draws from your existing ChatGPT and Codex allowance, and even background listening counts toward consumption, so leaving it open can use up part of the allowance. Pro 500 users also get the Fastest tier, which is quicker but costs more.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Are the Security and Privacy Concerns Around Skydive?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skydive needs broad permissions: screen recording, accessibility control, and a microphone if you speak. Despite praising its speed, WIRED's writer would not recommend readers try it given the many access requests. OpenAI says raw screen images, video, and audio are not stored, but if safety checks flag a concern, it may keep transcripts, screen summaries, and an action record.
  </p>
  <p>
    The warning is not without reason. An agent that can click on any window effectively has the same access you have with your mouse and keyboard: email, messages, bank accounts, work files, and system settings. Rogers wrote that the sheer number of access requests he approved during initial setup would have given WIRED's security editor a heart attack. He also pointed to the brief Bluetooth prompt that Skydive clicked before he could register it, which is why users may want to slow down action speed or watch closely.
  </p>
  <p>
    OpenAI says its safeguards check what Skydive is about to say or do in real time and can block a response or stop an action before it happens if something looks unsafe. User input always takes priority over agent input; moving your mouse pauses or moderates Skydive, though some actions may continue. Before certain actions, such as sending a message or permanently deleting files, it asks you to review and waits a few seconds. You can stop a task with the on-screen stop button, by pressing Esc twice within a second on a Mac, or with the keyboard shortcut. Even so, OpenAI advises staying nearby and watching what it does.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Does Skydive Mean for Businesses and Employees?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    For businesses, Skydive shows that AI agents have moved from answering questions to carrying out work inside real apps. Before allowing such agents, managers should define permitted and forbidden tasks, minimize access, require human approval for irreversible actions such as sending messages, paying, or deleting files, and train staff to supervise the agent.
  </p>
  <p>
    Until recently, the typical workplace use of AI was drafting text, analyzing data, or suggesting ideas, while decisions and execution stayed with people. Skydive moves the line: an agent can carry out several steps inside the same apps where daily work happens, from organizing files and filling forms to preparing and sending a draft. For teams, that is a real chance to remove repetitive work, but also a new risk to data, accounts, and customer trust.
  </p>
  <p>
    The lower-risk approach is to sort tasks by reversibility and sensitivity. Fully reversible, low-sensitivity work such as searching or organizing drafts is a reasonable place to experiment; irreversible or sensitive work such as payments, emails to customers, permission changes, or deleting data should stay outside the agent's authority or run only with explicit human approval. Clear written policy, staff training on reviewing output, and action logging matter as much as choosing the tool. If you want to assess your team's readiness, <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI services</a> and <a href="/services/corporate" class="text-indigo-700 underline font-semibold">corporate AI training courses</a> are practical places to start.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Does This Launch Teach Us About the Future of Computer-Use Agents?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    WIRED writes that Skydive feels distinct among this year's AI releases, and dangerous too, and expects plenty of knockoffs next year. The main lesson for organizations is that as agents get faster, value shifts from writing prompts to governance, oversight, and clear boundaries, not just buying the fastest tool.
  </p>
  <p>
    Rogers says 2026 was dominated by AI releases that largely felt derivative to him, but Skydive feels different: boundary-pushing and dangerous at once. He compares it with other tools: Google's Auto Browse in Chrome had shopped on Depop for him, and Anthropic's Claude Cowork had organized the screenshots cluttering his desktop, but neither felt as boundary-pushing. He expects this style of interaction to be copied quickly across software, like a fashion trend.
  </p>
  <p>
    For ordinary users, the key new skill is supervising the agent: know which permissions you granted, know what the agent is doing right now, slow it down for important tasks, and know how to stop it immediately. For managers, the launch is a reminder of a lesson we have seen in other security stories: more capable tools without control and transparency also amplify risk. For the browser-agent comparison, read our article on <a href="/blog/gemini-chrome-ai-skills-browser-automation" class="text-indigo-700 underline font-semibold">Gemini's AI skills in Chrome</a>; for the desktop-agent trend, see <a href="/blog/meta-muse-windows-ai-agent-expansion" class="text-indigo-700 underline font-semibold">Meta's Muse agent arriving on Windows</a>; and for agent security risks, read <a href="/blog/tracebit-retro-games-honeypot-ai-hackers" class="text-indigo-700 underline font-semibold">the retro-game honeypot for AI hackers</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Comparison Table: Skydive vs. Earlier Generations and Rival Tools</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The table compares four generations of computer-use agents: ChatGPT Agent, ChatGPT Work, rival tools such as Auto Browse and Claude Cowork, and Skydive. The criteria come from WIRED's report and OpenAI's announcement: how each tool sees the screen, how fast it works, and its main limitation or risk. None is suitable for sensitive work without human oversight.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Tool or generation</th>
          <th class="p-3 text-left">How it sees the screen</th>
          <th class="p-3 text-left">Strength in the reports</th>
          <th class="p-3 text-left">Main limitation or risk</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">ChatGPT Agent (summer 2025)</td>
          <td class="p-3">Browser control and clicks on the page</td>
          <td class="p-3">An early public agent for web tasks</td>
          <td class="p-3">In WIRED's chess test it clicked errantly; an earlier generation</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">ChatGPT Work (2026)</td>
          <td class="p-3">Examines screenshots to control the desktop</td>
          <td class="p-3">Able to work across a computer and real files</td>
          <td class="p-3">WIRED's writer says the experience did not feel revolutionary</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Google Auto Browse and Claude Cowork</td>
          <td class="p-3">Browser or desktop through their own capabilities</td>
          <td class="p-3">Shopped on Depop and organized desktop screenshots</td>
          <td class="p-3">WIRED says neither felt as boundary-pushing as Skydive</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">OpenAI Skydive</td>
          <td class="p-3">Live video of the whole desktop and live audio</td>
          <td class="p-3">More than 10x faster; about 2 minutes vs. 11 in OSWorld 2.1</td>
          <td class="p-3">Broad access to screen and apps; needs close supervision and control over sensitive actions</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Ready to bring computer-use agents into your organization with minimal risk?</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Five Common Mistakes With Skydive and Computer-Use Agents</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Treating speed as safety</p>
      <p>Fast clicks mean transient windows, like a Bluetooth access prompt, can open and close before you notice. Speed makes control harder; it does not remove risk. Slow the agent down or watch closely on important tasks.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Granting every permission at once</p>
      <p>Skydive needs screen recording and accessibility to see and act. Give only the permissions the task requires, skip the microphone if you do not need it, and revoke extra access later in system settings.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Letting the agent handle irreversible tasks unattended</p>
      <p>Sending a message, paying, buying, or permanently deleting a file is hard to undo. OpenAI says Skydive waits a few seconds for review before some sensitive actions, but organizational policy should always require explicit human approval for these steps.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Ignoring retained data</p>
      <p>OpenAI says raw images, video, and audio are not stored, but if a safety check flags a concern it may keep transcripts, screen summaries, and an action record. Factor that into how you handle sensitive employee and customer data.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Having no policy or training for staff</p>
      <p>If employees use a personal agent on work accounts without guidance, the organization loses control. Before buying a plan, decide who may delegate what, how outputs are reviewed, and where actions are logged. Without that policy, even the fastest tool becomes a risky asset.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Common Voice-Search Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is OpenAI's Skydive and what does it do?</p>
      <p>Skydive is an interface in the ChatGPT desktop app that clicks and types on your computer screen and navigates apps from spoken or typed instructions. It can work more than ten times faster than OpenAI's previous computer-use capability.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is Skydive available on Windows?</p>
      <p>Yes. OpenAI first released it for the ChatGPT desktop app on macOS on December 14, 2026, and announced on December 18 that it was available on Windows as well. On a Mac, it requires macOS 26 or later.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How much does Skydive cost?</p>
      <p>WIRED says it is available to subscribers on OpenAI's $100-a-month tier on Mac and Windows, while $20-a-month subscribers can try it for one hour a week until the new year. OpenAI's help center says Pro 100 and higher plans outside the EEA, the UK, and Switzerland include it, and that the holiday trial ends January 2, 2027.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Does Skydive record video of my screen?</p>
      <p>OpenAI says images, video, and microphone audio are not stored or retained during use. If safety checks flag a concern, however, it may retain transcripts of your requests, a text summary of what was on screen, and a record of Skydive's actions.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">The future of working with AI agents starts today; prepare your team to use them safely.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is Skydive?</p>
      <p>Skydive is OpenAI's new interface in the ChatGPT desktop app. Given a spoken or typed request, it sees the computer screen and clicks and types across apps. OpenAI says it is more than 10x faster than its earlier computer-use capability.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">When did Skydive launch on Mac and Windows?</p>
      <p>The Mac version launched on December 14, 2026 for the ChatGPT desktop app, and OpenAI announced on December 18, 2026 that the Windows version was available. On a Mac it requires macOS 26 or later.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Which plans include Skydive?</p>
      <p>According to OpenAI's help center, Pro 100, Pro 200, and Pro 500 plans outside the EEA, the UK, and Switzerland include it, as does a Business Premium seat anywhere. Plus subscribers outside those regions can try up to 60 minutes a week during the holiday promotion.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is the main security concern with Skydive?</p>
      <p>Its broad access to the screen, apps, and, if enabled, the microphone. An agent that can click and type effectively has access to your email, messages, files, and accounts. Despite admiring its speed, WIRED's writer would not recommend that ordinary users try it carelessly.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What data does Skydive retain?</p>
      <p>OpenAI says it does not store images, video, or microphone audio, but it may retain transcripts of requests or speech, a text summary of what was on screen, and a record of actions if safety checks flag a concern.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      The DigiNoron specialist team brings more than 5 years of experience in real-world AI projects — from oil and gas and water facilities to urban management and large-scale retail — producing articles and courses that prepare managers, employees, and enthusiasts for informed decisions in the age of AI.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron specialist team logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "What is Skydive?",
        answer: "Skydive is OpenAI's new interface in the ChatGPT desktop app. Given a spoken or typed request, it sees the computer screen and clicks and types across apps. OpenAI says it is more than 10x faster than its earlier computer-use capability."
      },
      {
        question: "When did Skydive launch on Mac and Windows?",
        answer: "The Mac version launched on December 14, 2026 for the ChatGPT desktop app, and OpenAI announced on December 18, 2026 that the Windows version was available. On a Mac it requires macOS 26 or later."
      },
      {
        question: "Which plans include Skydive?",
        answer: "According to OpenAI's help center, Pro 100, Pro 200, and Pro 500 plans outside the EEA, the UK, and Switzerland include it, as does a Business Premium seat anywhere. Plus subscribers outside those regions can try up to 60 minutes a week during the holiday promotion."
      },
      {
        question: "What is the main security concern with Skydive?",
        answer: "Its broad access to the screen, apps, and, if enabled, the microphone. An agent that can click and type effectively has access to your email, messages, files, and accounts. Despite admiring its speed, WIRED's writer would not recommend that ordinary users try it carelessly."
      },
      {
        question: "What data does Skydive retain?",
        answer: "OpenAI says it does not store images, video, or microphone audio, but it may retain transcripts of requests or speech, a text summary of what was on screen, and a record of actions if safety checks flag a concern."
      },
    ],
  },
  ar: {
    title: "سكاي دايف من OpenAI: عندما يتحكم الذكاء الاصطناعي في حاسوبك بمجرد الحديث إليه",
    excerpt: "يحوّل Skydive من OpenAI الحاسوب إلى وكيل يُدار بالصوت: ينقر ويكتب ويتنقل بين التطبيقات. وجدته WIRED سريعاً ومثيراً للإعجاب، لكنها حذّرت من الصلاحيات والمخاطر.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["الذكاء الاصطناعي", "OpenAI", "Skydive", "وكلاء الذكاء الاصطناعي", "استخدام الحاسوب", "الأمن السيبراني", "الخصوصية الرقمية"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>ما هو Skydive من OpenAI؟</strong> Skydive واجهة جديدة في تطبيق ChatGPT لسطح المكتب تحوّل التعليمات المنطوقة أو المكتوبة إلى أفعال على حاسوبك: يرى الشاشة، وينقر، ويكتب، ويتنقل بين التطبيقات خطوة بعد خطوة. تقول OpenAI إنه أسرع بأكثر من 10 أضعاف من قدرة استخدام الحاسوب السابقة لديها، لكن WIRED كتبت بعد تجربته على جهاز Mac وiPhone إن الأداة مدهشة وخطيرة في الوقت نفسه. المصدر: <a href="https://www.wired.com/story/i-let-openai-skydive-loose-on-my-iphone-and-i-could-barely-keep-up/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (٢٠ ديسمبر ٢٠٢٦)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريد معرفة موقع وكلاء الذكاء الاصطناعي في فريقك؟ تحدث مع خبراء DigiNoron.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة وعرض سعر
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما هو Skydive من OpenAI وكيف يعمل؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    Skydive واجهة جديدة في تطبيق ChatGPT لسطح المكتب تحوّل الكلمات المنطوقة أو المكتوبة إلى أفعال على حاسوبك: يرى الشاشة وينقر ويكتب داخل التطبيقات. تقول OpenAI إنه بدلاً من التقاط صور متكررة للشاشة، يشاهد بثاً مرئياً حياً للشاشة مع الصوت، ما يجعله أسرع بأكثر من 10 أضعاف من قدرتها السابقة على استخدام الحاسوب.
  </p>
  <p>
    تصف OpenAI في <a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">إعلانها الرسمي «تعرّف على Skydive»</a> (١٤ ديسمبر ٢٠٢٦) المنتج بأنه واجهة جديدة لحاسوبك: قل أو اكتب ما تريد وشاهد Skydive ينفّذه في الوقت الحقيقي. يمكنك تغيير الاتجاه أثناء المهمة، أو إضافة تفاصيل، أو استعادة التحكم بنفسك. يستطيع Skydive أيضاً رسم نصوص أو أشكال بسيطة أو ملاحظات فوق الشاشة، مثل وضع دائرة حول الزر الذي ينبغي النقر عليه.
  </p>
  <p>
    الفرق الجوهري عن الأجيال السابقة هو طريقة «الرؤية». كانت نماذج استخدام الحاسوب السابقة تعمل في حلقة: التقاط صورة للشاشة، ثم اتخاذ قرار، ثم طلب صورة جديدة لرؤية النتيجة. تذكّر WIRED أن ChatGPT Agent في صيف 2025 تعثّر أثناء لعب الشطرنج في المتصفح ونقر في أماكن عشوائية خاطئة، وأن OpenAI جرّبت قبل ذلك وكيلاً أقدم اسمه Operator في 2025. مع Skydive يصل بث مرئي حي لسطح المكتب كله مع تدفق الصوت مباشرة إلى النموذج ليرى النتائج أثناء تنفيذ الأفعال. التغيير يبدو بسيطاً، لكن OpenAI تقول إنه سر هذه السرعة والاستجابة.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما مدى سرعة Skydive وماذا تقول الأرقام الرسمية؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تقول OpenAI إن زمن استجابة Skydive أسرع 17 مرة في مستوى Default و26 مرة في مستوى Fastest مقارنة بميزة استخدام الحاسوب الحالية بالطراز نفسه. وفي اختبار OSWorld 2.1 تستغرق المهمة نحو دقيقتين بدلاً من 11 دقيقة، بدقة مماثلة، بينما يبلغ متوسط زمن الإنسان للمهمة نفسها 1.6 ساعة.
  </p>
  <p>
    نشرت OpenAI هذه الأرقام في إعلانها، والمقارنة هنا مع النموذج نفسه وقدرة استخدام الحاسوب السابقة: GPT-6.1 Terra في مستوى Fast. تقول الشركة إنها قاست السرعة باختبار مدى سرعة رؤية النموذج للمعلومات الجديدة والنقر بناءً عليها. وفي OSWorld 2.1، وهو اختبار يطلب من الذكاء الاصطناعي إنجاز مهام حقيقية في تطبيقات سطح المكتب، كانت دقة Skydive مماثلة للميزة السابقة، لكن زمن المهمة انخفض من 11 دقيقة إلى نحو دقيقتين.
  </p>
  <p>
    لهذه الأرقام حدودها. تذكر OpenAI أن Skydive لا يزال مضطراً للانتظار حتى تستجيب التطبيقات والمواقع، مثل المستخدم تماماً؛ فإذا كانت الصفحة بطيئة التحميل أو احتاج التطبيق وقتاً للعرض، تباطأ Skydive أيضاً. وقد تفرض بعض التطبيقات حدوداً على سرعة تشغيل المستخدمين لها. لذا فإن «أسرع 10 أضعاف» مقارنة مخبرية مع الجيل السابق، وليست وعداً بأن كل مهمة في كل تطبيق ستنتهي أسرع بعشر مرات.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا رأت WIRED عندما اختبرت Skydive على Mac وiPhone؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    عكس كاتب WIRED شاشة iPhone على جهاز Mac ونفّذ أربعة اختبارات: تصفح تيك توك والرد على الرسائل، وصنع فيديو من 37 ثانية في CapCut، والمساومة في Depop على حذاء جلدي بـ70 دولاراً والحصول عليه بـ50، وإتمام أول ثلاثة مستويات في Candy Crush. كانت السرعة مذهلة، وإن لم تكن النتائج مثالية.
  </p>
  <p>
    اختبر Reece Rogers، كاتب <a href="https://www.wired.com/story/i-let-openai-skydive-loose-on-my-iphone-and-i-could-barely-keep-up/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">تقرير WIRED</a>، الأداة على حاسوب MacBook مع عكس شاشة هاتفه عليه. في تيك توك فتح Skydive التغذية، ومرّر الفيديوهات، وأعجب ببعض التعليقات، بل رد على الرسائل المباشرة؛ وعندما طلب Rogers مشاهدة الفيديو الذي يلي الفيديو الذي رد عليه للتو، صعد تلقائياً ووجد المقطع الصحيح. وفي CapCut اختار خمسة مقاطع حديثة من ليلة سهر وصنع مونتاجاً من 37 ثانية مع موسيقى حماسية ونص «Game Night»؛ لم يكن التحرير مثالياً، لكنه كان مثيراً للإعجاب لطلب أولي واحد.
  </p>
  <p>
    في Depop وجد Skydive أولاً ثلاثة أزواج من الأحذية الجلدية بمقاس رجالي 13 وأضافها إلى السلة. وعندما طلب Rogers ماركة Doc Martens بدلاً منها، حذف الاختيارات السابقة وأضاف الجديدة. وللزوج الذي أراده بسعر 70 دولاراً أرسل عرضاً بـ50 دولاراً بناءً على طلبه، فقبل البائع، ما وفّر له 20 دولاراً. وفي Candy Crush، وبعد تجاوز تسجيل الدخول، أنهى المستويات الثلاثة الأولى في نحو ثلاث دقائق بدرجات عالية. لكن حدثت مشكلة صغيرة: ظهرت نافذة نظام قصيرة تطلب الوصول إلى البلوتوث واختفت بسرعة لم يستطع معها Rogers تمييز ما نقره Skydive. وعندما ذكر ذلك بصوت عالٍ، أظهر Skydive، الصامت عادة، رسالة نصية على MacBook: «نقرت على إغلاق». كتب Rogers أيضاً أنه لا يشعر بالارتياح لتوصية القراء بالتجربة، نظراً لكثرة طلبات الوصول التي وافق عليها أثناء الإعداد.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">متى أُطلق Skydive وما الخطط التي تشمله؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أُطلق Skydive في ١٤ ديسمبر ٢٠٢٦ داخل تطبيق ChatGPT لسطح المكتب على macOS، ووصل إلى Windows في ١٨ ديسمبر. ووفق مركز مساعدة OpenAI، تشمله خطط Pro 100 فما فوق خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، وكذلك مقعد Business Premium عالمياً؛ ويمكن لمشتركي Plus تجربته في العطلات حتى 60 دقيقة أسبوعياً.
  </p>
  <p>
    يوضح <a href="https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">دليل مركز المساعدة الرسمي</a> تفاصيل الوصول: على Mac تحتاج إلى macOS 26 أو أحدث؛ وتشمل خطط Pro 100 وPro 200 وPro 500 الأداة خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، بينما يعمل مقعد Premium في Business في جميع المناطق بما فيها تلك الدول الثلاث. ويمكن لمن لديهم مقعد Standard في Business طلب الترقية إلى Premium. أما مشتركو Plus خارج تلك المناطق فيمكنهم تجربة العرض الاحتفالي حتى 60 دقيقة أسبوعياً بسرعة Default؛ وإذا لم يرقّوا خطتهم، ينتهي الوصول في ٢ يناير ٢٠٢٧ الساعة 10 صباحاً بتوقيت المحيط الهادئ.
  </p>
  <p>
    تصف WIRED الأداة بأنها متاحة على macOS وWindows لمشتركي خطة OpenAI بسعر 100 دولار شهرياً، بينما يمكن لمشتركي الخطة بسعر 20 دولاراً شهرياً تجربتها ساعة واحدة أسبوعياً حتى بداية السنة الجديدة. يُخصم الاستخدام من رصيد ChatGPT وCodex الحالي، حتى الاستماع في الخلفية يُحتسب ضمن الاستهلاك، لذا قد يستهلك تركها مفتوحة جزءاً من الرصيد. ويحصل مستخدمو Pro 500 أيضاً على مستوى Fastest الأسرع لكن الأعلى تكلفة.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما مخاوف الأمان والخصوصية المرتبطة بـSkydive؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يحتاج Skydive للعمل إلى صلاحيات واسعة: تسجيل الشاشة، والتحكم بإمكانية الوصول، والميكروفون إذا تحدثت معه. وعلى الرغم من إشادته بسرعته، يقول كاتب WIRED إنه لا ينصح القراء بتجربته نظراً لحجم طلبات الوصول. تقول OpenAI إن صور الشاشة والفيديو والصوت الخام لا تُخزَّن، لكن إذا رصدت فحوص الأمان مصدر قلق فقد تحتفظ بنصوص الطلبات وملخصات الشاشة وسجل الأفعال.
  </p>
  <p>
    التحذير ليس بلا سبب. الوكيل القادر على النقر في أي نافذة يملك فعلياً الصلاحيات نفسها التي تملكها أنت بالفأرة ولوحة المفاتيح: البريد الإلكتروني، والرسائل، والحسابات المصرفية، وملفات العمل، وإعدادات النظام. كتب Rogers أن كثرة طلبات الوصول التي وافق عليها أثناء الإعداد الأولي كانت كافية لإصابة محرر الأمن في WIRED بأزمة قلبية. وأشار أيضاً إلى نافذة البلوتوث العابرة التي نقر عليها Skydive قبل أن يلاحظها، ولهذا قد يحتاج المستخدم إلى إبطاء سرعة الأفعال أو المراقبة عن قرب.
  </p>
  <p>
    تقول OpenAI إن أنظمة الحماية لديها تفحص ما ينوي Skydive قوله أو فعله في الوقت الحقيقي، ويمكنها حجب الاستجابة أو إيقاف الفعل قبل حدوثه إذا بدا شيء غير آمن. ولإدخال المستخدم أولوية دائماً على إدخال الوكيل؛ فتحريك الفأرة يوقف Skydive أو يخفف سرعته، وإن كانت بعض الأفعال قد تستمر. وقبل أفعال معينة، مثل إرسال رسالة أو حذف ملفات نهائياً، يطلب منك المراجعة وينتظر بضع ثوانٍ. ويمكنك إيقاف المهمة بزر الإيقاف على الشاشة، أو بالضغط على Esc مرتين خلال ثانية على Mac، أو باختصار لوحة المفاتيح. ومع ذلك تنصح OpenAI بالبقاء قريباً ومراقبة ما يفعله.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا يعني Skydive للشركات والموظفين؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    بالنسبة للشركات، يُظهر Skydive أن وكلاء الذكاء الاصطناعي انتقلوا من الإجابة عن الأسئلة إلى تنفيذ العمل داخل التطبيقات الحقيقية. قبل السماح بهؤلاء الوكلاء، على المديرين تحديد المهام المسموحة والممنوعة، وتقليص الصلاحيات إلى الحد الأدنى، وطلب موافقة بشرية للأفعال غير القابلة للتراجع كالإرسال والدفع والحذف، وتدريب الموظفين على الإشراف.
  </p>
  <p>
    حتى وقت قريب كان الاستخدام المعتاد للذكاء الاصطناعي في العمل يتمثل في صياغة النصوص أو تحليل البيانات أو اقتراح الأفكار، بينما يبقى القرار والتنفيذ للإنسان. يغيّر Skydive هذه المعادلة: يستطيع الوكيل تنفيذ عدة خطوات داخل التطبيقات نفسها التي يجري فيها العمل اليومي، من ترتيب الملفات وملء النماذج إلى إعداد مسودة وإرسالها. هذا يمنح الفرق فرصة حقيقية للتخلص من الأعمال المتكررة، لكنه يحمل أيضاً مخاطر جديدة على البيانات والحسابات وثقة العملاء.
  </p>
  <p>
    النهج الأقل خطراً هو تصنيف المهام بحسب قابليتها للتراجع وحساسيتها. الأعمال القابلة للتراجع والمنخفضة الحساسية مثل البحث أو ترتيب المسودات مناسبة للتجريب؛ أما الأعمال غير القابلة للتراجع أو الحساسة مثل المدفوعات ورسائل العملاء وتغيير الصلاحيات وحذف البيانات فينبغي أن تبقى خارج سلطة الوكيل أو ألا تُنفَّذ إلا بموافقة بشرية صريحة. السياسة المكتوبة الواضحة، وتدريب الموظفين على مراجعة المخرجات، وتسجيل سجل الأفعال لا تقل أهمية عن اختيار الأداة. وإذا أردتم قياس جاهزية فريقكم، فإن <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">خدمات الذكاء الاصطناعي المؤسسية من DigiNoron</a> و<a href="/ar/services/corporate" class="text-indigo-700 underline font-semibold">دورات التدريب المؤسسي على الذكاء الاصطناعي</a> نقطة بداية عملية.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا يعلّمنا هذا الإطلاق عن مستقبل وكلاء استخدام الحاسوب؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تكتب WIRED أن Skydive يبدو مختلفاً بين إطلاقات الذكاء الاصطناعي هذا العام، وخطيراً في الوقت نفسه، وتتوقع ظهور نسخ مقلدة كثيرة منه العام المقبل. الدرس الأساسي للمؤسسات هو أنه مع تسارع الوكلاء تنتقل القيمة من كتابة الأوامر إلى الحوكمة والإشراف ووضع حدود واضحة، لا مجرد شراء الأداة الأسرع.
  </p>
  <p>
    يقول Rogers إن عام 2026 هيمنت عليه إطلاقات ذكاء اصطناعي بدت له مكررة إلى حد كبير، لكن Skydive يبدو مختلفاً: يدفع الحدود وهو خطير في اللحظة نفسها. ويقارنه بأدوات أخرى: فـAuto Browse من Google في Chrome كان قد اشترى له من Depop، وClaude Cowork من Anthropic رتّب له صور الشاشة المكدسة على سطح المكتب، لكن أياً منهما لم يدفع الحدود بالقدر نفسه. ويتوقع أن يُنسخ هذا الأسلوب من التفاعل سريعاً في البرمجيات الأخرى، مثل صيحة موضة.
  </p>
  <p>
    بالنسبة للمستخدم العادي، المهارة الجديدة الأهم هي الإشراف على الوكيل: اعرف الصلاحيات التي منحتها، واعرف ماذا يفعل الوكيل الآن، وأبطئه في المهام المهمة، واعرف كيف توقفه فوراً. وبالنسبة للمديرين، هذا الإطلاق تذكير بدرس رأيناه في ملفات أمنية أخرى: الأدوات الأقوى دون ضبط وشفافية تضخّم المخاطر أيضاً. لمقارنة وكلاء المتصفح اقرأوا مقال <a href="/ar/blog/gemini-chrome-ai-skills-browser-automation" class="text-indigo-700 underline font-semibold">مهارات الذكاء الاصطناعي لـGemini في Chrome</a>؛ ولمسار وكلاء سطح المكتب راجعوا <a href="/ar/blog/meta-muse-windows-ai-agent-expansion" class="text-indigo-700 underline font-semibold">وصول وكيل Meta Muse إلى Windows</a>؛ ولمخاطر أمن الوكلاء اقرأوا <a href="/ar/blog/tracebit-retro-games-honeypot-ai-hackers" class="text-indigo-700 underline font-semibold">فخ الألعاب القديمة لقراصنة الذكاء الاصطناعي</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">جدول مقارنة: Skydive مقابل الأجيال السابقة والأدوات المنافسة</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يقارن الجدول أربعة أجيال من وكلاء استخدام الحاسوب: ChatGPT Agent، وChatGPT Work، وأدوات منافسة مثل Auto Browse وClaude Cowork، وSkydive. المعايير مأخوذة من تقرير WIRED وإعلان OpenAI: طريقة رؤية الشاشة، والسرعة، وأبرز قيود أو مخاطر. لا يصلح أي منها للأعمال الحساسة دون إشراف بشري.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الأداة أو الجيل</th>
          <th class="p-3 text-right">كيف يرى الشاشة</th>
          <th class="p-3 text-right">نقطة القوة في التقارير</th>
          <th class="p-3 text-right">أبرز قيد أو خطر</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">ChatGPT Agent (صيف 2025)</td>
          <td class="p-3">التحكم بالمتصفح والنقر على الصفحة</td>
          <td class="p-3">وكيل عام مبكر لمهام الويب</td>
          <td class="p-3">في اختبار الشطرنج لدى WIRED نقر في أماكن خاطئة؛ جيل أقدم</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">ChatGPT Work (2026)</td>
          <td class="p-3">يفحص صور الشاشة للتحكم في سطح المكتب</td>
          <td class="p-3">قادر على العمل على الحاسوب والملفات الحقيقية</td>
          <td class="p-3">يقول كاتب WIRED إن التجربة لم تكن ثورية</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Auto Browse من Google وClaude Cowork</td>
          <td class="p-3">المتصفح أو سطح المكتب عبر قدراتهما الخاصة</td>
          <td class="p-3">الشراء من Depop وترتيب صور سطح المكتب</td>
          <td class="p-3">تقول WIRED إن أياً منهما لم يدفع الحدود مثل Skydive</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Skydive من OpenAI</td>
          <td class="p-3">فيديو حي لسطح المكتب كله وصوت مباشر</td>
          <td class="p-3">أسرع بأكثر من 10 أضعاف؛ نحو دقيقتين مقابل 11 في OSWorld 2.1</td>
          <td class="p-3">وصول واسع للشاشة والتطبيقات؛ يحتاج إشرافاً قريباً وضبطاً للأفعال الحساسة</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل أنتم مستعدون لإدخال وكلاء استخدام الحاسوب إلى مؤسستكم بأقل خطر؟</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">خمسة أخطاء شائعة مع Skydive ووكلاء استخدام الحاسوب</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الخلط بين السرعة والأمان</p>
      <p>النقر السريع يعني أن نوافذ عابرة، مثل طلب الوصول إلى البلوتوث، قد تُفتح وتُغلق قبل أن تنتبه. السرعة تجعل التحكم أصعب ولا تلغي الخطر؛ أبطئ الوكيل أو راقبه عن قرب في المهام المهمة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. منح كل الصلاحيات دفعة واحدة</p>
      <p>يحتاج Skydive إلى تسجيل الشاشة وإمكانية الوصول ليرى ويتصرف. امنح فقط الصلاحيات التي تتطلبها المهمة، وتجاوز الميكروفون إن لم تكن بحاجة إليه، واسحب الصلاحيات الإضافية لاحقاً من إعدادات النظام.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. ترك الوكيل ينفذ مهاماً غير قابلة للتراجع بلا مراقبة</p>
      <p>إرسال رسالة أو الدفع أو الشراء أو حذف ملف نهائياً أمور يصعب التراجع عنها. تقول OpenAI إن Skydive ينتظر بضع ثوانٍ للمراجعة قبل بعض الأفعال الحساسة، لكن سياسة المؤسسة يجب أن تشترط دائماً موافقة بشرية صريحة لهذه الخطوات.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. تجاهل البيانات المحتفظ بها</p>
      <p>تقول OpenAI إن الصور والفيديو والصوت الخام لا تُخزَّن، لكن إذا رصد فحص الأمان مصدر قلق فقد تحتفظ بنصوص الطلبات وملخصات الشاشة وسجل الأفعال. ضع ذلك في الحسبان عند التعامل مع بيانات الموظفين والعملاء الحساسة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. غياب السياسة والتدريب للموظفين</p>
      <p>إذا استخدم الموظفون وكيلاً شخصياً على حسابات العمل بلا إرشاد، تفقد المؤسسة السيطرة. قبل شراء أي خطة، حددوا من يحق له تفويض ماذا، وكيف تُراجع المخرجات، وأين تُسجَّل الأفعال. بلا هذه السياسة، تتحول أسرع أداة إلى أصل محفوف بالمخاطر.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">أسئلة البحث الصوتي الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو Skydive من OpenAI وماذا يفعل؟</p>
      <p>Skydive واجهة في تطبيق ChatGPT لسطح المكتب تنقر وتكتب على شاشة حاسوبك وتتنقل بين التطبيقات انطلاقاً من تعليمات منطوقة أو مكتوبة. ويمكنه العمل أسرع بأكثر من عشر مرات من قدرة OpenAI السابقة على استخدام الحاسوب.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل Skydive متاح على Windows؟</p>
      <p>نعم. أطلقته OpenAI أولاً في تطبيق ChatGPT لسطح المكتب على macOS في ١٤ ديسمبر ٢٠٢٦، وأعلنت في ١٨ ديسمبر توفره على Windows أيضاً. وعلى Mac يتطلب macOS 26 أو أحدث.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم تكلفة استخدام Skydive؟</p>
      <p>تقول WIRED إنه متاح لمشتركي خطة OpenAI بسعر 100 دولار شهرياً على Mac وWindows، بينما يمكن لمشتركي خطة 20 دولاراً شهرياً تجربته ساعة أسبوعياً حتى بداية السنة الجديدة. ويذكر مركز المساعدة أن خطط Pro 100 فما فوق خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا تشمله، وأن التجربة الاحتفالية تنتهي في ٢ يناير ٢٠٢٧.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل يسجّل Skydive فيديو لشاشتي؟</p>
      <p>تقول OpenAI إن الصور والفيديو وصوت الميكروفون لا تُخزَّن ولا تُحتفظ بها أثناء الاستخدام. لكن إذا رصدت فحوص الأمان مصدر قلق فقد تحتفظ بنصوص طلباتك، وملخص نصي لما كان على الشاشة، وسجل لأفعال Skydive.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">مستقبل العمل مع وكلاء الذكاء الاصطناعي يبدأ اليوم؛ جهّزوا فرقكم لاستخدامهم بأمان.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو Skydive؟</p>
      <p>Skydive واجهة OpenAI الجديدة في تطبيق ChatGPT لسطح المكتب. عند تلقي طلب منطوق أو مكتوب، يرى شاشة الحاسوب وينقر ويكتب داخل التطبيقات. وتقول OpenAI إنه أسرع بأكثر من 10 أضعاف من قدرتها السابقة على استخدام الحاسوب.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">متى أُطلق Skydive على Mac وWindows؟</p>
      <p>أُطلقت نسخة Mac في ١٤ ديسمبر ٢٠٢٦ لتطبيق ChatGPT لسطح المكتب، وأعلنت OpenAI في ١٨ ديسمبر ٢٠٢٦ توفر نسخة Windows. وعلى Mac يتطلب macOS 26 أو أحدث.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما الخطط التي تشمل Skydive؟</p>
      <p>وفق مركز مساعدة OpenAI، تشمله خطط Pro 100 وPro 200 وPro 500 خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، وكذلك مقعد Business Premium في أي مكان. ويمكن لمشتركي Plus خارج تلك المناطق تجربته حتى 60 دقيقة أسبوعياً خلال العرض الاحتفالي.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما أهم مخاوف الأمان في Skydive؟</p>
      <p>وصوله الواسع إلى الشاشة والتطبيقات والميكروفون إن فُعّل. فالوكيل القادر على النقر والكتابة يملك فعلياً صلاحية الوصول إلى بريدك ورسائلك وملفاتك وحساباتك. وعلى الرغم من إعجابه بسرعته، لا ينصح كاتب WIRED المستخدمين العاديين بتجربته دون حذر.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما البيانات التي يحتفظ بها Skydive؟</p>
      <p>تقول OpenAI إنها لا تخزّن الصور أو الفيديو أو صوت الميكروفون، لكنها قد تحتفظ بنصوص الطلبات أو الكلام، وملخص نصي لما كان على الشاشة، وسجل الأفعال إذا رصدت فحوص الأمان مصدر قلق.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق DigiNoron المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      يضم فريق DigiNoron المتخصص خبرة تتجاوز 5 سنوات في مشاريع ذكاء اصطناعي واقعية — من النفط والغاز ومنشآت المياه إلى الإدارة الحضرية وتجارة التجزئة الكبرى — وينتج مقالات ودورات تجهّز المديرين والموظفين والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق DigiNoron المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "ما هو Skydive؟",
        answer: "Skydive واجهة OpenAI الجديدة في تطبيق ChatGPT لسطح المكتب. عند تلقي طلب منطوق أو مكتوب، يرى شاشة الحاسوب وينقر ويكتب داخل التطبيقات. وتقول OpenAI إنه أسرع بأكثر من 10 أضعاف من قدرتها السابقة على استخدام الحاسوب."
      },
      {
        question: "متى أُطلق Skydive على Mac وWindows؟",
        answer: "أُطلقت نسخة Mac في ١٤ ديسمبر ٢٠٢٦ لتطبيق ChatGPT لسطح المكتب، وأعلنت OpenAI في ١٨ ديسمبر ٢٠٢٦ توفر نسخة Windows. وعلى Mac يتطلب macOS 26 أو أحدث."
      },
      {
        question: "ما الخطط التي تشمل Skydive؟",
        answer: "وفق مركز مساعدة OpenAI، تشمله خطط Pro 100 وPro 200 وPro 500 خارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، وكذلك مقعد Business Premium في أي مكان. ويمكن لمشتركي Plus خارج تلك المناطق تجربته حتى 60 دقيقة أسبوعياً خلال العرض الاحتفالي."
      },
      {
        question: "ما أهم مخاوف الأمان في Skydive؟",
        answer: "وصوله الواسع إلى الشاشة والتطبيقات والميكروفون إن فُعّل. فالوكيل القادر على النقر والكتابة يملك فعلياً صلاحية الوصول إلى بريدك ورسائلك وملفاتك وحساباتك. وعلى الرغم من إعجابه بسرعته، لا ينصح كاتب WIRED المستخدمين العاديين بتجربته دون حذر."
      },
      {
        question: "ما البيانات التي يحتفظ بها Skydive؟",
        answer: "تقول OpenAI إنها لا تخزّن الصور أو الفيديو أو صوت الميكروفون، لكنها قد تحتفظ بنصوص الطلبات أو الكلام، وملخص نصي لما كان على الشاشة، وسجل الأفعال إذا رصدت فحوص الأمان مصدر قلق."
      },
    ],
  },
};
