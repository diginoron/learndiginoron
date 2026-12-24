import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const zuoraQwenAgentSwitchTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "When a Company Swapped Its Expensive AI Model for an Open One: Zuora's Incident Agent Story",
    excerpt: "Zuora moved its incident agent from Claude Sonnet to open-weight Qwen and, by training on its own data, lifted important-incident detection from 45.3% to 93.3%.",
    categoryName: "AI Trends & News",
    readTime: "12 min read",
    tags: ["Artificial Intelligence", "AI Agents", "Zuora", "Qwen", "Open Models", "Enterprise AI"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick Answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>What did Zuora do?</strong> The company moved its incident-detection agent from Claude Sonnet 4.5 to the open-weight Qwen3.6-27B. The base model found only 45.3% of the important production incidents, but by optimising its instructions and applying multi-turn reinforcement learning on its own data, Zuora raised live coverage to 93.3%. Source: <a href="https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">AI News (December 23, 2026)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want to know whether a stronger model or a cheaper model trained on your own data fits your team better? Explore DigiNoron's model-selection path with our consultants.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation and a Quote
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Exactly Did Zuora Do?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Zuora moved its Customer Reliability Engineering agent from the ready-made Claude Sonnet 4.5 to the open-weight Qwen3.6-27B so it could customise the model on its own work. The goal was a model the company could tune with its own data and criteria, not one it merely calls from outside.
  </p>
  <p>
    Zuora did not leave the new model untuned. The team first ran it in shadow mode beside the old model, then optimised its instructions, and finally trained it with reinforcement learning on thousands of real examples. The model swap was a full measurement and training programme, not a simple technical change.
  </p>
  <p>
    For managers, the lesson is clear: a cheaper model only pays off when it performs well enough on your real work and you can measure that quality yourself.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Does This Incident Agent Work?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    The agent runs inside Zuora's internal multi-agent platform, Ananta, and engineers reach it through Slack. When monitoring sees an anomaly in request volume, errors, or latency across thousands of customer tenants, the agent finds the relevant dashboards and queries and returns P2, P3, P4, or no incident.
  </p>
  <p>
    A typical check takes 6 to 9 turns and 20 to 30 tool calls, and the agent reviews 80 to 100 alerts per day. It does not act on its own verdict: engineers review each incident it raises before deciding what to do.
  </p>
  <p>
    Zuora had no human labels at scale, so production verdicts from Sonnet became the reference. The key measure was P2 recall: what share of the important incidents Sonnet found did the new model also find? Missing an important incident costs far more than mislabelling a minor one.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Why Was the Base Qwen Model Not Enough?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    In the first live evaluation, base Qwen3.6-27B found only 45.3% of important P2 incidents, so more than half slipped past it. The open model is not weak in itself; it simply does not yet know Zuora's instructions, data, and working habits, and that familiarity is decisive in incident detection.
  </p>
  <p>
    The general lesson: public benchmarks cannot replace evaluation on your own work. A model that shines in a public test may perform poorly with your vocabulary, your data, and your rules.
  </p>
  <p>
    That is why Zuora switched in stages: first a safe practice environment, then instruction optimisation, then reinforcement learning on its real traces. Each stage built on the previous one.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Was the Safe Replay Environment Built?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Zuora rebuilt the agent's working environment from production traces: it snapshotted each session database and set lookup tools such as tenant details and dashboards to return recorded results, with a real SQL engine over the snapshots so new valid queries also returned valid answers.
  </p>
  <p>
    The mock replayed about 6,000 real Sonnet 4.5 sessions and preserved roughly 85% of the production P2 incident patterns. The team could test the new model repeatedly with no risk to real customers and see exactly where it failed.
  </p>
  <p>
    Think of it as a practice field: the new agent sees the real scenes, but no incident reaches a real customer. Without such an environment, training and testing on live data are both risky and hard to repeat. Details are in the <a href="https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">AI News report</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Much Did Instruction Optimisation Alone Help?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    With <a href="https://aws.amazon.com/bedrock/agentcore/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Amazon Bedrock AgentCore</a>, Zuora automated prompt improvement: the service reads traces and the current system prompt, proposes a revised prompt, and explains each change. A code-based evaluator compared every verdict with Sonnet's, weighted toward catching P2 incidents.
  </p>
  <p>
    With no model training at all, offline P2 recall rose from 55.6% to 74.2%. Better instructions mean clearer rules, examples, and check steps that engineers previously had to tune by hand, trace by trace.
  </p>
  <p>
    Engineers still reviewed proposed prompts before deployment. Automation did not replace human judgement; it cut the search for the faulty instruction from hours of manual reading to minutes.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">What Did Reinforcement Learning on the Company's Own Data Do?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    In the third step, Zuora fine-tuned Qwen with multi-turn reinforcement learning in <a href="https://aws.amazon.com/sagemaker/ai/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Amazon SageMaker AI</a>: 3,098 tasks built from production traces, each with its own telemetry snapshot, with rewards computed against the Sonnet verdict. Reinforcement learning alone reached 92.5% offline recall.
  </p>
  <p>
    Combining instruction optimisation with reinforcement learning reached 95.7% offline and 93.3% in live evaluation on new alerts. In other words, the trained open model found almost every important incident the expensive model had found.
  </p>
  <p>
    Zuora warns that these figures describe its own setup and can differ for other agents, datasets, and evaluators. Its data also stayed inside its AWS boundary and was not shared with the model provider.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">How Did the Agent's Behaviour Change, and What Is the Organisational Lesson?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    After training, the agent checked history instead of guessing: sessions querying the last 30 days rose from 30% to 99%, more parallel queries cut average turns from 7.6 to 6.8, and reports became shorter and more numerical, with about 36% shorter written reasoning and about 70% more cited numbers.
  </p>
  <p>
    The base model often noticed repeated metric spikes but did not escalate them as incidents. After reinforcement learning, it escalated those patterns correctly and ran roughly 44% more metric queries per session.
  </p>
  <p>
    The organisational lesson: stop asking which model is stronger in general. Ask which model performs best on your real work, by your own criteria, and at what cost. Zuora answered that question with numbers.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Comparison Table: Four Ways to Run a Model in an Enterprise Agent</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    An enterprise agent has four main options: a ready-made expensive model, a base open model, an open model with optimised instructions, and an open model with optimised instructions plus reinforcement learning and shadow testing. Zuora's real results compare them below.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-left">Approach</th>
          <th class="p-3 text-left">How It Works</th>
          <th class="p-3 text-left">Strength</th>
          <th class="p-3 text-left">Main Limitation</th>
          <th class="p-3 text-left">Best For</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Ready-made expensive model (Sonnet)</td>
          <td class="p-3">Call an external model with no training on your data</td>
          <td class="p-3">Fast start and strong base quality</td>
          <td class="p-3">Little control over behaviour; higher cost per run</td>
          <td class="p-3">Getting started and quick prototypes</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Base open model (Qwen)</td>
          <td class="p-3">Direct swap with no tuning at all</td>
          <td class="p-3">Flexible and can run inside your own boundary</td>
          <td class="p-3">Found only 45.3% of key incidents at Zuora</td>
          <td class="p-3">Only after evaluation on your real work</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">Open model + optimised instructions</td>
          <td class="p-3">Automatic prompt revision with an evaluator and human review</td>
          <td class="p-3">Recall rose 55.6% to 74.2% with no model training</td>
          <td class="p-3">Quality ceiling below reinforcement learning</td>
          <td class="p-3">Cheap first improvement step</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">Open model + instructions + RL</td>
          <td class="p-3">Multi-turn training on real traces plus shadow testing</td>
          <td class="p-3">93.3% live with full control over behaviour</td>
          <td class="p-3">Needs reference data, a replay environment, and a technical team</td>
          <td class="p-3">High-volume, sensitive enterprise agents</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Want a real evaluation on your own data for your team's agent?</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Five Common Mistakes When Swapping an Enterprise Agent's Model</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">1. A raw model swap with no shadow testing</p>
      <p>Do not put a new model straight in front of customers. Zuora sent every request to both models and kept the new verdicts in reports only. Shadow testing reveals errors before they cause harm.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">2. No clear reference standard</p>
      <p>Zuora had no human labels and used Sonnet verdicts as the reference, weighted toward P2 incidents. If success is undefined from the start, any model can look good or bad and decisions go blind.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">3. Training and testing on live data with no replay environment</p>
      <p>Running thousands of practice cases on a live system is risky and its results are hard to repeat. A replay environment from database snapshots lets the agent practise on the same scenes again and again.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">4. Seeing only the final verdict, not the agent's trace</p>
      <p>Reading traces showed Zuora that the agent skipped history and ignored repeated spikes. Without the intermediate tool calls, you see only the label and the cause of failure stays hidden.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">5. Copying one company's number to every organisation</p>
      <p>The 93.3% figure belongs to Zuora's agent, data, and evaluator, and the company itself warns results differ elsewhere. The right move is to repeat the same measurement on your own work.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions (Voice Search)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Why did Zuora change its AI model?</p>
      <p>To have an open model it can customise and train on its own data and criteria, instead of a ready-made model it only calls from outside, so the company controls the agent's behaviour itself.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Can a cheaper open model really match an expensive one?</p>
      <p>Base Qwen found only 45.3% of important incidents. After instruction optimisation, reinforcement learning, and shadow testing, it reached 93.3% live, almost matching the previous model.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is shadow testing for an AI agent?</p>
      <p>The new model receives the same real requests beside the active model and produces answers, but those answers never reach users or engineers; they are recorded only for evaluation.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Where should organisations start?</p>
      <p>Start with one limited, repetitive task, define success and a reference standard in advance, test the new model in shadow mode, then improve instructions and, if needed, training step by step.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Choosing a model for an enterprise agent is a decision for numbers, not guesses. Start your team with a real evaluation.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get Expert Consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-l-4 border-indigo-600 pl-4">Frequently Asked Questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What exactly did Zuora change?</p>
      <p>Zuora moved its incident-detection agent from Claude Sonnet 4.5 to the open-weight Qwen3.6-27B. It was not a simple swap: shadow testing on Bedrock AgentCore, instruction optimisation, and multi-turn reinforcement learning in SageMaker AI were added.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">How good was the new model at first?</p>
      <p>Base Qwen3.6-27B found only 45.3% of the important P2 incidents Sonnet had found in live evaluation. Instruction tuning lifted offline recall to 74.2% and reinforcement learning to 92.5%; together they reached 93.3% live.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Why does evaluation on real work beat public benchmarks?</p>
      <p>Because your agent works with your vocabulary, data, and criteria. Zuora had no large-scale human labels and used Sonnet verdicts as its reference; your reference can be human judgement or your current system.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Will every organisation get the same result?</p>
      <p>Not necessarily. Zuora itself says the figures belong to its own setup, data, and evaluator and may differ elsewhere. The transferable value is the method: safe replay, shadow testing, instruction tuning, and staged training.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Where did Zuora's training data stay?</p>
      <p>Inside Zuora's own AWS boundary. It was not shared with the model provider and was not used to train foundation models, which matters greatly for organisations where data privacy is critical.</p>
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
      {
        question: "What exactly did Zuora change?",
        answer: "Zuora moved its incident-detection agent from Claude Sonnet 4.5 to the open-weight Qwen3.6-27B. It was not a simple swap: shadow testing on Bedrock AgentCore, instruction optimisation, and multi-turn reinforcement learning in SageMaker AI were added."
      },
      {
        question: "How good was the new model at first?",
        answer: "Base Qwen3.6-27B found only 45.3% of the important P2 incidents Sonnet had found in live evaluation. Instruction tuning lifted offline recall to 74.2% and reinforcement learning to 92.5%; together they reached 93.3% live."
      },
      {
        question: "Why does evaluation on real work beat public benchmarks?",
        answer: "Because your agent works with your vocabulary, data, and criteria. Zuora had no large-scale human labels and used Sonnet verdicts as its reference; your reference can be human judgement or your current system."
      },
      {
        question: "Will every organisation get the same result?",
        answer: "Not necessarily. Zuora itself says the figures belong to its own setup, data, and evaluator and may differ elsewhere. The transferable value is the method: safe replay, shadow testing, instruction tuning, and staged training."
      },
      {
        question: "Where did Zuora's training data stay?",
        answer: "Inside Zuora's own AWS boundary. It was not shared with the model provider and was not used to train foundation models, which matters greatly for organisations where data privacy is critical."
      },
    ],
  },
  ar: {
    title: "عندما استبدلت شركة نموذج الذكاء الاصطناعي الباهظ بنموذج مفتوح: قصة وكيل الحوادث في Zuora",
    excerpt: "نقلت Zuora وكيل الحوادث من Claude Sonnet إلى Qwen المفتوح، وبالتدريب على بياناتها نفسها رفعت كشف الحوادث المهمة من ٤٥٫٣٪ إلى ٩٣٫٣٪.",
    categoryName: "اتجاهات وأخبار الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["الذكاء الاصطناعي", "وكلاء الذكاء الاصطناعي", "Zuora", "Qwen", "نماذج مفتوحة", "ذكاء اصطناعي مؤسسي"],
    content: `<div dir="rtl" class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>ماذا فعلت Zuora؟</strong> نقلت الشركة وكيل كشف الحوادث من Claude Sonnet 4.5 إلى النموذج المفتوح Qwen3.6-27B. النموذج الأساسي وجد ٤٥٫٣٪ فقط من الحوادث المهمة، لكن بعد تحسين التعليمات والتعلم المعزز متعدد الجولات على بياناتها نفسها، وصلت التغطية الحية إلى ٩٣٫٣٪. المصدر: <a href="https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">AI News (٢٣ ديسمبر ٢٠٢٦)</a>.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريدون معرفة ما إذا كان الأنسب لفريقكم نموذج أقوى أم نموذج أرخص مدرّب على بياناتكم؟ استكشفوا مسار اختيار النموذج لدى ديجي نورون مع مستشارينا.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة وعرض سعر
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا فعلت Zuora بالضبط؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    نقلت Zuora وكيل موثوقية العملاء من Claude Sonnet 4.5 الجاهز إلى Qwen3.6-27B مفتوح الأوزان لتتمكن من تخصيص النموذج على عملها الحقيقي. كان الهدف امتلاك نموذج تستطيع الشركة ضبطه ببياناتها ومعاييرها، لا نموذجًا تُستدعى خدماته من الخارج فقط.
  </p>
  <p>
    لم تترك Zuora النموذج الجديد دون ضبط. شغّلت الفريق أولًا في الوضع الظلي بجانب النموذج القديم، ثم حسّن تعليماته، ثم درّبه بالتعلم المعزز على آلاف الأمثلة الحقيقية. لم يكن تبديل النموذج تغييرًا تقنيًا بسيطًا؛ بل برنامج قياس وتدريب كامل.
  </p>
  <p>
    الدرس للمدراء واضح: النموذج الأرخص لا يفيد وحده. تفيد التوفير عندما يعمل النموذج الأرخص جيدًا بما يكفي على عملكم الحقيقي وتستطيعون قياس جودته بأنفسكم.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف يعمل وكيل الحوادث هذا؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يعمل الوكيل داخل منصة Zuora الداخلية متعددة الوكلاء Ananta، ويصل إليه المهندسون عبر Slack. عندما ترصد المراقبة شذوذًا في حجم الطلبات أو الأخطاء أو زمن الاستجابة لدى آلاف المستأجرين من العملاء، يجد الوكيل لوحات المتابعة والاستعلامات اللازمة ويعيد P2 أو P3 أو P4 أو «لا حادث».
  </p>
  <p>
    يستغرق الفحص النموذجي من ٦ إلى ٩ جولات ومن ٢٠ إلى ٣٠ استدعاء أداة، ويراجع الوكيل من ٨٠ إلى ١٠٠ تنبيه يوميًا. لا ينفذ الوكيل القرار بنفسه؛ يراجع المهندسون كل حادث يعلنه قبل اتخاذ أي إجراء.
  </p>
  <p>
    لم يكن لدى Zuora تصنيفات بشرية على نطاق واسع، فأصبحت أحكام Sonnet في الإنتاج هي المرجع. المقياس الأهم كان «استدعاء P2»، أي ما نسبة الحوادث المهمة التي وجدها Sonnet ووجدها النموذج الجديد أيضًا. تفويت حادث مهم أغلى بكثير من الخطأ في تصنيف حادث بسيط.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">لماذا لم يكفِ نموذج Qwen الأساسي؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    في أول تقييم حي، وجد Qwen3.6-27B الأساسي ٤٥٫٣٪ فقط من حوادث P2 المهمة، أي أن أكثر من نصفها فاته. النموذج المفتوح ليس ضعيفًا بذاته؛ بل لم يتعرّف بعد على تعليمات Zuora وبياناتها وعادات عملها، وهذا التعارف حاسم في كشف الحوادث.
  </p>
  <p>
    الدرس العام: لا تستطيع المقارنات العامة أن تحل محل التقييم على عملكم الحقيقي. النموذج الذي يلمع في اختبار عام قد يعمل ضعيفًا بمفرداتكم وبياناتكم وقواعدكم.
  </p>
  <p>
    لهذا انتقلت Zuora على مراحل: بيئة تدريب آمنة أولًا، ثم تحسين التعليمات، ثم التعلم المعزز على آثارها الحقيقية. ركبت كل مرحلة على ما قبلها.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف بُنيت بيئة الإعادة الآمنة؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أعادت Zuora بناء بيئة عمل الوكيل من آثار الإنتاج: أخذت لقطات من قاعدة بيانات كل جلسة وضبطت أدوات مثل تفاصيل المستأجر ولوحات المتابعة لتُعيد النتائج المسجلة نفسها، مع محرك SQL حقيقي فوق اللقطات لتصل الاستعلامات الجديدة الصحيحة إلى إجابات صحيحة.
  </p>
  <p>
    أعادت البيئة تشغيل نحو ٦٠٠٠ جلسة حقيقية من Sonnet 4.5 وحفظت نحو ٨٥٪ من أنماط حوادث P2 في الإنتاج. أمكن للفريق اختبار النموذج الجديد مرارًا دون خطر على العملاء الحقيقيين ورؤية مواضع خطئه بدقة.
  </p>
  <p>
    يمكن تسمية هذا «التدريب في ملعب مغلق»: يرى الوكيل الجديد المشاهد الحقيقية كلها، لكن لا حادث يصل إلى عميل حقيقي. دون بيئة كهذه يكون التدريب والاختبار على البيانات الحية خطرين ويصعب تكرار نتائجهما. التفاصيل في <a href="https://www.artificialintelligence-news.com/news/why-zuora-switched-incident-agent-from-sonnet-to-qwen/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">تقرير AI News</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ما أثر تحسين التعليمات وحده؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    مع <a href="https://aws.amazon.com/bedrock/agentcore/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Amazon Bedrock AgentCore</a> أتمتت Zuora تحسين الموجّهات: يقرأ النظام آثار التنفيذ والموجّه الحالي ويقترح نسخة محسّنة ويشرح كل تغيير. قارن مقيّم برمجي كل حكم بحكم Sonnet مع وزن أكبر لالتقاط حوادث P2.
  </p>
  <p>
    دون أي تدريب للنموذج، ارتفع الاستدعاء غير المتصل لحوادث P2 من ٥٥٫٦٪ إلى ٧٤٫٢٪. تحسين التعليمات يعني كتابة أوضح للقواعد والأمثلة وخطوات الفحص، وهو ما كان المهندسون يفعلونه يدويًا بقراءة آثار مئات التنفيذات.
  </p>
  <p>
    راجع المهندسون النسخ المقترحة قبل النشر. لم تحل الأتمتة محل الحكم البشري؛ بل اختصرت البحث عن التعليمات المسببة للخطأ من قراءة يدوية طويلة إلى دقائق.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">ماذا فعل التعلم المعزز على بيانات الشركة نفسها؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    في الخطوة الثالثة درّبت Zuora نموذج Qwen بالتعلم المعزز متعدد الجولات في <a href="https://aws.amazon.com/sagemaker/ai/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Amazon SageMaker AI</a>: بُنيت ٣٠٩٨ مهمة من آثار حقيقية، نفّذت كل مهمة مع لقطة بيانات القياس الخاصة بها، وحُسبت المكافأة بمقارنة النتيجة بحكم Sonnet. بلغ التعلم المعزز وحده ٩٢٫٥٪ غير متصل.
  </p>
  <p>
    عند الجمع بين تحسين التعليمات والتعلم المعزز بلغت النتيجة ٩٥٫٧٪ غير متصلة و٩٣٫٣٪ في التقييم الحي على تنبيهات جديدة. أي أن النموذج المفتوح المدرّب وجد تقريبًا كل حادث مهم كان النموذج الباهظ يجده.
  </p>
  <p>
    حذّرت Zuora صراحة من أن هذه الأرقام خاصة بإعداداتها وقد تختلف لدى وكلاء وبيانات ومقيّمين آخرين. بقيت بياناتها أيضًا داخل حدود AWS الخاصة بها ولم تُشارك مع مزود النموذج.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">كيف تغير سلوك الوكيل وما الدرس التنظيمي؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    بعد التدريب صار الوكيل يراجع السجل بدل التخمين: ارتفعت الجلسات التي تستعلم عن آخر ٣٠ يومًا من ٣٠٪ إلى ٩٩٪، وقلّصت الاستعلامات الموازية الأكبر متوسط الجولات من ٧٫٦ إلى ٦٫٨، وأصبحت التقارير أقصر وأغنى بالأرقام؛ قلّ الاستدلال المكتوب نحو ٣٦٪ وزادت الاستشهادات بالأرقام نحو ٧٠٪.
  </p>
  <p>
    كان النموذج الأساسي يرى غالبًا قفزات متكررة في المقاييس لكنه لا يصعّدها كحوادث. بعد التعلم المعزز صعّد هذه الأنماط صحيحًا ونفّذ نحو ٤٤٪ استعلامات مقاييس أكثر في كل جلسة.
  </p>
  <p>
    الدرس التنظيمي واضح: توقفوا عن سؤال «أي نموذج أقوى عمومًا؟» واسألوا «أي نموذج يعمل أفضل على عملنا الحقيقي، بمعاييرنا، وبأي تكلفة؟» أجابت Zuora عن هذا السؤال بالأرقام.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">جدول المقارنة: أربع طرق لتشغيل نموذج في وكيل مؤسسي</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    أمام وكيل المؤسسة أربع طرق رئيسية: نموذج باهظ جاهز، نموذج مفتوح أساسي، نموذج مفتوح بتعليمات محسّنة، ونموذج مفتوح بتعليمات محسّنة مع تعلم معزز واختبار ظلي. يقارن الجدول التالي هذه الطرق بتجربة Zuora الحقيقية.
  </p>
  <div class="overflow-x-auto my-8">
    <table class="w-full text-sm border border-slate-300 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-600 text-white">
          <th class="p-3 text-right">الطريقة</th>
          <th class="p-3 text-right">كيف تعمل؟</th>
          <th class="p-3 text-right">نقطة القوة</th>
          <th class="p-3 text-right">القيد الرئيسي</th>
          <th class="p-3 text-right">مناسبة لمن؟</th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">نموذج باهظ جاهز (Sonnet)</td>
          <td class="p-3">استدعاء نموذج خارجي دون تدريب على بياناتكم</td>
          <td class="p-3">بداية سريعة وجودة أساسية عالية</td>
          <td class="p-3">سيطرة قليلة على السلوك وتكلفة تشغيل أعلى</td>
          <td class="p-3">البداية والنماذج الأولية السريعة</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">نموذج مفتوح أساسي (Qwen)</td>
          <td class="p-3">استبدال مباشر دون أي ضبط</td>
          <td class="p-3">مرونة وإمكان التشغيل داخل حدودكم</td>
          <td class="p-3">وجد ٤٥٫٣٪ فقط من الحوادث المهمة لدى Zuora</td>
          <td class="p-3">بعد التقييم على العمل الحقيقي فقط</td>
        </tr>
        <tr class="border-t border-slate-200">
          <td class="p-3 font-bold">نموذج مفتوح + تعليمات محسّنة</td>
          <td class="p-3">مراجعة تلقائية للموجّهات بمقيّم ومراجعة بشرية</td>
          <td class="p-3">ارتفع الاستدعاء من ٥٥٫٦٪ إلى ٧٤٫٢٪ دون تدريب نموذج</td>
          <td class="p-3">سقف جودته أدنى من التعلم المعزز</td>
          <td class="p-3">خطوة تحسين أولى منخفضة التكلفة</td>
        </tr>
        <tr class="border-t border-slate-200 bg-slate-50">
          <td class="p-3 font-bold">نموذج مفتوح + تعليمات + تعلم معزز</td>
          <td class="p-3">تدريب متعدد الجولات على آثار حقيقية واختبار ظلي</td>
          <td class="p-3">٩٣٫٣٪ حيًا مع سيطرة كاملة على السلوك</td>
          <td class="p-3">يحتاج بيانات مرجعية وبيئة إعادة وفريقًا تقنيًا</td>
          <td class="p-3">الوكلاء المؤسسية عالية الحجم والحساسية</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">هل تريدون تقييمًا حقيقيًا على بياناتكم لوكيل فريقكم؟</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">خمسة أخطاء شائعة عند تبديل نموذج الوكيل المؤسسي</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">١. تبديل خام دون اختبار ظلي</p>
      <p>لا تطلقوا نموذجًا جديدًا مباشرة أمام العملاء. أرسلت Zuora كل طلب إلى النموذجين واحتفظت بأحكام النموذج الجديد في التقارير فقط. الاختبار الظلي يكشف الأخطاء قبل وقوع الضرر.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٢. غياب معيار مرجعي واضح</p>
      <p>لم يكن لدى Zuora تصنيفات بشرية واستخدمت أحكام Sonnet مرجعًا بوزن أكبر لحوادث P2. إذا لم يُعرَّف النجاح من البداية، يبدو أي نموذج جيدًا أو سيئًا وتصبح القرارات عمياء.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٣. التدريب والاختبار على البيانات الحية دون بيئة إعادة</p>
      <p>تشغيل آلاف حالات التدريب على نظام حي خطر ويصعب تكرار نتائجه. بيئة الإعادة من لقطات قاعدة البيانات تتيح للوكيل التدرب على المشاهد نفسها مرارًا.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">٤. رؤية الحكم النهائي فقط لا أثر الوكيل</p>
      <p>أظهرت قراءة الآثار أن الوكيل يتجاوز السجل ويتجاهل القفزات المتكررة. دون استدعاءات الأدوات الوسيطة، ترون التصنيف فقط ويبقى سبب الفشل مخفيًا.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-2">٥. تعميم رقم شركة واحدة على كل المنظمات</p>
      <p>رقم ٩٣٫٣٪ يخص وكيل Zuora وبياناتها ومقيّمها، والشركة نفسها تحذّر من اختلافه في أماكن أخرى. الطريق الصحيح هو تكرار القياس نفسه على عملكم.</p>
    </div>
  </div>

  <!-- Voice Search Questions -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">أسئلة متداولة (البحث الصوتي)</h2>
  <div class="space-y-4">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">لماذا غيّرت Zuora نموذج الذكاء الاصطناعي الخاص بها؟</p>
      <p>للحصول على نموذج مفتوح تخصّصه وتدرّبه على بياناتها ومعاييرها بدل نموذج جاهز تُستدعى خدماته من الخارج فقط، فتسيطر الشركة على سلوك الوكيل بنفسها.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل يستطيع نموذج مفتوح أرخص بلوغ نموذج باهظ فعلًا؟</p>
      <p>وجد Qwen الأساسي ٤٥٫٣٪ فقط من الحوادث المهمة. بعد تحسين التعليمات والتعلم المعزز والاختبار الظلي بلغ ٩٣٫٣٪ حيًا، أي قريبًا جدًا من النموذج السابق.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما الاختبار الظلي لوكيل الذكاء الاصطناعي؟</p>
      <p>يتلقى النموذج الجديد الطلبات الحقيقية نفسها بجانب النموذج النشط وينتج إجابات، لكن تلك الإجابات لا تصل إلى المستخدمين أو المهندسين؛ تُسجّل فقط للتقييم.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">من أين تبدأ المنظمات؟</p>
      <p>ابدؤوا بمهمة محدودة متكررة، حددوا النجاح ومعيارًا مرجعيًا مسبقًا، اختبروا النموذج الجديد ظليًا، ثم حسّنوا التعليمات والتدريب عند الحاجة خطوة بخطوة.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">اختيار نموذج الوكيل المؤسسي قرار بالأرقام لا بالتخمين. ابدؤوا فريقكم بتقييم حقيقي.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4 border-r-4 border-indigo-600 pr-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا غيّرت Zuora بالضبط؟</p>
      <p>نقلت Zuora نموذج وكيل كشف الحوادث من Claude Sonnet 4.5 إلى Qwen3.6-27B مفتوح الأوزان. لم يكن التبديل مجرد تغيير نموذج؛ أُضيف اختبار ظلي على Bedrock AgentCore وتحسين تعليمات وتعلم معزز متعدد الجولات في SageMaker AI.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما مدى جودة النموذج الجديد في البداية؟</p>
      <p>وجد Qwen3.6-27B الأساسي في التقييم الحي ٤٥٫٣٪ فقط من حوادث P2 المهمة التي وجدها Sonnet. رفع ضبط التعليمات الرقم غير المتصل إلى ٧٤٫٢٪ والتعلم المعزز إلى ٩٢٫٥٪؛ وبلغ المجموع ٩٣٫٣٪ حيًا.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">لماذا التقييم على العمل الحقيقي أهم من المقارنات العامة؟</p>
      <p>لأن وكيلكم يعمل بمفرداتكم وبياناتكم ومعاييركم. لم يكن لدى Zuora تصنيفات بشرية واسعة واستخدمت أحكام Sonnet مرجعًا؛ يمكن أن يكون مرجعكم الحكم البشري أو نظامكم الحالي.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل تتكرر النتيجة نفسها في كل المنظمات؟</p>
      <p>ليس بالضرورة. تقول Zuora نفسها إن الأرقام خاصة بإعداداتها وبياناتها ومقيّمها وقد تختلف في مكان آخر. القيمة القابلة للنقل هي المنهج: إعادة آمنة واختبار ظلي وضبط تعليمات وتدريب مرحلي.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">أين بقيت بيانات تدريب Zuora؟</p>
      <p>داخل حدود AWS الخاصة بـ Zuora. لم تُشارك مع مزود النموذج ولم تُستخدم لتدريب نماذج الأساس، وهو أمر مهم جدًا للمنظمات التي تكون فيها خصوصية البيانات حاسمة.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      بفضل أكثر من خمس سنوات من الخبرة في مشاريع ذكاء اصطناعي حقيقية، من النفط والغاز ومرافق المياه إلى إدارة المدن وتجارة التجزئة الكبيرة، ينتج فريق ديجي نورون المتخصص مقالات ودورات تُعدّ المدراء والموظفين والمهتمين لقرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/images/blog/diginoron-logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "ماذا غيّرت Zuora بالضبط؟",
        answer: "نقلت Zuora نموذج وكيل كشف الحوادث من Claude Sonnet 4.5 إلى Qwen3.6-27B مفتوح الأوزان. لم يكن التبديل مجرد تغيير نموذج؛ أُضيف اختبار ظلي على Bedrock AgentCore وتحسين تعليمات وتعلم معزز متعدد الجولات في SageMaker AI."
      },
      {
        question: "ما مدى جودة النموذج الجديد في البداية؟",
        answer: "وجد Qwen3.6-27B الأساسي في التقييم الحي ٤٥٫٣٪ فقط من حوادث P2 المهمة التي وجدها Sonnet. رفع ضبط التعليمات الرقم غير المتصل إلى ٧٤٫٢٪ والتعلم المعزز إلى ٩٢٫٥٪؛ وبلغ المجموع ٩٣٫٣٪ حيًا."
      },
      {
        question: "لماذا التقييم على العمل الحقيقي أهم من المقارنات العامة؟",
        answer: "لأن وكيلكم يعمل بمفرداتكم وبياناتكم ومعاييركم. لم يكن لدى Zuora تصنيفات بشرية واسعة واستخدمت أحكام Sonnet مرجعًا؛ يمكن أن يكون مرجعكم الحكم البشري أو نظامكم الحالي."
      },
      {
        question: "هل تتكرر النتيجة نفسها في كل المنظمات؟",
        answer: "ليس بالضرورة. تقول Zuora نفسها إن الأرقام خاصة بإعداداتها وبياناتها ومقيّمها وقد تختلف في مكان آخر. القيمة القابلة للنقل هي المنهج: إعادة آمنة واختبار ظلي وضبط تعليمات وتدريب مرحلي."
      },
      {
        question: "أين بقيت بيانات تدريب Zuora؟",
        answer: "داخل حدود AWS الخاصة بـ Zuora. لم تُشارك مع مزود النموذج ولم تُستخدم لتدريب نماذج الأساس، وهو أمر مهم جدًا للمنظمات التي تكون فيها خصوصية البيانات حاسمة."
      },
    ],
  },
};
