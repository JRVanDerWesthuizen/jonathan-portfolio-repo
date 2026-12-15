export type ProficiencyLevel = 'Strong experience' | 'Hands-on experience' | 'Familiarity';

export interface ProjectCaseStudy {
  id: string;
  featured?: boolean;
  category: 'ai-trading' | 'fullstack-mobile' | 'enterprise-rd';
  name: string;
  tagline: string;
  status: string;
  isAccentStatus?: boolean;
  role: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  linkNote: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  name: 'Jonathan R. Van Der Westhuizen',
  monogram: 'JRVW',
  eyebrow: 'FULL-STACK · MOBILE · APPLIED AI',
  headline: 'I engineer intelligent software, from full-stack products and mobile apps to data-driven systems.',
  subheadline:
    "I'm Jonathan R. Van Der Westhuizen, a software developer based in Namibia building practical digital products across web, mobile, backend engineering, data analytics, and applied AI. I turn complex workflows into reliable, maintainable software.",
  location: 'Namibia',
  email: 'vanderwesthuizenlimited@gmail.com',
  phone: '+264 85 774 9577',
  githubHandle: 'JRVanDerWesthuizen',
  githubUrl: 'https://github.com/JRVanDerWesthuizen',
  linkedinUrl: '',
  resumePath: '',
  education: {
    degree: 'BSc Computer Science — Software Development',
    institution: 'Namibia University of Science and Technology (NUST)',
    status: 'Degree requirements completed · Awaiting formal graduation',
    focus: ['Software Engineering & Architecture', 'Data Structures & Algorithms', 'Database Systems'],
  },
};

