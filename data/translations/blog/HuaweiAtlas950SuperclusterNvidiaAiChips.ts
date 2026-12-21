import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const huaweiAtlas950SuperclusterNvidiaAiChipsTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Huawei's Atlas 950: China's Bid to Break Nvidia's Grip on AI Chips",
    excerpt: "Huawei's Atlas 950 and a supercluster of more than 500,000 Ascend chips are taking on Nvidia. WIRED and CNBC explain the claims, the production limits, and what this rivalry means for businesses.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Artificial Intelligence", "Huawei", "Nvidia", "AI Chips", "Atlas 950", "AI Infrastructure", "Chip Sanctions"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>What is Huawei's Atlas 950?</strong> The Atlas 950 is a massive AI computing system that Huawei builds from thousands of Ascend chips made in China to fill the gap left by advanced Nvidia chips. Because US sanctions limit China's ability to make or buy cutting-edge chips, Huawei pursues computing power through huge numbers of chips and optical connections instead of one powerful chip. Sources: <a href="https://www.wired.com/story/huaweis-plan-to-beat-nvidia-atlas-950/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (December 21, 2026)</a> and <a href="https://www.cnbc.com/2025/09/18/huawei-atlas-950-960-ai-chip-cluster-node-processor-nvidia-china-us-rtx-blackwell.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">CNBC (September 18, 2025)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to know how the chip and AI infrastructure race affects your business? Let's map your organization's AI roadmap together.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation and a Quote
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Is Huawei's Atlas 950, and Why Does It Matter?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The Atlas 950 is Huawei's computing system for training and running AI models on Ascend chips made in China. WIRED described it during a visit to Huawei's showroom as several refrigerator-sized black boxes with blinking lights. It matters because China wants its own AI infrastructure without depending on Nvidia.
  </p>
  <p>
    According to <a href="https://www.wired.com/story/huaweis-plan-to-beat-nvidia-atlas-950/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED</a>, Huawei hosted the magazine's reporter on a 300-acre campus called Ox Horn, where a showroom displays an Atlas 950 among statues of Galileo, Newton, and Einstein: several refrigerator-sized black boxes with blinking lights. Will Knight writes that the system does not look like much at first glance, but it represents Huawei's biggest bet to stay in the AI arms race.
  </p>
  <p>
    The reason is simple: US sanctions limit China's ability to make or buy the most advanced chips. Huawei's Ascend chips are built on older manufacturing processes and are therefore slower than Nvidia's. Instead of competing on a single chip, Huawei multiplies: it plans to combine dozens of Atlas 950 systems to run the very large, power-hungry data centers China needs for AI.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Why Does Huawei Stack Huge Numbers of Chips Instead of One Powerful Chip?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Because US sanctions starting in 2020 cut Huawei off from advanced foundries such as TSMC and pushed it toward Chinese fabs with older equipment, such as SMIC. Ascend chips are therefore slower than Nvidia's. Huawei tries to close that gap with sheer numbers of chips, optical connections, and system-level design.
  </p>
  <p>
    Huawei was founded in 1987 as a reseller of cheap telecom equipment and moved into chip design over the following two decades through its HiSilicon subsidiary. In 2020 the Trump administration cut the company off from TSMC, the world's leading chipmaker, and the restrictions tightened under President Biden. As a result, Huawei had to rely on SMIC, a Chinese foundry that has access only to older chipmaking equipment.
  </p>
  <p>
    CNBC reported at the launch that Huawei plans to roll out three new versions of its Ascend chips through the end of 2028 and aims to double computing power with each year's release. In a May 2026 speech, He Tingbo, then head of HiSilicon, presented two ideas: <a href="https://www.huawei.com/en/news/2026/5/ieee-iscas-tau-scaling" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">LogicFolding and Tau Scaling</a>. The first stacks components vertically instead of spreading them out, and the second shifts the focus from how many chips can be produced to how fast a complete system can process information.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Does the Atlas 950 Change Technically?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The Atlas 950 is built from units called SuperPoDs, each holding up to 8,192 Ascend chips. Sixty-four of them form a supercluster with 524,288 chips across more than 10,240 cabinets. WIRED compared it to the size of several football fields, and Huawei claims 20 times the processing power of its previous generation.
  </p>
  <p>
    During its visit, WIRED saw a SuperPoD made of three cabinets filled with server blades. On one blade with its top removed were eight Ascend 950DS chips, each connected to a thick fiber-optic cable running out the back. According to industry estimates, each of these chips offers about half the compute power of Nvidia's previous-generation H100. Fiber can connect machines over longer distances than copper networking cables, but it costs more.
  </p>
  <p>
    That same philosophy turns the Atlas 950 into a giant machine: 64 SuperPoDs together form a supercluster with 524,288 chips across more than 10,240 optically interconnected cabinets. Saif M. Khan, founding director of the Center for Technology and Statecraft, told WIRED that what matters more than an individual chip is how a system functions, and that Huawei's system is a reasonably good product in that respect. Still, WIRED stresses that while the system is unmatched in sheer size, it lags Western AI systems in compute power.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Should We Read the Numbers: Promise or Reality?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Most Atlas 950 figures are Huawei's own claims, not independent test results. CNBC reported that Huawei claimed 6.7 times the compute of Nvidia's NVL144 system and 1.3 times xAI's Colossus, but an analyst warned Huawei may exaggerate its technical capabilities. WIRED also says the system still trails Western systems in raw compute power.
  </p>
  <p>
    In its <a href="https://www.cnbc.com/2025/09/18/huawei-atlas-950-960-ai-chip-cluster-node-processor-nvidia-china-us-rtx-blackwell.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">CNBC report</a>, Eric Xu, Huawei's rotating chairman, claimed that the Atlas 950 would deliver 6.7 times more computing power than Nvidia's NVL144 system and that the Atlas 950 SuperCluster would have 1.3 times the computing power of xAI's Colossus. The same report notes that it was not immediately clear how these systems compared with Nvidia-powered ones, and George Chen, a partner at The Asia Group, cautioned that Huawei might exaggerate its technical capabilities, though its ambition cannot be underestimated.
  </p>
  <p>
    History also shows that system-level comparisons can change the outcome. According to CNBC, research firm SemiAnalysis found in April 2025 that Huawei's CloudMatrix system performed better than Nvidia's even though each Ascend chip delivered only about one-third the performance of an Nvidia processor, because Huawei used five times as many chips. When reading the numbers, then, look both at the company's claim and at the scale on which the comparison is made.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Who Uses the Atlas 950, and How Serious Is the Challenge?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Bernstein estimates Huawei now holds about 50 percent of China's AI chip market, more than Nvidia and up from 40 percent in 2025. DeepSeek said this month it trained its newest model on both Ascend 950DT and Nvidia hardware, and Z.ai trained its GLM-Image model on Huawei hardware in January.
  </p>
  <p>
    Citing equity research firm Bernstein, WIRED reports that Huawei now accounts for roughly 50 percent of China's AI chip market, a larger share than Nvidia and up from 40 percent in 2025. A dwindling supply of Nvidia chips has helped, as has the Chinese government's call on firms to use domestic chips ahead of Western ones. Some Chinese AI companies claim to be training frontier models on Huawei hardware, and a source familiar with the matter says top AI labs in the country are porting their models to Huawei chips.
  </p>
  <p>
    Z.ai said in January that its GLM-Image model was trained on Huawei hardware. DeepSeek, a Chinese AI company with a remarkably efficient model, is working closely with Huawei and said this month that it had trained its newest model on both Huawei's Ascend 950DT and Nvidia hardware. Eric Xu, Huawei's rotating chairman, says 40 AI models have been trained on its hardware, and a source told WIRED that Huawei has built a custom AI model to help rewrite and optimize code so it runs on its own chips. An Nvidia spokesperson told CNBC: "The competition has undeniably arrived and is gaining momentum."
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Is Huawei's Biggest Bottleneck: Chips or Software?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Both. According to Epoch AI, SMIC can produce only a fraction of the chips that TSMC and other leading-edge fabs make, so volume manufacturing is hard. Meanwhile, Huawei's CANN software is less mature than Nvidia's CUDA, and coordinating thousands of chips is error-prone, although the CANN community is growing quickly.
  </p>
  <p>
    Manufacturing is one obstacle. According to Epoch AI, SMIC, with older equipment, can produce only a fraction of the number of chips that TSMC and other leading-edge fabs can. Coordination is another: when thousands of chips compute together, hardware and software failures are common and can derail a large training run. Greg Allen, founder and CEO of Decision Tree Research, told WIRED: "It's not just that Nvidia chips are good individually. Nvidia chips work amazingly as a team."
  </p>
  <p>
    Software matters too. Nvidia is known for CUDA, the programming platform for its chips, while Huawei offers an alternative called CANN. A computer science researcher at the Beijing Institute for General Artificial Intelligence, who asked to remain anonymous, told WIRED that Huawei's software is not as mature as Nvidia's and is harder to build on, but that the CANN community is growing rapidly and seems more active than communities around other Nvidia alternatives. Experts say training large models on Huawei chips will likely take longer, but inference and post-training, which do not require coordination across vast numbers of chips, give Huawei a better opening.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Does This Rivalry Mean for Businesses and the Future of AI?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The biggest signal is two parallel ecosystems forming: one around Nvidia and one around Huawei. Forrester's Charlie Dai says countries will gravitate toward one of these poles and the world will likely diverge further. For businesses, choosing cloud and chip infrastructure is no longer just a technical decision; it is about cost, dependency, and geopolitical risk.
  </p>
  <p>
    Charlie Dai, an analyst at Forrester, told WIRED that the Atlas 950 is a positive signal that AI innovation will not be constrained to a single technology ecosystem, and that the US and Chinese ecosystems will likely diverge further as countries gravitate toward one tech stack or the other. Nvidia CEO Jensen Huang warned in a closed-door meeting with Congress that limiting US suppliers from selling chips abroad can give companies such as Huawei a protected home market to build scale, develop competing technologies and standards, and expand Chinese influence around the world.
  </p>
  <p>
    For managers, this means AI infrastructure is no longer a peripheral choice. Which chips, which cloud, and which jurisdictions run your models and data affects cost, speed, and legal and political risk. For a fuller picture of this race, read our articles on <a href="/blog/ai-chip-kill-switch-security-nightmare" class="text-indigo-700 underline font-semibold">the AI chip kill switch</a> and <a href="/blog/ai-token-economics-cost-per-outcome" class="text-indigo-700 underline font-semibold">token economics and the cost per outcome</a>. For hands-on planning, see DigiNoron's <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">enterprise AI projects</a> and <a href="/services/corporate" class="text-indigo-700 underline font-semibold">corporate AI training</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Comparison Table: Huawei's Atlas 950 Against Next Generations and the Western Rival</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The table compares four options: the Atlas 950 on display, the Atlas 950 SuperCluster, the Atlas 960 planned for 2027, and Nvidia's NVL144 system. The criteria are scale, chip dependency, and announced status. All Huawei figures are company claims, and CNBC notes that an independent comparison is difficult.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Option</th>
          <th class="p-3 text-left">Announced scale</th>
          <th class="p-3 text-left">Status</th>
          <th class="p-3 text-left">Main strength</th>
          <th class="p-3 text-left">Key limitation or caveat</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Atlas 950 (SuperPoD)</td>
          <td class="p-3">Up to 8,192 Ascend chips; each chip about half the compute of an H100 (industry estimates)</td>
          <td class="p-3">Seen on display at Huawei</td>
          <td class="p-3">Modular design with fiber-optic links</td>
          <td class="p-3">Chips made on older processes and slower than Western rivals</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Atlas 950 SuperCluster</td>
          <td class="p-3">524,288 chips across more than 10,240 cabinets; 64 SuperPoDs</td>
          <td class="p-3">According to CNBC, planned to launch from 2026</td>
          <td class="p-3">Huawei says 20 times the compute of its previous generation</td>
          <td class="p-3">Huawei's own figures; power consumption and coordinating so many chips are major challenges</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Atlas 960</td>
          <td class="p-3">Up to 15,488 chips per node and more than 1 million chips per supercluster</td>
          <td class="p-3">According to CNBC, planned for 2027</td>
          <td class="p-3">Goal: support models with 10 trillion parameters</td>
          <td class="p-3">Not yet released; a promise for the future</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Nvidia NVL144</td>
          <td class="p-3">Full specifications not given in the reports reviewed</td>
          <td class="p-3">Rival system that was planned for launch in 2026</td>
          <td class="p-3">Mature CUDA software ecosystem and chips that work well as a team</td>
          <td class="p-3">Huawei claims the Atlas 950 is 6.7 times more powerful; that claim is not independently verified</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to choose the right AI infrastructure for your organization with less dependency and lower cost?</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Five Common Mistakes About Huawei's Chips and the Rivalry With Nvidia</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Confusing chip count with real performance</p>
      <p>524,000 chips is a huge number, but industry estimates suggest each Ascend 950DS chip offers about half the compute of Nvidia's H100. A fair comparison has to be system-level: total compute, power consumption, interconnect speed, and software efficiency, not just how many chips are in the rack.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Accepting vendor numbers without independent proof</p>
      <p>Claims such as 20 times the previous generation, 6.7 times NVL144, and 1.3 times xAI's Colossus all come from Huawei. CNBC notes that an independent comparison is difficult, and one analyst said Huawei may exaggerate. Treat these figures as claims, not benchmark results.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Underestimating software</p>
      <p>Hardware is hard to use without mature programming tools. Nvidia's CUDA ecosystem has been built over many years, and researchers say Huawei's CANN is not yet as mature, even though its community is growing fast.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Assuming sanctions have ended the story</p>
      <p>Huawei's roughly 50 percent share of China's AI chip market and DeepSeek training its newest model on Ascend chips show that restrictions can push a rival to build domestic alternatives instead of stopping it. Treat export controls as a moving variable, not a final outcome.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Ignoring dependency on a single ecosystem</p>
      <p>As the world splits into US and Chinese technology stacks, choosing a cloud, chip, or model is no longer purely technical. Export rules, prices, and long-term support can change. Organizations should know which infrastructure and which jurisdictions run their data and services, and keep a fallback plan for each risk.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions (Voice Search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is Huawei's Atlas 950?</p>
      <p>The Atlas 950 is a massive AI computing system that Huawei builds from thousands of Ascend chips made in China. It is organized into units called SuperPoDs and is designed to train and run AI models in large Chinese data centers while reducing dependence on Nvidia chips.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How many chips does the Atlas 950 have?</p>
      <p>Each SuperPoD holds up to 8,192 Ascend chips. Combining 64 SuperPoDs creates the Atlas 950 SuperCluster, which WIRED says has 524,288 chips across more than 10,240 cabinets linked by fiber-optic cable; CNBC reported more than 500,000 chips.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Has Huawei overtaken Nvidia?</p>
      <p>In China's AI chip market, Bernstein estimates Huawei's share at about 50 percent, larger than Nvidia's. But on compute power, WIRED says the Atlas 950 still trails Western systems and Huawei's claim of 6.7 times NVL144 is not independently verified. Huawei has become a serious rival, but it has not overtaken Nvidia in technology.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Why does the Atlas 950 matter for the future of AI?</p>
      <p>Because it shows that an alternative AI infrastructure can be built despite sanctions. Forrester's Charlie Dai says it is a positive signal that AI innovation will not be constrained to a single ecosystem; the result could be two technology poles, one American and one Chinese, changing costs and choices for companies.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">The future of AI infrastructure is being shaped today. Prepare your team to choose wisely.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is the Atlas 950?</p>
      <p>The Atlas 950 is a Huawei computing system for training and running AI models on Ascend chips made in China. It is organized into SuperPoD units and can scale into a supercluster of more than 500,000 chips to offset the shortage of advanced Nvidia chips in China.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How many chips does the Atlas 950 SuperCluster have?</p>
      <p>According to WIRED, each SuperPoD holds up to 8,192 Ascend 950DS chips, and 64 SuperPoDs form a supercluster with 524,288 chips across more than 10,240 cabinets linked by fiber-optic cable. CNBC reported more than 500,000 chips when the systems were announced.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is the difference between the Atlas 950 and the Atlas 960?</p>
      <p>According to CNBC, the Atlas 950 SuperCluster was planned to launch from 2026, while the Atlas 960 is slated for 2027 with up to 15,488 chips per node and more than 1 million chips in the full supercluster. Huawei says the Atlas 960 will support models with 10 trillion parameters.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Why did Huawei choose many chips instead of one advanced chip?</p>
      <p>Because US sanctions starting in 2020 cut Huawei off from advanced foundries such as TSMC and forced it to use SMIC's older equipment. Ascend chips are therefore slower than Nvidia's, so Huawei tries to close the gap with sheer numbers of chips, fiber-optic connections, and system-level design.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is the Atlas 950 more powerful than Nvidia's systems?</p>
      <p>Huawei claims the Atlas 950 has about 6.7 times the compute of Nvidia's NVL144 system, but that claim is not independently verified, and an analyst told CNBC that Huawei may exaggerate its technical capabilities. WIRED says the Atlas 950 still trails Western systems in compute power despite its enormous size.</p>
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
        question: "What is the Atlas 950?",
        answer: "The Atlas 950 is a Huawei computing system for training and running AI models on Ascend chips made in China. It is organized into SuperPoD units and can scale into a supercluster of more than 500,000 chips to offset the shortage of advanced Nvidia chips in China."
      },
      {
        question: "How many chips does the Atlas 950 SuperCluster have?",
        answer: "According to WIRED, each SuperPoD holds up to 8,192 Ascend 950DS chips, and 64 SuperPoDs form a supercluster with 524,288 chips across more than 10,240 cabinets linked by fiber-optic cable. CNBC reported more than 500,000 chips when the systems were announced."
      },
      {
        question: "What is the difference between the Atlas 950 and the Atlas 960?",
        answer: "According to CNBC, the Atlas 950 SuperCluster was planned to launch from 2026, while the Atlas 960 is slated for 2027 with up to 15,488 chips per node and more than 1 million chips in the full supercluster. Huawei says the Atlas 960 will support models with 10 trillion parameters."
      },
      {
        question: "Why did Huawei choose many chips instead of one advanced chip?",
        answer: "Because US sanctions starting in 2020 cut Huawei off from advanced foundries such as TSMC and forced it to use SMIC's older equipment. Ascend chips are therefore slower than Nvidia's, so Huawei tries to close the gap with sheer numbers of chips, fiber-optic connections, and system-level design."
      },
      {
        question: "Is the Atlas 950 more powerful than Nvidia's systems?",
        answer: "Huawei claims the Atlas 950 has about 6.7 times the compute of Nvidia's NVL144 system, but that claim is not independently verified, and an analyst told CNBC that Huawei may exaggerate its technical capabilities. WIRED says the Atlas 950 still trails Western systems in compute power despite its enormous size."
      },
    ],
  },
  ar: {
    title: "أطلس 950 من هواوي: محاولة الصين لكسر هيمنة Nvidia على شرائح الذكاء الاصطناعي",
    excerpt: "تخوض هواوي معركة Nvidia بمنظومة Atlas 950 وعنقود خارق يضم أكثر من 500 ألف شريحة Ascend. يشرح WIRED وCNBC الوعود وحدود الإنتاج ومعنى هذا التنافس للشركات.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["الذكاء الاصطناعي", "هواوي", "Nvidia", "شرائح الذكاء الاصطناعي", "Atlas 950", "البنية التحتية للذكاء الاصطناعي", "حظر الشرائح"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>ما هو Atlas 950 من هواوي؟</strong> Atlas 950 منظومة حوسبة ضخمة للذكاء الاصطناعي تبنيها هواوي من آلاف شرائح Ascend المصنوعة في الصين لسد الفجوة التي خلفتها شرائح Nvidia المتقدمة. ولأن العقوبات الأمريكية تحد من قدرة الصين على صنع الشرائح المتقدمة أو شرائها، تعتمد هواوي على أعداد هائلة من الشرائح والوصلات الضوئية بدلاً من شريحة واحدة قوية. المصدران: <a href="https://www.wired.com/story/huaweis-plan-to-beat-nvidia-atlas-950/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED (٢١ ديسمبر ٢٠٢٦)</a> و<a href="https://www.cnbc.com/2025/09/18/huawei-atlas-950-960-ai-chip-cluster-node-processor-nvidia-china-us-rtx-blackwell.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">CNBC (١٨ سبتمبر ٢٠٢٥)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريد معرفة كيف يؤثر سباق الشرائح والبنية التحتية للذكاء الاصطناعي على أعمالك؟ لنرسم معاً خارطة طريق الذكاء الاصطناعي لمؤسستك.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة وعرض سعر
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما هو Atlas 950 من هواوي ولماذا هو مهم؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    Atlas 950 منظومة حوسبة لهواوي لتدريب نماذج الذكاء الاصطناعي وتشغيلها على شرائح Ascend المصنوعة في الصين. وصفه WIRED أثناء زيارة لصالة عرض هواوي بأنه عدة صناديق سوداء بحجم الثلاجة تضيء مصابيحها. وأهميته أن الصين تريد بنية تحتية للذكاء الاصطناعي خاصة بها دون الاعتماد على Nvidia.
  </p>
  <p>
    وفق <a href="https://www.wired.com/story/huaweis-plan-to-beat-nvidia-atlas-950/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED</a>، استضافت هواوي مراسل المجلة في مقر بمساحة 300 فدان يُسمى Ox Horn، حيث تعرض صالة العرض نظام Atlas 950 إلى جانب تماثيل غاليليو ونيوتن وأينشتاين: عدة صناديق سوداء بحجم الثلاجة تضيء مصابيحها. يكتب ويل نايت أن النظام لا يبدو مبهراً للوهلة الأولى، لكنه يمثل أكبر رهان لهواوي للبقاء في سباق الذكاء الاصطناعي.
  </p>
  <p>
    السبب بسيط: العقوبات الأمريكية تحد من قدرة الصين على صنع أكثر الشرائح تقدماً أو شرائها. تُصنع شرائح Ascend لدى هواوي بعمليات تصنيع أقدم، ولذلك فهي أبطأ من شرائح Nvidia. وبدلاً من التنافس على شريحة واحدة، تلجأ هواوي إلى المضاعفة: عشرات منظومات Atlas 950 تُجمع معاً لتشغيل مراكز بيانات ضخمة تستهلك الطاقة بكثافة، وهي البنية التي تحتاجها الصين لتشغيل نماذج الذكاء الاصطناعي.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">لماذا تكتفي هواوي بتراكم أعداد كبيرة من الشرائح بدلاً من شريحة واحدة قوية؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    لأن العقوبات الأمريكية منذ عام 2020 حرمت هواوي من مصانع متقدمة مثل TSMC ودفعتها إلى مصانع صينية بتجهيزات أقدم مثل SMIC. لذلك فإن شرائح Ascend أبطأ من شرائح Nvidia. تحاول هواوي تعويض هذه الفجوة بالعدد الكبير من الشرائح والوصلات الضوئية وتصميم المنظومة ككل.
  </p>
  <p>
    تأسست هواوي عام 1987 كموزع لتجهيزات اتصالات رخيصة، ثم دخلت خلال عقدين إلى تصميم الشرائح عبر شركتها التابعة HiSilicon. وفي عام 2020 حرمتها إدارة ترامب من الوصول إلى TSMC أكبر مصنع للشرائح في العالم، وتشدّدت القيود في عهد بايدن. وكانت النتيجة أن اعتمدت هواوي على SMIC، المصنع الصيني الذي لا يملك إلا تجهيزات أقدم.
  </p>
  <p>
    كتب CNBC عند الإعلان عن هذه المنظومات إن هواوي تعتزم إطلاق ثلاث نسخ جديدة من شرائح Ascend حتى نهاية عام 2028 مع مضاعفة القدرة الحاسوبية كل عام. وفي كلمة ألقاها هه تينغبو، رئيسة HiSilicon آنذاك، في مايو 2026، عرضت فكرتين: <a href="https://www.huawei.com/en/news/2026/5/ieee-iscas-tau-scaling" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">LogicFolding وTau Scaling</a>. الأولى تكدّس المكونات رأسياً بدلاً من نشرها أفقياً، والثانية تنقل التركيز من حجم إنتاج كل شريحة إلى سرعة معالجة المنظومة كاملة.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما الذي يغيّره Atlas 950 تقنياً؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يُبنى Atlas 950 من وحدات تُسمى SuperPoD، تتسع كل واحدة منها لما يصل إلى 8,192 شريحة Ascend. وتشكّل 64 منها عنقوداً خارقاً يضم 524,288 شريحة في أكثر من 10,240 خزانة. شبهت WIRED حجمه بعدة ملاعب كرة قدم، وتقول هواوي إن قدرته الحاسوبية تبلغ 20 ضعف الجيل السابق.
  </p>
  <p>
    شاهد مراسل WIRED أثناء زيارته وحدة SuperPoD مؤلفة من ثلاث خزانات مليئة بشفرات الخوادم. وعلى إحدى الشفرات المفتوحة كانت ثماني شرائح Ascend 950DS، وكل شريحة موصولة بكابل ضوئي سميك يخرج من الخلف. ووفق تقديرات خبراء الصناعة، تقدم كل شريحة منها نحو نصف القدرة الحاسوبية لشريحة H100 من الجيل السابق لدى Nvidia. ويمكن للألياف الضوئية ربط الأجهزة عبر مسافات أطول من الكابلات النحاسية، لكنها أغلى ثمناً.
  </p>
  <p>
    بالفلسفة نفسها يتحول Atlas 950 إلى آلة عملاقة: 64 وحدة SuperPoD تشكل معاً عنقوداً خارقاً يضم 524,288 شريحة موزعة على أكثر من 10,240 خزانة مترابطة ضوئياً. قال سيف خان، المدير المؤسس لمركز التكنولوجيا والدولة، لـ WIRED إن الأهم من الشريحة الواحدة هو كيفية عمل المنظومة ككل، وإن منظومة هواوي منتج جيد إلى حد معقول من هذه الناحية. ومع ذلك تشدد WIRED على أن المنظومة، رغم حجمها غير المسبوق، ما زالت متأخرة عن المنظومات الغربية في القدرة الحاسوبية.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف نقرأ الأرقام المعلنة: وعود أم واقع؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    معظم أرقام Atlas 950 هي ادعاءات هواوي نفسها وليست نتائج اختبار مستقل. كتب CNBC أن هواوي ادّعت قدرة تعادل 6.7 أضعاف منظومة NVL144 من Nvidia و1.3 ضعف Colossus من xAI، لكن محللاً حذر من أن هواوي قد تبالغ في قدراتها التقنية. وتقول WIRED أيضاً إن المنظومة ما زالت متأخرة عن المنظومات الغربية في القدرة الحاسوبية الخام.
  </p>
  <p>
    في <a href="https://www.cnbc.com/2025/09/18/huawei-atlas-950-960-ai-chip-cluster-node-processor-nvidia-china-us-rtx-blackwell.html" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">تقرير CNBC</a>، ادّعى إريك شو، الرئيس الدوري لهواوي، أن Atlas 950 سيقدم قدرة حاسوبية تعادل 6.7 أضعاف منظومة NVL144 من Nvidia، وأن العنقود الخارق Atlas 950 سيملك 1.3 ضعف القدرة الحاسوبية لـ Colossus من xAI. ويشير التقرير نفسه إلى أنه لم يتضح فوراً كيف تقارن هذه المنظومات بتلك التي تعمل بشرائح Nvidia، وحذر جورج تشن، الشريك في The Asia Group، من أن هواوي قد تبالغ في قدراتها التقنية، وإن كان لا يمكن التقليل من طموحها.
  </p>
  <p>
    ويظهر التاريخ أيضاً أن المقارنة على مستوى المنظومة قد تغير النتيجة. وفق CNBC، وجدت شركة الأبحاث SemiAnalysis في أبريل 2025 أن منظومة CloudMatrix لدى هواوي أدت أداءً أفضل من Nvidia رغم أن كل شريحة Ascend قدمت نحو ثلث أداء معالج Nvidia فقط، لأن هواوي استخدمت خمسة أضعاف عدد الشرائح. لذلك، عند قراءة الأرقام، انظر إلى ادعاء الشركة وإلى المقياس الذي تجري عليه المقارنة في الوقت نفسه.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">من يستخدم Atlas 950 وإلى أي مدى يمثل هذا التنافس تحدياً جدياً؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تقدّر Bernstein أن حصة هواوي من سوق شرائح الذكاء الاصطناعي في الصين بلغت نحو 50 في المئة، وهي أكبر من حصة Nvidia وارتفعت من 40 في المئة عام 2025. وقالت DeepSeek هذا الشهر إنها دربت أحدث نموذج لها على Ascend 950DT وعتاد Nvidia معاً، كما دربت Z.ai نموذج GLM-Image على عتاد هواوي في يناير.
  </p>
  <p>
    نقلت WIRED عن مؤسسة الأبحاث الاستثمارية Bernstein أن هواوي تستحوذ الآن على نحو 50 في المئة من سوق شرائح الذكاء الاصطناعي في الصين، وهي حصة أكبر من حصة Nvidia وكانت 40 في المئة عام 2025. ساعد في ذلك تراجع إمدادات شرائح Nvidia، وكذلك دعوة الحكومة الصينية الشركات إلى استخدام الشرائح المحلية قبل الغربية. وتقول بعض شركات الذكاء الاصطناعي الصينية إنها دربت نماذج متقدمة على عتاد هواوي، ويقول مصدر مطلع إن أكبر مختبرات الذكاء الاصطناعي في البلاد تنقل نماذجها إلى شرائح هواوي.
  </p>
  <p>
    قالت Z.ai في يناير إن نموذج GLM-Image دُرّب على عتاد هواوي. أما DeepSeek، الشركة الصينية صاحبة النموذج عالي الكفاءة، فتعمل عن قرب مع هواوي وقالت هذا الشهر إنها دربت أحدث نموذج لها على Ascend 950DT من هواوي وعتاد Nvidia معاً. ويقول إريك شو، الرئيس الدوري لهواوي، إن 40 نموذج ذكاء اصطناعي دُرّبت على عتاد الشركة، ونقل مصدر عن WIRED أن هواوي بنت نموذج ذكاء اصطناعي خاصاً يساعد في إعادة كتابة الشيفرة وتحسينها لتعمل على شرائحها. وقال متحدث باسم Nvidia لـ CNBC: «لقد وصل التنافس بلا شك وأصبح يكتسب زخماً».
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما العقبة الأساسية أمام هواوي: الشرائح أم البرمجيات؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    الاثنان. وفق Epoch AI، لا تستطيع SMIC إنتاج سوى جزء ضئيل من عدد الشرائح التي تنتجها TSMC والمصانع المتقدمة الأخرى، لذا فإن الإنتاج بكميات كبيرة صعب. وفي المقابل، برمجيات CANN لدى هواوي أقل نضجاً من CUDA لدى Nvidia، وتنسيق آلاف الشرائح عرضة للأخطاء، رغم أن مجتمع CANN ينمو بسرعة.
  </p>
  <p>
    التصنيع عقبة أولى. وفق Epoch AI، لا تستطيع SMIC بتجهيزاتها الأقدم إنتاج سوى جزء ضئيل من عدد الشرائح التي تنتجها TSMC والمصانع المتقدمة الأخرى. والتنسيق عقبة ثانية: فعندما تعمل آلاف الشرائح معاً، تكثر أعطال العتاد والبرمجيات وقد تعطل عملية تدريب كبيرة. قال غريغ آلن، مؤسس Decision Tree Research والمدير التنفيذي لها، لـ WIRED: «ليست شرائح Nvidia جيدة بمفردها فحسب، بل تعمل بشكل مذهل كفريق».
  </p>
  <p>
    البرمجيات مهمة أيضاً. تشتهر Nvidia بمنصة CUDA لبرمجة شرائحها، بينما تقدم هواوي بديلاً يُسمى CANN. وقال باحث في علوم الحاسوب في معهد بكين للذكاء الاصطناعي العام، طلب عدم ذكر اسمه، لـ WIRED إن برمجيات هواوي ليست بنضج برمجيات Nvidia ويصعب البناء عليها، لكن مجتمع CANN ينمو بسرعة ويبدو أكثر نشاطاً من مجتمعات البدائل الأخرى لـ Nvidia. ويقول الخبراء إن تدريب النماذج الكبيرة على شرائح هواوي سيستغرق وقتاً أطول على الأرجح، لكن الاستدلال والتدريب اللاحق، الذي لا يحتاج إلى تنسيق بين أعداد هائلة من الشرائح، يمنح هواوي فرصة أفضل.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا يعني هذا التنافس للشركات ومستقبل الذكاء الاصطناعي؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أكبر رسالة هي تشكّل منظومتين متوازيتين: واحدة حول Nvidia وأخرى حول هواوي. يقول تشارلي داي من Forrester إن الدول ستنجذب إلى أحد هذين القطبين وإن العالم سيتجه غالباً إلى مزيد من التباعد. وبالنسبة للشركات، لم يعد اختيار السحابة والشرائح قراراً تقنياً فحسب، بل قراراً يتعلق بالتكلفة والاعتماد والمخاطر الجيوسياسية.
  </p>
  <p>
    قال تشارلي داي، المحلل في Forrester، لـ WIRED إن Atlas 950 إشارة إيجابية إلى أن ابتكار الذكاء الاصطناعي لن يبقى محصوراً في منظومة تقنية واحدة، وإن المنظومتين الأمريكية والصينية ستبتعدان أكثر على الأرجح مع انجذاب الدول إلى حزمة تقنية أمريكية أو صينية. وحذر جنسن هوانغ، المدير التنفيذي لـ Nvidia، في اجتماع مغلق مع الكونغرس من أن تقييد بيع الشرائح الأمريكية في الخارج قد يمنح شركات مثل هواوي «سوقاً محلية محمية» تبني فيها الحجم وتطور تقنيات ومعايير تنافس معاييرنا وتوسع النفوذ الصيني في العالم.
  </p>
  <p>
    بالنسبة للمديرين، هذا يعني أن البنية التحتية للذكاء الاصطناعي لم تعد خياراً هامشياً. فاختيار الشرائح والسحابة والولايات القضائية التي تعمل عليها النماذج والبيانات يؤثر في التكلفة والسرعة والمخاطر القانونية والسياسية. ولمزيد من الصورة الكاملة عن هذا السباق، اقرأ مقالينا عن <a href="/ar/blog/ai-chip-kill-switch-security-nightmare" class="text-indigo-700 underline font-semibold">مفتاح إيقاف شرائح الذكاء الاصطناعي</a> و<a href="/ar/blog/ai-token-economics-cost-per-outcome" class="text-indigo-700 underline font-semibold">اقتصاد الرموز وتكلفة كل نتيجة</a>. وللتخطيط العملي، راجع خدمتي <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">مشاريع الذكاء الاصطناعي للمؤسسات</a> و<a href="/ar/services/corporate" class="text-indigo-700 underline font-semibold">التدريب المؤسسي على الذكاء الاصطناعي</a> من DigiNoron.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">جدول المقارنة: Atlas 950 من هواوي في مواجهة الأجيال القادمة والمنافس الغربي</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يقارن الجدول أربعة خيارات: Atlas 950 المعروض، والعنقود الخارق Atlas 950، وAtlas 960 المقرر لعام 2027، ومنظومة NVL144 من Nvidia. والمعايير هي الحجم والاعتماد على الشرائح والوضع المعلن. وكل أرقام هواوي هي ادعاءات من الشركة نفسها، ويشير CNBC إلى أن المقارنة المستقلة صعبة.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الخيار</th>
          <th class="p-3 text-right">الحجم المعلن</th>
          <th class="p-3 text-right">الوضع</th>
          <th class="p-3 text-right">أبرز نقاط القوة</th>
          <th class="p-3 text-right">أهم قيد أو تحفظ</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Atlas 950 (SuperPoD)</td>
          <td class="p-3">حتى 8,192 شريحة Ascend؛ كل شريحة بنحو نصف قدرة H100 (تقديرات الخبراء)</td>
          <td class="p-3">شوهد معروضاً لدى هواوي</td>
          <td class="p-3">تصميم معياري مع وصلات ضوئية</td>
          <td class="p-3">شرائح بعمليات تصنيع أقدم وأبطأ من المنافسين الغربيين</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">العنقود الخارق Atlas 950</td>
          <td class="p-3">524,288 شريحة في أكثر من 10,240 خزانة؛ 64 SuperPoD</td>
          <td class="p-3">وفق CNBC، كان مقرراً إطلاقه اعتباراً من 2026</td>
          <td class="p-3">تقول هواوي إنه يقدم 20 ضعف قدرة الجيل السابق</td>
          <td class="p-3">أرقام هواوي نفسها؛ استهلاك الطاقة وتنسيق هذا العدد الهائل من الشرائح تحديات كبيرة</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Atlas 960</td>
          <td class="p-3">حتى 15,488 شريحة في كل عقدة وأكثر من مليون شريحة في العنقود الخارق</td>
          <td class="p-3">وفق CNBC، مقرر في 2027</td>
          <td class="p-3">الهدف: دعم نماذج بـ 10 تريليونات معامل</td>
          <td class="p-3">لم يُطلق بعد؛ وعد للمستقبل</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">NVL144 من Nvidia</td>
          <td class="p-3">المواصفات الكاملة لم ترد في التقارير التي راجعناها</td>
          <td class="p-3">منظومة منافسة كان مقرراً إطلاقها في 2026</td>
          <td class="p-3">بيئة CUDA البرمجية الناضجة وشرائح تعمل بروح الفريق</td>
          <td class="p-3">تدعي هواوي أن Atlas 950 أقوى بـ 6.7 أضعاف؛ وهي دعوى لم يتم التحقق منها بشكل مستقل</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريد اختيار البنية التحتية للذكاء الاصطناعي المناسبة لمؤسستك بأقل اعتماد وتكلفة؟</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">خمسة أخطاء شائعة حول شرائح هواوي والتنافس مع Nvidia</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الخلط بين عدد الشرائح والأداء الحقيقي</p>
      <p>524 ألفاً من الشرائح رقم ضخم، لكن تقديرات الصناعة تشير إلى أن كل شريحة Ascend 950DS تقدم نحو نصف القدرة الحاسوبية لشريحة H100 من Nvidia. المقارنة العادلة يجب أن تكون على مستوى المنظومة: القدرة الكلية، واستهلاك الطاقة، وسرعة الترابط، وكفاءة البرمجيات، لا مجرد عدد الشرائح في الخزانة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. قبول أرقام الشركة دون إثبات مستقل</p>
      <p>وعود مثل 20 ضعف الجيل السابق، و6.7 ضعف NVL144، و1.3 ضعف Colossus من xAI كلها من هواوي نفسها. يشير CNBC إلى أن المقارنة المستقلة صعبة، وقال محلل إن هواوي قد تبالغ. لذلك تعامل مع هذه الأرقام كادعاءات لا كنتائج اختبار.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. التقليل من أهمية البرمجيات</p>
      <p>يصعب استخدام العتاد دون أدوات برمجة ناضجة. بُنيت بيئة CUDA لدى Nvidia على مدى سنوات طويلة، ويقول الباحثون إن CANN لدى هواوي لم تبلغ هذا النضج بعد، رغم أن مجتمعها ينمو بسرعة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. افتراض أن العقوبات أنهت القصة</p>
      <p>حصة هواوي التي تبلغ نحو 50 في المئة من سوق شرائح الذكاء الاصطناعي في الصين، وتدريب DeepSeek أحدث نموذج لها على شرائح Ascend، يظهران أن القيود قد تدفع المنافس إلى بناء بدائل محلية بدلاً من إيقافه. تعامل مع ضوابط التصدير كمتغير متحرك لا كنتيجة نهائية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. تجاهل مخاطر الاعتماد على منظومة واحدة</p>
      <p>مع انقسام العالم إلى حزمتين تقنيتين أمريكية وصينية، لم يعد اختيار السحابة أو الشريحة أو النموذج قراراً تقنياً بحتاً. فقد تتغير قواعد التصدير والأسعار والدعم طويل الأمد. على المؤسسات أن تعرف أي بنية تحتية وأي ولايات قضائية تشغل بياناتها وخدماتها، وأن تحتفظ بخطة بديلة لكل خطر.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الأسئلة الشائعة (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو Atlas 950 من هواوي؟</p>
      <p>Atlas 950 منظومة حوسبة ضخمة للذكاء الاصطناعي تبنيها هواوي من آلاف شرائح Ascend المصنوعة في الصين. تُنظم في وحدات تُسمى SuperPoD ومصممة لتدريب نماذج الذكاء الاصطناعي وتشغيلها في مراكز بيانات صينية كبيرة مع تقليل الاعتماد على شرائح Nvidia.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم شريحة يضم Atlas 950؟</p>
      <p>تضم كل وحدة SuperPoD ما يصل إلى 8,192 شريحة Ascend. وبجمع 64 وحدة SuperPoD يتشكل العنقود الخارق Atlas 950، الذي يقول WIRED إنه يضم 524,288 شريحة في أكثر من 10,240 خزانة موصولة بكابلات ضوئية؛ بينما ذكر CNBC أكثر من 500 ألف شريحة.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل تجاوزت هواوي Nvidia؟</p>
      <p>في سوق شرائح الذكاء الاصطناعي في الصين، تقدّر Bernstein حصة هواوي بنحو 50 في المئة، وهي أكبر من حصة Nvidia. لكن في القدرة الحاسوبية، تقول WIRED إن Atlas 950 ما زال متأخراً عن المنظومات الغربية وإن ادعاء 6.7 ضعف NVL144 لم يتحقق منه بشكل مستقل. أصبحت هواوي منافساً جدياً، لكنها لم تتجاوز Nvidia تقنياً.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">لماذا يهم Atlas 950 مستقبل الذكاء الاصطناعي؟</p>
      <p>لأنه يظهر إمكان بناء بنية تحتية بديلة للذكاء الاصطناعي رغم العقوبات. يقول تشارلي داي من Forrester إنه إشارة إيجابية إلى أن ابتكار الذكاء الاصطناعي لن يبقى محصوراً في منظومة واحدة؛ وقد تكون النتيجة قطبين تقنيين، أمريكي وصيني، يغيران التكاليف والخيارات أمام الشركات.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">مستقبل البنية التحتية للذكاء الاصطناعي يتشكل اليوم؛ جهّز فريقك لاختيار واعٍ.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الأسئلة المتداولة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو Atlas 950؟</p>
      <p>Atlas 950 منظومة حوسبة من هواوي لتدريب نماذج الذكاء الاصطناعي وتشغيلها على شرائح Ascend المصنوعة في الصين. تُنظم في وحدات SuperPoD ويمكن توسيعها إلى عنقود خارق يضم أكثر من 500 ألف شريحة لتعويض نقص شرائح Nvidia المتقدمة في الصين.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم شريحة يضم العنقود الخارق Atlas 950؟</p>
      <p>وفق WIRED، تضم كل وحدة SuperPoD ما يصل إلى 8,192 شريحة Ascend 950DS، وتشكل 64 وحدة SuperPoD عنقوداً خارقاً يضم 524,288 شريحة في أكثر من 10,240 خزانة موصولة بكابلات ضوئية. وكان CNBC قد ذكر أكثر من 500 ألف شريحة عند الإعلان عن المنظومات.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما الفرق بين Atlas 950 وAtlas 960؟</p>
      <p>وفق CNBC، كان مقرراً إطلاق العنقود الخارق Atlas 950 اعتباراً من عام 2026، بينما Atlas 960 مقرر لعام 2027 بما يصل إلى 15,488 شريحة في كل عقدة وأكثر من مليون شريحة في العنقود الخارق كامل. وتقول هواوي إن Atlas 960 سيدعم نماذج بـ 10 تريليونات معامل.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">لماذا اختارت هواوي شرائح كثيرة بدلاً من شريحة متقدمة واحدة؟</p>
      <p>لأن العقوبات الأمريكية منذ عام 2020 حرمت هواوي من مصانع متقدمة مثل TSMC وأجبرتها على استخدام تجهيزات SMIC الأقدم. لذلك فإن شرائح Ascend أبطأ من شرائح Nvidia، فتحاول هواوي تعويض الفجوة بالعدد الكبير من الشرائح والوصلات الضوئية وتصميم المنظومة ككل.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل Atlas 950 أقوى من منظومات Nvidia؟</p>
      <p>تدعي هواوي أن Atlas 950 يملك نحو 6.7 أضعاف القدرة الحاسوبية لمنظومة NVL144 من Nvidia، لكن هذا الادعاء لم يتحقق منه بشكل مستقل، وقال محلل لـ CNBC إن هواوي قد تبالغ في قدراتها التقنية. وتقول WIRED إن Atlas 950 ما زال متأخراً عن المنظومات الغربية في القدرة الحاسوبية رغم حجمه الهائل.</p>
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
        question: "ما هو Atlas 950؟",
        answer: "Atlas 950 منظومة حوسبة من هواوي لتدريب نماذج الذكاء الاصطناعي وتشغيلها على شرائح Ascend المصنوعة في الصين. تُنظم في وحدات SuperPoD ويمكن توسيعها إلى عنقود خارق يضم أكثر من 500 ألف شريحة لتعويض نقص شرائح Nvidia المتقدمة في الصين."
      },
      {
        question: "كم شريحة يضم العنقود الخارق Atlas 950؟",
        answer: "وفق WIRED، تضم كل وحدة SuperPoD ما يصل إلى 8,192 شريحة Ascend 950DS، وتشكل 64 وحدة SuperPoD عنقوداً خارقاً يضم 524,288 شريحة في أكثر من 10,240 خزانة موصولة بكابلات ضوئية. وكان CNBC قد ذكر أكثر من 500 ألف شريحة عند الإعلان عن المنظومات."
      },
      {
        question: "ما الفرق بين Atlas 950 وAtlas 960؟",
        answer: "وفق CNBC، كان مقرراً إطلاق العنقود الخارق Atlas 950 اعتباراً من عام 2026، بينما Atlas 960 مقرر لعام 2027 بما يصل إلى 15,488 شريحة في كل عقدة وأكثر من مليون شريحة في العنقود الخارق كامل. وتقول هواوي إن Atlas 960 سيدعم نماذج بـ 10 تريليونات معامل."
      },
      {
        question: "لماذا اختارت هواوي شرائح كثيرة بدلاً من شريحة متقدمة واحدة؟",
        answer: "لأن العقوبات الأمريكية منذ عام 2020 حرمت هواوي من مصانع متقدمة مثل TSMC وأجبرتها على استخدام تجهيزات SMIC الأقدم. لذلك فإن شرائح Ascend أبطأ من شرائح Nvidia، فتحاول هواوي تعويض الفجوة بالعدد الكبير من الشرائح والوصلات الضوئية وتصميم المنظومة ككل."
      },
      {
        question: "هل Atlas 950 أقوى من منظومات Nvidia؟",
        answer: "تدعي هواوي أن Atlas 950 يملك نحو 6.7 أضعاف القدرة الحاسوبية لمنظومة NVL144 من Nvidia، لكن هذا الادعاء لم يتحقق منه بشكل مستقل، وقال محلل لـ CNBC إن هواوي قد تبالغ في قدراتها التقنية. وتقول WIRED إن Atlas 950 ما زال متأخراً عن المنظومات الغربية في القدرة الحاسوبية رغم حجمه الهائل."
      },
    ],
  },
};
