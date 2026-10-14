// Central data file — all content about Sayed Waqilul Hafiz

export const person = {
  name: "Sayed Waqilul Hafiz",
  firstName: "Sayed",
  title: "SEO Expert / Digital Marketer",
  currentRole: "SEO Executive at ScaleUp Ads Agency",
  location: "Mirpur-2, Dhaka, Bangladesh",
  timezone: "GMT+6",
  email: "waqilhafiz333@gmail.com",
  linkedin: "https://linkedin.com/in/sayed-waqilul/",
  facebook: "https://www.facebook.com/profile.php?id=61552136623404",
  summary:
    "SEO and digital marketing professional with experience in on-page, technical and off-page SEO, keyword research, website audits, competitor analysis, content optimisation, Google Search Console and Google Analytics. Expanding into AEO, GEO, AI search optimisation and AI automation.",
  heroParagraph:
    "I'm Sayed Waqilul Hafiz, an SEO expert and digital marketer in Dhaka. I improve visibility, rankings and organic traffic with technical, on-page and off-page SEO, and I'm building skills in AEO, GEO and AI search optimization.",
  heroHeadline: "SEO that wins in Google and in AI answers.",
};

export const stats = [
  { value: "2024", label: "Started in digital marketing" },
  { value: "3", label: "Agency roles" },
  { value: "4", label: "Courses & certifications" },
  { value: "AEO · GEO", label: "Current learning focus" },
];

export const services = [
  {
    id: "on-page-seo",
    title: "On-page SEO",
    description:
      "Titles, headings, content and internal links tuned so every page matches what people search.",
    bullets: ["Title tag", "Meta description", "H1 & headings", "Internal links"],
    visual: "onpage",
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Crawling, indexing and site structure checked so search engines can read your pages.",
    bullets: ["Crawlable", "Indexable", "Fast & mobile-ready"],
    visual: "technical",
  },
  {
    id: "off-page-seo",
    title: "Off-page SEO",
    description:
      "Building authority and trust signals beyond your own website.",
    bullets: ["Authority", "Trust signals", "Brand mentions"],
    visual: "offpage",
  },
  {
    id: "keyword-research",
    title: "Keyword research",
    description:
      "Finding the searches that bring the right visitors, then assigning them to pages.",
    bullets: ["Informational", "Navigational", "Commercial", "Transactional"],
    visual: "keyword",
  },
  {
    id: "analytics-reporting",
    title: "Analytics & reporting",
    description:
      "Tracking rankings and traffic so progress is clear and decisions are based on data.",
    bullets: ["Search Console", "Google Analytics", "Monthly reports"],
    visual: "analytics",
  },
  {
    id: "aeo-geo-ai",
    title: "AEO, GEO & AI search",
    description:
      "Making content easy for AI answer engines to understand, trust and cite.",
    bullets: ["Answer Engine Optimisation", "Generative Engine Optimisation", "AI-friendly content"],
    visual: "ai",
  },
];

export const experience = [
  {
    id: "scaleup",
    role: "SEO Executive",
    company: "ScaleUp Ads Agency",
    period: "Jan 2026 – Present",
    current: true,
    bullets: [
      "Executes on-page, technical and off-page SEO across client projects.",
      "Performs keyword research, keyword mapping, audits and competitor analysis.",
      "Improves rankings and organic traffic; monitors via Search Console and Analytics.",
    ],
  },
  {
    id: "intellec",
    role: "Jr. SEO Executive",
    company: "Intellec IT Ltd.",
    period: "Aug 2025 – Dec 2025",
    current: false,
    bullets: [
      "Implemented SEO strategies to improve visibility, rankings and traffic.",
      "Handled optimisation tasks per individual project needs.",
      "Supported on-page, technical and off-page SEO initiatives.",
    ],
  },
  {
    id: "bizmappers",
    role: "Digital Marketer",
    company: "BizMappers Ltd.",
    period: "Feb 2024 – Jun 2024",
    current: false,
    bullets: [
      "Contributed to digital marketing strategies.",
      "Supported campaign planning and execution.",
    ],
  },
];

export const skills = [
  "Google Search Console",
  "Google Analytics",
  "WordPress",
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "React",
  "AI Automation",
  "Social Media Marketing",
  "Internal Linking",
  "Keyword Mapping",
  "SEO Reporting",
  "Entity and Semantic SEO",
  "AI-Friendly Content",
];

export const marqueeSkills = [
  "On-page SEO",
  "Technical SEO",
  "Off-page SEO",
  "Keyword Research",
  "Analytics & Reporting",
  "AEO",
  "GEO",
  "AI Search",
  "Search Console",
  "WordPress",
  "Entity SEO",
  "Semantic SEO",
];

export const courses = [
  {
    id: "dm-coders-trust",
    title: "Digital Marketing",
    institution: "Coders Trust Bangladesh (EDGE Project)",
    year: "2022, 2023",
  },
  {
    id: "seo-creative-it",
    title: "Search Engine Optimization",
    institution: "Creative IT Institute",
    year: "2024",
  },
  {
    id: "ai-ostad",
    title: "Master AI Automation and Build AI Agents",
    institution: "Ostad Limited",
    year: "2026",
  },
  {
    id: "webdev",
    title: "Web Development",
    institution: "Creative IT Institute & Coders Trust Bangladesh",
    year: "2022, 2024",
  },
];

export const education = [
  {
    degree: "BSc Physics",
    institution: "National University",
    year: "Appeared 2026",
  },
  {
    degree: "HSC Science",
    institution: "Carmichael College Rangpur",
    year: "2013",
  },
  {
    degree: "SSC Science",
    institution: "Shathibari ML High School",
    year: "2011",
  },
];

export const language = {
  name: "English",
  reading: "High",
  writing: "High",
  speaking: "Medium",
};

export const faqItems = [
  {
    q: "What is AEO (Answer Engine Optimisation)?",
    a: "AEO focuses on optimising content so that AI-powered answer engines—like Google's AI Overviews, Perplexity and ChatGPT—can extract and cite your content as a trusted answer. It involves clear structure, authoritative writing and schema markup.",
  },
  {
    q: "What is GEO (Generative Engine Optimisation)?",
    a: "GEO is the practice of shaping how large language models (LLMs) and generative AI tools represent your brand and content in their responses. It includes entity clarity, consistent brand signals and content that AI models are likely to surface.",
  },
  {
    q: "Do I still need classic SEO?",
    a: "Yes. Classic SEO—technical health, on-page relevance, backlinks and Core Web Vitals—remains the foundation. AI answer engines still rely on the web's link graph and well-structured pages. AEO and GEO build on top of a solid SEO base.",
  },
  {
    q: "What does an SEO audit cover?",
    a: "A full SEO audit covers crawlability, indexation, page speed, Core Web Vitals, on-page elements (titles, headings, meta), content quality, internal linking, backlink profile, competitor gaps and structured data. You receive a prioritised action list.",
  },
];

export const process = [
  {
    step: "01",
    title: "Audit",
    description:
      "A thorough review of your site's technical health, on-page signals, backlinks and keyword positions.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "A prioritised roadmap of quick wins and longer-term actions tailored to your goals.",
  },
  {
    step: "03",
    title: "Optimise",
    description:
      "Executing on-page, technical and off-page improvements, from title tags to link building.",
  },
  {
    step: "04",
    title: "Report",
    description:
      "Monthly progress reports with ranking changes, traffic trends and next steps.",
  },
];
