// Central data file — all content about Sayed Waqilul Hafiz

export const person = {
  name: "Sayed Waqilul Hafiz",
  firstName: "Sayed",
  title: "SEO Expert / Digital Marketer",
  currentRole: "SEO Executive at ScaleUp Ads Agency",
  location: "Mirpur-2, Dhaka, Bangladesh",
  timezone: "GMT+6",
  email: "waqilhafiz333@gmail.com",
  phone: "+8801791959794",
  phoneDisplay: "+880 1791 959794",
  whatsapp: "+8801791959794",
  whatsappUrl: "https://wa.me/8801791959794",
  linkedin: "https://linkedin.com/in/sayed-waqilul/",
  facebook: "https://www.facebook.com/profile.php?id=61552136623404",
  summary:
    "SEO and digital marketing professional with experience in on-page, technical and off-page SEO, keyword research, website audits, competitor analysis, content optimisation, Google Search Console and Google Analytics. Specializing as an AEO, GEO, and AI search optimization expert.",
  heroParagraph:
    "I'm Sayed Waqilul Hafiz, an SEO expert and digital marketer in Dhaka. I improve visibility, rankings and organic traffic with technical, on-page and off-page SEO, specializing as an expert in AEO, GEO and AI search optimization.",
  heroHeadline: "SEO that wins in Google and in AI answers.",
};

