import { BlogTranslation } from "../blog";
import { Locale } from "@/lib/i18n";

export const aiGeneratedMathProofsErrorsTranslation: Record<Locale, Partial<BlogTranslation>> = {
  fa: {},
  en: {
    title: "AI-Generated Math Is Full of Errors — HumanLean Wants to Make It Correct and Readable",
    excerpt: "Researchers at ETH Zurich found mismatches in 31 AI-generated math proofs, and Kevin Buzzard counted 38 in OpenAI's output. HumanLean aims to close that gap.",
    categoryName: "AI Trends & Insights",
    readTime: "12 min read",
    tags: ["Artificial Intelligence", "Mathematics", "Formal Proofs", "Lean", "AI Verification", "OpenAI", "AI Education", "Hallucination"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">Quick answer:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>In October 2026 OpenAI released roughly 700 AI-generated math papers; it now turns out that part of the code shipped with those papers does not match what the papers claim.</strong> A team led by Martin Vechev, a computer science professor at ETH Zurich, found inconsistencies in 31 AI-generated proofs — including work from OpenAI and the startup Axiom Math — where the code sometimes solves the problem a different way than the paper describes, and in more serious cases does not correctly state the paper's main theorem at all. British mathematician Kevin Buzzard found 38 instances of exactly that in a separate review of OpenAI's October release, and OpenAI did not answer <a href="https://www.wired.com/story/ai-generated-math-problems-humans-fix-it/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED's request for comment (December 4, 2026)</a>. The proposed fix is a system called HumanLean, which uses several AI agents to annotate proofs with assumptions and cited external results so errors shrink and the output stays readable for humans; in a test on nine math papers, human reviewers found no mismatches.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Knowing when you can trust an AI answer — and when you must stop and check — is the core skill we teach at DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get expert advice and book a consultation
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What exactly did OpenAI release in October 2026?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    In October 2026 OpenAI released roughly 700 math papers produced by AI and published the associated code files that could verify some of the mathematics. The goal was clear: show that its models can solve major math problems and write proof code. Those same code files are now the core of the criticism.
  </p>
  <p>
    The logic behind the release was simple and smart. In mathematics an unsupported claim is worth nothing, and a very long proof cannot be trusted unless someone checks it. Frontier labs claimed to have solved hundreds of major math problems in 2026, and to make those claims machine-checkable they translated the solutions from everyday language and notation into Lean, an open-source proof assistant and programming language. That translation is what this story calls formalization.
  </p>
  <p>
    The trouble started when mathematicians went into the files themselves. According to <a href="https://www.wired.com/story/ai-generated-math-problems-humans-fix-it/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">WIRED</a>, over the following months it became clear that a lot of the AI-generated code does not correspond with the claims in the accompanying natural-language papers, and that even the code that is correct is hard for humans to follow. Correctness came into question — and so did readability.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What does an inconsistency between paper and code actually mean?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Inconsistencies come in two levels. Level one: the code solves the problem correctly but does so differently from the method the paper describes. Level two, the serious one: the code does not correctly state the paper's main theorem, and therefore does not actually prove what the paper claims. The ETH Zurich team found both; Kevin Buzzard counted 38 level-two instances in OpenAI's release alone.
  </p>
  <p>
    Martin Vechev, a computer science professor at ETH Zurich, says people underestimate how widespread this is: "People don't fully understand the widespreadness of this problem." His group identified the inconsistencies across publications by OpenAI, the startup Axiom Math, and 29 other AI-assisted math proofs they audited — 31 in total.
  </p>
  <p>
    The difference between the two levels is about consequences, not appearances. If the described method differs from the code, a reader learns something wrong but the result may still stand. If the main theorem is misstated, this is no longer "bad exposition" — it is "a proof of something else." That is where the story becomes significant: part of what was announced as scientific progress does not match its own files.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What is Lean, and why is every result formalized into it?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Lean is an open-source proof assistant and programming language that machine-checks a proof step by step; if a logical step is invalid, the code simply does not compile. That is why labs translate — formalize — results from human mathematics into <a href="https://lean-lang.org/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Lean</a>: it makes the claim "solved" verifiable. The same translation is both the strength and the weakness of the approach.
  </p>
  <p>
    The strength is obvious: automated review scales. A human reviewer reads a limited number of long proofs per month; a compiler can check millions of lines in hours. That is why "move everything into Lean" has become a practical standard at frontier labs.
  </p>
  <p>
    The weakness is less visible. A compiler only checks what you feed it. If the theorem written in Lean is not the theorem the paper claims, the machine confidently reports "correct" — and it is correct, about something else. Vechev warns about exactly this: "There are not enough human experts to check many of these things which are, on top of that, very hard to read because they're not human-generated." He notes the problem is not limited to mathematics but appears in anything translated from human language into Lean, such as writing and verifying software.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">How does HumanLean find errors and make proofs readable?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    HumanLean annotates proofs with assumptions and cited external results so inconsistencies become visible and the code gets easier to read. The workflow has three steps: one AI agent (OpenAI's Astra in this experiment) audits the proof to lay out the goal, assumptions and arguments; a second, independent agent checks for inconsistencies and files them separately for human review; the steps are then reconstructed with the added annotations and merged into one publication after a final check.
  </p>
  <p>
    The test results were encouraging: the group ran the system on nine math papers across various topics, and human reviewers found no mismatches. HumanLean also makes formalizations easier to read by cutting unnecessary statements, and it works with multiple large language models.
  </p>
  <p>
    The important design choice is that HumanLean does not claim to replace humans. The final judgment about whether a proof answers the real question still belongs to a person; AI only reduces the reading and comparison load. That is the same model that works in enterprise projects: the machine proposes, a human decides, and every decision is traceable — the principle we define from day one in <a href="/services/enterprise-ai" class="text-indigo-700 underline font-semibold">DigiNoron's enterprise AI work</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">How did OpenAI and Axiom Math respond?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    OpenAI did not respond to WIRED's request for comment. Axiom Math defended its work clearly: Ashvin Swaminathan, a member of its technical staff, said that because Lean machine-verifies every proof, a theorem's correctness does not depend on following the human-written argument step by step; the inconsistencies his company's reviewers flagged are "intentional," because agents were instructed to produce valid, efficient proofs. He added that the theorems proved are the same, that every proof is verified, and that statement mismatches had already been identified and corrected.
  </p>
  <p>
    That answer is correct from one angle: if the only goal is that the result is true, machine verification is enough. Vechev's criticism is different — a paper that promises to explain its method while its code implements another method misleads the scientific reader, and in the worst cases fails to support the central claim.
  </p>
  <p>
    Leonardo de Moura, an AWS scientist and cofounder of Lean FRO, the nonprofit behind Lean's development, treats the distinction seriously: he calls mistakes in stating the problem "serious," while doubting that adding another AI tool is the answer. He also notes that inconsistencies in how a proof is argued matter less if the solution stands up. The real disagreement, then, is not whether results are correct, but whether correctness alone is enough for science.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Why has readability become a serious crisis?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    Because the volume of output has far outgrown human reading capacity. In late November 2026, Anthropic researcher Levent Alpöge posted a Lean solution to math's most famous open problem — the Riemann hypothesis — running more than 17 million lines, which he later called "a travesty of slop." Mathematicians whittled it down to roughly 100,000 lines within a couple of weeks: the same proof, one hundredth the size, and readable.
  </p>
  <p>
    That number is not a curiosity; it is a warning. If "we solved it" arrives as 17 million lines of code, no mathematician can actually review it, so the scientific community can only trust the compiler. Trusting a compiler for correctness is defensible; trusting it for understanding is not. Science is built on understanding, not on a green check mark.
  </p>
  <p>
    De Moura draws that line precisely: "Lean can check if a formal proof is correct, but it cannot check whether it's intuitive, if it's simple, if it's straightforward. These are very subjective. If the goal is to have an exposition to humans, humans will be in the loop." That is why mathematicians have accused AI companies of not caring about advancing human understanding, and why they want labs to publish versions of their results that people can actually digest — the same request Vechev makes of the labs.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">What does this mean for students, parents and managers?</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-l-4 border-indigo-600">
    For students: an AI answer is a proposal, not a verdict. Independent verification — plugging the number back in, solving a second way, asking the teacher — is what separates a good grade from real understanding. For parents: the right response is not a ban but teaching the checking habit. For managers: any AI output that drives a technical or financial decision needs a human verification layer.
  </p>
  <p>
    In education, this story is an opportunity. For a couple of years the debate was "is using AI on homework cheating?" It has now become sharper: "how do we know the answer is right?" A student who learns to compare a model's answer against an independent source is practicing exactly the critical-thinking skill schools say they want. That is why our <a href="/services/kids-and-teens" class="text-indigo-700 underline font-semibold">AI courses for kids and teens</a> start from how a model produces an answer rather than from a list of tools; a child who understands the mechanism is much harder to fool with a confident wrong answer.
  </p>
  <p>
    Inside organizations, the lesson is structural, not individual. If your teams use AI for data analysis, code generation or technical documentation, three rules follow from this story: every output must be traceable (which model, which version, which assumptions); every numeric claim gets a named human reviewer; and the acceptance criterion is "readable and explainable," not just "it ran." We covered the underlying limits in <a href="/blog/what-ai-cant-do-yet" class="text-indigo-700 underline font-semibold">what AI still can't do</a> and teach these guardrails in our <a href="/services/corporate" class="text-indigo-700 underline font-semibold">corporate AI programs</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Comparison: what is each player in this story saying?</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-900 text-white">
          <th class="p-3 text-left">Player</th>
          <th class="p-3 text-left">Claim or position</th>
          <th class="p-3 text-left">Reported inconsistency</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">OpenAI</td>
          <td class="p-3">Roughly 700 AI math papers plus verification code in October 2026</td>
          <td class="p-3">Did not respond to WIRED's request for comment; 38 misstated theorems counted by Kevin Buzzard</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Axiom Math</td>
          <td class="p-3">Valid, efficient proofs produced by instructed agents</td>
          <td class="p-3">Calls the inconsistencies "intentional"; every theorem is machine-verified and statement mismatches were corrected</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">ETH Zurich (HumanLean)</td>
          <td class="p-3">Annotations for assumptions and citations plus multi-agent review</td>
          <td class="p-3">Tested on nine papers; human reviewers found no mismatches</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Lean FRO (Leonardo de Moura)</td>
          <td class="p-3">Machine correctness is the key acceptance criterion</td>
          <td class="p-3">Misstating the problem is "serious," but another AI tool is not the fix; readability still needs humans</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Anthropic (Levent Alpöge)</td>
          <td class="p-3">A Lean solution to the Riemann hypothesis, fall 2026</td>
          <td class="p-3">More than 17 million lines, which he called "a travesty of slop"; later cut to about 100,000 lines</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">Fast output is not proof of correctness. If you want your team or your child to learn how to verify AI output, start with DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get expert advice and book a consultation
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">5 common misreadings of this story</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">1. "So AI has failed at math"</p>
      <p class="text-sm text-slate-700">No. Theorems that pass Lean are machine-verified as correct. The criticism is about papers not matching their own code, and about output humans cannot read — not about every result being invalid. Keeping those two things apart changes the whole argument.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">2. "The code compiled, so the paper is right"</p>
      <p class="text-sm text-slate-700">A compiler only checks what was written. If the theorem in the file is not the theorem being claimed, machine verification is about something else entirely — exactly the statement-level error ETH Zurich and Kevin Buzzard reported.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">3. "HumanLean eliminates errors completely"</p>
      <p class="text-sm text-slate-700">HumanLean reduces errors and improves readability, but the final judgment on whether a proof answers the real question stays with humans. Nine papers with no mismatches is a promising test, not a global guarantee.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">4. "This only matters for mathematics"</p>
      <p class="text-sm text-slate-700">Vechev is explicit that the same gap appears in anything translated from human language into Lean, from writing software to verifying it. Wherever a human claim and a machine execution drift apart, this risk exists.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-1">5. "Machine verification means science moved forward"</p>
      <p class="text-sm text-slate-700">Machine verification gives you correctness, not understanding. When a proof is 17 million lines long and its own author calls it slop, the scientific community learns nothing — it just gets a green check. Science is built on understanding, and understanding needs readability.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Quick questions (for voice search)</h2>
  <div class="space-y-3">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">What is HumanLean?</p>
      <p class="text-sm text-slate-700">A system from ETH Zurich researchers that uses several AI agents to review AI-generated formalized proofs, annotate them with assumptions and external results, and flag inconsistencies for human review; in a test on nine papers, human reviewers found no mismatches.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">Why is AI-generated math full of errors?</p>
      <p class="text-sm text-slate-700">Because the natural-language paper and the proof code are two separate outputs: the code may solve the problem a different way, or fail to state the paper's main theorem correctly. ETH Zurich found such inconsistencies in 31 audited proofs, and Kevin Buzzard found 38 in OpenAI's release.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">What does Lean do in AI math?</p>
      <p class="text-sm text-slate-700">Lean is an open-source proof assistant that checks a proof step by step, mechanically. Labs formalize model output into Lean so a "solved" claim becomes verifiable, but Lean proves correctness, not readability or intuition.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">Can you trust an AI answer in math?</p>
      <p class="text-sm text-slate-700">Only with verification. If the result is checked independently — plug the value back in, solve it a second way, compare with a trusted source — an AI answer is a good starting point. Without checks, even a confident and polished answer can be wrong.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">The next era of AI will not be built on more output — it will be built on verifiable trust. If you want your family or your organization to start building that skill today, talk to DigiNoron.</p>
    <a href="/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      Get expert advice and book a consultation
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">Frequently asked questions</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What exactly is the error in AI-generated math?</p>
      <p>Two kinds: a method mismatch (the proof code solves the problem differently from what the paper describes) and a statement mismatch (the code does not correctly state, or actually prove, the paper's main theorem). The ETH Zurich group found both across 31 audited proofs, and Kevin Buzzard counted 38 instances of the second kind in OpenAI's October release.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is HumanLean and what does it do?</p>
      <p>A system from ETH Zurich researchers led by Martin Vechev that reviews formalized proofs with several AI agents: one agent extracts the goal, assumptions and arguments, a second independent agent flags inconsistencies for human review, and the steps are then reconstructed with annotations and merged after a final check. On nine test papers, human reviewers found no mismatches.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What is Lean and why is math formalized into it?</p>
      <p>Lean is an open-source proof assistant and programming language that machine-checks every proof. Labs translate results from human language into Lean so that "solved" claims become automatically verifiable. The bottleneck is human: far more output is produced than experts can review.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">Do these errors mean AI has failed at mathematics?</p>
      <p>No. Theorems that pass Lean are machine-verified as correct. The criticism targets unreadable output and papers whose claims do not match their own code. As Leonardo de Moura notes, Lean can check correctness but cannot judge whether a proof is intuitive or simple.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">What should students and parents take away from this?</p>
      <p>Treat AI output as a proposal, not a verdict. Verify every result with an independent method — plug the number back in, solve it another way, ask a teacher — and remember that speed of generation is never proof of correctness.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">DigiNoron Specialist Team</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      Drawing on more than five years of hands-on AI project experience — from oil and gas, water utilities and urban management to large retail enterprises — the DigiNoron specialist team produces articles and courses that prepare managers, employees and enthusiasts to make informed decisions in the age of AI.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/logo.png" alt="DigiNoron Specialist Team logo" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "What exactly is the error in AI-generated math?",
        answer: "There are two kinds: a method mismatch (the proof code solves the problem a different way than the paper describes) and a statement mismatch (the code does not correctly state — or actually prove — the paper's main theorem). The ETH Zurich group found both across 31 audited proofs, and Kevin Buzzard counted 38 instances of the second kind in OpenAI's October release."
      },
      {
        question: "What is HumanLean and what does it do?",
        answer: "A system from ETH Zurich researchers led by Martin Vechev that reviews formalized proofs with several AI agents: one agent extracts the goal, assumptions and arguments; a second, independent agent flags inconsistencies and files them separately for human review; the steps are then reconstructed with annotations and merged after a final check. In a test on nine papers, human reviewers found no mismatches."
      },
      {
        question: "What is Lean and why is math formalized into it?",
        answer: "Lean is an open-source proof assistant and programming language that machine-checks every proof; that is why labs translate — or formalize — results from human language into Lean so verification becomes automatic. The catch is that there are far fewer human experts available to review this output than there is output to review."
      },
      {
        question: "Do these errors mean AI has failed at mathematics?",
        answer: "No. Theorems that pass Lean are machine-verified as correct. The criticism is that the output is not readable or reviewable by humans and that the paper's claims sometimes do not match its own code. As AWS scientist Leonardo de Moura puts it, Lean can check correctness but cannot check whether a proof is intuitive."
      },
      {
        question: "What does this mean for students and parents?",
        answer: "An AI answer is a proposal, not a verdict. Students should build the habit of independent verification — plug the number back into the formula, solve it a second way, or ask a teacher — and understand that fast output is not proof of correctness."
      }
    ]
  },
  ar: {
    title: "رياضيات الذكاء الاصطناعي مليئة بالأخطاء… و«HumanLean» يسعى لجعلها صحيحة ومقروءة",
    excerpt: "وجد باحثو ETH زيورخ تباينات في ٣١ برهاناً رياضياً مولّداً بالذكاء الاصطناعي، وأحصى كيفن بوزارد ٣٨ حالة في مخرجات OpenAI. HumanLean يريد سدّ هذه الفجوة.",
    categoryName: "اتجاهات ورؤى الذكاء الاصطناعي",
    readTime: "١٢ دقيقة قراءة",
    tags: ["الذكاء الاصطناعي", "الرياضيات", "البراهين الصورية", "Lean", "التحقق من الذكاء الاصطناعي", "OpenAI", "تعليم الذكاء الاصطناعي", "أخطاء النماذج"],
    content: `<div class="space-y-8 text-slate-800 leading-relaxed" dir="rtl">
  <!-- Hero Answer -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm">
    <h3 class="text-lg font-bold text-indigo-900 mb-2">الإجابة السريعة:</h3>
    <p class="text-sm text-slate-700 leading-relaxed font-medium">
      <strong>في أكتوبر ٢٠٢٦ نشرت OpenAI نحو ٧٠٠ ورقة رياضية مولّدة بالذكاء الاصطناعي؛ وتبيّن الآن أن جزءاً من الشيفرة المرفقة لا يتوافق مع ما تدّعيه الأوراق.</strong> فريق بقيادة مارتن فيتشيف، أستاذ علوم الحاسوب في ETH زيورخ، وجد تباينات في ٣١ برهاناً مولّداً بالذكاء الاصطناعي — بينها أعمال OpenAI وشركة Axiom Math الناشئة — إذ تحلّ الشيفرة المسألة أحياناً بطريقة مختلفة عن التي تصفها الورقة، وفي حالات أخطر لا تصرّح بالنظرية الأساسية للورقة تصريحاً صحيحاً. وأحصى عالم الرياضيات البريطاني كيفن بوزارد ٣٨ حالة من هذا النوع في مراجعة مستقلة لمخرجات OpenAI في أكتوبر، ولم تُجب OpenAI عن طلب <a href="https://www.wired.com/story/ai-generated-math-problems-humans-fix-it/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">مجلة وايرد (٤ ديسمبر ٢٠٢٦)</a> للتعليق. الحل المقترح نظام باسم HumanLean يضيف الفرضيات والنتائج الخارجية المستشهد بها إلى البرهان بمساعدة عدة وكلاء ذكاء اصطناعي، لتقليل الأخطاء مع إبقاء المخرجات مقروءة للإنسان؛ وفي اختبار على تسع أوراق رياضية لم يجد المراجعون البشريون أي تباين.
    </p>
  </div>

  <!-- CTA 1 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">معرفة متى يمكن الوثوق بإجابة الذكاء الاصطناعي ومتى يجب التوقف والتحقق هي المهارة التي نعلّمها في ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واحجز موعدك
    </a>
  </div>

  <!-- Section 1 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا نشرت OpenAI في أكتوبر ٢٠٢٦ بالضبط؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    نشرت OpenAI في أكتوبر ٢٠٢٦ نحو ٧٠٠ ورقة رياضية من إنتاج الذكاء الاصطناعي، وأرفقت بها ملفات شيفرة يمكنها التحقق من جزء من الرياضيات. كان الهدف واضحاً: إثبات أن نماذجها قادرة على حل مسائل رياضية كبرى وكتابة شيفرة برهان. وتلك الشيفرة نفسها هي الآن محور الانتقاد.
  </p>
  <p>
    كان منطق النشر بسيطاً وذكياً: في الرياضيات لا قيمة لدعوى بلا برهان، والبرهان الطويل لا يمكن الوثوق به دون مراجعة. أعلنت مختبرات الصدارة في ٢٠٢٦ حلّ مئات المسائل الرياضية الكبرى، ولجعل هذه الدعاوى قابلة للتحقق الآلي نقلت الحلول من اللغة والترميز البشري إلى Lean، وهي لغة برمجة ومساعد براهين مفتوح المصدر. هذا النقل هو ما يسمّى في هذا التقرير «الصياغة الصورية».
  </p>
  <p>
    بدأت المشكلة حين دخل علماء الرياضيات إلى الملفات نفسها. ووفقاً <a href="https://www.wired.com/story/ai-generated-math-problems-humans-fix-it/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">لمجلة وايرد</a>، اتضح خلال الأشهر التالية أن جزءاً كبيراً من الشيفرة المولّدة لا يتوافق مع ادعاءات الأوراق النصية المرفقة، وأن الشيفرة الصحيحة نفسها يصعب على الإنسان تتبّعها. أي أن الصحة صارت موضع سؤال، وكذلك قابلية القراءة.
  </p>

  <!-- Section 2 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا يعني «التباین» بين الورقة والشيفرة؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    للتباین مستويان. الأول: تحلّ الشيفرة المسألة بشكل صحيح لكن بطريقة مختلفة عن الطريقة التي تشرحها الورقة. الثاني وهو الأخطر: لا تصرّح الشيفرة بالنظرية الأساسية للورقة تصريحاً صحيحاً، وبالتالي لا تثبت فعلياً ما تدّعيه الورقة. وجد فريق ETH زيورخ المستويين، وأحصى كيفن بوزارد ٣٨ حالة من المستوى الثاني في مخرجات OpenAI وحدها.
  </p>
  <p>
    يقول مارتن فيتشيف، أستاذ علوم الحاسوب في ETH زيورخ، إن الناس يقلّلون من حجم المشكلة: «الناس لا يدركون تماماً مدى انتشار هذه المشكلة». وقد وجد فريقه التباينات في منشورات OpenAI وشركة Axiom Math الناشئة و٢٩ برهاناً آخر راجعوه — أي ٣١ برهاناً في المجموع.
  </p>
  <p>
    الفرق بين المستويين في النتائج لا في المظهر. إذا اختلفت الطريقة المشروحة عن الشيفرة، يتعلّم القارئ شيئاً خاطئاً لكن النتيجة قد تبقى صحيحة. أما إذا صُرّحت النظرية الأساسية خطأً، فلم يبقَ الأمر «شرحاً سيئاً» بل صار «برهاناً لشيء آخر». وهنا ترتفع القيمة الخبرية: جزء من إعلان علمي كبير لا يتوافق مع ملفاته الخاصة.
  </p>

  <!-- Section 3 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ما هو Lean ولماذا تُحوَّل كل النتائج إليه؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    Lean مساعد براهين ولغة برمجة مفتوحة المصدر تتحقق من البرهان آلياً خطوة بخطوة؛ فإن كانت خطوة منطقية غير صحيحة لا تُترجم الشيفرة أصلاً. ولهذا تنقل المختبرات النتائج من الرياضيات البشرية إلى <a href="https://lean-lang.org/" target="_blank" rel="noopener noreferrer" class="text-indigo-700 underline font-semibold">Lean</a>: لتصبح دعوى «تم الحل» قابلة للتحقق. وهذا النقل نفسه هو قوة المنهج وضعفه في الوقت ذاته.
  </p>
  <p>
    القوة واضحة: المراجعة الآلية قابلة للتوسّع. المراجع البشري يقرأ عدداً محدوداً من البراهين الطويلة شهرياً، بينما يفحص المترجم ملايين الأسطر في ساعات. ولهذا أصبح مبدأ «انقل كل شيء إلى Lean» معياراً عملياً في مختبرات الصدارة.
  </p>
  <p>
    أما الضعف فأقل وضوحاً: المترجم يفحص ما يُعطى له فقط. فإن كانت النظرية المكتوبة في Lean ليست النظرية المقصودة في الورقة، فسيقول الجهاز بثقة تامة «صحيحة» — وهو محق، لكن عن شيء آخر. وهذا ما يحذّر منه فيتشيف: «لا يوجد خبراء بشريون بما يكفي لمراجعة كثير من هذه الأمور، وهي فوق ذلك صعبة القراءة جداً لأنها ليست من إنتاج الإنسان». ويضيف أن المشكلة لا تقتصر على الرياضيات، بل تظهر في أي نقل من اللغة البشرية إلى Lean، مثل كتابة البرمجيات والتحقق منها.
  </p>

  <!-- Section 4 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">كيف يجد HumanLean الأخطاء ويجعل البرهان مقروءاً؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    يضيف HumanLean إلى البرهان فرضيات ونتائج خارجية مستشهداً بها، فتصبح التباينات مرئية ويصبح قراءة الشيفرة أسهل. وللعمل ثلاث مراحل: وكيل ذكاء اصطناعي (Astra من OpenAI في هذه التجربة) يراجع البرهان ويستخرج الهدف والفرضيات والحجج؛ ثم وكيل ثانٍ مستقل يبحث عن التباينات ويسجّلها منفصلة للمراجعة البشرية؛ ثم تُعاد خطوات البرهان مع الحواشي وتُدمج في نسخة واحدة بعد فحص نهائي.
  </p>
  <p>
    وكانت نتيجة الاختبار مشجّعة: طبّق الفريق النظام على تسع أوراق رياضية في موضوعات مختلفة، ولم يجد المراجعون البشريون أي تباين. كما يجعل HumanLean الصياغة الصورية أسهل في القراءة بحذف العبارات غير الضرورية، وهو متوافق مع عدة نماذج لغوية كبيرة.
  </p>
  <p>
    نقطة التصميم المهمة أن HumanLean لا يدّعي استبدال الإنسان. الحكم النهائي في ما إذا كان البرهان يجيب عن المسألة الحقيقية يبقى للإنسان؛ والذكاء الاصطناعي يخفّف فقط عبء القراءة والمقارنة. وهذا هو النموذج نفسه الذي ينجح في المشاريع المؤسسية: الآلة تقترح والإنسان يقرّر، وكل قرار قابل للتتبّع — وهو المبدأ الذي نضعه من اليوم الأول في <a href="/ar/services/enterprise-ai" class="text-indigo-700 underline font-semibold">حلول الذكاء الاصطناعي المؤسسية في ديجي نورون</a>.
  </p>

  <!-- Section 5 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">كيف ردّت OpenAI و Axiom Math؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    لم تُجب OpenAI عن طلب وايرد للتعليق. أما Axiom Math فقد دافعت عن عملها بوضوح: قال أشوين سواميناثان، من الطاقم التقني في الشركة، إنه بما أن Lean يتحقق آلياً من كل برهان، فإن صحة النظرية لا تعتمد على تتبّع الحجة المكتوبة بشراً خطوة بخطوة؛ والتباينات التي سجّلها الفريق «متعمّدة»، لأن الوكلاء تلقّوا تعليمات بإنتاج براهين صحيحة وفعّالة. وأضاف أن النظريات المبرهنة هي نفسها، وأن كل برهان تم التحقق منه، وأن حالات التصريح الخاطئ سبق تحديدها وتصحيحها.
  </p>
  <p>
    هذا الرد صحيح من زاوية واحدة: إذا كان الهدف الوحيد صحة النتيجة، فالتحقق الآلي كافٍ. لكن انتقاد فيتشيف مختلف — ورقة تَعِد بشرح المنهج بينما تنفّذ شيفرتها منهجاً آخر تُضلّل القارئ العلمي، وفي أسوأ الحالات لا تدعم الدعوى الأساسية.
  </p>
  <p>
    ليوناردو دي مورا، عالم في AWS ومن مؤسسي Lean FRO، يأخذ هذا التمييز بجدية: يصف الخطأ في «تصريح المسألة» بأنه «خطير»، في حين يشك في أن إضافة أداة ذكاء اصطناعي أخرى هي الحل. ويشير إلى أن التباين في طريقة عرض الحجة أقل أهمية إذا صمد الحل. أي أن الخلاف الحقيقي ليس حول صحة النتائج، بل حول ما إذا كانت الصحة وحدها كافية للعلم.
  </p>

  <!-- Section 6 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">لماذا صارت «قابلية القراءة» أزمة حقيقية؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    لأن حجم المخرجات تجاوز بكثير قدرة الإنسان على القراءة. في أواخر نوفمبر ٢٠٢٦ نشر الباحث في Anthropic ليفينت ألبوغه حلاً بـ Lean لفرضية ريمان، أشهر مسألة مفتوحة في الرياضيات، تجاوز ١٧ مليون سطر، ووصفه لاحقاً بأنه «مأساة من الرداءة». وتمكّن علماء الرياضيات في أسابيع قليلة من تقليصه إلى نحو ١٠٠ ألف سطر: البرهان نفسه بمئة جزء من الحجم، وقابل للقراءة.
  </p>
  <p>
    هذا الرقم ليس طرفة، بل تحذير. إذا وصل «لقد حللنا المسألة» في ١٧ مليون سطر، فلا يمكن لأي رياضي مراجعته فعلياً، ويبقى للمجتمع العلمي أن يثق بالمترجم. الثقة بالمترجم في الصحة أمر يمكن الدفاع عنه؛ أما الثقة به في الفهم فليست كذلك. العلم يُبنى على الفهم لا على علامة صح خضراء.
  </p>
  <p>
    يرسم دي مورا هذا الحد بدقة: «يمكن لـ Lean التحقق من صحة برهان صوري، لكنه لا يستطيع التحقق مما إذا كان بديهياً أو بسيطاً أو مباشراً. هذه أمور ذاتية جداً. وإذا كان الهدف تقديم عرض للبشر، فسيبقى البشر في الحلقة». ولهذا اتهم علماء رياضيات شركات الذكاء الاصطناعي بعدم الاهتمام بتطوير الفهم البشري، وطالبوها بنشر نسخ من نتائجها يستطيع الناس استيعابها — وهو الطلب نفسه الذي يرفعه فيتشيف.
  </p>

  <!-- Section 7 -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">ماذا يعني هذا للطالب والوالد والمدير؟</h2>
  <p class="font-semibold text-slate-900 bg-slate-100 p-4 rounded-xl border-r-4 border-indigo-600">
    للطالب: إجابة الذكاء الاصطناعي اقتراح لا حكم. التحقق المستقل — إعادة تعويض الرقم، أو الحل بطريق ثانٍ، أو سؤال المعلم — هو ما يفرق بين علامة جيدة وفهم حقيقي. للوالد: الرد الصحيح ليس المنع، بل تعليم عادة التحقق. للمدير: أي مخرجات ذكاء اصطناعي تُبنى عليها قرارات تقنية أو مالية تحتاج طبقة تحقق بشري.
  </p>
  <p>
    في التعليم، هذه القصة فرصة ذهبية. لسنوات كان السؤال: «هل استخدام الذكاء الاصطناعي في الواجبات غش؟» وصار اليوم أدق: «كيف نعرف أن الإجابة صحيحة؟». الطالب الذي يتعلّم مقارنة إجابة النموذج بمصدر مستقل يمارس بالضبط مهارة التفكير النقدي التي تسعى إليها المدارس. ولهذا نبدأ في <a href="/ar/services/kids-and-teens" class="text-indigo-700 underline font-semibold">دورات الذكاء الاصطناعي للأطفال والمراهقين</a> من فهم آلية عمل النموذج لا من قائمة الأدوات؛ فالطفل الذي يفهم الآلية أصعب في خداعه بإجابة واثقة وخاطئة.
  </p>
  <p>
    وفي المؤسسات، الدرس بنيوي لا فردي. إذا كانت فرقكم تستخدم الذكاء الاصطناعي لتحليل البيانات أو توليد الشيفرة أو التوثيق التقني، فثلاث قواعد تخرج من هذه القصة: أن تكون المخرجات قابلة للتتبّع (أي نموذج، أي إصدار، أي فرضيات)؛ وأن يُحدَّد مراجع بشري لكل ادعاء رقمي؛ وأن يكون معيار القبول «قابلاً للقراءة والتفسير» لا مجرد «تم التشغيل». وقد تناولنا هذه الحدود بتفصيل في <a href="/ar/blog/what-ai-cant-do-yet" class="text-indigo-700 underline font-semibold">ما لا يستطيع الذكاء الاصطناعي فعله بعد</a>، ونعلّم هذه الضوابط في <a href="/ar/services/corporate" class="text-indigo-700 underline font-semibold">الدورات المؤسسية</a>.
  </p>

  <!-- Comparison Table -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">مقارنة: ماذا يقول كل طرف في هذه القصة؟</h2>
  <div class="overflow-x-auto">
    <table class="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
      <thead>
        <tr class="bg-indigo-900 text-white">
          <th class="p-3 text-right">الطرف</th>
          <th class="p-3 text-right">الدعوى أو الموقف</th>
          <th class="p-3 text-right">التباین المبلَّغ عنه</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 bg-white">
        <tr>
          <td class="p-3 font-bold">OpenAI</td>
          <td class="p-3">نحو ٧٠٠ ورقة رياضية مع شيفرة تحقق في أكتوبر ٢٠٢٦</td>
          <td class="p-3">لم تُجب عن طلب وايرد؛ ٣٨ حالة تصريح خاطئ للنظرية أحصاها كيفن بوزارد</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Axiom Math</td>
          <td class="p-3">براهين صحيحة وفعّالة أنتجها وكلاء وفق تعليمات</td>
          <td class="p-3">تعتبر التباينات «متعمّدة»؛ كل نظرية مُتحقَّق منها آلياً وحالات التصريح صُحّحت</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">ETH زيورخ (HumanLean)</td>
          <td class="p-3">حواشي للفرضيات والمراجع مع مراجعة متعددة الوكلاء</td>
          <td class="p-3">اختُبر على تسع أوراق ولم يجد المراجعون البشريون أي تباين</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Lean FRO (ليوناردو دي مورا)</td>
          <td class="p-3">الصحة الآلية هي معيار القبول الأساسي</td>
          <td class="p-3">الخطأ في تصريح المسألة «خطير»، لكن أداة AI أخرى ليست الحل؛ قابلية القراءة تبقى للبشر</td>
        </tr>
        <tr>
          <td class="p-3 font-bold">Anthropic (ليفينت ألبوغه)</td>
          <td class="p-3">حل بـ Lean لفرضية ريمان، خريف ٢٠٢٦</td>
          <td class="p-3">أكثر من ١٧ مليون سطر، ووصفه بـ«مأساة من الرداءة»؛ لاحقاً قُلّص إلى نحو ١٠٠ ألف سطر</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- CTA 2 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">سرعة الإنتاج ليست دليلاً على الصحة. إذا أردت أن يتعلّم فريقك أو طفلك كيفية التحقق من مخرجات الذكاء الاصطناعي، فابدأ مع ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واحجز موعدك
    </a>
  </div>

  <!-- Pitfalls -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">٥ أخطاء شائعة في قراءة هذا الخبر</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">١. «إذن فشل الذكاء الاصطناعي في الرياضيات»</p>
      <p class="text-sm text-slate-700">لا. النظريات التي تعبر Lean صحيحة وفق التحقق الآلي. الانتقاد يتعلق بعدم توافق الورقة مع شيفرتها وبعدم قابلية المخرجات للقراءة، لا ببطلان كل النتائج. الفصل بين الأمرين يغيّر النقاش كله.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٢. «الشيفرة تُرجمت بنجاح، إذن الورقة صحيحة»</p>
      <p class="text-sm text-slate-700">المترجم يفحص ما كُتب فقط. إذا كانت النظرية في الملف ليست النظرية المدّعاة، فالتحقق الآلي يتعلق بشيء آخر — وهذا بالضبط خطأ التصريح الذي أبلغ عنه فريق ETH وكيفن بوزارد.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٣. «HumanLean يحذف الأخطاء نهائياً»</p>
      <p class="text-sm text-slate-700">HumanLean يقلّل الأخطاء ويحسّن القراءة، لكن الحكم النهائي في ارتباط البرهان بالمسألة الحقيقية يبقى للبشر. تسع أوراق بلا تباين اختبار واعد لا ضمانة شاملة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">٤. «هذا شأن الرياضيات فقط»</p>
      <p class="text-sm text-slate-700">يؤكد فيتشيف أن الفجوة نفسها تظهر في أي نقل من اللغة البشرية إلى Lean، من كتابة البرمجيات إلى التحقق منها. وكلما ابتعدت الدعوى البشرية عن التنفيذ الآلي، وُجد هذا الخطر.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl sm:col-span-2">
      <p class="font-bold text-slate-900 mb-1">٥. «التحقق الآلي يعني أن العلم تقدّم»</p>
      <p class="text-sm text-slate-700">التحقق الآلي يمنح الصحة لا الفهم. عندما يكون البرهان ١٧ مليون سطر ويصفه صاحبه بالرداءة، فالمجتمع العلمي لا يتعلّم شيئاً — يحصل على علامة صح فقط. العلم يُبنى على الفهم، والفهم يحتاج قابلية للقراءة.</p>
    </div>
  </div>

  <!-- Voice Search Q&A -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">أسئلة سريعة (للبحث الصوتي)</h2>
  <div class="space-y-3">
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">ما هو HumanLean؟</p>
      <p class="text-sm text-slate-700">نظام من باحثي ETH زيورخ يستخدم عدة وكلاء ذكاء اصطناعي لمراجعة البراهين الصورية المولّدة، وإضافة الفرضيات والنتائج الخارجية إليها، وتسجيل التباينات للمراجعة البشرية؛ وفي اختبار على تسع أوراق لم يجد المراجعون البشريون أي تباين.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">لماذا رياضيات الذكاء الاصطناعي مليئة بالأخطاء؟</p>
      <p class="text-sm text-slate-700">لأن الورقة النصية وشيفرة البرهان مخرجان منفصلان: قد تحل الشيفرة المسألة بطريقة أخرى أو لا تصرّح بالنظرية الأساسية صراحة صحيحة. وجد فريق ETH هذه التباينات في ٣١ برهاناً، ووجد كيفن بوزارد ٣٨ حالة في مخرجات OpenAI.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">ماذا يفعل Lean في رياضيات الذكاء الاصطناعي؟</p>
      <p class="text-sm text-slate-700">Lean مساعد براهين مفتوح المصدر يفحص البرهان خطوة بخطوة آلياً. تنقل المختبرات مخرجات النموذج إلى Lean لتصبح دعوى «تم الحل» قابلة للتحقق، لكنه يثبت الصحة لا قابلية القراءة أو البداهة.</p>
    </div>
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-1">هل يمكن الوثوق بإجابة الذكاء الاصطناعي في الرياضيات؟</p>
      <p class="text-sm text-slate-700">فقط مع التحقق. إذا فُحصت النتيجة بطريقة مستقلة — تعويض القيمة، أو حل ثانٍ، أو مقارنة بمصدر موثوق — فإجابة الذكاء الاصطناعي نقطة بداية جيدة؛ وبلا فحص قد تكون الإجابة الواثقة والأنيقة خاطئة.</p>
    </div>
  </div>

  <!-- CTA 3 -->
  <div style="text-align: center; margin: 2.5rem 0; padding: 1.8rem; background: linear-gradient(135deg, #f0f7ff 0%, #e6f0fa 100%); border-radius: 12px; border: 1px solid #d0e3f7;">
    <p style="font-weight: bold; font-size: 1.1rem; margin-bottom: 1rem; color: #1a365d;">مستقبل الذكاء الاصطناعي لا يُبنى بمزيد من الإنتاج، بل بثقة قابلة للتحقق. إذا أردت أن تبدأ عائلتك أو مؤسستك ببناء هذه المهارة اليوم، فابدأ مع ديجي نورون.</p>
    <a href="/ar/contact" style="padding: 0.9rem 2.5rem; font-size: 1.15rem; display: inline-block; text-decoration: none; background-color: #0066cc; color: #ffffff; border-radius: 8px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,102,204,0.25);">
      احصل على استشارة متخصصة واحجز موعدك
    </a>
  </div>

  <!-- FAQ -->
  <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-8 mb-4">الأسئلة الشائعة</h2>
  <div class="space-y-4">
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو الخطأ في رياضيات الذكاء الاصطناعي تحديداً؟</p>
      <p>نوعان: تباین في الطريقة (تحل شيفرة البرهان المسألة بطريقة مختلفة عمّا تصفه الورقة) وتباین في التصريح (لا تصرّح الشيفرة بالنظرية الأساسية للورقة تصريحاً صحيحاً ولا تثبتها فعلياً). وجد فريق ETH زيورخ النوعين في ٣١ برهاناً، وأحصى كيفن بوزارد ٣٨ حالة من النوع الثاني في مخرجات OpenAI في أكتوبر.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو HumanLean وماذا يفعل؟</p>
      <p>نظام من باحثي ETH زيورخ بقيادة مارتن فيتشيف يراجع البراهين الصورية بعدة وكلاء: وكيل يستخرج الهدف والفرضيات والحجج، ووكيل مستقل ثانٍ يسجّل التباينات للمراجعة البشرية، ثم تُعاد الخطوات مع الحواشي وتُدمج بعد فحص نهائي. وفي اختبار على تسع أوراق لم يجد المراجعون البشريون أي تباين.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ما هو Lean ولماذا تُحوَّل الرياضيات إليه؟</p>
      <p>Lean مساعد براهين ولغة برمجة مفتوحة المصدر تتحقق من كل برهان آلياً. تنقل المختبرات النتائج من اللغة البشرية إلى Lean لتصبح دعوى «تم الحل» قابلة للتحقق تلقائياً. العائق بشري: حجم المخرجات أكبر بكثير من قدرة الخبراء على المراجعة.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">هل تعني هذه الأخطاء أن الذكاء الاصطناعي فشل في الرياضيات؟</p>
      <p>لا. النظريات التي تعبر Lean صحيحة وفق التحقق الآلي. الانتقاد يتعلق بعدم قابلية المخرجات للقراءة وبعدم توافق ادعاءات الورقة مع شيفرتها. وكما يوضح ليوناردو دي مورا، يمكن لـ Lean التحقق من الصحة لا من كون البرهان بديهياً أو بسيطاً.</p>
    </div>
    <div class="p-4 bg-white border border-slate-200 rounded-xl">
      <p class="font-bold text-slate-900 mb-2">ماذا يستفيد الطلاب وأولياء الأمور من هذه القصة؟</p>
      <p>اعتبر مخرجات الذكاء الاصطناعي اقتراحاً لا حكماً. تحقق من كل نتيجة بطريقة مستقلة — أعد تعويض الرقم في المعادلة، أو حلها بطريق ثانٍ، أو اسأل المعلم — وتذكّر أن سرعة التوليد ليست دليلاً على الصحة.</p>
    </div>
  </div>

  <!-- Author Box -->
  <div class="p-6 bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-200 rounded-2xl shadow-sm mt-8">
    <h3 class="text-base font-bold text-slate-900">فريق ديجي نورون المتخصص</h3>
    <p class="text-sm text-slate-700 leading-relaxed mt-3">
      يعتمد فريق ديجي نورون المتخصص على أكثر من خمس سنوات من الخبرة العملية في مشاريع الذكاء الاصطناعي — من قطاعات النفط والغاز والمياه وإدارة المدن إلى مؤسسات التجزئة الكبرى — لإنتاج مقالات ودورات تُهيّئ المديرين والموظفين والمهتمين لاتخاذ قرارات واعية في عصر الذكاء الاصطناعي.
    </p>
    <div class="mt-5 p-4 bg-white/70 border border-indigo-200 rounded-xl">
      <img src="/logo.png" alt="شعار فريق ديجي نورون المتخصص" class="w-full max-w-xs mx-auto rounded-lg" />
    </div>
  </div>
</div>`,
    faq: [
      {
        question: "ما هو الخطأ في رياضيات الذكاء الاصطناعي تحديداً؟",
        answer: "نوعان: تباین في الطريقة (تحلّ شيفرة البرهان المسألة بطريقة مختلفة عمّا تصفه الورقة)، وتباین في التصريح (لا تصرّح الشيفرة بالنظرية الأساسية للورقة تصريحاً صحيحاً ولا تثبتها فعلياً). وجد فريق ETH زيورخ النوعين في ٣١ برهاناً مُراجَعاً، وأحصى كيفن بوزارد ٣٨ حالة من النوع الثاني في مخرجات OpenAI."
      },
      {
        question: "ما هو HumanLean وماذا يفعل؟",
        answer: "نظام من باحثي ETH زيورخ بقيادة مارتن فيتشيف يراجع البراهين الصورية بعدة وكلاء ذكاء اصطناعي: وكيل يستخرج الهدف والفرضيات والحجج، ووكيل ثانٍ مستقل يسجّل التباينات منفصلة للمراجعة البشرية، ثم تُعاد خطوات البرهان مع الحواشي وتُدمج بعد فحص نهائي. وفي اختبار على تسع أوراق لم يجد المراجعون البشريون أي تباين."
      },
      {
        question: "ما هو Lean ولماذا تُحوَّل الرياضيات إليه؟",
        answer: "Lean لغة برمجة ومساعد براهين مفتوح المصدر يتحقق من كل برهان آلياً خطوة بخطوة. ولهذا تنقل المختبرات النتائج من اللغة البشرية إلى Lean، لتصبح دعوى «تم الحل» قابلة للتحقق الآلي. المشكلة أن عدد الخبراء البشريين المتاحين للمراجعة أقل بكثير من حجم المخرجات."
      },
      {
        question: "هل تعني هذه الأخطاء أن الذكاء الاصطناعي فشل في الرياضيات؟",
        answer: "لا. النظريات التي تعبر Lean صحيحة وفق التحقق الآلي. الانتقاد يتعلق بعدم قابلية المخرجات للقراءة والمراجعة البشرية، وبعدم توافق ادعاءات الورقة مع شيفرتها. وكما يقول ليوناردو دي مورا، يمكن لـ Lean التحقق من الصحة لا من كون البرهان بديهياً."
      },
      {
        question: "ماذا يعني هذا للطلاب وأولياء الأمور؟",
        answer: "إجابة الذكاء الاصطناعي اقتراح لا حكم. على الطالب أن يتحقق من كل نتيجة بطريقة مستقلة — إعادة تعويض الرقم في المعادلة، أو الحل بطريق ثانٍ، أو سؤال المعلم — وأن يعرف أن سرعة الإنتاج ليست دليلاً على الصحة."
      }
    ]
  }
};
