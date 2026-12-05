// ============================================================================
// PORTFOLIO DATA — Single source of truth (extracted strictly from resume PDF)
// Edit any field or fill in empty "" placeholders below to update the site.
// ============================================================================

export const profile = {
  name: "Heta Karani",
  initials: "HK",
  role: "App Developer",
  tagline: "I build cross-platform Flutter apps, resilient backends, and AI tools that actually ship.",
  location: "Mumbai, India",
  photoUrl: "/avatar.jpg", // Saved in public/avatar.jpg
  resumeUrl: "/resume.pdf", // Place your PDF at public/resume.pdf for the Download Resume button
  about:
    "CS (Data Science Honors) undergrad in Mumbai who loves turning messy real-world workflows into snappy mobile & web apps. From 15+ screen travel booking flows to LLM-powered finance tools and AR chemistry labs, I build end-to-end.",
  highlights: [
    { label: "1 Lakh+ Installs", sub: "Zymo production app", color: "mint", rotate: -3 },
    { label: "AIR 1 · World #15", sub: "Int'l CanSat Competition", color: "sun", rotate: 2 },
    { label: "Govt. Copyright", sub: "V.A.S.U AR Platform", color: "coral", rotate: -2 },
  ],
  contact: {
    email: "karhet10@gmail.com",
    phone: "+91-9136263059",
    linkedin: "https://linkedin.com/in/heta-dilip-karani",
    github: "https://github.com/karaniheta",
    leetcode: "https://leetcode.com/u/UM0TnbzET9/",
  },
};

export const devHumorStickers = [
  { text: "Build: passing", variant: "status", color: "mint", rotate: -4 },
  { text: "git commit -m 'it works'", variant: "mono", color: "sun", rotate: 3 },
  { text: "0 bugs (trust me)", variant: "pill", color: "pink", rotate: -5 },
  { text: "flutter pub get", variant: "mono", color: "sky", rotate: 4 },
];

export const experience = [
  {
    id: "triponovaa",
    company: "Triponovaa",
    role: "App Developer",
    type: "Remote",
    duration: "Mar 2026 – Present",
    color: "coral",
    rotate: -1.5,
    impacts: [
      "Built a 15+ screen cross-platform Flutter travel app (Flights, Hotels, Insurance) from scratch using BLoC.",
      "Wired Travelport, TBO, and ZakPay APIs (SOAP/XML & JSON) and automated Play Store & App Store releases via GitHub CI/CD.",
    ],
    tags: ["Flutter", "BLoC", "Travelport", "TBO", "ZakPay", "Python", "CI/CD"],
  },
  {
    id: "zymo",
    company: "Zymo",
    role: "Mobile App Development Intern",
    type: "Remote",
    duration: "Sep 2025 – Nov 2025",
    color: "sky",
    rotate: 1.5,
    impacts: [
      "Upgraded UI/UX and reusable component workflows for a production Flutter car rental app with 1 Lakh+ installs.",
      "Implemented responsive layouts and ran functional & regression testing across devices.",
    ],
    tags: ["Flutter", "Responsive UI", "UI/UX", "Regression Testing"],
  },
];

export const projects = [
  {
    id: "balanceflow",
    name: "BalanceFlow",
    subtitle: "Collaborative Finance Platform",
    iconLabel: "₹",
    color: "mint",
    rotate: -2,
    highlights: [
      "Built a full-stack collaborative finance platform with a responsive Flutter Web frontend for group expense tracking, automated bill splitting, and settlement workflows.",
      "Automated bill-to-expense processing using LLM-powered structured data extraction to interpret itemized costs, taxes, discounts, and totals from uploaded bills.",
      "Implemented expense-splitting and debt-settlement workflows supporting equal, item-wise, percentage-based, and custom allocations across group members.",
      "Integrated modular Spring Boot REST APIs with PostgreSQL and Redis, using schema design, JWT authentication, RBAC, request validation, and caching.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Flutter", "LLMs", "Docker"],
    liveUrl: null,
    repoUrl: "https://github.com/karaniheta/BalanceFlow",
  },
  {
    id: "applyiq",
    name: "ApplyIQ",
    subtitle: "AI-Powered Job Application Intelligence Platform",
    iconLabel: "IQ",
    color: "sun",
    rotate: 1.5,
    highlights: [
      "Built a job application tracker that extracts company, role, recruiter, interview, and deadline details from user-uploaded chat exports using LLMs.",
      "Developed the application interface for tracking applications, managing resume versions, viewing interview timelines, and scheduling follow-ups.",
      "Implemented Spring Boot REST APIs with PostgreSQL for application management, status tracking, and structured data storage.",
      "Integrated LLM-based rejection analysis to identify recurring skill gaps and improvement areas, with JSON validation and retry handling.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Flutter", "LLMs", "Docker"],
    liveUrl: null,
    repoUrl: "https://github.com/karaniheta/ApplyIQ",
  },
  {
    id: "vasu",
    name: "V.A.S.U",
    subtitle: "Visual Augmentation in Scholastic Use",
    iconLabel: "AR",
    color: "coral",
    rotate: -1.5,
    badge: "Copyright Registered (India)",
    highlights: [
      "Copyright Registered by the Government of India.",
      "Built an AR-based chemistry learning platform with interactive molecular visualizations and virtual chemical reaction simulations using Unity and Flutter.",
      "Integrated Flutter, Unity, and FastAPI with an LLM-powered chatbot for context-aware learning assistance using prompt engineering.",
    ],
    tech: ["Unity", "Flutter", "FastAPI", "LLMs"],
    liveUrl: "https://vasu-5d63e.web.app/",
    repoUrl: "https://github.com/karaniheta/VASU",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    color: "coral",
    items: ["Java", "Python", "SQL", "Dart"],
  },
  {
    category: "Frontend",
    color: "sky",
    items: ["Flutter", "BLoC", "Responsive UI", "Reusable Components"],
  },
  {
    category: "Backend",
    color: "mint",
    items: ["Spring Boot", "Spring Security", "REST APIs", "JWT", "RBAC"],
  },
  {
    category: "Databases",
    color: "sun",
    items: ["PostgreSQL", "Redis", "Schema Design", "CRUD"],
  },
  {
    category: "AI & LLMs",
    color: "pink",
    items: ["LLM Integration", "Generative AI", "Prompt Engineering", "Structured Extraction"],
  },
  {
    category: "Tools & Ops",
    color: "cream",
    items: ["Docker", "Git", "GitHub", "Postman", "Firebase", "CI/CD"],
  },
];

export const educationAndBadges = [
  {
    kind: "Education",
    title: "Dwarkadas J. Sanghvi College of Engineering",
    detail: "B.Tech CS (Honors: Data Science) · GPA 8.563 · Class of 2027",
    meta: "Mumbai, India",
    color: "sky",
    rotate: -1.5,
  },
  {
    kind: "Achievement",
    title: "AIR 1 & World Rank 15",
    detail: "International CanSat Competition",
    meta: "Global",
    color: "sun",
    rotate: 2,
  },
  {
    kind: "Achievement",
    title: "Avishkar Zonal Finalist",
    detail: "State-recognized research & innovation competition",
    meta: "College Rep",
    color: "mint",
    rotate: -2,
  },
  {
    kind: "Copyright",
    title: "Registered Copyright",
    detail: "V.A.S.U — Government of India",
    meta: "IP",
    color: "pink",
    rotate: 1.5,
  },
];