export const MARQUEE_TECH = [
  { name: 'React', tag: 'UI' },
  { name: 'TypeScript', tag: 'Lang' },
  { name: 'Python', tag: 'Lang' },
  { name: 'Flutter', tag: 'Mobile' },
  { name: 'Dart', tag: 'Lang' },
  { name: 'FastAPI', tag: 'API' },
  { name: 'PostgreSQL', tag: 'Data' },
  { name: 'Docker', tag: 'DevOps' },
  { name: 'Nginx', tag: 'Infra' },
  { name: 'Firebase', tag: 'BaaS' },
  { name: 'SQL Server', tag: 'Data' },
  { name: 'Power BI', tag: 'BI' },
  { name: 'Swift', tag: 'watchOS' },
  { name: 'Redis', tag: 'Cache' },
  { name: 'Ollama', tag: 'Local AI' },
  { name: '.NET MAUI', tag: 'Mobile' },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'aegis-platform',
    featured: true,
    category: 'ai-trading',
    name: 'Aegis: Trading Intelligence Platform',
    tagline:
      'Multi-factor XAU/USD market-intelligence architecture combining technical structure, macro context, and quality-gated decision support.',
    status: 'Active Development / Research',
    isAccentStatus: true,
    role: 'Lead Architect & Developer',
    problem:
      'Discretionary gold (XAU/USD) analysis requires synthesising price structure, volatility, US dollar and yield movements, and scheduled macro events without falling into unverified signal noise.',
    solution:
      'Designed a modular intelligence pipeline that normalises time-aware market data, evaluates technical structure and volatility regimes, integrates macroeconomic context, and enforces explicit "no-trade" quality gates when evidence is insufficient.',
    outcome:
      'Active research platform with structured event/trade auditability and a decision-support dashboard. Experimental/demo execution only—not claimed as a proven profitable live trading system.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Time-Series Pipelines'],
    linkNote: 'Private research repository · Architecture walkthrough available on request',
  },
  {
    id: 'macro-engine',
    category: 'ai-trading',
    name: 'Macroeconomic Intelligence Engine',
    tagline:
      'Aegis subsystem structuring central-bank decisions, inflation, yields, and USD context with strict source freshness.',
    status: 'Active Subsystem · Aegis',
    isAccentStatus: true,
    role: 'System Designer & Developer',
    problem:
      'Raw economic calendars and news feeds lack structured traceability, making it hard to separate observed macro releases from downstream model interpretation.',
    solution:
      'Built a structured ingestion and tagging layer that tracks source timestamps, freshness windows, and cross-asset context (USD, yields, rate expectations) for Aegis.',
    outcome:
      'Provides traceable macro context to the Aegis synthesis layer using public/free data feeds without conflating raw observations with forecasts.',
    stack: ['Python', 'REST APIs', 'Structured Schemas', 'PostgreSQL'],
    linkNote: 'Aegis Subsystem · Details available on request',
  },
  {
    id: 'ml-trading-lab',
    category: 'ai-trading',
    name: 'ML & Autonomous Trading Research Lab',
    tagline:
      'Isolated experimental environment for feature engineering, market-regime datasets, outcome labelling, and demo-broker testing.',
    status: 'Experimental R&D',
    isAccentStatus: false,
    role: 'ML & Systems Researcher',
    problem:
      'Testing machine-learning hypotheses on financial time series easily suffers from data leakage and blurred boundaries between research and execution.',
    solution:
      'Created an isolated experiment lab for dataset generation, regime classification, model evaluation, and sandboxed demo-broker integration tests.',
    outcome:
      'Establishes reproducible feature pipelines and evaluation discipline. Strictly experimental R&D; not a validated live trading bot.',
    stack: ['Python', 'Feature Engineering', 'Scikit-Learn / ML', 'Demo Broker APIs'],
    linkNote: 'Experimental R&D · Architecture details on request',
  },
  {
    id: 'workpulse',
    category: 'fullstack-mobile',
    name: 'WorkPulse: Staff Attendance Platform',
    tagline:
      'Full-stack attendance web application engineered with Flutter, FastAPI, PostgreSQL, Redis, Docker, and Nginx on Oracle Cloud.',
    status: 'Deployed',
    isAccentStatus: true,
    role: 'Full-Stack Developer & DevOps',
    problem:
      'Organisations need reliable staff check-in/out tracking with role-based access, fast session caching, and reproducible Linux server deployment.',
    solution:
      'Built a Flutter web frontend backed by FastAPI REST services, PostgreSQL persistence, Redis caching, and a Docker Compose + Nginx reverse-proxy stack on Oracle Cloud Linux.',
    outcome:
      'Demonstrates end-to-end delivery from UI and database schema design to containerised cloud deployment.',
    stack: ['Flutter', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Nginx', 'Oracle Cloud'],
    linkNote: 'Private deployment · Architecture walkthrough available on request',
  },
  {
    id: 'meditag',
    category: 'fullstack-mobile',
    name: 'Meditag: Healthcare Emergency App',
    tagline:
      'Cross-platform Flutter healthcare mobile application with REST API integration and a native Swift Apple Watch companion.',
    status: 'Deployed · Contractor',
    isAccentStatus: true,
    role: 'Mobile Developer & Technical Architect',
    problem:
      'Emergency-response healthcare workflows require reliable mobile access, secure authentication, offline resilience, and wearable companion support.',
    solution:
      'Built the Flutter/Dart mobile client, integrated backend REST APIs, engineered the Swift Apple Watch companion, and supported testing and store release preparation.',
    outcome: 'Delivered production-ready mobile and watchOS clients for MTAG Health Solutions.',
    stack: ['Flutter', 'Dart', 'Swift (watchOS)', 'REST APIs', 'Offline Handling'],
    linkNote: 'Client project (MTAG Health Solutions) · Store availability per client release',
  },
  {
    id: 'africart',
    category: 'fullstack-mobile',
    name: 'AfriCart: Grocery Delivery Validation',
    tagline:
      'React and Firebase web platform built to validate grocery-delivery demand and capture early waitlist signups.',
    status: 'Completed / Validation',
    isAccentStatus: false,
    role: 'Founder & Full-Stack Developer',
    problem:
      'Needed a fast, low-overhead way to test local grocery-delivery product positioning and measure waitlist interest before committing to full logistics.',
    solution:
      'Built and deployed a responsive React frontend connected to Firebase for real-time waitlist capture and product validation.',
    outcome: 'Validated product messaging and onboarding flow rapidly with minimal infrastructure overhead.',
    stack: ['React', 'Firebase', 'Firestore', 'Responsive UI'],
    linkNote: 'Validation build · Details available on request',
  },
  {
    id: 'codesensei',
    category: 'enterprise-rd',
    name: 'CodeSensei: Autonomous Engineering Agent',
    tagline:
      'Experimental AI-agent platform pairing React and FastAPI with PostgreSQL/pgvector, Docker, and local Ollama LLMs.',
    status: 'Experimental R&D',
    isAccentStatus: false,
    role: 'Full-Stack & AI Architect',
    problem:
      'Exploring how local, privacy-preserving LLMs can index codebases with vector embeddings and assist with structured engineering tasks.',
    solution:
      'Architected a containerised React + FastAPI platform using PostgreSQL/pgvector for semantic retrieval and local Ollama models for inference.',
    outcome: 'Hands-on R&D in RAG pipelines, vector storage, and local LLM orchestration.',
    stack: ['React', 'FastAPI', 'PostgreSQL / pgvector', 'Docker', 'Ollama'],
    linkNote: 'Experimental R&D · Details available on request',
  },
];

