// Central data file — all content about Sayed Waqilul Hafiz

export const person = {
  name: "Sayed Waqilul Hafiz",
  firstName: "Sayed",
  title: "SEO Expert & AI-Search Strategist",
  designation: "SEO Specialist & AI-Search Strategist",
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
    "Sayed Waqilul Hafiz (Wakil Hafiz) is an SEO Expert, Technical SEO Specialist, and AI-Search Strategist based in Dhaka, Bangladesh. With a scientific foundation in Physics, he specializes in Google Search Console audits, technical crawlability, semantic keyword clustering, high-authority backlink building, and cutting-edge AEO & GEO optimization for Google SERPs and generative AI answer engines.",
  heroParagraph:
    "I'm Sayed Waqilul Hafiz (Wakil Hafiz), an SEO Expert, Technical SEO Specialist, and AI-Search Strategist in Dhaka, Bangladesh. I build scalable organic search visibility, high Google rankings, and AI citations through technical site audits, semantic content architecture, AEO, and GEO.",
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
      "Semantic entity optimization, search intent matching, header hierarchy (H1-H3), keyword clustering, and internal linking to rank in Google & AI Overviews.",
    bullets: ["Title tag & meta", "Search intent", "H1 & headings", "Internal links"],
    visual: "onpage",
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Crawl budget, indexation, XML sitemaps, robots.txt, canonicalization, Core Web Vitals (LCP, INP, CLS), and Schema.org structured data markup.",
    bullets: ["Crawl & index health", "Core Web Vitals", "Schema markup"],
    visual: "technical",
  },
  {
    id: "off-page-seo",
    title: "Off-page SEO",
    description:
      "High-authority contextual backlinks, brand entity trust signals, unlinked brand mentions, and strategic digital PR that sustain long-term rankings.",
    bullets: ["Domain authority", "Trust signals", "Brand citations"],
    visual: "offpage",
  },
  {
    id: "keyword-research",
    title: "Keyword research",
    description:
      "In-depth search intent mapping across informational, commercial, transactional, and AI conversational queries with competitor gap analysis.",
    bullets: ["Search intent mapping", "Topical clusters", "Competitor gaps"],
    visual: "keyword",
  },
  {
    id: "analytics-reporting",
    title: "Analytics & reporting",
    description:
      "Data-driven GSC performance tracking, GA4 event conversion attribution, click-through rate (CTR) modeling, and actionable monthly ROI reports.",
    bullets: ["Search Console", "GA4 conversion tracking", "Monthly ROI reports"],
    visual: "analytics",
  },
  {
    id: "aeo-geo-ai",
    title: "AEO, GEO & AI search",
    description:
      "Formatting and structuring your brand content so answer engines like Google AI Overviews, Perplexity, ChatGPT Search, and Claude trust and cite you as the source.",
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
    title: "Technical SEO & Crawl Architecture",
    description:
      "Comprehensive technical audits, crawl budget optimization, indexation recovery, XML sitemaps, robots.txt directives, Canonicalization, Core Web Vitals (LCP, INP, CLS), and JSON-LD schema markup to maximize search bot efficiency.",
    bullets: ["Crawl budget & indexability audit", "Core Web Vitals & INP speed tuning", "Schema.org structured data & robots.txt"],
    visual: "technical",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO & Semantic Architecture",
    description:
      "Search intent matching, entity-based topical clustering, structured heading hierarchy (H1-H3), content optimization, internal link graph modeling, and Google-calibrated metadata to dominate top SERP positions.",
    bullets: ["Entity-based topical clustering", "Search intent & heading hierarchy", "Internal link graph & metadata tuning"],
    visual: "onpage",
  },
  {
    id: "aeo-geo",
    title: "AI Search Optimization (AEO / GEO / XEO)",
    description:
      "Formatting, structuring, and engineering brand content for generative answer engines (Google AI Overviews, Perplexity AI, ChatGPT Search, Claude) to earn trusted source citations and brand authority.",
    bullets: ["Answer Engine Optimization (AEO)", "Generative Engine Optimization (GEO)", "AI entity trust & citation modeling"],
    visual: "ai",
  },
  {
    id: "ecommerce-seo",
    title: "E-Commerce SEO & Revenue Optimization",
    description:
      "Category hierarchy clustering, faceted navigation indexing, rich product schema, commercial keyword capture, and conversion-oriented organic search growth for online storefronts.",
    bullets: ["Category & product silo SEO", "Product, Offer & Review schema", "Faceted navigation architecture"],
    visual: "analytics",
  },
  {
    id: "local-seo",
    title: "Local SEO & Google Business Profile",
    description:
      "Google Business Profile optimization, local citation consistency (NAP), localized landing page architecture, and review generation strategy to dominate Google Local 3-Pack rankings.",
    bullets: ["Google Business Profile optimization", "Local citation building & NAP audit", "Local 3-Pack map rankings"],
    visual: "keyword",
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO & Domain Authority Building",
    description:
      "Acquiring high-authority editorial backlinks, entity trust citations, digital PR mentions, and backlink audit cleanup that establish sustained domain authority and algorithmic trust.",
    bullets: ["High-authority editorial links", "Digital PR & brand entity mentions", "Toxic backlink audits & disavow"],
    visual: "offpage",
  },
];

