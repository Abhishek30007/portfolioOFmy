export type RoleKey = "fullstack" | "ai";

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  badge: string;
  summary: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  roleType: "Full Stack Developer" | "AI Engineer" | "Full Stack & AI";
  roleKeys: RoleKey[];
  tools: string;
  highlights: string[];
  image: string;
  link?: string;
}

export interface RoleProfile {
  key: RoleKey;
  label: string;
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  atsSummary: string;
  skillGroups: SkillGroup[];
  coreKeywords: string[];
}

export const personalInfo = {
  firstName: "ABHISHEK",
  lastName: "KUMAR",
  fullName: "Abhishek Kumar",
  initials: "AK",
  email: "abhishekkumarsaw414@gmail.com",
  phone: "+91 8252369636",
  phoneHref: "tel:+918252369636",
  location: "BIT Mesra, Ranchi, Jharkhand, India",
  education: {
    institution: "Birla Institute of Technology, Mesra, Ranchi",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    duration: "Aug 2023 – May 2027",
    cgpa: "8.0/10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Natural Language Processing (NLP)",
    ],
  },
  social: {
    github: "https://github.com/Abhishek30007",
    linkedin: "https://www.linkedin.com/in/abhishek-kumar-7b02aa283/",
    leetcode: "https://leetcode.com",
    codeforces: "https://codeforces.com",
  },
  achievements: [
    {
      title: "Competitive Programming",
      detail:
        "Solved 1,000+ DSA problems across LeetCode, GeeksforGeeks, and Codolio. Achieved Knight Badge (Peak Rating: 1967) on LeetCode (Top 5% globally) and Specialist (Max Rating: 1455) on Codeforces.",
    },
    {
      title: "Technical Leadership",
      detail:
        "Led a 30+ member engineering team as Tech Lead for the EDC Club (15+ technical initiatives) and served as Tech Lead for BITOTSAV, architecting web and server infrastructure for 5,000+ attendees.",
    },
  ],
};