export const SERVICES = [
  {
    title: 'React Websites & Portfolios',
    topic: 'React Websites & Portfolio',
    desc: 'Responsive business sites, personal portfolios, and modern TypeScript interfaces built for accessibility and speed.',
    deliverables: ['React / TypeScript UI', 'Responsive & accessible layout', 'Deployment setup'],
  },
  {
    title: 'Full-Stack Web Applications',
    topic: 'Full-Stack Web Application',
    desc: 'End-to-end web systems with REST APIs, authentication, databases, admin dashboards, and Dockerised deployment.',
    deliverables: ['Frontend + FastAPI / Node', 'PostgreSQL / Firebase schema', 'Testing & deployment'],
  },
  {
    title: 'Mobile App Development',
    topic: 'Mobile Application (Flutter)',
    desc: 'Cross-platform Android and iOS apps in Flutter & Dart with secure auth, offline-aware workflows, and API integration.',
    deliverables: ['Flutter / Dart codebase', 'REST API & auth integration', 'Release preparation'],
  },
  {
    title: 'Data Analytics & BI',
    topic: 'Data Analytics & BI',
    desc: 'SQL analysis, data modelling, KPI reporting, and Power BI dashboards that turn raw records into clear decisions.',
    deliverables: ['SQL data cleaning & models', 'Power BI dashboards', 'Stakeholder documentation'],
  },
  {
    title: 'Custom ML & Applied AI',
    topic: 'Custom ML & Applied AI',
    desc: 'Problem-scoped data exploration, feature engineering, model prototyping, and integration into decision-support tools.',
    deliverables: ['Feasibility & data audit', 'Prototype & evaluation', 'API / workflow integration'],
  },
  {
    title: 'Automation & Systems Integration',
    topic: 'Automation & Systems Integration',
    desc: 'API integrations, data synchronisation, and Microsoft Power Platform workflows across SharePoint, Outlook, and Teams.',
    deliverables: ['Process mapping', 'Power Automate / API flows', 'Handover documentation'],
  },
];

export const SKILL_GROUPS: { category: string; items: { name: string; level: ProficiencyLevel }[] }[] = [
  {
    category: 'Core Languages',
    items: [
      { name: 'JavaScript / TypeScript', level: 'Strong experience' },
      { name: 'Python', level: 'Strong experience' },
      { name: 'Dart', level: 'Strong experience' },
      { name: 'SQL', level: 'Strong experience' },
      { name: 'C#', level: 'Hands-on experience' },
      { name: 'Swift / Java / PHP / Kotlin / Ballerina', level: 'Familiarity' },
    ],
  },
  {
    category: 'Frameworks & Web Foundations',
    items: [
      { name: 'React & Tailwind CSS', level: 'Strong experience' },
      { name: 'Flutter', level: 'Strong experience' },
      { name: 'FastAPI', level: 'Strong experience' },
      { name: 'HTML5 & CSS3 (Web Foundations)', level: 'Strong experience' },
      { name: 'Django REST / Node.js / .NET MAUI', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Databases & APIs',
    items: [
      { name: 'PostgreSQL', level: 'Strong experience' },
      { name: 'REST APIs', level: 'Strong experience' },
      { name: 'Firebase & Firestore', level: 'Strong experience' },
      { name: 'SQL Server', level: 'Hands-on experience' },
      { name: 'Redis & pgvector', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Cloud, DevOps & AI Tooling',
    items: [
      { name: 'Git & Version Control', level: 'Strong experience' },
      { name: 'Docker & Nginx', level: 'Hands-on experience' },
      { name: 'Linux & Oracle Cloud', level: 'Hands-on experience' },
      { name: 'CI/CD Pipelines', level: 'Hands-on experience' },
      { name: 'Local Ollama Tooling', level: 'Hands-on experience' },
    ],
  },
  {
    category: 'Analytics & Power Platform',
    items: [
      { name: 'Power BI', level: 'Hands-on experience' },
      { name: 'Power Automate', level: 'Hands-on experience' },
      { name: 'SharePoint Online & Teams', level: 'Hands-on experience' },
      { name: 'AI Builder', level: 'Familiarity' },
    ],
  },
  {
    category: 'Engineering Practices',
    items: [
      { name: 'Clean Architecture & SOLID', level: 'Strong experience' },
      { name: 'SDLC, QA & UAT', level: 'Strong experience' },
      { name: 'Testing, Debugging & Docs', level: 'Strong experience' },
      { name: 'Agile / Scrum & TDD', level: 'Hands-on experience' },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Mobile Developer & Technical Architect',
    company: 'MTAG Health Solutions — Healthcare Emergency Response App',
    period: '2025',
    bullets: [
      'Developed and deployed a Flutter/Dart healthcare mobile application integrated with backend REST API endpoints.',
      'Built the Apple Watch companion in Swift and supported secure authentication, offline data handling, testing, debugging, and documentation.',
    ],
  },
  {
    role: 'Full-Stack Developer & System Architect',
    company: 'La Marmites — Restaurant Booking & Table Management System',
    period: '2025',
    bullets: [
      'Designed and built a React/TypeScript + Firebase application supporting real-time booking, table management, staff coordination, and POS integration.',
      'Handled testing, troubleshooting, API/data integration, and deployment-ready updates.',
    ],
  },
  {
    role: 'IT Intern — IT GRC & Business Intelligence',
    company: 'Sanlam Allianz — IT Department',
    period: '2025',
    bullets: [
      'Developed Power BI reports backed by SQL Server data, supporting data modelling, analysis, documentation, and stakeholder review.',
      'Built an automated document-management workflow using Microsoft Power Automate, SharePoint, Outlook, and Teams.',
    ],
  },
];
