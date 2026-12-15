import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const metaProjectVellumBooksAiTrainingTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "Meta's Project Vellum Exposed: Destroying Millions of Books for AI Training",
    excerpt: "Meta secretly bought up to 20 million physical books, cut their bindings, and scanned them to train its Muse Spark AI models — so aggressively it disrupted the global scanner supply. Court documents unsealed in December 2026 reveal the scale of Project Vellum.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Meta", "Project Vellum", "Copyright", "AI Training", "Books", "Fair Use", "Training Data"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>Meta ran a covert operation called "Project Vellum" to acquire up to 20 million physical books, strip their bindings, and scan their contents to train the Muse Spark family of AI models — at a pace that bought up the entire global supply of scanners for two months.</strong> Meta argues buying print books is cheaper than digital licenses, but publishers counter that owning a physical copy doesn't grant reproduction rights for AI training. The lawsuits, headed to juries in May 2027, could set a landmark precedent. Per <a href="https://www.digitaltrends.com/cool-tech/meta-leak-reveals-plans-to-destroy-millions-of-books-for-ai-training-at-a-scale-that-shook-the-global-supply-of-scanners/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Digital Trends (Dec 14, 2026)</a> based on <a href="https://www.politico.com/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Politico</a>'s reporting on unsealed court documents.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Is your organization aware of copyright risks in AI training data? Book a specialized digital rights consultation.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What Is Project Vellum and How Was It Exposed?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Project Vellum was Meta's covert program to acquire massive text corpora by scanning physical books. Court documents unsealed in December 2026 (via Politico's reporting) reveal Meta bought books in bulk, removed their spines, and digitized the contents to train its Muse Spark AI models — a pivot from using pirated ebook datasets after a court ruling cast doubt on that approach.
  </p>
  <p>
    Internal presentations show a target of scanning 1 million books in 1–2 weeks at a cost of $20–80 million. The scale was so large that Meta and its vendors bought up all incoming scanner inventory worldwide, freezing the global scanner supply chain for two months — a fact Meta staff themselves noted in internal memos.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why Physical Books Instead of Digital Licenses?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Meta's cost rationale: buying print books (ownership of a copy) is cheaper than negotiating digital licenses with publishers. But this conflates ownership of a physical object with copyright reproduction rights. Publishers argue that buying a book gives you the copy, not the right to reproduce its copyrighted content for commercial AI training.
  </p>
  <p>
    Meta leans on the <em>Bartz v. Anthropic</em> (2025) ruling, where a district court found scanning lawfully acquired books for AI training could qualify as fair use. However, that ruling is from a single trial-level federal court — other judges may disagree, and appellate courts have not yet weighed in. The legal question remains unsettled.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Other Tech Giants Ran Similar Secret Projects</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Politico reports that Anthropic and Apple also ran comparable book-scanning projects but kept them quiet, reportedly fearing public backlash. This pattern suggests an industry-wide scramble for high-quality training text, with major AI labs turning to physical books when digital licensing proves too complex or costly.
  </p>
  <p>
    For researchers and organizations, the message is clear: leading AI labs source training data by any means available. Transparency around Data Provenance and IP rights is becoming a critical governance challenge.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Legal Status: Three Trials Set for May 2027, Statutory Damages Up to $150K/Work</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Three related copyright lawsuits are scheduled for jury trials on May 3, 2027. Publishers seek statutory damages up to $150,000 per work (the maximum for willful infringement). Sealed evidence may tie Mark Zuckerberg directly to Project Vellum. Meta has declined to discuss the budget or confirm whether Vellum continues.
  </p>
  <p>
    Key point: <em>Bartz v. Anthropic</em> is a single district court precedent, not binding law. The fair use question for AI training on copyrighted books remains open — a critical risk for any organization deploying models trained on such data.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Collateral Damage: Global Scanner Supply Chain Frozen for Two Months</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    A lesser-known impact: Meta's scanner buying spree froze the global supply chain for two months. Libraries, archives, and small publishers couldn't acquire scanners during that window. As Digital Trends noted, "Meta really pushed hard and was serious about it" — an unintended consequence of AI-scale data acquisition on knowledge infrastructure.
  </p>
  <p>
    This highlights how massive AI data operations can ripple through physical supply chains, affecting institutions that preserve and provide access to knowledge.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Lesson for Researchers, Publishers & Organizations: Data Provenance Is No Longer Optional</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Project Vellum warns that AI training data has become a "black box." When foundation models train on scanned copyrighted books, their outputs risk reproducing protected content — creating legal liability for downstream users and deploying organizations.
  </p>
  <p>
    The best defense is Data Provenance transparency: in <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI solutions</a> we provide tooling and frameworks for tracking data lineage, assessing copyright risk, and governing model deployment.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">The Road Ahead: Legislation, Collective Licensing, or Prolonged Litigation?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Three plausible scenarios: (1) Courts affirm fair use for book scanning — publishers must build collective licensing models; (2) Courts find willful infringement — AI training costs spike overnight; (3) Legislators intervene with a new framework for AI training data (akin to EU directives).
  </p>
  <p>
    Whichever path unfolds, the mandate for data stewards and risk managers is the same: verify that your AI models' training data has transparent, licensed provenance. It's no longer optional — it's a strategic necessity.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison Table: Data Sourcing Strategies for AI Training</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">Criterion</th>
          <th class="p-3 text-right">Physical Book Scanning (Project Vellum)</th>
          <th class="p-3 text-right">Digital Licenses from Publishers</th>
          <th class="p-3 text-right">Open Web Crawls (Common Crawl, etc.)</th>
          <th class="p-3 text-right">Public Domain / Licensed Data (Gutenberg, Wikipedia, etc.)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Legal Risk</td>
          <td class="p-3">High — in litigation, fair use unsettled</td>
          <td class="p-3">Low — explicit contract grants usage rights</td>
          <td class="p-3">Medium — fair use debated, active lawsuits</td>
          <td class="p-3">Low — public domain or explicit permission</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Cost</td>
          <td class="p-3">Low to medium (book purchase + scanning)</td>
          <td class="p-3">High (negotiation, royalties, contract mgmt)</td>
          <td class="p-3">Low (free access, storage/processing cost)</td>
          <td class="p-3">Very low (free, no copyright)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Scalability</td>
          <td class="p-3">Limited by scanning speed & supply chain</td>
          <td class="p-3">Limited by publisher negotiations</td>
          <td class="p-3">Very high (trillions of tokens available)</td>
          <td class="p-3">Medium (curated but smaller corpus)</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Text Quality</td>
          <td class="p-3">High (edited, structured)</td>
          <td class="p-3">High (publisher final versions)</td>
          <td class="p-3">Low (noise, duplication, low-quality)</td>
          <td class="p-3">High (edited, authoritative, reference)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Provenance Traceability</td>
          <td class="p-3">Low — per-book tracking impractical</td>
          <td class="p-3">High — contracts are traceable</td>
          <td class="p-3">Very low — anonymous/mixed sources</td>
          <td class="p-3">High — known, documented sources</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Copyright Reproduction Risk in Outputs</td>
          <td class="p-3">High — copyrighted content in training data</td>
          <td class="p-3">Controlled — per contract terms</td>
          <td class="p-3">High — copyrighted content in web crawl</td>
          <td class="p-3">Low — public domain or licensed content</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Best For</td>
          <td class="p-3">Foundation models bulk corpus enrichment</td>
          <td class="p-3">Specialized, exclusive models with controlled risk</td>
          <td class="p-3">Massive pre-training, open models</td>
          <td class="p-3">Research, education, small models, safety testing</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    Summary: Project Vellum is the "cheap and fast" path for massive scale, but carries legal liability and output reproduction risk. Licensing and public domain data are the sustainable paths.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Need to assess copyright risk in your models' training data? Contact DigiNoron's digital rights team.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Five Common Misconceptions About Project Vellum & AI Training Data</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. Assuming Buying a Physical Book Grants AI Training Rights</p>
      <p>Ownership of a physical copy (Ownership of a Copy) is distinct from the Reproduction Right. Buying a book does not grant the right to scan and use its text for commercial AI training — this is the core of the publishers' lawsuit.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. Treating Bartz v. Anthropic as Settled Law</p>
      <p>The ruling is from a single federal district court. Other judges may rule differently; appellate courts have not yet spoken. It's a persuasive precedent, not binding law.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Ignoring the Collateral Impact on Knowledge Infrastructure</p>
      <p>Meta's scanner demand froze global supply for two months. Libraries, archives, and independent researchers were collateral damage. Massive AI data ops have physical supply chain consequences.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Assuming "Open Web Data" Is a Safe Substitute for Copyrighted Books</p>
      <p>Common Crawl and similar corpora contain vast amounts of copyrighted content, noise, and duplication. Both legal risk and quality are questionable.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Lacking a Data Provenance Framework for Deployed Models</p>
      <p>Without Data Lineage tracking, organizations don't know what their models trained on. In <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's AI Governance</a> we implement provenance tooling, copyright risk assessment, and model output monitoring.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently Asked (Voice Search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is Meta's Project Vellum?</p>
      <p>Project Vellum was Meta's covert program to buy millions of physical books, strip their bindings, and scan them to train the Muse Spark AI models. Court documents unsealed in December 2026 revealed the scale.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Is scanning books for AI training legal?</p>
      <p>Legally unsettled. The 2025 Bartz v. Anthropic ruling found it could be fair use, but it's a single district court decision. Three lawsuits go to jury in May 2027, seeking up to $150K per work in statutory damages.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Why did Meta buy physical books instead of digital licenses?</p>
      <p>Meta's cost argument: print books are cheaper than negotiating digital licenses with publishers. Publishers counter that owning a copy doesn't convey reproduction rights for AI training.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What was the impact on the scanner supply chain?</p>
      <p>Meta and its vendors bought up all incoming scanner inventory worldwide, freezing global supply for two months — libraries and archives couldn't acquire scanners during that period.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">For Data Provenance frameworks, copyright risk assessment, and model governance, consult DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">FAQ</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">When was Project Vellum exposed and what was the source?</p>
      <p>Previously sealed court documents were unsealed in December 2026 via <a href="https://www.politico.com/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Politico</a>. Digital Trends published analysis on December 14, 2026.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How many books was Meta targeting?</p>
      <p>Up to 20 million books. An internal presentation outlined a plan to acquire and scan 1 million books in 1–2 weeks at a cost of $20–80 million.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Which models were trained on this data?</p>
      <p>The Muse Spark family of models. Exact architecture details and model sizes have not been fully disclosed publicly.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Did other companies run similar projects?</p>
      <p>Yes. Politico reports Anthropic and Apple also ran comparable book-scanning operations but kept them confidential. This appears to be an industry-wide pattern for acquiring high-quality text corpora.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What should organizations do to protect against copyright risk in AI models?</p>
      <p>Implement a Data Provenance framework: track training data lineage, assess copyright status, document licenses, and monitor model outputs for protected content reproduction. <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI solutions</a> provide this framework.</p>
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
        question: "When was Project Vellum exposed and what was the source?",
        answer: "Previously sealed court documents were unsealed in December 2026 via Politico. Digital Trends published analysis on December 14, 2026."
      },
      {
        question: "How many books was Meta targeting?",
        answer: "Up to 20 million books. An internal presentation outlined a plan to acquire and scan 1 million books in 1–2 weeks at a cost of $20–80 million."
      },
      {
        question: "Which models were trained on this data?",
        answer: "The Muse Spark family of models. Exact architecture details and model sizes have not been fully disclosed publicly."
      },
      {
        question: "Did other companies run similar projects?",
        answer: "Yes. Politico reports Anthropic and Apple also ran comparable book-scanning operations but kept them confidential. This appears to be an industry-wide pattern for acquiring high-quality text corpora."
      },
      {
        question: "What should organizations do to protect against copyright risk in AI models?",
        answer: "Implement a Data Provenance framework: track training data lineage, assess copyright status, document licenses, and monitor model outputs for protected content reproduction. DigiNoron's enterprise AI solutions provide this framework."
      }
    ],
  },
  ar: {
    title: "ميتا تكشف عن مشروع \"فيلوم\": تدمير ملايين الكتب لتدريب الذكاء الاصطناعي",
    excerpt: "اشترت ميتا سراً ما يصل إلى 20 مليون كتاب مادي، أزالت تجليدها، ومسحتها لتدريب نماذج موز سبارك (Muse Spark) للذكاء الاصطناعي — بشراسة أدت إلى تعطيل سلسلة التوريد العالمية للماسحات الضوئية. كشفت وثائق المحكمة غير المغلقة في ديسمبر 2026 عن حجم مشروع فيلولم.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة للقراءة",
    tags: ["ميتا", "مشروع فيلولم", "حقوق النشر", "تدريب الذكاء الاصطناعي", "الكتب", "الاستخدام العادل", "بيانات التدريب"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed" dir="rtl">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">إجابة سريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>أجرت ميتا عملية سرية باسم «مشروع فيلولم» (Project Vellum) للاستحواذ على ما يصل إلى 20 مليون كتاب مادي، إزالة تجليدها، ومسح محتوياتها لتدريب عائلة نماذج موز سبارك (Muse Spark) للذكاء الاصطناعي — بسرعة اشترت معها كامل المعروض العالمي من الماسحات الضوئية لمدة شهرين.</strong> تدعي ميتا أن شراء الكتب المطبوعة أرخص من التراخيص الرقمية، لكن الناشرين يجادلون بأن ملكية نسخة مادية لا تمنح حقوق استنساخ لتدريب الذكاء الاصطناعي. الدعاوى، المقرر نظرها أمام هيئات محلفين في مايو 2027، قد تضع سابقة قانونية فارقة. وفق <a href="https://www.digitaltrends.com/cool-tech/meta-leak-reveals-plans-to-destroy-millions-of-books-for-ai-training-at-a-scale-that-shook-the-global-supply-of-scanners/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">ديجيتال تريندز (١٤ ديسمبر ٢٠٢٦)</a> استناداً إلى تقارير <a href="https://www.politico.com/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">بوليتيكو</a> عن وثائق المحكمة غير المغلقة.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل مؤسستك واعية بمخاطر حقوق النشر في بيانات تدريب الذكاء الاصطناعي؟ احجز استشارة حقوق رقمية متخصصة.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما هو مشروع فيلولم وكيف كُشف؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    مشروع فيلولم كان برنامج ميتا السري للحصول على كوربورات نصية ضخمة عبر مسح الكتب المادية. كشفت وثائق المحكمة غير المغلقة في ديسمبر 2026 (عبر تقارير بوليتيكو) أن ميتا اشترت الكتب بكميات كبيرة، أزالت تجليدها، ورقمنت محتوياتها لتدريب نماذج موز سبارك (Muse Spark) للذكاء الاصطناعي — تحول من استخدام مجموعات بيانات الكتب المقرصنة بعد حكم قضائي أثار الشكوك حول ذلك النهج.
  </p>
  <p>
    تُظهر العروض التقديمية الداخلية هدفاً بمسح مليون كتاب في ١-٢ أسبوع بتكلفة ٢٠-٨٠ مليون دولار. كان الحجم كبيراً لدرجة أن ميتا ومورديها اشتروا كامل مخزون الماسحات الضوئية الواردة عالمياً، مما جمد سلسلة توريد الماسحات العالمية لمدة شهرين — حقيقة أقر بها موظفو ميتا في مذكرات داخلية.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا الكتب المادية بدلاً من التراخيص الرقمية؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    منطق تكلفة ميتا: شراء الكتب المطبوعة (ملكية نسخة) أرخص من التفاوض على تراخيص رقمية مع الناشرين. لكن هذا يخلط بين ملكية جسم مادي وحقوق استنساخ حق النشر. يجادل الناشرون بأن شراء كتاب يمنحك النسخة، لا حق استنساخ محتواه المحمي بحق النشر لتدريب ذكاء اصطناعي تجاري.
  </p>
  <p>
    تستند ميتا إلى حكم <em>Bartz v. Anthropic</em> (٢٠٢٥)، حيث وجدت محكمة فيدرالية على مستوى المحكمة الجزئية أن مسح الكتب المكتسبة قانونياً لتدريب الذكاء الاصطناعي قد يندرج تحت الاستخدام العادل. ومع ذلك، هذا الحكم من محكمة فيدرالية واحدة على مستوى أول — قد يخالفه قضاة آخرون، ولم تصدر المحاكم الاستئنافية أحكامها بعد. السؤال القانوني لا يزال معلقاً.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">عمالقة التكنولوجيا الآخرون أداروا مشاريع سرية مشابهة</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يُبلغ بوليتيكو أن Anthropic وآبل (Apple) أدارتا أيضاً مشاريع مسح كتب مماثلة لكنهما أبقيتهما سريتين، وفقاً للتقارير خوفاً من رد الفعل العام. يشير هذا النمط إلى سباق على مستوى الصناعة للحصول على نصوص تدريبية عالية الجودة، حيث تتجه مختبرات الذكاء الاصطناعي الكبرى إلى الكتب المادية عندما يثبت الترخيص الرقمي تعقيداً أو تكلفة عالية.
  </p>
  <p>
    للباحثين والمؤسسات، الرسالة واضحة: مختبرات الذكاء الاصطناعي الرائدة تحصل على بيانات التدريب بأي وسيلة متاحة. الشفافية حول أصل البيانات (Data Provenance) وحقوق الملكية الفكرية أصبحت تحدياً حوكمة حاسماً.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الوضع القانوني: ثلاث محاكمات في مايو 2027، تعويضات قانونية تصل إلى ١٥٠ ألف دولار للعمل</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    ثلاث دعاوى قضائية متعلقة بحق النشر محددة لجلسات محلفين في ٣ مايو ٢٠٢٧. يطلب الناشرون تعويضات قانونية تصل إلى ١٥٠ ألف دولار لكل عمل (الحد الأقصى للانتهاك العمد). قد تربط أدلة مخفية مارك زوكربيرج مباشرة بمشروع فيلولم. امتنعت ميتا عن مناقشة الميزانية أو تأكيد ما إذا كان فيلولم مستمراً.
  </p>
  <p>
    نقطة محورية: حكم <em>Bartz v. Anthropic</em> هو سابقة قضائية واحدة على مستوى المحكمة الجزئية، وليس قانوناً ملزماً. مسألة الاستخدام العادل لتدريب الذكاء الاصطناعي على الكتب المحمية بحق النشر لا تزال مفتوحة — مخاطرة حرجة لأي مؤسسة تنشر نماذج دربت على مثل هذه البيانات.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ضرر جانبي: سلسلة توريد الماسحات العالمية مجمدة لشهرين</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    تأثير أقل شهرة: اندفاع ميتا لشراء الماسحات جمد سلسلة التوريد العالمية لمدة شهرين. لم تستطع المكتبات، الأرشيفات، والناشرون الصغار الحصول على ماسحات خلال تلك الفترة. كما لاحظت Digital Trends، «دفعت ميتا بقوة وبجدية» — نتيجة غير مقصودة لعمليات بيانات الذكاء الاصطناعي واسعة النطاق على البنية التحتية للمعرفة.
  </p>
  <p>
    يسلط هذا الضوء على كيف يمكن لعمليات بيانات الذكاء الاصطناعي واسعة النطاق أن تنتشر عبر سلاسل التوريد المادية، مؤثرة على المؤسسات التي تحفظ وتوفر الوصول للمعرفة.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">درس للباحثين والناشرين والمؤسسات: أصل البيانات (Data Provenance) لم يعد اختيارياً</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يحذر مشروع فيلولم من أن بيانات تدريب الذكاء الاصطناعي أصبحت «صندوقاً أسود» (Black Box). عندما تتدرب النماذج الأساسية على كتب محمية بحق النشر ممسوحة، فإن مخرجاتها قد تستنسخ محتوى محمياً — مما يخلق مسؤولية قانونية للمستخدمين النهائيين والمؤسسات الناشرة للنموذج.
  </p>
  <p>
    أفضل دفاع هو شفافية أصل البيانات: في <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">حلول الذكاء الاصطناعي المؤسسي من ديجي نورون</a> نقدم أدوات وأطر عمل لتتبع نسب البيانات، تقييم مخاطر حق النشر، وحوكمة نشر النماذج.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الطريق المقبل: التشريع، الترخيص الجماعي، أم التقاضي المطول؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    ثلاثة سيناريوهات محتملة: (١) تؤكد المحاكم الاستخدام العادل لمسح الكتب — على الناشرين بناء نماذج ترخيص جماعي؛ (٢) تثبت المحاكم الانتهاك العمد — ترتفع تكاليف تدريب الذكاء الاصطناعي بين ليلة وضحاها؛ (٣) يتدخل المشرعون بإطار جديد لبيانات تدريب الذكاء الاصطناعي (على غرار توجيهات الاتحاد الأوروبي).
  </p>
  <p>
    أياً كان المسار، التكليف لأمناء البيانات ومديري المخاطر واحد: تحقق من أن بيانات تدريب نماذج الذكاء الاصطناعي لديك ذات أصل شفاف ومُرخص. لم يعد اختيارياً — إنه ضرورة استراتيجية.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">جدول مقارنة: استراتيجيات توفير البيانات لتدريب الذكاء الاصطناعي</h2>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">المعيار</th>
          <th class="p-3 text-right">مسح الكتب المادية (مشروع فيلولم)</th>
          <th class="p-3 text-right">التراخيص الرقمية من الناشرين</th>
          <th class="p-3 text-right">زحف الويب المفتوح (Common Crawl وغيره)</th>
          <th class="p-3 text-right">بيانات الملكية العامة/المرخصة (جوتنبرغ، ويكيبيديا، إلخ)</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">المخاطر القانونية</td>
          <td class="p-3">عالية — في التقاضي، الاستخدام العادل غير مستقر</td>
          <td class="p-3">منخفضة — عقد صريح يمنح حقوق الاستخدام</td>
          <td class="p-3">متوسطة — الاستخدام العادل متنازع عليه، دعاوى جارية</td>
          <td class="p-3">منخفضة — ملكية عامة أو إذن صريح</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">التكلفة</td>
          <td class="p-3">منخفضة إلى متوسطة (شراء كتاب + مسح)</td>
          <td class="p-3">عالية (تفاوض، إتاوات، إدارة عقود)</td>
          <td class="p-3">منخفضة (وصول مجاني، تكلفة تخزين/معالجة)</td>
          <td class="p-3">منخفضة جداً (مجاني، بدون حق نشر)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">قابلية التوسع</td>
          <td class="p-3">محدودة بسرعة المسح وسلسلة التوريد</td>
          <td class="p-3">محدودة بتفاوض الناشرين</td>
          <td class="p-3">عالية جداً (تريليونات توكن متاحة)</td>
          <td class="p-3">متوسطة (كوربوس منقى لكن أصغر)</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">جودة النص</td>
          <td class="p-3">عالية (محرر، منظم)</td>
          <td class="p-3">عالية (نسخ الناشر النهائية)</td>
          <td class="p-3">منخفضة (ضوضاء، تكرار، محتوى رديء)</td>
          <td class="p-3">عالية (محرر، موثوق، مرجعي)</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">تتبع الأصل (Provenance)</td>
          <td class="p-3">منخفضة — تتبع كل كتاب على حدة صعب</td>
          <td class="p-3">عالية — العقود قابلة للتتبع</td>
          <td class="p-3">منخفضة جداً — مصادر مجهولة/مختلطة</td>
          <td class="p-3">عالية — مصادر معروفة وموثقة</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">مخاطر استنساخ حق النشر في المخرجات</td>
          <td class="p-3">عالية — محتوى محمي بحق النشر في بيانات التدريب</td>
          <td class="p-3">مُسيطر عليها — حسب شروط العقد</td>
          <td class="p-3">عالية — محتوى محمي في زحف الويب</td>
          <td class="p-3">منخفضة — محتوى ملكية عامة أو مرخص</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">مناسب لـ</td>
          <td class="p-3">نماذج الأساس (Foundation Models) إثراء الكوربوس</td>
          <td class="p-3">نماذج متخصصة، حصرية، بمخاطر مضبوطة</td>
          <td class="p-3">التدريب المسبق الضخم، النماذج مفتوحة</td>
          <td class="p-3">البحث، التعليم، نماذج صغيرة، اختبار الأمان</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    ملخص الجدول: مشروع فيلولم هو المسار «الرخيص والسريع» للمقياس الضخم، لكن يحمل مسؤولية قانونية ومخاطر استنساخ حق النشر. الترخيص وبيانات الملكية العامة هما المساران المستديمان.
  </p>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">بحاجة لتقييم مخاطر حق النشر في بيانات تدريب نماذجك؟ تواصل مع فريق الحقوق الرقمية في ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">خمسة مفاهيم خاطئة شائعة حول مشروع فيلولم وبيانات تدريب الذكاء الاصطناعي</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. الافتراض أن شراء كتاب مادي يمنح حقوق تدريب الذكاء الاصطناعي</p>
      <p>ملكية نسخة مادية (Ownership of a Copy) تختلف عن حق الاستنساخ (Reproduction Right). شراء كتاب لا يمنح حق مسح واستخدام نصه لتدريب ذكاء اصطناعي تجاري — هذه هي جوهر دعوى الناشرين.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. اعتبار حكم Bartz v. Anthropic قانوناً مستقراً</p>
      <p>الحكم من محكمة فيدرالية واحدة على مستوى أول. قد يحكم قضاة آخرون بشكل مختلف، والمحاكم الاستئنافية لم تصدر أحكامها بعد. إنه سابقة مقنعة، لا قانون ملزم.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. تجاهل التأثير الجانبي على البنية التحتية للمعرفة</p>
      <p>طلب ميتا للماسحات جمد المعروض العالمي لمدة شهرين. المكتبات، الأرشيفات، والباحثون المستقلون كانوا ضحايا جانبيين. عمليات بيانات الذكاء الاصطناعي واسعة لها عواقب على سلاسل التوريد المادية.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. افتراض أن «بيانات الويب المفتوحة» بديل آمن للكتب المحمية بحق النشر</p>
      <p>كوربورات Common Crawl وما شابهها تحتوي كميات هائلة من محتوى محمي بحق النشر، ضوضاء، وتكرار. كل من المخاطرة القانونية والجودة موضع تساؤل.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. عدم وجود إطار أصل البيانات (Data Provenance) للنماذج المنشورة</p>
      <p>بدون تتبع نسب البيانات (Data Lineage)، المؤسسات لا تعرف على ماذا تدربت نماذجها. في <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">حوكمة الذكاء الاصطناعي من ديجي نورون</a> ننفذ أدوات الأصل، تقييم مخاطر حق النشر، ومراقبة مخرجات النموذج.</p>
    </div>
  </div>

  <!-- Voice Search Q&As -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو مشروع فيلولم الخاص بميتا؟</p>
      <p>مشروع فيلولم كان برنامج ميتا السري لشراء ملايين الكتب المادية، إزالة تجليدها، ومسحها لتدريب نماذج موز سبارك (Muse Spark) للذكاء الاصطناعي. كشفت وثائق المحكمة غير المغلقة في ديسمبر 2026 عن الحجم.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل مسح الكتب لتدريب الذكاء الاصطناعي قانوني؟</p>
      <p>قانونياً غير مستقر. حكم 2025 في Bartz v. Anthropic وجد أنه قد يكون استخداماً عادلاً، لكنه قرار محكمة جزئية واحدة فقط. ثلاث دعاوى تذهب للمحلفين في مايو 2027، تطلب ما يصل إلى 150 ألف دولار لكل عمل كتعويضات قانونية.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">لماذا اشترت ميتا كتباً مادية بدلاً من تراخيص رقمية؟</p>
      <p>حجة تكلفة ميتا: الكتب المطبوعة أرخص من التفاوض على تراخيص رقمية مع الناشرين. يجادل الناشرون بأن ملكية نسخة لا تنقل حقوق الاستنساخ لتدريب الذكاء الاصطناعي.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما تأثير ذلك على سلسلة توريد الماسحات؟</p>
      <p>ميتا وموردوها اشتروا كامل مخزون الماسحات الواردة عالمياً، مما جمد المعروض العالمي لمدة شهرين — لم تستطع المكتبات والأرشيفات اقتناء ماسحات خلال تلك الفترة.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">لأطر أصل البيانات، تقييم مخاطر حق النشر، وحوكمة النموذج، استشر ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة المتكررة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">متى كُشف مشروع فيلولم وما مصدر الخبر؟</p>
      <p>كُشفت وثائق المحكمة التي كانت مختومة سابقاً في ديسمبر 2026 عبر <a href="https://www.politico.com/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">بوليتيكو</a>. نشرت Digital Trends تحليلاً في ١٤ ديسمبر ٢٠٢٦.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">كم كتاباً كانت ميتا تستهدف؟</p>
      <p>ما يصل إلى 20 مليون كتاب. عرض داخلي حدد خطة لشراء ومسح مليون كتاب في ١-٢ أسبوع بتكلفة ٢٠-٨٠ مليون دولار.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما النماذج التي تدربت على هذه البيانات؟</p>
      <p>عائلة نماذج «موز سبارك» (Muse Spark). لم يتم الكشف عن تفاصيل العمارة والأحجام الدقيقة للنماذج بشكل كامل علناً.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل شركات أخرى أدارت مشاريع مشابهة؟</p>
      <p>نعم. يُبلغ بوليتيكو أن Anthropic وآبل أدارتا عمليات مسح كتب مماثلة لكن أبقيتهما سريتين. يبدو هذا نمطاً على مستوى الصناعة للحصول على كوربورات نصية عالية الجودة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا يجب على المؤسسات فعله للحماية من مخاطر حق النشر في نماذج الذكاء الاصطناعي؟</p>
      <p>تنفيذ إطار أصل البيانات (Data Provenance): تتبع نسب بيانات التدريب، تقييم حالة حق النشر، توثيق التراخيص، ومراقبة مخرجات النموذج لاستنساخ المحتوى المحمي. <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">حلول الذكاء الاصطناعي المؤسسي من ديجي نورون</a> توفر هذا الإطار.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      يجلب فريق ديجي نورون المتخصص ٥+ سنوات من مشاريع الذكاء الاصطناعي الواقعية — تمتد عبر البتروكيماويات، المرافق المائية، الإدارة الحضرية، وتجارة التجزئة الكبرى — منتجاً مقالات ودورات تُعد القادة، الموظفين، والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "متى كُشف مشروع فيلولم وما مصدر الخبر؟",
        answer: "كُشفت وثائق المحكمة التي كانت مختومة سابقاً في ديسمبر 2026 عبر بوليتيكو. نشرت Digital Trends تحليلاً في ١٤ ديسمبر ٢٠٢٦."
      },
      {
        question: "كم كتاباً كانت ميتا تستهدف؟",
        answer: "ما يصل إلى 20 مليون كتاب. عرض داخلي حدد خطة لشراء ومسح مليون كتاب في ١-٢ أسبوع بتكلفة ٢٠-٨٠ مليون دولار."
      },
      {
        question: "ما النماذج التي تدربت على هذه البيانات؟",
        answer: "عائلة نماذج «موز سبارك» (Muse Spark). لم يتم الكشف عن تفاصيل العمارة والأحجام الدقيقة للنماذج بشكل كامل علناً."
      },
      {
        question: "هل شركات أخرى أدارت مشاريع مشابهة؟",
        answer: "نعم. يُبلغ بوليتيكو أن Anthropic وآبل أدارتا عمليات مسح كتب مماثلة لكن أبقيتهما سريتين. يبدو هذا نمطاً على مستوى الصناعة للحصول على كوربورات نصية عالية الجودة."
      },
      {
        question: "ماذا يجب على المؤسسات فعله للحماية من مخاطر حق النشر في نماذج الذكاء الاصطناعي؟",
        answer: "تنفيذ إطار أصل البيانات (Data Provenance): تتبع نسب بيانات التدريب، تقييم حالة حق النشر، توثيق التراخيص، ومراقبة مخرجات النموذج لاستنساخ المحتوى المحمي. حلول الذكاء الاصطناعي المؤسسي من ديجي نورون توفر هذا الإطار."
      }
    ],
  },
};