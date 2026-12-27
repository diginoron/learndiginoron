import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const geminiGemsToSkillsFreeEveryoneTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Gems Are Gone, Skills Are Here: How Gemini's Free Custom Skills Can Automate Your Work",
    excerpt: "Google replaced Gemini Gems with Skills, free for every user. Here is what changed, how to build and migrate Skills, and the mistakes to avoid.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Artificial Intelligence", "Google Gemini", "Gemini Skills", "Gems", "Productivity", "Enterprise AI"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>The core question:</strong> What changed in Gemini, and what does it mean for you? The short answer: Google has replaced Gems with Skills, reusable sets of instructions that live in any Gemini chat, can be summoned by typing "/" followed by the skill's name, load automatically when Gemini decides they are relevant, and can be stacked together. Skills are available to every Gemini user, paid or free. For personal accounts aged 18 and over, Gems became read-only on November 17, 2026 and were removed from Gemini Apps on December 17, 2026; Workspace and education accounts move in 2027. Sources: <a href="https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (December 26, 2026)</a> and <a href="https://support.google.com/gemini/answer/18560919?hl=en" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Google's official guide</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to turn your team's repetitive work into repeatable, controllable skills? Map the build and rollout of Skills with DigiNoron's consultants.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation &amp; Order
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Exactly Changed in Gemini?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Google has retired Gems and replaced them with Skills. Skills are reusable sets of instructions that live in any Gemini chat, can be summoned by typing "/" followed by the skill's name, load automatically when Gemini decides they are relevant, and can be stacked together. They are available to every Gemini user, on a paid plan or not.
  </p>
  <p>
    <a href="https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED reported on December 26, 2026</a> that Google has retired Gems and put Skills in their place. Gems arrived in August 2024 as "custom versions of Gemini"; they were exclusive to paying users at first and reached free accounts in March 2025. Each Gem sat in its own section of the navigation pane on mobile and the web, and creating a new one required the desktop web app.
  </p>
  <p>
    Skills began rolling out to personal accounts in November 2026. According to <a href="https://support.google.com/gemini/answer/18560919?hl=en" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Google's official help page</a>, Gems became read-only for personal accounts aged 18 and over on November 17, 2026, and were removed from Gemini Apps on December 17, 2026. Under-18 personal accounts move later; Workspace Business, Enterprise, and nonprofit accounts follow in March 2027, and Workspace Education in June 2027.
  </p>
  <p>
    For an ordinary reader, the important point is that Skills no longer live in a separate tab. They sit where you already talk to Gemini every day. That sounds like a small move, but it changes how you work with an AI assistant: from explaining the same task again and again to building it once and reusing it many times.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Is a Skill, and How Is It Different from a Gem?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    A Skill is a written set of instructions for a specific job: a name, a description, and a block of directions. Unlike a Gem, which lived in its own section, a Skill is present in every chat, can be triggered automatically, and several can be stacked in one conversation, such as an ideas Skill beside a report-writing Skill.
  </p>
  <p>
    At first glance, Skills and Gems are the same species: both are written as a name, a description, and a block of instructions. WIRED notes that the packaging around Skills sounds more technical, but it is not very different from a Gem. You might build a Skill that says "be my personal motivator and break tasks into small stages," or one that defines a fixed template for your team's weekly report.
  </p>
  <p>
    The real difference is where the tool lives and how it behaves. A Gem sat on its own shelf. A Skill is available in every conversation, can be called by typing "/" followed by its name (Google says "@" will replace the slash soon), and will load on its own when Gemini judges that your request calls for it. Several Skills can also be stacked in the same chat.
  </p>
  <p>
    Google's own examples are simple and practical: a Skill that examines a topic from several perspectives, or one that prepares a meeting with the same agenda, questions, and follow-ups every time. For a beginner, that means you do not need to wrestle with jargon such as "AI agent." You only need to describe a recurring task and the format you want clearly.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Do You Build Your First Skill?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Open Skills in Gemini and choose one of two routes: build it manually by typing a name, description, and instructions, or use "Create with Gemini," which asks for the Skill's goal, trigger keywords, and output rules in a conversation. Then test it on a real request and refine the instructions until the output matches the format you want.
  </p>
  <p>
    WIRED describes both routes. On the manual path, you choose Create manually in the Skills section and write the name, description, and instructions yourself. On the "Create with Gemini" path, a guided conversation starts and asks for the Skill's goal, the keywords that should trigger it, and the rules for the output. The result is a Skill ready to test, not a black box.
  </p>
  <p>
    The best instructions are usually short and specific. Google's guide offers three habits: state clearly when the Skill should be used, write only the rules that are unique to that job, and give one or two real examples of the output you expect. For a "meeting prep" Skill, for instance, write: when the user gives a topic or an agenda, return three sections, "Goal," "Key questions," and "Next actions," in no more than 15 lines.
  </p>
  <p>
    After you build it, try it on a real task: send a low-risk request, compare the output with your own template, and refine the instructions. If the Skill includes knowledge files, its folder name must match the Skill name, use lowercase letters, and separate words with hyphens. Google says you can also import skills made on other platforms by uploading a SKILL.md file, though for now that upload option is available on the web and in the Mac app.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Do You Move Old Gems into Skills?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Google will convert your Gems into Skills automatically, and sharing permissions carry over, but files and features do not all move. If a Gem matters, download its knowledge files, copy the name, description, and instructions into a new Skill, and test the output. Unsupported file types are dropped, and the file limit is 100 MB per Skill.
  </p>
  <p>
    For personal accounts aged 18 and over, Google's default deadline was December 17, 2026. If you had an important Gem and have not retrieved its files yet, start with Skills and any files you already saved. Google says your Gems convert automatically, but not every file or capability comes with them. Unsupported files are left out, and if a Gem's files exceed 100 MB, Google removes the largest files first.
  </p>
  <p>
    For a manual move, WIRED suggests this route: open the Gem, download the files under Knowledge, and put them all in one folder with a lowercase name and hyphens between words. Then open a new tab, go to Skills, click Create manually, and copy the name, description, and instructions. If you have files, use the three-dot menu beside the Skill and choose Download to get a zip containing SKILL.md, put that file in the same folder as your files, and upload the folder through Replace Skill.
  </p>
  <p>
    Several file types do not transfer from Gems to Skills: GitHub files, audio, video, legacy Office formats such as doc, xls, and ppt, and archives such as zip, tar, 7z, rar, and gz. The file limit is 100 MB per Skill. A Gem shared with you will appear as inactive on the Skills page under "All" after the move, and you will need to review and accept it. You can create as many Skills as you like, but only 100 can be active at once.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Limits Do Skills Have Today?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skills are not finished. When WIRED published its report, Skills could not yet be shared with other people or pull files from Google Drive or Gemini Notebook, though Google says those features are coming. Some Gem tools, including video and music creation, Canvas, Deep Research, and Guided Learning, do not yet work with Skills, and under-18 accounts move later.
  </p>
  <p>
    WIRED writes that Skills are live now, but Google has not yet added every feature Gems had. At the time of the report, you could not share a Skill with other people or add files from Google Drive or Gemini Notebook. Google told WIRED those features will move over in due course; its official help page likewise speaks of the "coming weeks."
  </p>
  <p>
    The second limit concerns tools. Skills work with some features, such as Connected Apps and Workspace apps, but do not yet work with Canvas or Deep Research. Google says most of the default tools available in Gems, including Create video, Create music, Canvas, Deep research, and Guided learning, do not yet work with Skills. So if your Skill depends on video generation or deep research, you still have to do that part separately.
  </p>
  <p>
    The third point concerns accounts. At launch, Skills were available to individuals aged 18 and over signed in to a personal Google Account, and Google says it will expand availability to work and school accounts. Under-18 personal accounts move later. For families and school leaders, that means planning for a gap of months before Skills reaches everyone.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Does This Change Mean for Teams and Non-Technical Users?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Skills shift AI work from writing a fresh prompt every time to building a repeatable operating instruction. For teams, a Skill should be defined like a written process: when it should trigger, what output it must produce, and who reviews that output. The real advantage is process discipline, not the promise of a magic skill.
  </p>
  <p>
    For a non-technical user, the appeal of Skills is that you no longer have to start from zero with Gemini every time. Write the right template once, then change only the topic or the data. For teams, the stakes are higher: a good Skill behaves like a working procedure, and it should be clear who wrote it, when it should run, where its output goes, and who approves that output.
  </p>
  <p>
    A few practical examples: a Skill that prepares the weekly meeting, a Skill that turns minutes into actions with owners and deadlines, a Skill that reviews a draft from three different angles, and a Skill that summarizes customer feedback in a fixed template. These are repetitive tasks whose manual setup takes time, and they are exactly where AI can offer genuine help.
  </p>
  <p>
    At the organizational level, Skills should be part of a clear process, not a collection of personal shortcuts. Before using one on real data, assign an owner to the Skill and a checklist for approving its output. Do not place confidential information in personal accounts, and take team training seriously. For an example of how Skills work in the browser, read <a href="/blog/gemini-chrome-ai-skills-browser-automation" class="text-indigo-700 underline font-semibold">Gemini Skills in Chrome</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Does Free Access to Skills Replace a Gemini Subscription?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Not necessarily. Skills is a shared feature available to all Gemini users, so it is not by itself a reason to buy or cancel a subscription. Other Gemini advantages, usage quotas, and advanced capabilities still depend on your plan and account. Skills only opens the customization layer to everyone.
  </p>
  <p>
    WIRED says plainly that Skills are available to every Gemini user, subscriber or not. That is good news for anyone who had been considering a subscription just for Gems or custom instructions. But Skills is only an instruction layer; the rest of Gemini, including more advanced models, usage quotas, and other features, still depends on your plan, region, and account type.
  </p>
  <p>
    For an individual, the advice is simple: build two or three real Skills on the free tier first and see how much of your repetitive work they remove; then decide whether to upgrade. For organizations, Workspace accounts move in March or June 2027, which gives you time to prepare usage policy, output ownership, and staff training before rollout.
  </p>
  <p>
    A useful question for judging any Skill is: "If this skill stopped working tomorrow, which part of the team's work would stop with it?" If it truly carries an important process, it needs an owner, a backup copy, and a human fallback. If it is only a colourful shortcut, it may not be worth investing in yet.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Comparison Table: Four Ways to Customize Gemini</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    To choose the right approach, compare four options: a one-off prompt, a legacy Gem, a free Skill, and a Skill wrapped in human review. The table below weighs access, automatic triggering, stackability, limits, and fit so you can match each method to the work in front of you.
  </p>
  <p>
    This comparison is based on WIRED's report and Google's official help pages as of December 2026. Because Skills is still changing, check the details for your plan and region again before making an organizational decision.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Method</th>
          <th class="p-3 text-left">How it works</th>
          <th class="p-3 text-left">Main strength</th>
          <th class="p-3 text-left">Main limitation</th>
          <th class="p-3 text-left">Best for</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">One-off prompt</td>
          <td class="p-3">You rewrite the instruction each time and keep the settings in your head</td>
          <td class="p-3">Fast, no setup, and fine for rare tasks</td>
          <td class="p-3">Low repeatability, wasted time, and dependent on the user's memory</td>
          <td class="p-3">One-time tasks and quick idea tests</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Legacy Gem</td>
          <td class="p-3">A custom Gemini in its own section, with saved instructions</td>
          <td class="p-3">A familiar structure and instructions you already wrote</td>
          <td class="p-3">Removed for personal accounts aged 18+ and being retired</td>
          <td class="p-3">Archives only, or Workspace accounts waiting for the 2027 move</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Free Skill</td>
          <td class="p-3">Reusable instructions in any chat, called with "/" or loaded automatically</td>
          <td class="p-3">Free for everyone, stackable, and present in the same chat</td>
          <td class="p-3">Sharing and Drive files are still incomplete; 100 active Skills maximum</td>
          <td class="p-3">Individual users and everyday recurring work</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Skill + human review</td>
          <td class="p-3">The Skill drafts or analyzes, and a human owner approves the output</td>
          <td class="p-3">Clear quality and accountability, suitable for sensitive data and decisions</td>
          <td class="p-3">Requires an owner, a written operating rule, and periodic review</td>
          <td class="p-3">Teams and organizations that need dependable output</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    For an occasional task, a plain prompt is enough. For recurring personal work, a free Skill offers the most convenience. When the output affects a customer, a regulator, or a major decision, add human review and a named owner.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to turn Skills from a personal shortcut into a secure, measurable organizational process? DigiNoron's team is ready to help.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Five Common Mistakes with Gemini Skills</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Thinking a Skill makes the model smarter</p>
      <p>A Skill is only a set of prewritten instructions; the model underneath does not change. If the instruction is vague, the output will be vague too. The right expectation is to raise quality through a clear goal, boundaries, and examples, not through a more technical label.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Abandoning old Gem files</p>
      <p>Not every Gem file or capability moves across. GitHub, audio, and video files, legacy Office formats, and archives are unsupported, and a Gem larger than 100 MB loses some files. If a Gem mattered, keep a backup and save its instructions separately.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Releasing one Skill to the whole team without an owner</p>
      <p>A Skill without an owner turns into a personal shortcut, and nobody notices when its output goes wrong. Give every Skill an owner, an approval checklist, and a schedule for periodic review, especially when its output reaches a customer or a manager.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Putting confidential data in a personal account</p>
      <p>Personal Skills are for individual use, and work and school accounts move later. Do not place confidential organizational data in a personal account. Until the Workspace transition arrives, follow your organization's data policy and approval path, and train the team.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Expecting every feature to be complete today</p>
      <p>At the time of WIRED's report, sharing a Skill and adding files from Google Drive or Gemini Notebook were not yet possible, and tools such as video creation, music creation, Canvas, Deep Research, and Guided Learning did not work with Skills. Treat Skills as part of your workflow and keep a fallback for unsupported jobs.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions (Voice Search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Where did Gems go, and when were they removed?</p>
      <p>For personal accounts aged 18 and over, Gems became read-only on November 17, 2026, and were removed from Gemini Apps on December 17, 2026. Workspace Business, Enterprise, and nonprofit accounts move in March 2027, Workspace Education in June 2027, and under-18 personal accounts move later.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Are Skills really free?</p>
      <p>Yes. WIRED says Skills are available to every Gemini user, paid or free. That does not erase the differences between plans: advanced models, usage quotas, and other capabilities still depend on your plan and account.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do I call a Skill in a chat?</p>
      <p>Type "/" followed by the Skill's name. Google says "@" will replace the slash soon. Gemini can also load a Skill automatically when it decides your request is related to it. You can combine several Skills in a single conversation.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is a Skill just a Gem with a new name?</p>
      <p>Not exactly. The main parts are the same: a name, a description, and instructions. But a Skill is present in every chat, can be triggered automatically, and can be stacked. On the other hand, some Gem tools and files do not yet work with Skills, and features such as sharing are still being completed.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Good skills grow out of good processes. Let's turn your team's repetitive work into dependable Skills.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">When were Gems removed?</p>
      <p>According to Google's help page, Gems became read-only for personal accounts aged 18 and over on November 17, 2026, and were removed from Gemini Apps on December 17, 2026. Workspace Business, Enterprise, and nonprofit accounts move in March 2027, Workspace Education in June 2027, and under-18 users at a later date.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is the main difference between Skills and Gems?</p>
      <p>Both are written as a name, a description, and instructions. But a Gem stays in its own section, while a Skill is available in every chat, can be called with "/" or loaded automatically, and several Skills can be stacked. Skills are available to every Gemini user, paid or free.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How do I manually turn an old Gem into a Skill?</p>
      <p>Download the Gem's knowledge files and put them in a folder with a lowercase name and hyphens. In the Skills section, click Create manually and copy the name, description, and instructions. If you have files, download the Skill to get its SKILL.md file, put that file with your files in the same folder, and upload it through Replace Skill.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What are the limits of Skills?</p>
      <p>Each Skill can hold up to 100 MB of files, and only 100 Skills can be active at once. GitHub, audio, video, legacy Office files, and archives are unsupported. Some tools, including video creation, music creation, Canvas, Deep Research, and Guided Learning, do not yet work with Skills, and sharing and Google Drive files are still being completed.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Are Skills free for everyone?</p>
      <p>Yes. WIRED says Skills are available to every Gemini user, whether they subscribe or not. Skills do not replace the whole subscription, however: advanced models, usage quotas, and other Gemini capabilities still depend on your plan, region, and account type.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      With more than five years of experience in real AI projects, from oil and gas and water utilities to urban management and large retail, the DigiNoron Specialist Team produces articles and courses that prepare managers, staff, and enthusiasts for informed decisions in the age of AI.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      { question: "When were Gems removed?", answer: "According to Google's help page, Gems became read-only for personal accounts aged 18 and over on November 17, 2026, and were removed from Gemini Apps on December 17, 2026. Workspace Business, Enterprise, and nonprofit accounts move in March 2027, Workspace Education in June 2027, and under-18 users at a later date." },
      { question: "What is the main difference between Skills and Gems?", answer: "Both are written as a name, a description, and instructions. But a Gem stays in its own section, while a Skill is available in every chat, can be called with \"/\" or loaded automatically, and several Skills can be stacked. Skills are available to every Gemini user, paid or free." },
      { question: "How do I manually turn an old Gem into a Skill?", answer: "Download the Gem's knowledge files and put them in a folder with a lowercase name and hyphens. In the Skills section, click Create manually and copy the name, description, and instructions. If you have files, download the Skill to get its SKILL.md file, put that file with your files in the same folder, and upload it through Replace Skill." },
      { question: "What are the limits of Skills?", answer: "Each Skill can hold up to 100 MB of files, and only 100 Skills can be active at once. GitHub, audio, video, legacy Office files, and archives are unsupported. Some tools, including video creation, music creation, Canvas, Deep Research, and Guided Learning, do not yet work with Skills, and sharing and Google Drive files are still being completed." },
      { question: "Are Skills free for everyone?", answer: "Yes. WIRED says Skills are available to every Gemini user, whether they subscribe or not. Skills do not replace the whole subscription, however: advanced models, usage quotas, and other Gemini capabilities still depend on your plan, region, and account type." },
    ],
  },
  ar: {
    title: "رحيل Gems ووصول Skills المجانية: كيف تؤتمت مهارات Gemini عملك اليوم؟",
    excerpt: "استبدلت Google أداة Gems بمهارات Skills المجانية لكل مستخدمي Gemini. تعرّف إلى الفرق، وطريقة بناء مهارة ونقل Gems القديمة، والأخطاء التي يجب تجنّبها.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["الذكاء الاصطناعي", "Google Gemini", "مهارات Gemini", "Gems", "الإنتاجية", "الذكاء الاصطناعي للمؤسسات"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الجواب السريع:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>السؤال الأساسي:</strong> ما الذي تغيّر في Gemini، وماذا يعني ذلك لك؟ الجواب المختصر: أزالت Google أداة Gems واستبدلتها بمهارات Skills، وهي مجموعات تعليمات قابلة لإعادة الاستخدام يمكن استدعاؤها في أي محادثة مع Gemini، وتعمل تلقائياً عند الحاجة، ويمكن الجمع بين أكثر من مهارة. Skills متاحة لكل مستخدمي Gemini، سواء كانوا يدفعون اشتراكاً أم لا. أصبحت Gems للقراءة فقط في ١٧ نوفمبر ٢٠٢٦، ثم أُزيلت من تطبيقات Gemini في ١٧ ديسمبر ٢٠٢٦ للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر؛ أما حسابات العمل والتعليم فتنتقل في ٢٠٢٧. المصدران: <a href="https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (٢٦ ديسمبر ٢٠٢٦)</a> و<a href="https://support.google.com/gemini/answer/18560919?hl=en" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">دليل Google الرسمي</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريد تحويل الأعمال المتكررة في فريقك إلى مهارات قابلة للتكرار والمراقبة؟ راجع مع مستشاري ديجي نورون مسار بناء Skills وتشغيلها.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة وطلب
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما الذي تغيّر في Gemini بالضبط؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أزالت Google أداة Gems واستبدلتها بمهارات Skills. Skills مجموعات تعليمات قابلة لإعادة الاستخدام تعيش داخل أي محادثة Gemini، ويمكن استدعاؤها بكتابة «/» ثم اسم المهارة، وتُحمَّل تلقائياً عندما ترى Gemini أنها مناسبة، ويمكن تركيب أكثر من مهارة معاً. وهي متاحة لكل مستخدمي Gemini، مشتركاً كان أم لا.
  </p>
  <p>
    كتبت <a href="https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED في تقريرها بتاريخ ٢٦ ديسمبر ٢٠٢٦</a> أن Google أزالت Gems ووضعت Skills مكانها. ظهرت Gems في أغسطس ٢٠٢٤ بوصفها «نسخاً مخصصة من Gemini»؛ كانت حصراً على المشتركين في البداية، ثم وصلت إلى الحسابات المجانية في مارس ٢٠٢٥. وكان لكل Gem قسم خاص في لوحة التنقل على الهاتف والويب، ولم يكن إنشاء Gem جديدة ممكناً إلا من تطبيق الويب على سطح المكتب.
  </p>
  <p>
    بدأت Skills تصل إلى الحسابات الشخصية في نوفمبر ٢٠٢٦. ووفقاً <a href="https://support.google.com/gemini/answer/18560919?hl=en" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">لصفحة المساعدة الرسمية من Google</a>، أصبحت Gems للقراءة فقط للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر في ١٧ نوفمبر ٢٠٢٦، ثم أُزيلت من تطبيقات Gemini في ١٧ ديسمبر ٢٠٢٦. وتنتقل حسابات من هم دون ١٨ لاحقاً؛ أما حسابات Workspace للأعمال والمؤسسات والمنظمات غير الربحية فتنتقل في مارس ٢٠٢٧، وحسابات التعليم في يونيو ٢٠٢٧.
  </p>
  <p>
    النقطة المهمة للقارئ العادي هي أن Skills لم تعد تسكن في تبويب منفصل، بل صارت في المكان الذي تتحدث فيه مع Gemini كل يوم. قد تبدو الخطوة صغيرة، لكنها تغيّر طريقة العمل مع مساعد الذكاء الاصطناعي: من شرح المهمة نفسها في كل مرة إلى بنائها مرة واحدة وإعادة استخدامها مرات كثيرة.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما هي Skills وما الفرق بينها وبين Gems؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    المهارة مجموعة مكتوبة من التعليمات لمهمة محددة: اسم، ووصف، وكتلة توجيهات. وعلى عكس Gem الذي كان يعيش في قسم خاص، فإن Skill حاضرة في كل محادثة، ويمكن تفعيلها تلقائياً، ويمكن تركيب عدة مهارات في محادثة واحدة، مثل مهارة لأفكار المحتوى إلى جانب مهارة لكتابة التقارير.
  </p>
  <p>
    في النظرة الأولى تبدو Skills وGems من النوع نفسه: كلتاهما تُكتب باسم ووصف وكتلة من التعليمات. تقول WIRED إن تغليف Skills يبدو أكثر تقنية، لكنه لا يختلف كثيراً عن Gem. يمكنك مثلاً بناء مهارة تقول: «كن محفزي الشخصي وقسّم المهام إلى مراحل صغيرة»، أو مهارة تحدد قالباً ثابتاً للتقرير الأسبوعي لفريقك.
  </p>
  <p>
    الفرق الحقيقي في مكان الحضور وسلوك الأداة. كانت Gem تجلس في رف خاص بها، أما Skill فهي متاحة في كل محادثة، ويمكن استدعاؤها بكتابة «/» ثم اسمها (تقول Google إن «@» سيحل محل الشرطة قريباً)، وتُحمَّل من تلقاء نفسها عندما ترى Gemini أن طلبك يحتاج إليها. ويمكن أيضاً تركيب أكثر من Skill في المحادثة نفسها.
  </p>
  <p>
    أمثلة Google نفسها بسيطة وعملية: مهارة تنظر إلى موضوع من زوايا متعددة، أو مهارة تحضّر اجتماعاً بالجدول والأسئلة والمتابعات نفسها في كل مرة. وبالنسبة للمستخدم الجديد، هذا يعني أنه لا يحتاج إلى الخوض في مصطلحات مثل «وكيل الذكاء الاصطناعي»؛ يكفي أن يصف مهمة متكررة والقالب الذي يريده بوضوح.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف نبني أول Skill لنا؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    افتح قسم Skills في Gemini واختر أحد طريقين: البناء اليدوي بكتابة الاسم والوصف والتعليمات، أو «الإنشاء مع Gemini» حيث يسألك في محادثة عن هدف المهارة والكلمات المفتاحية التي تفعّلها وقواعد المخرجات. بعد ذلك اختبرها على طلب حقيقي وعدّل التعليمات حتى يصل الناتج إلى القالب الذي تريده.
  </p>
  <p>
    تشرح WIRED المسارين. في الطريق اليدوي تختار Create manually في قسم Skills وتكتب الاسم والوصف والتعليمات بنفسك. وفي طريق «الإنشاء مع Gemini» تبدأ محادثة موجهة تسألك عن هدف المهارة والكلمات المفتاحية التي يجب أن تفعّلها وقواعد المخرجات. والنتيجة مهارة جاهزة للاختبار، لا صندوقاً أسود.
  </p>
  <p>
    أفضل التعليمات عادة قصيرة ومحددة. يقدم دليل Google ثلاث نصائح: اذكر بدقة متى يجب استخدام المهارة، واكتب فقط القواعد الخاصة بتلك المهمة، وأعطِ مثالاً أو مثالين واقعيين على الناتج المطلوب. لمهارة «تحضير الاجتماع»، مثلاً، اكتب: عندما يعطيك المستخدم موضوعاً أو جدول أعمال، أعد ثلاثة أقسام هي «الهدف» و«الأسئلة الرئيسية» و«الخطوات التالية» في ١٥ سطراً كحد أقصى.
  </p>
  <p>
    بعد بنائها، جرّبها على مهمة واقعية: أرسل طلباً منخفض المخاطر، وقارن الناتج بقالبك، وعدّل التعليمات. وإذا كانت المهارة تتضمن ملفات معرفة، فيجب أن يطابق اسم المجلد اسم المهارة، وأن يكون بأحرف إنجليزية صغيرة مع شرطات بين الكلمات. تقول Google إنه يمكنك أيضاً استيراد مهارات صنعتها على منصات أخرى برفع ملف SKILL.md، لكن هذا الخيار متاح حالياً في نسخة الويب وتطبيق Mac فقط.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف ننقل أدوات Gem القديمة إلى Skills؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    ستحوّل Google أدوات Gems تلقائياً إلى Skills، وتنتقل أذونات المشاركة معها، لكن الملفات والميزات لا تنتقل كلها. إذا كانت لديك Gem مهمة فحمّل ملفات المعرفة الخاصة بها، وانسخ الاسم والوصف والتعليمات إلى Skill جديدة، واختبر الناتج. الملفات غير المدعومة تُستبعد، والحد الأقصى ١٠٠ ميغابايت لكل Skill.
  </p>
  <p>
    بالنسبة للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر، كان الموعد الافتراضي لدى Google هو ١٧ ديسمبر ٢٠٢٦. إذا كانت لديك Gem مهمة ولم تسترجع ملفاتها بعد، فابدأ بقسم Skills وأي ملفات حفظتها مسبقاً. تقول Google إن أدوات Gems تتحول تلقائياً، لكن ليست كل ملفاتها وقدراتها تنتقل معها. تُستبعد الملفات غير المدعومة، وإذا تجاوزت ملفات Gem حد ١٠٠ ميغابايت فإن Google تزيل أكبر الملفات أولاً.
  </p>
  <p>
    للنقل اليدوي، تقترح WIRED هذا المسار: افتح Gem وحمّل الملفات الموجودة تحت Knowledge، وضعها كلها في مجلد واحد باسم إنجليزي صغير مع شرطات بين الكلمات. ثم افتح تبويباً جديداً واذهب إلى Skills واضغط Create manually وانسخ الاسم والوصف والتعليمات. وإذا كانت لديك ملفات، فاستخدم قائمة النقاط الثلاث بجوار Skill واختر Download للحصول على ملف مضغوط يحتوي SKILL.md، وضع الملف مع ملفاتك في المجلد نفسه، ثم ارفع المجلد عبر Replace Skill.
  </p>
  <p>
    عدة أنواع من الملفات لا تنتقل من Gems إلى Skills: ملفات GitHub، والصوت، والفيديو، وصيغ Office القديمة مثل doc وxls وppt، والأرشيفات مثل zip وtar و7z وrar وgz. والحد الأقصى لملفات كل Skill هو ١٠٠ ميغابايت. أما Gem التي شاركها معك شخص آخر فستظهر بعد الانتقال غير نشطة في صفحة Skills تحت قسم «All»، وستحتاج إلى مراجعتها وقبولها. يمكنك إنشاء عدد كبير من المهارات، لكن ١٠٠ مهارة فقط يمكن أن تكون نشطة في الوقت نفسه.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما القيود الحالية في Skills؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    لم تكتمل Skills بعد. فحين نشرت WIRED تقريرها، لم يكن ممكناً بعد مشاركة Skills مع الآخرين أو جلب ملفات من Google Drive أو Gemini Notebook، وإن كانت Google تقول إن هذه الميزات قادمة. كذلك لا تعمل بعض أدوات Gems مثل إنشاء الفيديو والموسيقى وCanvas وDeep Research وGuided Learning مع Skills حتى الآن، ووصول الحسابات الشخصية لمن هم دون ١٨ سيتأخر.
  </p>
  <p>
    تكتب WIRED أن Skills تعمل الآن، لكن Google لم تضف إليها بعد كل ميزة كانت في Gems. ففي وقت نشر التقرير، لم يكن ممكناً مشاركة Skill مع الآخرين ولا إضافة ملفات من Google Drive أو Gemini Notebook. وقالت Google لـ WIRED إن هذه الميزات ستنتقل في الوقت المناسب؛ كما تتحدث صفحة المساعدة الرسمية عن «الأسابيع المقبلة».
  </p>
  <p>
    القيد الثاني يتعلق بالأدوات. تعمل Skills مع بعض الميزات مثل Connected Apps وتطبيقات Workspace، لكنها لا تعمل حالياً مع Canvas وDeep Research. وتقول Google إن معظم الأدوات الافتراضية التي كانت متاحة في Gems، ومنها Create video وCreate music وCanvas وDeep research وGuided learning، لا تعمل بعد مع Skills. لذا إذا كانت مهارتك تعتمد على إنشاء الفيديو أو البحث العميق، فعليك إنجاز ذلك الجزء بشكل منفصل حالياً.
  </p>
  <p>
    النقطة الثالثة تتعلق بالحسابات. عند الإطلاق، كانت Skills متاحة للأفراد في سن ١٨ عاماً فأكثر المسجلين في حساب Google شخصي، وتقول Google إنها ستوسّع التوفر ليشمل حسابات العمل والمدرسة. أما الحسابات الشخصية لمن هم دون ١٨ فستنتقل لاحقاً. وبالنسبة للعائلات ومديري المدارس، يعني ذلك التخطيط لفجوة قد تمتد أشهراً قبل وصول Skills إلى الجميع.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا يعني هذا التغيير للفرق والمستخدمين غير التقنيين؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تنقل Skills العمل بالذكاء الاصطناعي من كتابة أمر جديد في كل مرة إلى بناء تعليمات تشغيل قابلة للتكرار. وبالنسبة للفرق، يجب تعريف المهارة كإجراء مكتوب: متى تعمل، وما المخرج المطلوب، ومن يراجعه. الميزة الحقيقية هي انضباط العملية، لا وعد «مهارة سحرية» تحل كل شيء.
  </p>
  <p>
    بالنسبة للمستخدم غير التقني، تكمن جاذبية Skills في أنك لم تعد مضطراً إلى البدء من الصفر مع Gemini في كل مرة. اكتب القالب الصحيح مرة واحدة، ثم غيّر الموضوع أو البيانات فقط. أما بالنسبة للفرق فالرهان أكبر: المهارة الجيدة تتصرف مثل إجراء عمل، ويجب أن يكون واضحاً من كتبها ومتى تُشغَّل وإلى أين يذهب ناتجها ومن يعتمده.
  </p>
  <p>
    بعض الأمثلة العملية: مهارة تحضّر الاجتماع الأسبوعي، ومهارة تحوّل محضر الاجتماع إلى إجراءات لها مسؤولون ومواعيد، ومهارة تراجع مسودة من ثلاث زوايا مختلفة، ومهارة تلخص ملاحظات العملاء في قالب ثابت. هذه مهام متكررة يستهلك إعدادها يدوياً وقتاً طويلاً، وهي بالضبط المجال الذي يمكن للذكاء الاصطناعي أن يقدم فيه مساعدة حقيقية.
  </p>
  <p>
    على مستوى المؤسسة، يجب أن تكون Skills جزءاً من عملية واضحة، لا مجموعة اختصارات شخصية. قبل استخدامها على بيانات حقيقية، حدد مسؤولاً لكل Skill وقائمة تحقق لاعتماد الناتج. لا تضع معلومات سرية في الحسابات الشخصية، وخذ تدريب الفريق على محمل الجد؛ وللاطلاع على مثال لاستخدام Skills في المتصفح اقرأ مقال <a href="/ar/blog/gemini-chrome-ai-skills-browser-automation" class="text-indigo-700 underline font-semibold">مهارات Gemini في Chrome</a>.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">هل تغني Skills المجانية عن الاشتراك في Gemini؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    ليس بالضرورة. Skills ميزة مشتركة متاحة لكل مستخدمي Gemini، وليست وحدها سبباً كافياً للاشتراك أو إلغائه. فالمزايا الأخرى في Gemini وحصص الاستخدام والقدرات المتقدمة ما زالت تعتمد على خطتك وحسابك. Skills تفتح طبقة التخصيص للجميع فقط، ولا تلغي الفروق بين الخطط.
  </p>
  <p>
    تقول WIRED صراحة إن Skills متاحة لكل مستخدمي Gemini، سواء كانوا مشتركين أم لا. وهذا خبر جيد لكل من كان يفكر في الاشتراك فقط من أجل Gems أو التعليمات المخصصة. لكن Skills ليست سوى طبقة تعليمات؛ أما بقية Gemini، بما فيها النماذج الأكثر تقدماً وحصص الاستخدام والميزات الأخرى، فما زالت تعتمد على خطتك ومنطقتك ونوع حسابك.
  </p>
  <p>
    بالنسبة للفرد، النصيحة بسيطة: ابنِ أولاً مهارتين أو ثلاث مهارات حقيقية في النسخة المجانية ولاحظ كم من أعمالك المتكررة تختفي؛ ثم قرر ما إذا كنت سترتقي بالاشتراك. أما بالنسبة للمؤسسات، فحسابات Workspace تنتقل في مارس أو يونيو ٢٠٢٧، وهذه فرصة لإعداد سياسة الاستخدام وملكية المخرجات وتدريب الموظفين قبل التعميم.
  </p>
  <p>
    سؤال مفيد لقياس قيمة أي Skill هو: «إذا توقفت هذه المهارة عن العمل غداً، فأي جزء من عمل الفريق سيتوقف معها؟» إذا كانت تحمل فعلاً عملية مهمة، فهي تحتاج إلى مسؤول ونسخة احتياطية وبديل بشري. وإذا كانت مجرد اختصار لامع، فربما لا تستحق الاستثمار بعد.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">جدول المقارنة: أربع طرق لتخصيص Gemini</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    لاختيار الطريقة الأنسب لعملك، قارن أربعة خيارات عملية: أمر يُكتب مرة واحدة، وGem قديمة، وSkill مجانية، وSkill محاطة بمراجعة بشرية. يزن الجدول أدناه الوصول والتفعيل التلقائي وإمكان تركيب المهارات والقيود ومدى الملاءمة، حتى تختار لكل مهمة الطريقة التي تناسب فريقك في عملك.
  </p>
  <p>
    تستند هذه المقارنة إلى تقرير WIRED وصفحات المساعدة الرسمية من Google في ديسمبر ٢٠٢٦. ولأن Skills ما زالت تتغير، راجع تفاصيل خطتك ومنطقتك مرة أخرى قبل اتخاذ قرار مؤسسي.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الطريقة</th>
          <th class="p-3 text-right">كيف تعمل؟</th>
          <th class="p-3 text-right">أهم ميزة</th>
          <th class="p-3 text-right">القيود الرئيسية</th>
          <th class="p-3 text-right">الأنسب لمن؟</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">أمر يُكتب مرة واحدة</td>
          <td class="p-3">تعيد كتابة التعليمات كل مرة وتحتفظ بالإعدادات في ذاكرتك</td>
          <td class="p-3">سريع، بلا إعداد، ومناسب للمهام النادرة</td>
          <td class="p-3">قابلية تكرار منخفضة، وهدر للوقت، واعتماد على ذاكرة المستخدم</td>
          <td class="p-3">المهام لمرة واحدة والاختبار السريع للأفكار</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Gem قديمة</td>
          <td class="p-3">نسخة مخصصة من Gemini في قسم خاص، مع تعليمات محفوظة</td>
          <td class="p-3">بنية مألوفة وتعليمات جاهزة سبق أن كتبتها</td>
          <td class="p-3">أُزيلت للحسابات الشخصية في سن ١٨ عاماً فأكثر وهي في طريقها للتقاعد</td>
          <td class="p-3">الأرشيف فقط، أو حسابات Workspace بانتظار انتقال ٢٠٢٧</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Skill مجانية</td>
          <td class="p-3">تعليمات قابلة لإعادة الاستخدام في أي محادثة، تُستدعى بـ«/» أو تُحمَّل تلقائياً</td>
          <td class="p-3">مجانية للجميع، قابلة للتركيب، وحاضرة في المحادثة نفسها</td>
          <td class="p-3">المشاركة وملفات Drive لم تكتمل بعد؛ والحد الأقصى ١٠٠ مهارة نشطة</td>
          <td class="p-3">الأفراد والأعمال المتكررة اليومية</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Skill مع مراجعة بشرية</td>
          <td class="p-3">المهارة تعدّ المسودة أو التحليل، والمالك البشري يعتمد الناتج</td>
          <td class="p-3">جودة ومساءلة أوضح، ومناسبة للبيانات والقرارات الحساسة</td>
          <td class="p-3">تحتاج إلى مسؤول وإجراء مكتوب ومراجعة دورية</td>
          <td class="p-3">الفرق والمؤسسات التي تحتاج إلى ناتج موثوق</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    للمهمة العابرة يكفي أمر عادي. وللعمل الشخصي المتكرر تقدم Skill مجانية أكبر قدر من الراحة. أما عندما يؤثر الناتج في عميل أو جهة تنظيمية أو قرار كبير، فأضف مراجعة بشرية ومالكاً محدداً بالاسم.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريد تحويل Skills من اختصار شخصي إلى إجراء مؤسسي آمن وقابل للقياس؟ فريق ديجي نورون إلى جانبك.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">خمسة أخطاء شائعة في استخدام Skills</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الاعتقاد بأن Skill تجعل النموذج أذكى</p>
      <p>المهارة ليست إلا مجموعة تعليمات مكتوبة مسبقاً؛ والنموذج الذي يعمل تحتها لا يتغير. إذا كانت التعليمات غامضة، سيظل الناتج غامضاً. التوقع الصحيح هو رفع الجودة عبر هدف واضح وحدود ومثال، لا عبر اسم أكثر تقنية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. هجر ملفات Gem القديمة</p>
      <p>ليست كل ملفات Gems وقدراتها تنتقل. ملفات GitHub والصوت والفيديو وصيغ Office القديمة والأرشيفات غير مدعومة، وGem التي تتجاوز ١٠٠ ميغابايت تفقد بعض ملفاتها. إذا كانت لديك Gem مهمة، فاحفظ نسخة احتياطية من ملفاتها وتعليماتها بشكل منفصل.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. إطلاق Skill واحدة للفريق كله بلا مسؤول</p>
      <p>المهارة بلا مسؤول تتحول إلى اختصار شخصي، ولن يلاحظ أحد عندما يفسد ناتجها. حدد لكل Skill مسؤولاً وقائمة تحقق للاعتماد وموعداً للمراجعة الدورية، خصوصاً عندما يصل الناتج إلى عميل أو مدير.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. وضع بيانات سرية في حساب شخصي</p>
      <p>Skills الشخصية للاستخدام الفردي، وحسابات العمل والمدرسة تنتقل لاحقاً. لا تضع بيانات المؤسسة السرية في حساب شخصي. وإلى أن يحين انتقال Workspace، التزم بسياسة البيانات ومسار الاعتماد في مؤسستك، ودرّب الفريق.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. توقع اكتمال كل الميزات من اليوم</p>
      <p>في وقت نشر تقرير WIRED، لم يكن ممكناً بعد مشاركة Skill ولا إضافة ملفات من Google Drive أو Gemini Notebook، ولم تكن أدوات مثل إنشاء الفيديو والموسيقى وCanvas وDeep Research وGuided Learning تعمل مع Skills. اعتبر Skills جزءاً من سير العمل، واحتفظ ببديل للمهام غير المدعومة.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">أسئلة متكررة (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">إلى أين ذهبت Gems ومتى أُزيلت؟</p>
      <p>بالنسبة للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر، أصبحت Gems للقراءة فقط في ١٧ نوفمبر ٢٠٢٦، ثم أُزيلت من تطبيقات Gemini في ١٧ ديسمبر ٢٠٢٦. وتنتقل حسابات Workspace للأعمال والمؤسسات والمنظمات غير الربحية في مارس ٢٠٢٧، وحسابات التعليم في يونيو ٢٠٢٧، ومن هم دون ١٨ لاحقاً.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل Skills مجانية فعلاً؟</p>
      <p>نعم. تقول WIRED إن Skills متاحة لكل مستخدمي Gemini، مشتركين أو غير مشتركين. لكن ذلك لا يلغي الفروق بين الخطط؛ فالنماذج المتقدمة وحصص الاستخدام والقدرات الأخرى ما زالت تعتمد على خطتك وحسابك.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف أستدعي Skill في المحادثة؟</p>
      <p>اكتب «/» ثم اسم المهارة. وتقول Google إن «@» سيحل محل الشرطة قريباً. ويمكن لـ Gemini أيضاً تحميل المهارة تلقائياً عندما يرى أن طلبك مرتبط بها. ويمكنك الجمع بين عدة مهارات في المحادثة نفسها.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل Skill مجرد Gem باسم جديد؟</p>
      <p>ليس تماماً. الأجزاء الأساسية واحدة: الاسم والوصف والتعليمات. لكن Skill حاضرة في كل محادثة، ويمكن تفعيلها تلقائياً وتركيبها مع غيرها. في المقابل، بعض أدوات Gems وملفاتها لا تعمل بعد مع Skills، وميزات مثل المشاركة ما زالت قيد الاستكمال.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">المهارة الجيدة تبدأ من عملية جيدة. لنحوّل أعمال فريقك المتكررة إلى Skills موثوقة.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">أسئلة شائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">متى أُزيلت Gems؟</p>
      <p>وفقاً لصفحة مساعدة Google، أصبحت Gems للقراءة فقط للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر في ١٧ نوفمبر ٢٠٢٦، ثم أُزيلت من تطبيقات Gemini في ١٧ ديسمبر ٢٠٢٦. وتنتقل حسابات Workspace للأعمال والمؤسسات والمنظمات غير الربحية في مارس ٢٠٢٧، وحسابات التعليم في يونيو ٢٠٢٧، ومن هم دون ١٨ في موعد لاحق.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما الفرق الرئيسي بين Skills وGems؟</p>
      <p>كلتاهما تُكتب باسم ووصف وتعليمات. لكن Gem تبقى في قسمها الخاص، بينما Skill متاحة في كل محادثة، ويمكن استدعاؤها بـ«/» أو تحميلها تلقائياً، ويمكن تركيب عدة مهارات معاً. وSkills متاحة لكل مستخدمي Gemini، مشتركين أو غير مشتركين.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كيف أحوّل Gem قديمة يدوياً إلى Skill؟</p>
      <p>حمّل ملفات المعرفة الخاصة بـ Gem وضعها في مجلد باسم إنجليزي صغير مع شرطات. في قسم Skills اضغط Create manually وانسخ الاسم والوصف والتعليمات. وإذا كانت لديك ملفات، فحمّل Skill للحصول على ملف SKILL.md، وضعه مع ملفاتك في المجلد نفسه، ثم ارفع المجلد عبر Replace Skill.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما حدود Skills؟</p>
      <p>يمكن أن يحتوي كل Skill على ملفات حتى ١٠٠ ميغابايت، ولا يمكن أن تعمل أكثر من ١٠٠ مهارة في الوقت نفسه. ملفات GitHub والصوت والفيديو وصيغ Office القديمة والأرشيفات غير مدعومة. كذلك لا تعمل بعض الأدوات مثل إنشاء الفيديو والموسيقى وCanvas وDeep Research وGuided Learning مع Skills بعد، والمشاركة وملفات Google Drive ما زالت قيد الاستكمال.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل Skills مجانية للجميع؟</p>
      <p>نعم. تقول WIRED إن Skills متاحة لكل مستخدمي Gemini، سواء اشتركوا أم لا. لكن Skills لا تستبدل الاشتراك كله؛ فالنماذج المتقدمة وحصص الاستخدام وبقية قدرات Gemini ما زالت تعتمد على خطتك ومنطقتك ونوع حسابك.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      يمتلك فريق ديجي نورون المتخصص أكثر من ٥ سنوات من الخبرة في مشاريع الذكاء الاصطناعي الواقعية، من النفط والغاز ومنشآت المياه إلى إدارة المدن وتجارة التجزئة الكبيرة، وينتج مقالات ودورات تُعدّ المديرين والموظفين والمهتمين لقرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      { question: "متى أُزيلت Gems؟", answer: "وفقاً لصفحة مساعدة Google، أصبحت Gems للقراءة فقط للحسابات الشخصية لمن هم في سن ١٨ عاماً فأكثر في ١٧ نوفمبر ٢٠٢٦، ثم أُزيلت من تطبيقات Gemini في ١٧ ديسمبر ٢٠٢٦. وتنتقل حسابات Workspace للأعمال والمؤسسات والمنظمات غير الربحية في مارس ٢٠٢٧، وحسابات التعليم في يونيو ٢٠٢٧، ومن هم دون ١٨ في موعد لاحق." },
      { question: "ما الفرق الرئيسي بين Skills وGems؟", answer: "كلتاهما تُكتب باسم ووصف وتعليمات. لكن Gem تبقى في قسمها الخاص، بينما Skill متاحة في كل محادثة، ويمكن استدعاؤها بـ«/» أو تحميلها تلقائياً، ويمكن تركيب عدة مهارات معاً. وSkills متاحة لكل مستخدمي Gemini، مشتركين أو غير مشتركين." },
      { question: "كيف أحوّل Gem قديمة يدوياً إلى Skill؟", answer: "حمّل ملفات المعرفة الخاصة بـ Gem وضعها في مجلد باسم إنجليزي صغير مع شرطات. في قسم Skills اضغط Create manually وانسخ الاسم والوصف والتعليمات. وإذا كانت لديك ملفات، فحمّل Skill للحصول على ملف SKILL.md، وضعه مع ملفاتك في المجلد نفسه، ثم ارفع المجلد عبر Replace Skill." },
      { question: "ما حدود Skills؟", answer: "يمكن أن يحتوي كل Skill على ملفات حتى ١٠٠ ميغابايت، ولا يمكن أن تعمل أكثر من ١٠٠ مهارة في الوقت نفسه. ملفات GitHub والصوت والفيديو وصيغ Office القديمة والأرشيفات غير مدعومة. كذلك لا تعمل بعض الأدوات مثل إنشاء الفيديو والموسيقى وCanvas وDeep Research وGuided Learning مع Skills بعد، والمشاركة وملفات Google Drive ما زالت قيد الاستكمال." },
      { question: "هل Skills مجانية للجميع؟", answer: "نعم. تقول WIRED إن Skills متاحة لكل مستخدمي Gemini، سواء اشتركوا أم لا. لكن Skills لا تستبدل الاشتراك كله؛ فالنماذج المتقدمة وحصص الاستخدام وبقية قدرات Gemini ما زالت تعتمد على خطتك ومنطقتك ونوع حسابك." },
    ],
  },
};