export const roleProfiles: Record<RoleKey, RoleProfile> = {
  fullstack: {
    key: "fullstack",
    label: "Full Stack Developer",
    headlineTop: "Full Stack",
    headlineBottom: "Developer",
    tagline:
      "React.js · Next.js · TypeScript · Node.js · Express · FastAPI · WebSockets · WebRTC · PostgreSQL · MongoDB · Redis · BullMQ · Playwright",
    atsSummary:
      "Full Stack Software Engineer (B.Tech CSE, BIT Mesra '27) experienced in building production-grade React.js, Next.js, and TypeScript applications backed by Node.js, Express.js, FastAPI, MongoDB, PostgreSQL, and Redis. Proven track record shipping RBAC/JWT authentication for 1,000+ users, Playwright E2E test suites (85%+ coverage), real-time WebSocket/WebRTC collaboration, and BullMQ async pipelines (99.9% reliability, 25% latency reduction).",
    skillGroups: [
      {
        category: "Frontend & UI Engineering",
        items: [
          "TypeScript",
          "JavaScript (ES6+)",
          "React.js",
          "Next.js",
          "Redux Toolkit",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Material UI",
          "Chakra UI",
          "HTML5 Canvas",
          "Responsive Design",
          "Reusable Component Libraries",
        ],
      },
      {
        category: "Backend, APIs & Real-Time",
        items: [
          "Node.js",
          "Express.js",
          "FastAPI",
          "RESTful APIs",
          "WebSockets",
          "Socket.IO",
          "WebRTC",
          "MongoDB",
          "PostgreSQL",
          "MySQL",
          "Redis",
          "BullMQ",
          "JWT",
          "RBAC",
          "OAuth 2.0",
        ],
      },
      {
        category: "Testing, AI Workflows & DevOps",
        items: [
          "Playwright (E2E Testing)",
          "Unit Testing",
          "Google Gemini API",
          "LangChain",
          "Prompt Engineering",
          "Docker",
          "AWS",
          "GCP",
          "CI/CD",
          "Git & GitHub",
          "Linux",
          "Postman",
        ],
      },
      {
        category: "Languages & Core CS",
        items: [
          "C++",
          "Python",
          "SQL",
          "Data Structures & Algorithms",
          "OOP",
          "System Design",
          "Operating Systems",
          "DBMS",
        ],
      },
    ],
    coreKeywords: [
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "RESTful APIs",
      "WebSockets",
      "WebRTC",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "JWT / RBAC",
      "Playwright E2E",
      "Docker & CI/CD",
    ],
  },
  ai: {
    key: "ai",
    label: "AI Engineer",
    headlineTop: "AI",
    headlineBottom: "Engineer",
    tagline:
      "Generative AI · LLMs (Gemini, Groq) · LangGraph · LangChain · Multi-Agent Systems · Hybrid RAG · Qdrant · pgvector · RAGAS · LiveKit WebRTC",
    atsSummary:
      "AI & LLM Engineer (B.Tech CSE, BIT Mesra '27) specializing in production Multi-Agent Voice/Text Systems, Hybrid Dense+BM25 RAG pipelines, and LLM evaluation. Built sub-600ms LiveKit WebRTC + LangGraph voice agents with OAuth 2.0 tool calling (95% accuracy, 99.9% GCP uptime) and Qdrant/FastAPI hybrid search over 100,000+ documents (0.885 RAGAS context precision, 0.845 recall).",
    skillGroups: [
      {
        category: "AI & LLM Engineering",
        items: [
          "Generative AI",
          "LLMs (Gemini, Groq, Bedrock)",
          "AWS Strands Agents",
          "LangGraph",
          "LangChain",
          "Multi-Agent Systems",
          "AI Agent Safety & Guardrails",
          "Model Context Protocol (MCP)",
          "RAG (Dense/BM25 Hybrid, RRF)",
          "Vector DBs (Qdrant, pgvector)",
          "RAGAS Evaluation",
          "LiveKit (WebRTC)",
          "Hugging Face (BGE Embeddings)",
          "Prompt Engineering",
          "Natural Language Processing (NLP)",
        ],
      },
      {
        category: "Backend, APIs & Data Infrastructure",
        items: [
          "Python",
          "FastAPI",
          "Node.js",
          "Express.js",
          "React.js",
          "RESTful APIs",
          "WebSockets",
          "PostgreSQL (pgvector)",
          "Qdrant",
          "Redis",
          "MongoDB",
          "BullMQ (Task Queue)",
          "JWT & RBAC",
          "OAuth 2.0",
        ],
      },
      {
        category: "Cloud, DevOps & Testing",
        items: [
          "Google Cloud Platform (GCP)",
          "Docker",
          "AWS",
          "CI/CD",
          "Playwright",
          "Git & GitHub",
          "Linux",
          "Streamlit",
        ],
      },
      {
        category: "Languages & Core CS",
        items: [
          "Python",
          "C++",
          "JavaScript / TypeScript",
          "SQL",
          "Data Structures & Algorithms",
          "OOP",
          "System Design",
          "Operating Systems",
          "DBMS",
          "Computer Networks",
        ],
      },
    ],
    coreKeywords: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Multi-Agent Systems",
      "AWS Strands & Bedrock",
      "AI Agent Guardrails",
      "Hybrid RAG (RRF)",
      "Qdrant & pgvector",
      "RAGAS",
      "Google Gemini API",
      "Groq LLMs",
      "LiveKit WebRTC",
      "AWS Strands",
      "Bedrock",
      "Hugging Face",
      "MCP",
      "OAuth 2.0",
      "GCP & Docker",
      "Redis & PostgreSQL",
    ],
  },
};