export const experience = [
  {
    id: "scaleup",
    role: "SEO Executive & AI-Search Strategist",
    company: "ScaleUp Ads Agency",
    period: "Jan 2026 – Present",
    current: true,
    bullets: [
      "Leads comprehensive on-page, technical, and off-page SEO campaigns for international and domestic enterprise clients.",
      "Performs in-depth technical site audits, Google Search Console data forensics, crawl error resolution, and semantic keyword mapping.",
      "Engineered +211% click growth and +529% impression spikes in enterprise niche markets through technical fixes and entity optimization.",
      "Pioneered agency-wide implementation of Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) for AI search visibility.",
    ],
  },
  {
    id: "intellec",
    role: "Jr. SEO Executive & Technical Specialist",
    company: "Intellec IT Ltd.",
    period: "Aug 2025 – Dec 2025",
    current: false,
    bullets: [
      "Executed technical and on-page SEO tasks, auditing indexation hurdles, canonical tags, and XML sitemaps.",
      "Implemented keyword research strategies targeting commercial, informational, and transactional search intent.",
      "Conducted competitor backlink gap analyses and supported off-page digital outreach to build domain authority.",
    ],
  },
  {
    id: "bizmappers",
    role: "Digital Marketer & SEO Associate",
    company: "BizMappers Ltd.",
    period: "Feb 2024 – Jun 2024",
    current: false,
    bullets: [
      "Managed search marketing, meta tag optimization, keyword tracking, and analytics reporting.",
      "Collaborated on multi-channel digital marketing campaigns, aligning organic search strategy with paid social initiatives.",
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
  "SEO Expert",
  "SEO Specialist",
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
    q: "Who is Sayed Waqilul Hafiz (Wakil Hafiz)?",
    a: "Sayed Waqilul Hafiz (widely known as Wakil Hafiz) is a professional SEO Expert, Technical SEO Specialist, and AI-Search Strategist based in Dhaka, Bangladesh. Combining a scientific background in Physics with advanced SEO engineering, he specializes in Google Search Console audits, Core Web Vitals, semantic content architecture, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).",
  },
  {
    q: "Why hire a specialized SEO Expert and Technical SEO Specialist?",
    a: "Hiring a specialized SEO expert ensures your website achieves top organic rankings on Google while also earning prominent source citations in AI answer engines like Google AI Overviews, Perplexity AI, and ChatGPT Search. An expert eliminates technical crawl/index hurdles, creates topical authority through semantic keyword clusters, builds high-trust entity signals, and drives measurable organic revenue.",
  },
  {
    q: "What is AEO (Answer Engine Optimisation)?",
    a: "AEO focuses on structuring web content with clear definitions, direct answers, and rich Schema.org markup so AI-powered answer engines—such as Google AI Overviews, Perplexity AI, and ChatGPT Search—can instantly understand, extract, and cite your website as the definitive source.",
  },
  {
    q: "What is GEO (Generative Engine Optimisation)?",
    a: "GEO is the practice of shaping how Large Language Models (LLMs) and generative search tools perceive, synthesize, and recommend your brand. It relies on consistent entity signals, statistical evidence, authoritative quotations, and verified data citations across the semantic web.",
  },
  {
    q: "Do I still need classic SEO alongside AI search optimization?",
    a: "Yes. Classic SEO—technical crawlability, indexation, fast Core Web Vitals, and authoritative backlinks—remains the indispensable foundation. AI answer engines and search bots still crawl HTML pages and evaluate the link graph before citing content in AI Overviews. AEO and GEO elevate and compound your existing SEO foundation.",
  },
  {
    q: "What does a complete Technical SEO Audit cover?",
    a: "A full technical SEO audit analyzes crawl budgets, server response codes (301 redirects, 404s, 500s), robots.txt directives, XML sitemaps, canonical tags, mobile usability, Core Web Vitals (INP, LCP, CLS), Schema structured data, internal linking graphs, and JavaScript rendering bottlenecks.",
  },
];

export const process = [
  {
    step: "01",
    title: "Technical Audit & GSC Forensics",
    description:
      "A comprehensive diagnostic review of your site's technical crawlability, indexation hurdles, Core Web Vitals, backlink health, and competitor ranking gaps.",
  },
  {
    step: "02",
    title: "Semantic Strategy & Keyword Mapping",
    description:
      "A prioritized roadmap establishing entity-based topic clusters, search intent mapping, and high-impact quick wins tailored to your growth goals.",
  },
  {
    step: "03",
    title: "On-Page, Technical & AEO Execution",
    description:
      "Executing code-level technical fixes, heading hierarchy tuning, Schema.org graph markup, and AI-citation formatting.",
  },
  {
    step: "04",
    title: "Performance Tracking & Monthly ROI",
    description:
      "Data-driven Search Console and GA4 reporting tracking keyword position gains, impression spikes, click growth, and clear next steps.",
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
      { page: "client.de/ (Homepage)", clicks: 16, impressions: 188 },
      { page: "client.de/hausnotruf-2026-anspruch-kosten-antrag", clicks: 8, impressions: 1222 },
      { page: "client.de/pflegebox-beantragen-2026-anspruch-tipps", clicks: 4, impressions: 378 },
      { page: "client.de/pflegebox-2026-anspruch-kosten-inhalt", clicks: 3, impressions: 350 },
      { page: "client.de/hausnotruf", clicks: 3, impressions: 100 },
      { page: "client.de/pflegehilfsmittel-anspruch-antrag-kosten", clicks: 2, impressions: 293 },
      { page: "client.de/hausnotruf-2026-kosten-mobil-pflegekasse-explained", clicks: 2, impressions: 178 },
      { page: "client.de/pflegegrad-2", clicks: 1, impressions: 55 },
      { page: "client.de/inkontinenz", clicks: 1, impressions: 44 },
      { page: "client.de/pflegegrad-4", clicks: 0, impressions: 157 },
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
