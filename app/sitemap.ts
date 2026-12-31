import { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { BLOG_POSTS } from "@/data/blog";
import { LOCALES, SITE_URL, getLocalizedPath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  // Core base paths without prefix
  const corePaths: { path: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }[] = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/enterprise-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/international-trade-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/legal-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/medical-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/finance-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/beauty-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/hotel-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/insurance-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/petrochemical-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/agriculture-ai", changeFrequency: "weekly", priority: 0.95 },
    { path: "/services/corporate", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/executive-ai-courses", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services/kids-and-teens", changeFrequency: "weekly", priority: 0.85 },
    { path: "/services/held-courses", changeFrequency: "weekly", priority: 0.9 },
    { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
    { path: "/courses/held", changeFrequency: "weekly", priority: 0.85 },
    { path: "/tools", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", changeFrequency: "daily", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  // Course paths
  const coursePaths = COURSES.map((course) => ({
    path: `/courses/${course.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // Blog paths
  const blogPaths = BLOG_POSTS.map((post) => {
    const isPillar =
      post.slug === "neo-humanoid-robot-home-chores" ||
      post.slug === "ai-chatbots-abandon-medical-advice" ||
      post.slug === "ai-agents-destroying-online-privacy" ||
      post.slug === "thesis-advisor-or-ai-middleman" ||
      post.slug === "sand-grain-hologram-anti-counterfeit-ids" ||
      post.slug === "chatgpt-codex-build-iphone-apps-on-phone" ||
      post.slug === "vibe-printing-ai-home-manufacturing" ||
      post.slug === "ai-implementation-starts-with-training" ||
      post.slug === "gemini-gems-to-skills-free-everyone" ||
      post.slug === "ai-robotic-surgery-cost-universal-access" ||
      post.slug === "nyc-ai-slop-apartment-listing-labels" ||
      post.slug === "zuora-qwen-agent-switch" ||
      post.slug === "ai-agents-accidental-meltdown" ||
      post.slug === "meta-muse-network-ai-agents-plan-together" ||
      post.slug === "huawei-atlas-950-supercluster-nvidia-ai-chips" ||
      post.slug === "ai-jobs-were-they-worthy-of-humans" ||
      post.slug === "openai-skydive-computer-use-agent" ||
      post.slug === "ai-chip-kill-switch-security-nightmare" ||
      post.slug === "superheat-i2c-ai-data-center-water-heater" ||
      post.slug === "ai-digital-hells-decent-treatment-safety" ||
      post.slug === "gemini-chrome-ai-skills-browser-automation" ||
      post.slug === "ai-photo-editing-false-memory" ||
      post.slug === "chatgpt-gpt63-astra-upgrade" ||
      post.slug === "ai-extinction-warnings-and-risks" ||
      post.slug === "smart-organization-ai-2026" ||
      post.slug === "executive-ai-training-for-managers" ||
      post.slug === "google-gemini-gif-generation" ||
      post.slug === "amazon-buys-decart-ai-chip-software" ||
      post.slug === "anthropic-siren-honeypot-ai-agents" ||
      post.slug === "jensen-huang-nvidia-apology" ||
      post.slug === "amazon-ai-toys-child-safety" ||
  post.slug === "gemini-android-auto-features" ||
      post.slug === "ai-marketing-vs-back-office-roi" ||
      post.slug === "xpeng-iron-humanoid-robot-home" ||
      post.slug === "ai-skills-gap-workers" ||
      post.slug === "meta-smart-glasses-global-crackdown" ||
      post.slug === "aws-quick-ai-office-apps" ||
      post.slug === "jensen-huang-congress-deposition" ||
      post.slug === "neuralink-fda-pivotal-trial-brain-implant" ||
  post.slug === "tacit-silent-speech-radio-headphones" ||
  post.slug === "nanomesh-skin-sensor-ai-gesture-control" ||
  post.slug === "post-quantum-encryption-ai-warning" ||
  post.slug === "china-robot-companion-emotion-kill-switch" ||
      post.slug === "ai-generated-math-proofs-errors" ||
      post.slug === "why-managers-employees-must-learn-ai-beyond-content-creation" ||
      post.slug === "why-teach-kids-ai-entrepreneurship-not-ai-engineering" ||
      post.slug === "enterprise-ai-transformation-diginoron-model" ||
      post.slug === "smart-marketing-department-ai" ||
      post.slug === "outsource-digital-marketing-ai" ||
      post.slug === "ai-marketing-sales-automation" ||
      post.slug === "sabi-brainllm-thought-to-prompt" ||
  post.slug === "ai-supply-chain-applications" ||
  post.slug === "tidal-ai-music-ban-29-million-tracks" ||
  post.slug === "ai-cyberattacks-black-october-defense" ||
  post.slug === "ai-safety-testing-safety-theater" ||
  post.slug === "iran-ai-malware-water-utilities" ||
  post.slug === "ai-business-transformation-2027" ||
  post.slug === "edible-robot-disaster-food-delivery" ||
  post.slug === "microsoft-ai-safety-law-model-halt" ||
  post.slug === "new-york-ai-policy-sludge" ||
      post.slug === "google-pillowfort-ai-game-creation" ||
      post.slug === "meta-project-vellum-books-ai-training" ||
      post.slug === "banks-block-ai-agents-open-banking" ||
      post.slug === "introducing-gemini-4-hydrogen" ||
      post.slug === "introducing-gemini-4-neon" ||
      post.slug === "alphagenome-ai-decoding-human-genome" ||
      post.slug === "google-project-suncatcher-ai-in-space" ||
      post.slug === "google-ai-restore-giant-kelp-forests" ||
      post.slug === "watch-duty-gemini-wildfire-alerts" ||
      post.slug === "meta-muse-charm-300-ai-gadget" ||
      post.slug === "google-fake-internet-chrome-ai-agents" ||
      post.slug === "ai-jobs-microsoft-cautionary-tale" ||
      post.slug === "meta-muse-windows-ai-agent-expansion" ||
      post.slug === "tracebit-retro-games-honeypot-ai-hackers" ||
      post.slug === "ai-token-economics-cost-per-outcome" ||
      post.slug === "duolingo-ai-first-user-backlash" ||
      post.slug === "what-ai-cant-do-yet";
    return {
      path: `/blog/${post.slug}`,
      changeFrequency: (isPillar || post.featured) ? ("daily" as const) : ("weekly" as const),
      priority: isPillar ? 0.95 : post.featured ? 0.9 : 0.8,
    };
  });

  const allPaths = [...corePaths, ...coursePaths, ...blogPaths];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const item of allPaths) {
    // Generate alternate languages map for this path
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[loc] = `${SITE_URL}${getLocalizedPath(item.path, loc)}`;
    }
    languages["x-default"] = `${SITE_URL}${getLocalizedPath(item.path, "en")}`;

    // Add entry for each language locale
    for (const loc of LOCALES) {
      const localizedUrl = `${SITE_URL}${getLocalizedPath(item.path, loc)}`;
      
      // Higher priority for root (en) and core fa/ar entries
      const localePriority = loc === "en" ? item.priority : Math.max(item.priority - 0.05, 0.7);

      sitemapEntries.push({
        url: localizedUrl,
        lastModified: currentDate,
        changeFrequency: item.changeFrequency,
        priority: Number(localePriority.toFixed(2)),
        alternates: {
          languages,
        },
      });
    }
  }

  return sitemapEntries;
}