export const whatIDoCards = [
  {
    title: "FULL STACK",
    subtitle: "Full Stack Developer · Web, APIs & Real-Time",
    description:
      "Building scalable React, Next.js, TypeScript & Node.js/FastAPI apps with RBAC/JWT auth (1,000+ users), Playwright E2E suites (85%+ coverage), WebSockets/WebRTC & BullMQ (99.9% reliability).",
    tags: [
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Tailwind CSS",
      "WebSockets",
      "WebRTC",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Playwright E2E",
      "JWT / RBAC",
      "Docker",
    ],
  },
  {
    title: "AI ENGINEER",
    subtitle: "AI Engineer · Multi-Agent, Hybrid RAG & LLMs",
    description:
      "Engineering sub-600ms LiveKit WebRTC + LangGraph voice agents (95% tool accuracy) and Hybrid Dense/BM25 RAG over 100K+ passages with Qdrant, Gemini, Groq & RAGAS (0.885 precision).",
    tags: [
      "Python",
      "LangGraph",
      "LangChain",
      "Gemini API",
      "Groq LLMs",
      "Multi-Agent AI",
      "Hybrid RAG (RRF)",
      "Qdrant",
      "pgvector",
      "RAGAS",
      "LiveKit WebRTC",
      "AWS Strands",
      "Bedrock",
      "Hugging Face",
      "MCP",
      "OAuth 2.0",
      "GCP",
      "NLP",
    ],
  },
];