export const stats = [
  { value: "2022", label: "Started in digital marketing" },
  { value: "3", label: "Agency roles" },
  { value: "4", label: "Courses & certifications" },
  { value: "AEO · GEO", label: "AEO & GEO Expert" },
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

export const serviceDropdownItems = [
  {
    title: "All Services",
    href: "/services",
    isMain: true,
  },
  {
    title: "Technical SEO",
    href: "/services#technical-seo",
  },
  {
    title: "On-Page SEO & Content Strategy",
    href: "/services#on-page-seo",
  },
  {
    title: "AI Search Optimization (AEO / GEO)",
    href: "/services#aeo-geo",
  },
  {
    title: "E-commerce SEO",
    href: "/services#ecommerce-seo",
  },
  {
    title: "Local SEO / Google Business Profile",
    href: "/services#local-seo",
  },
  {
    title: "Off-Page SEO & Authority Building",
    href: "/services#off-page-seo",
  },
];

export const allServices = [
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Crawling, indexing, Core Web Vitals, and site architecture checked and perfected so search engines can read and index your pages.",
    bullets: ["Crawlable & indexable", "Core Web Vitals & speed", "Schema markup & robots.txt"],
    visual: "technical",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO & Content Strategy",
    description:
      "Titles, headings, content structure, and internal links tuned so every page matches exactly what your audience searches.",
    bullets: ["Title tags & meta descriptions", "H1 & content optimization", "Internal linking & keyword mapping"],
    visual: "onpage",
  },
  {
    id: "aeo-geo",
    title: "AI Search Optimization (AEO / GEO)",
    description:
      "Making your content easy for AI answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) to understand, trust, and cite.",
    bullets: ["Answer Engine Optimization (AEO)", "Generative Engine Optimization (GEO)", "AI entity trust & citation readiness"],
    visual: "ai",
  },
  {
    id: "ecommerce-seo",
    title: "E-commerce SEO",
    description:
      "Product category optimization, faceted navigation indexing, rich product schema, and conversion-focused organic traffic growth.",
    bullets: ["Category & product page SEO", "Product & review schema", "Faceted navigation architecture"],
    visual: "analytics",
  },
  {
    id: "local-seo",
    title: "Local SEO / Google Business Profile",
    description:
      "Optimizing Google Business Profile, local citations, and geo-targeted landing pages to dominate local map pack rankings.",
    bullets: ["Google Business Profile optimization", "Local citations & NAP consistency", "Local keyword & map pack rankings"],
    visual: "keyword",
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO & Authority Building",
    description:
      "Building genuine domain authority, brand mentions, and high-quality backlink signals that sustain long-term organic rankings.",
    bullets: ["High-authority link acquisition", "Digital PR & brand mentions", "Backlink profile audit & cleanup"],
    visual: "offpage",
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
  "On-page SEO",
  "Technical SEO",
  "Off-page SEO",
  "AEO & GEO Optimization",
  "AI Search Optimization",
  "Entity and Semantic SEO",
  "AI-Friendly Content",
  "Google Search Console",
  "Google Analytics",
  "Keyword Research & Mapping",
  "Internal Linking",
  "SEO Reporting",
  "AI Automation",
  "Social Media Marketing",
  "WordPress",
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "React",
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

export const education: { degree: string; group?: string; level: string }[] = [
  {
    degree: "BSc in Physics",
    level: "Undergraduate Program",
  },
  {
    degree: "HSC",
    group: "Science",
    level: "Higher Secondary Certificate",
  },
  {
    degree: "SSC",
    group: "Science",
    level: "Secondary School Certificate",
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

export interface CaseStudyItem {
  slug: string;
  title: string;
  client: string;
  category: string;
  date: string;
  period: string;
  metrics: { label: string; value: string }[];
  summary: string;
  problem: string;
  solution: string[];
  results: string[];
  featured?: boolean;
  tags?: string[];
  beforeAfter?: {
    clicks: { before: string; after: string; growth: string };
    impressions: { before: string; after: string; growth: string };
    position: { before: string; after: string; growth: string };
    keyDrivers: string;
  };
  performance28Days?: {
    clicks: string;
    impressions: string;
    ctr: string;
    position: string;
    dateRange: string;
  };
  gscImages?: {
    compare3Months: string;
    performance28Days: string;
    pages7Days?: string;
    queries7Days?: string;
  };
  topPages7Days?: { page: string; clicks: number; impressions: number }[];
  topQueries7Days?: { query: string; clicks: number; impressions: number }[];
  quote?: string;
  quoteAuthor?: string;
  quoteRole?: string;
}

export const caseStudiesList: CaseStudyItem[] = [
  {
    slug: "german-healthcare-seo-growth",
    featured: true,
    title: "German Healthcare & Nursing Care: From 176 to 548 Organic Clicks (+211%) in 3 Months",
    client: "German Healthcare & Nursing Care Platform",
    category: "Healthcare SEO & Technical Optimization",
    tags: ["Healthcare & Medical Services", "Technical SEO & Crawl Architecture", "German Market (DE)"],
    date: "Oct 2026",
    period: "3-Month Sprint & 28-Day Performance",
    metrics: [
      { label: "Organic Clicks", value: "+211%" },
      { label: "Search Impressions", value: "+529%" },
      { label: "Avg Position", value: "+2.0 Pos" },
      { label: "28-Day Clicks", value: "186 Clicks" },
    ],
    beforeAfter: {
      clicks: { before: "176", after: "548", growth: "+211% GROWTH" },
      impressions: { before: "2.99K", after: "18.8K", growth: "+529% JUMP" },
      position: { before: "14.8", after: "12.8", growth: "+2.0 POS JUMP" },
      keyDrivers: "German Healthcare & Nursing Care | Medical Entity & Technical SEO | Local Optimization",
    },
    performance28Days: {
      clicks: "186",
      impressions: "10.8K",
      ctr: "1.7%",
      position: "12.8",
      dateRange: "Sep 18 – Oct 14, 2026",
    },
    gscImages: {
      compare3Months: "/images/german-healthcare-gsc-3-months.png",
      performance28Days: "/images/german-healthcare-gsc-28-days.png",
      pages7Days: "/images/german-healthcare-gsc-7-days-pages.png",
      queries7Days: "/images/german-healthcare-gsc-7-days-queries.png",
    },
    topPages7Days: [
      { page: "/ (Homepage)", clicks: 16, impressions: 188 },
      { page: "/hausnotruf-2026-anspruch-kosten-antrag", clicks: 8, impressions: 1222 },
      { page: "/pflegebox-beantragen-2026-anspruch-tipps", clicks: 4, impressions: 378 },
      { page: "/pflegebox-2026-anspruch-kosten-inhalt", clicks: 3, impressions: 350 },
      { page: "/hausnotruf", clicks: 3, impressions: 100 },
      { page: "/pflegehilfsmittel-anspruch-antrag-kosten", clicks: 2, impressions: 293 },
      { page: "/hausnotruf-2026-kosten-mobil-pflegekasse-explained", clicks: 2, impressions: 178 },
      { page: "/pflegegrad-2", clicks: 1, impressions: 55 },
      { page: "/inkontinenz", clicks: 1, impressions: 44 },
      { page: "/pflegegrad-4", clicks: 0, impressions: 157 },
    ],
    topQueries7Days: [
      { query: "[Protected Client Brand Searches]", clicks: 10, impressions: 13 },
      { query: "pflegehilfsmittel beantragen", clicks: 0, impressions: 45 },
      { query: "pflegegrad 5", clicks: 0, impressions: 39 },
      { query: "pflegegrad 3", clicks: 0, impressions: 37 },
      { query: "hausnotruf pflegegrad", clicks: 0, impressions: 31 },
      { query: "pflegebox beantragen", clicks: 0, impressions: 28 },
      { query: "inkontinenzversorgung", clicks: 0, impressions: 19 },
      { query: "hausnotruf beantragen", clicks: 0, impressions: 19 },
    ],
    summary:
      "A German healthcare and nursing care platform suffered from indexing bottlenecks and unranked medical service pages. By executing a targeted technical crawl audit, medical entity schema, and German healthcare intent mapping, organic clicks surged from 176 to 548 (+211%) and impressions grew from 2.99K to 18.8K (+529%) in 90 days.",
    problem:
      "The platform had valuable medical and nursing consultation content that was trapped behind unindexed URL structures and missing healthcare entity schema. Google struggled to understand the geographic relevance and medical authority across German federal states, resulting in low search visibility, poor click-through rates, and missed patient/caregiver inquiries.",
    solution: [
      "Conducted a comprehensive technical crawl audit resolving canonical conflicts, XML sitemap indexing bottlenecks, and 404 crawl waste.",
      "Implemented structured MedicalBusiness and HealthcareService JSON-LD entity schema, reinforcing trust and regional authority.",
      "Mapped German-language search intent for high-demand topics like Pflegeberatung, Pflegegrad, and ambulanter Pflegedienst.",
      "Built an internal link hub connecting national healthcare guides to localized care provider service landing pages.",
      "Optimized Core Web Vitals, mobile responsiveness, and page speed across key healthcare consultation templates.",
    ],
    results: [
      "Organic clicks grew from 176 to 548 in 3 months (+211% increase verified in Google Search Console).",
      "Total search impressions skyrocketed from 2.99K to 18.8K (+529% growth across relevant German healthcare terms).",
      "Average SERP position improved from 14.8 to 12.8 across thousands of newly indexed medical queries.",
      "Recent 28-day sprint delivered 186 clicks and 10.8K impressions with sustained upward growth momentum.",
    ],
    quote:
      "By eliminating crawl depth traps, structuring healthcare entity schema, and aligning content with German search intent, we unlocked substantial organic search and AI-answer visibility.",
    quoteAuthor: "Sayed Waqilul Hafiz",
    quoteRole: "SEO & AI-Search Strategist",
  },
  {
    slug: "ecommerce-seo-traffic-revenue-growth",
    title: "E-Commerce SEO Scaling: +185% Organic Clicks & 3.2x Non-Brand Rankings",
    client: "Multi-Category E-Commerce Brand",
    category: "E-Commerce SEO & Technical Architecture",
    date: "Jan 2026",
    period: "6-Month Growth Campaign",
    metrics: [
      { label: "Organic Clicks", value: "+185%" },
      { label: "Non-Brand Keywords", value: "3.2x" },
      { label: "Core Web Vitals Pass", value: "100%" },
      { label: "Conversion Rate", value: "+24%" },
    ],
    summary:
      "A fast-growing multi-category store was suffering from severe crawl bloat caused by faceted filtering and thin category content. We rebuilt the indexing architecture and deployed schema markup to drive record organic sales.",
    problem:
      "Faceted product filters generated over 45,000 duplicate URLs with low-value canonical tags. Google's crawl budget was wasted on sorting parameters, preventing high-converting category landing pages from getting indexed or ranked.",
    solution: [
      "Optimized robots.txt and implemented canonical rules to block filter parameter combinations from diluting crawl budget.",
      "Introduced keyword-mapped category content hubs with transactional search intent matching.",
      "Added structured data JSON-LD (Product, Offer, AggregateRating, BreadcrumbList) for rich SERP visual snippets.",
      "Compressed product images and implemented lazy loading, reducing Largest Contentful Paint (LCP) from 4.1s to 1.8s.",
    ],
    results: [
      "Over 185% increase in total organic search clicks within 180 days.",
      "1,400+ commercial intent keywords achieved Top 3 positions in Google SERPs.",
      "Zero indexing errors in Google Search Console with 100% Core Web Vitals passing score.",
    ],
  },
  {
    slug: "aeo-geo-ai-overviews-perplexity-optimization",
    title: "AEO & GEO Case Study: Winning Citations in Google AI Overviews & Perplexity",
    client: "B2B SaaS & Tech Consultancy",
    category: "AI Search Optimization (AEO / GEO)",
    date: "Dec 2025",
    period: "4-Month AI Transition",
    metrics: [
      { label: "AI Overview Citations", value: "42%" },
      { label: "Brand Mentions", value: "+140%" },
      { label: "Qualified Leads", value: "+75%" },
      { label: "Domain Trust Score", value: "Top Tier" },
    ],
    summary:
      "With Google AI Overviews and answer engines like Perplexity changing user behavior, this B2B SaaS required a content transition from traditional keyword stuffing to entity-backed Answer Engine Optimization.",
    problem:
      "Competitors were appearing in generative AI summaries while this brand's long-form blog articles were being bypassed by LLM crawlers due to unstructured, generic narrative formats.",
    solution: [
      "Restructured core guides into direct question-and-answer semantic formats (<H2>, definition blocks, bullet summaries).",
      "Created structured entity profiles and connected sameAs authority social/knowledge graph signals.",
      "Implemented comprehensive FAQPage schema markup and citation references for key proprietary statistics.",
      "Targeted conversational queries, informational comparison intent, and transactional evaluation prompts.",
    ],
    results: [
      "Brand was cited as a primary source in 42% of targeted niche Google AI Overviews.",
      "Featured as top recommendation across Perplexity Pro and ChatGPT Search queries.",
      "High-intent inbound demo requests increased by 75% without additional ad spend.",
    ],
  },
  {
    slug: "technical-seo-core-web-vitals-recovery",
    title: "Technical SEO Audit & Recovery: Eliminating 1,200+ Crawl Errors & Boosting INP",
    client: "High-Volume Portal",
    category: "Technical SEO & Performance Audit",
    date: "Nov 2025",
    period: "3-Month Technical Overhaul",
    metrics: [
      { label: "Crawl Errors Fixed", value: "1,200+" },
      { label: "INP Response Time", value: "85ms" },
      { label: "Organic Impressions", value: "+92%" },
      { label: "Indexed Pages", value: "100%" },
    ],
    summary:
      "A client website suffered an algorithm drop due to severe internal redirect loops, broken 404 links, slow Interaction to Next Paint (INP), and missing mobile viewport configuration.",
    problem:
      "Over 1,200 crawl errors were reported in Google Search Console. Inefficient JavaScript execution was blocking the browser main thread, causing severe lag on mobile devices.",
    solution: [
      "Conducted a comprehensive 120-point technical SEO audit across architecture, crawl logs, and server headers.",
      "Cleaned internal redirect chains (301 > 301 > 200) directly to 200 OK targets, reclaiming massive crawl capacity.",
      "Restructured XML sitemap into segmented priority groups and submitted directly to GSC.",
      "Optimized script hydration and third-party tracking pixels, dropping INP from 420ms to 85ms.",
    ],
    results: [
      "100% crawl errors resolved and verified clean in Google Search Console within 3 weeks.",
      "Immediate bounce back in organic impressions (+92%) following crawl re-evaluation.",
      "Full Green Core Web Vitals badge awarded across both mobile and desktop in PageSpeed Insights.",
    ],
  },
];