export const careerEntries: ExperienceItem[] = [
  {
    role: "Software Engineer Intern (Full Stack & UI)",
    company: "FocusFlow · Remote (May – Jul 2026)",
    period: "May 2026 – July 2026",
    badge: "2026",
    summary:
      "Built modular React.js & TypeScript web/mobile UIs with Node.js RESTful APIs (SOLID/DRY), reducing end-to-end latency by 25% across 10+ endpoints. Engineered JWT + HTTP-only cookie + bcrypt auth safeguarding 1,000+ active users and authored 25+ Playwright E2E suites for 85%+ component coverage.",
    bullets: [
      "Built and integrated modular, responsive web and mobile UI components in React.js and TypeScript with Node.js services, establishing reusable design patterns across multiple user flows.",
      "Authored 25+ automated Playwright end-to-end (E2E) test suites and leveraged AI-assisted development workflows (Cursor AI, Claude Code) to achieve 85%+ component coverage.",
      "Engineered secure JWT and session-based authentication using HTTP-only cookies and bcrypt hashing to manage concurrent device sessions and safeguard 1,000+ active user accounts.",
      "Optimized frontend API payload handling, state updates, and 10+ RESTful endpoints adhering to SOLID and DRY principles, reducing end-to-end response latency by 25%.",
    ],
  },
  {
    role: "Technical Lead (30+ Engineers)",
    company: "EDC Club & BITOTSAV · BIT Mesra",
    period: "2024 – 2026",
    badge: "2025",
    summary:
      "Led a 30+ member engineering team as Tech Lead for the EDC Club, shipping 15+ technical initiatives. Served as Tech Lead for BITOTSAV, architecting scalable web and server infrastructure supporting 5,000+ live attendees.",
    bullets: [
      "Directed a 30+ member engineering team across 15+ full-stack and technical initiatives at BIT Mesra's EDC Club.",
      "Architected high-availability web and server infrastructure for BITOTSAV serving 5,000+ concurrent attendees.",
    ],
  },
  {
    role: "B.Tech CSE & Competitive Programmer",
    company: "BIT Mesra, Ranchi · CGPA: 8.0/10",
    period: "Aug 2023 – May 2027",
    badge: "23–27",
    summary:
      "Pursuing B.Tech in Computer Science & Engineering with coursework in DSA, System Design, OOP, OS, DBMS, Computer Networks & NLP. Solved 1,000+ DSA problems — LeetCode Knight (Peak Rating: 1967, Top 5% globally) and Codeforces Specialist (Max Rating: 1455).",
    bullets: [
      "Solved 1,000+ DSA problems across LeetCode, GeeksforGeeks, and Codolio.",
      "LeetCode Knight Badge (Peak Rating: 1967, Top 5% globally) & Codeforces Specialist (Max Rating: 1455).",
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "voice-assistant",
    number: "01",
    title: "Multi-Agent Voice Assistant",
    category: "AI Engineer · Voice AI & Agents",
    roleType: "AI Engineer",
    roleKeys: ["ai"],
    tools:
      "Python, FastAPI, LangGraph, Gemini API, LiveKit WebRTC, Qdrant, PostgreSQL, Redis, OAuth 2.0, GCP, Docker — Sub-600ms turn-around latency, barge-in handling, 95% tool accuracy, 99.9% uptime.",
    highlights: [
      "Developed an end-to-end voice assistant using LangGraph and LiveKit WebRTC, achieving sub-600ms turn-around latency across STT, LLM reasoning, and TTS pipelines.",
      "Implemented dynamic agent routing between specialized Calendar and Gmail sub-agents with real-time interruption (barge-in) handling.",
      "Enabled autonomous tool-calling across Google Calendar and Gmail APIs via OAuth 2.0, automating email summaries and event scheduling with 95% accuracy.",
      "Engineered a hybrid memory pipeline using PostgreSQL, Qdrant, and Redis for semantic retrieval across emails, calendar events, and dialogue context.",
      "Containerized and deployed backend services on GCP with automated health checks ensuring 99.9% system reliability.",
    ],
    image: "/images/projects/voice-assistant.svg",
  },
  {
    id: "hybrid-rag",
    number: "02",
    title: "Hybrid RAG Search",
    category: "AI Engineer · Retrieval & Evaluation",
    roleType: "AI Engineer",
    roleKeys: ["ai"],
    tools:
      "Python, FastAPI, Hugging Face (BGE), Qdrant, LangChain, Groq LLMs, BM25, RRF, RAGAS, Streamlit — 100,000+ MS MARCO passages, sub-second latency, 0.885 precision & 0.845 recall.",
    highlights: [
      "Developed a hybrid search pipeline using FastAPI and Qdrant to index and retrieve from 100,000+ MS MARCO passages with sub-second latency.",
      "Combined Dense semantic search (BGE embeddings) and Sparse keyword search (BM25) via Reciprocal Rank Fusion (RRF) using LangChain and Groq LLMs.",
      "Benchmarked retrieval pipelines using RAGAS, achieving 0.885 context precision and 0.845 recall, supported by an interactive Streamlit evaluation dashboard.",
    ],
    image: "/images/projects/hybrid-rag.svg",
  },
  {
    id: "tripwire",
    number: "03",
    title: "Tripwire — Agent Safety Layer",
    category: "AI Engineer · AWS Strands & Bedrock",
    roleType: "AI Engineer",
    roleKeys: ["ai"],
    tools:
      "Python, AWS Strands Agents, Strands Decider 2B, Amazon Bedrock, Prompt Injection Defense — Pre-execution guardrail routing Allow / Block / Escalate; 85% accuracy vs. 75% baseline & 0/45 unsafe actions leaked.",
    highlights: [
      "Built Tripwire for the Agent Experience Hackathon: Strands Decider (AWS), a drop-in pre-execution safety layer that validates every AI agent tool call before it runs.",
      "Used a local 2B-parameter Strands Decider model to verify user intent alignment and instruction provenance (user prompt vs. untrusted external/log text), routing by confidence to Allow, Block, or escalate to an Amazon Bedrock judge.",
      "Evaluated on 60 held-out cases, achieving 85% accuracy (vs. 75% baseline) and blocking 45/45 unsafe actions (0 unsafe actions leaked) as a strict pre-execution safety filter.",
    ],
    image: "/images/projects/tripwire.svg",
    link: "https://lnkd.in/gS9k9_MM",
  },
  {
    id: "medipal",
    number: "04",
    title: "MediPal",
    category: "Full Stack & AI · Healthcare Platform",
    roleType: "Full Stack & AI",
    roleKeys: ["fullstack", "ai"],
    tools:
      "Next.js, React.js, TypeScript, Node.js, Socket.IO, WebRTC, MongoDB, Google Gemini API, RBAC, JWT — Specialist filtering, live video/chat consultations & streaming AI symptom triage.",
    highlights: [
      "Developed an interactive healthcare UI in React.js, Next.js, and Tailwind CSS enabling patients to filter specialists by condition and rating, book time-slotted consultations, and engage in real-time video/chat sessions via WebRTC and Socket.IO.",
      "Integrated an embedded AI symptom-guidance chat interface powered by the Google Gemini API with streaming responses for instant pre-consultation triage.",
      "Architected role-based access control (RBAC), JWT authentication, and RESTful APIs backed by MongoDB to secure patient dashboards, medical records, and appointment workflows.",
    ],
    image: "/images/projects/medipal.svg",
  },
  {
    id: "whiteboard-studio",
    number: "05",
    title: "WhiteBoard Studio",
    category: "Full Stack Developer · Real-Time Canvas",
    roleType: "Full Stack Developer",
    roleKeys: ["fullstack"],
    tools:
      "React.js, TypeScript, HTML5 Canvas API, WebSockets, React Context API, Tailwind CSS — 60fps collaborative drawing, geometric shapes, undo/redo stacks & multi-user cursor sync.",
    highlights: [
      "Engineered a low-latency, multi-user collaborative visual canvas using React.js, TypeScript, and the HTML5 Canvas API, supporting freehand drawing, geometric shapes, text annotations, and undo/redo history stacks.",
      "Designed a modular UI toolbar and state management architecture using React Context API and Tailwind CSS, ensuring smooth 60fps rendering and responsive interactions across screen sizes.",
      "Implemented real-time bi-directional state synchronization over WebSockets to broadcast cursor positions and canvas mutations across concurrent users with minimal visual jitter.",
    ],
    image: "/images/projects/whiteboard-studio.svg",
  },
  {
    id: "celebratemate",
    number: "06",
    title: "CelebrateMate",
    category: "Full Stack & AI · Event Automation",
    roleType: "Full Stack & AI",
    roleKeys: ["fullstack", "ai"],
    tools:
      "React.js, Node.js, MongoDB, Google Gemini API, Redis, BullMQ, JWT — 500+ scheduled events, 5+ languages, 30% lower external API latency via Redis & 99.9% BullMQ delivery reliability.",
    highlights: [
      "Built a full-stack event scheduling web application using React.js, Node.js, and MongoDB, streamlining contact management and automated multi-channel workflows for 500+ scheduled events.",
      "Integrated Google Gemini API to generate personalized multilingual messages across 5+ languages and occasion-specific images, caching responses in Redis to cut external API latency by 30%.",
      "Designed an asynchronous producer-worker pipeline with BullMQ and exponential backoff retry logic, achieving 99.9% delivery reliability without blocking UI or main-thread responsiveness.",
    ],
    image: "/images/projects/celebratemate.svg",
  },
  {
    id: "focusflow",
    number: "07",
    title: "FocusFlow Platform & E2E",
    category: "Full Stack Developer · Production Internship",
    roleType: "Full Stack Developer",
    roleKeys: ["fullstack"],
    tools:
      "React.js, TypeScript, Node.js, Playwright E2E, JWT, HTTP-only Cookies, bcrypt, REST APIs — 25+ E2E test suites (85%+ coverage), 1,000+ active users secured & 25% latency reduction.",
    highlights: [
      "Built modular web and mobile UI components in React.js and TypeScript integrated with Node.js RESTful services.",
      "Authored 25+ automated Playwright E2E test suites achieving 85%+ component coverage across critical user flows.",
      "Engineered JWT + HTTP-only cookie + bcrypt session management safeguarding 1,000+ active users and reduced API latency by 25% across 10+ endpoints.",
    ],
    image: "/images/projects/focusflow.svg",
  },
];
