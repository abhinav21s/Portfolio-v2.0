import type {
  Profile,
  Contact,
  Project,
  SkillGroup,
  Role,
  Milestone,
  Interest,
} from "./types";

export const profile: Profile = {
  name: "Abhinav Sharma",
  title: "Software Developer & Engineer",
  tagline: "Building reliable software through thoughtful engineering and continuous exploration.",
  location: "Bengaluru, India",
  photo: "/profile.webp",
  bio: [
    "I am a Software Developer passionate about building reliable, scalable, and well-engineered applications. My interests span full stack development, backend engineering, and Web3, with a focus on clean code and meaningful problem-solving.",

    "I enjoy exploring how software works beyond the application layer. Currently, I am learning systems programming with Rust, exploring memory management, concurrency, asynchronous programming, and high-performance software.",

    "As a former state-level athlete and school house captain, I bring discipline, consistency, leadership, and attention to detail to my approach to engineering. I believe in continuous learning and making thoughtful engineering decisions.",

    "Beyond coding, I enjoy cooking, swimming, and exploring fashion and design — interests that fuel my creativity and bring fresh perspectives to my work.",
  ],
  education: [],
  interests: [
    "Full Stack Development",
    "Systems Programming",
    "Blockchain & Web3",
  ],
};

export const contacts: Contact[] = [
  {
    id: "github",
    label: "GitHub",
    kind: "link",
    description: "Source code and projects",
    url: "https://github.com/abhinav21s",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    kind: "link",
    description: "Professional network",
    url: "https://www.linkedin.com/in/abhinav-sharma-197a213b9",
  },
  {
    id: "twitter",
    label: "X",
    kind: "link",
    description: "Social profile",
    url: "https://x.com/abhinav_21s",
  },
  {
    id: "email",
    label: "Email",
    kind: "email",
    description: "Direct correspondence",
    url: "abhinavsharma.work21@gmail.com",
  },
];

export const projects: Project[] = [
  {
    id: "proj-001",
    title: "Voyage Valt",
    tagline: "AI-Powered Travel Planner",
    description:
      "Developed an AI-powered travel planning application that generates personalized itineraries, calculates multi-modal transit routes (driving, walking,cycling) with real-time distance and cost estimation, and provides interactive map visualizations for trip management.",
    features: [
      "AI-generated personalized itineraries",
      "Multi-modal route planning with ETAs",
      "Weather integration",
      "Nearby attractions",
      "Trip saving with Firebase",
    ],
    techStack: [
      "React",
      "Express.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "Firebase",
      "Groq SDK",
      "Leaflet Maps",
      "OpenStreetMap API",
    ],
    challenges:
      "Replacing Google services with open-source alternatives (Leaflet + OpenStreetMap) while achieving comparable performance and accuracy, designing effective prompts for realistic AI itinerary generation, integrating multiple APIs seamlessly, and implementing complex multi-modal route calculations with estimated time and cost.",
    results:
      "Successfully transformed a basic travel planner into a feature-rich application by adding dynamic multi-modal routing, weather integration, nearby places, and Firebase persistence for saving trips.",
    links: {
      github: "https://github.com/abhinav21s/Voyage-valt",
      demo: "https://voyage-valt.vercel.app",
    },
    category: "Full stack",
  },
  {
    id: "proj-002",
    title: "VaultX",
    tagline: "Web3 Wallet Dashboard",
    description:
      "A modern Web3 wallet dashboard for Ethereum and EVM-compatible chains. Supports multiple wallet connections, real-time balance tracking, transaction history, and secure token transfers.",
    features: [
      "Multi-wallet connection support",
      "Real-time balance tracking",
      "Transaction history",
      "Secure token transfers",
      "EVM chain support",
    ],
    techStack: [
      "React",
      "Wagmi",
      "Viem",
      "Reown AppKit",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    challenges:
      "Implementing secure multi-wallet integration across multiple EVM chains, managing wallet state persistence, and ensuring smooth real-time updates on network/account changes.",
    results:
      "Built a clean and functional Web3 wallet dashboard with multi-wallet support and seamless interaction with Ethereum and Layer 2 networks.",
    links: {
      github: "https://github.com/abhinav21s/VaultX",
      demo: "https://vault-x-nine-eta.vercel.app/",
    },
    category: "Blockchain & Web3",
    status: "Fully Functional",
  },
  {
    id: "proj-003",
    title: "Decentralized Voting System",
    tagline: "Hybrid Blockchain Voting Platform",
    description:
      "A hybrid decentralized voting platform combining traditional authentication with blockchain immutability. Features MFA login (Aadhar + OTP + optional face verification) and on-chain vote recording.",
    features: [
      "Multi-factor voter authentication",
      "On-chain vote recording",
      "Smart contract powered election flow",
      "Hybrid off-chain and blockchain architecture",
      "Secure frontend and backend integration",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "Solidity",
      "Hardhat",
      "Ethers.js",
    ],
    challenges:
      "Integrating multi-factor authentication with blockchain voting while maintaining security, privacy, and a smooth user experience across frontend, backend, and smart contract layers.",
    results:
      "Developed a complete end-to-end decentralized voting application with secure hybrid architecture (off-chain auth + on-chain voting).",
    links: {
      github: "https://github.com/abhinav21s/Decentralized_Voting",
    },
    category: "Blockchain & Web3",
    status: "Fully Functional",
  },
  {
    id: "proj-004",
    title: "Golf Charity Platform",
    tagline: "Subscription-Based Golf Charity App",
    description:
      "A subscription-based platform for golfers to track Stableford scores, participate in monthly prize draws, and automatically contribute to chosen charities with every payment.",
    features: [
      "Stableford score tracking",
      "Stripe subscription payments",
      "Monthly prize draws",
      "Charity contribution flow",
      "Responsive golfer dashboard",
    ],
    techStack: [
      "React",
      "Tailwind CSS",
      "Shadcn/UI",
      "Node.js",
      "Express",
      "Supabase",
      "Stripe",
    ],
    challenges:
      "Building a complete subscription system with Stripe integration, implementing a fair monthly draw mechanism, and creating an engaging UI/UX for golf score tracking and charity contributions.",
    results:
      "Developed a full-stack subscription platform that combines sports tracking, gamification, and charitable giving.",
    links: {
      github: "https://github.com/abhinav21s/golf-charity",
    },
    category: "Full stack",
    status: "Fully Functional",
  },
  {
    id: "proj-005",
    title: "Rev",
    tagline: "Git-Inspired Version Control System",
    description:
      "A lightweight version control system written in Rust, inspired by Git. Designed to implement core version control functionality from scratch, including content-addressable storage, file tracking, staging, commits, branching, and repository history management.",
    features: [
      "Content-addressable object storage",
      "File tracking and staging area management",
      "Blob, tree, and commit object architecture",
      "SHA-1 hashing and Zlib compression",
      "Branch creation and switching",
      "Commit history and file difference tracking",
      "Object deduplication for efficient storage",
      "Command-line interface for repository management",
    ],
    techStack: [
      "Rust",
      "Clap",
      "Serde",
      "SHA-1",
      "Flate2",
      "Rayon",
      "Criterion",
    ],
    challenges:
      "Designing a reliable object storage architecture, implementing efficient file hashing and compression, maintaining repository consistency, and handling branch switching without relying on existing Git implementations.",
    results:
      "Designed a Git-inspired version control system focused on efficient storage, filesystem operations, data integrity, and understanding the internal mechanisms of version control.",
    links: { github: "https://github.com/abhinav21s/rev", },
    category: "Systems Programming",
    status: "In Development",
  },
  {
    id: "proj-006",
    title: "NexusMQ",
    tagline: "High-Performance Asynchronous Message Broker",
    description:
      "A lightweight asynchronous message broker built in Rust, designed for efficient real-time communication between distributed applications. Implements topic-based publish-subscribe messaging over TCP, concurrent client handling, and bounded message queues to prevent uncontrolled memory growth.",
    features: [
      "Topic-based publish-subscribe messaging",
      "Asynchronous TCP client connections",
      "Concurrent message routing and delivery",
      "Bounded subscriber queues",
      "Slow subscriber and backpressure handling",
      "Memory-efficient message management",
      "Command-line interface for broker interaction",
      "Throughput and latency benchmarking",
      "Automated testing for broker functionality",
    ],
    techStack: [
      "Rust",
      "Tokio",
      "TCP/IP",
      "Bytes",
      "Clap",
      "Criterion",
      "Linux",
    ],
    challenges:
      "Designing an efficient concurrent message routing architecture, managing multiple asynchronous TCP connections, handling slow subscribers, preventing unbounded memory growth, and optimizing message throughput and latency.",
    results:
      "Developed a functional asynchronous message broker capable of handling concurrent publishers and subscribers, with bounded message queues, automated tests, and performance benchmarking.",
    links: { github: "https://github.com/abhinav21s/NexusMQ" },
    category: "Systems Programming",
    status: "In Development",
  },
  {
    id: "proj-007",
    title: "Revyn",
    tagline: "Bounded AI Payment Recovery Agent",
    description:
      "A full stack payment recovery agent built for the Razorpay AI Buildathon 2026 and tested in Razorpay Test Mode. Covers detection, diagnosis, policy decision, execution, and audit, with a deterministic policy engine that keeps the AI away from any authority over money actions.",
    features: [
      "Failed payment detection through Razorpay webhooks",
      "Schema-validated root-cause diagnosis using Groq (Llama 3.3 70B)",
      "Deterministic TypeScript policy engine for retries and customer messaging",
      "Immutable audit ledger for every decision and action",
      "Global kill switch to halt all automated actions",
      "Row level security on Supabase for data protection",
      "Simulation mode to compare recovery strategies against a baseline",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Razorpay SDK",
      "Groq",
    ],
    challenges:
      "Using an LLM for diagnosis without letting it control money, designing a policy engine that stays predictable and auditable, handling webhook events reliably, and proving the agent beats a simple retry strategy.",
    results:
      "In simulation, the agent recovered about 35% of failed revenue compared to about 22% for a retry-once baseline, with zero policy violations.",
    links: {
      github: "https://github.com/abhinav21s/Revyn",
      demo: "https://revyn-web.vercel.app/",
    },
    category: "AI & Fintech",
    status: "Completed",
  },
  {
    id: "proj-008",
    title: "WebhookRelay",
    tagline: "Reliable Webhook Delivery Service",
    description:
      "A webhook delivery service written in Go that accepts events without blocking and delivers them reliably to customer endpoints. Uses a worker pool, retries with exponential backoff, signed payloads, and a dead letter queue, with a React dashboard for monitoring deliveries.",
    features: [
      "10-worker goroutine pool with a 1000-slot buffered queue",
      "Non-blocking event ingestion with graceful shutdown",
      "Exponential backoff retries from 1s up to a 30s cap",
      "Retries for 5xx, 429 and timeouts, fail fast on 4xx",
      "HMAC-SHA256 signed payloads for verification",
      "Per-attempt delivery logs with latency",
      "Dead letter queue with one-click replay",
      "React monitoring dashboard",
    ],
    techStack: [
      "Go",
      "Chi",
      "PostgreSQL",
      "React",
      "TypeScript",
      "TanStack Query",
    ],
    challenges:
      "Accepting events without blocking the API, deciding which failures deserve a retry, shutting down workers without losing in-flight deliveries, and keeping every attempt visible for debugging.",
    results:
      "Delivered a working webhook pipeline with automatic retries, signed payloads, full delivery history, and a dashboard to inspect and replay failed events.",
    links: { github: "https://github.com/abhinav21s/WebhookRelay" },
    category: "Backend & Infrastructure",
    status: "Completed",
  },
  {
    id: "proj-009",
    title: "EventTrace",
    tagline: "Cross-Platform Interaction Logging Desktop App",
    description:
      "A desktop application built with Rust, Tauri and React that records global keyboard and mouse activity and stores it as timestamped CSV datasets. Useful for HCI research, behavioral analytics, and ML dataset preparation.",
    features: [
      "Global keyboard and mouse event capture",
      "Timestamped CSV dataset output",
      "Session start, stop and control",
      "Low-overhead system tray mode",
      "Concurrent Rust backend for event handling",
      "React and TypeScript interface built with Vite",
      "Cross-platform desktop support",
    ],
    techStack: [
      "Rust",
      "Tauri",
      "React",
      "TypeScript",
      "Vite",
      "rdev",
      "chrono",
      "serde",
    ],
    challenges:
      "Capturing global input events across platforms, keeping overhead low while running in the background, and writing clean timestamped data without blocking the interface.",
    results:
      "Built a working desktop logger that produces structured CSV datasets from real interaction sessions, with session control and a lightweight tray mode.",
    links: { github: "https://github.com/abhinav21s/EventTrace" },
    category: "Systems Programming",
    status: "Completed",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Rust & Systems",
    items: [
      {
        name: "Rust",
        description: "Systems programming with structs, enums, traits and generics.",
      },
      {
        name: "Ownership & Lifetimes",
        description: "Memory safety through borrowing, references and lifetimes.",
      },
      {
        name: "Error Handling & Serde",
        description: "Result and Option patterns with structured JSON serialization.",
      },
      {
        name: "TCP/IP Networking",
        description: "Socket communication between clients and servers.",
      },
      {
        name: "Filesystem Internals",
        description: "Content addressed storage, hashing and compression.",
      },
      {
        name: "Linux (WSL)",
        description: "Command line workflow and OS fundamentals for systems work.",
      },
      {
        name: "Tauri",
        description: "Cross platform desktop apps with a Rust backend.",
      },
    ],
    note: "Built NexusMQ, Rev and EventTrace in Rust",
  },
  {
    title: "Concurrency & Performance",
    items: [
      {
        name: "Tokio & Async/Await",
        description: "Async runtime for tasks, channels and network services.",
      },
      {
        name: "Multithreading",
        description: "Threads with Arc, Mutex, RwLock and channels.",
      },
      {
        name: "Rayon",
        description: "Data parallel processing across CPU cores.",
      },
      {
        name: "Message Brokers",
        description: "Publish subscribe routing with bounded queues and backpressure.",
      },
      {
        name: "Criterion Benchmarking",
        description: "Throughput and latency measurement for performance tuning.",
      },
    ],
  },
  {
    title: "Backend",
    items: [
      {
        name: "Node.js",
        description: "JavaScript runtime for backend services.",
      },
      {
        name: "Express.js",
        description: "Routing and middleware for HTTP APIs.",
      },
      {
        name: "REST APIs",
        description: "HTTP interfaces between clients and services.",
      },
      {
        name: "PostgreSQL & MySQL",
        description: "Relational data storage and SQL queries.",
      },
      {
        name: "MongoDB",
        description: "Document-oriented application storage.",
      },
      {
        name: "Supabase",
        description: "Hosted database and backend services.",
      },
      {
        name: "Caching & Indexing",
        description: "Redis caching and query optimization for faster responses.",
      },
      {
        name: "JWT Auth & RBAC",
        description: "Token based sessions with role based access control.",
      },
    ],
  },
  {
    title: "Frontend",
    items: [
      {
        name: "React",
        description: "Component-based application interfaces.",
      },
      {
        name: "TypeScript & JavaScript",
        description: "Typed and untyped application logic for client and server.",
      },
      {
        name: "Next.js",
        description: "Full stack React framework with server rendering and API routes.",
      },
      {
        name: "Tailwind CSS",
        description: "Utility classes for responsive interfaces.",
      },
      {
        name: "HTML5 & CSS3",
        description: "Semantic page structure and responsive stylesheet design.",
      },
    ],
  },
  {
    title: "Blockchain & Web3",
    items: [

      {
        name: "Solana Concepts",
        description: "Solana accounts, programs and transactions.",
      },
      {
        name: "Web3.js",
        description: "JavaScript interfaces for blockchain applications.",
      },
      {
        name: "Wagmi & Viem",
        description: "Type safe React hooks and clients for EVM chain interaction.",
      },
      {
        name: "Reown AppKit",
        description: "Wallet connection and sign in flows for dApps.",
      },

    ],
    note: "Actively learning and building projects",
  },
  {
    title: "Tools & Others",
    items: [
      {
        name: "Git & GitHub",
        description: "Version control and repository collaboration.",
      },
      {
        name: "Docker",
        description: "Containerized development and deployment.",
      },
      {
        name: "Postman",
        description: "API request development and testing.",
      },
      {
        name: "Jest",
        description: "Automated unit and integration testing.",
      },
      {
        name: "Vercel, Render, Hostinger",
        description: "Hosting and deployment for web applications.",
      },
    ],
  },
];

export const experience: Role[] = [
  {
    id: "exp-003",
    title: "Full Stack Developer",
    company: "Leela Hospitals",
    period: "July 2026 – Present",
    type: "Freelance / Contract",
    location: "Remote",
    description:
      "Building a multi-tenant hospital management platform end to end, working with a team through pull requests and code reviews.",
    achievements: [
      "Designed an isolated mega-admin app with TOTP 2FA that never touches clinical data directly",
      "Built six-role RBAC with tenant isolation, patient admission, OPD–IPD transfer and discharge, and soft delete with restore",
      "Implemented tamper-evident audit logging using SHA-256 hash chaining",
      "Added JWT authentication with revocation, rate limiting, and secure file uploads",
      "Used server-side pagination with Redis caching to keep large record lists fast",
    ],
  },
  {
    id: "exp-002",
    title: "Software Developer Apprentice",
    company: "Commonwealth Bank of Australia",
    period: "July 2026 – January 2027",
    type: "Apprenticeship",
    location: "Bengaluru",
    description:
      "Completing a structured apprenticeship covering React development, applied AI, cloud infrastructure, and server-side fundamentals.",
    achievements: [
      "Built a patient management mini project with website and staff booking, receptionist check in, and a live doctor queue",
      "Created an admin panel with role-based access where only admins can create users",
      "Strengthened core coding fundamentals alongside cloud, server, and AI training modules",
    ],
  },
  {
    id: "exp-001",
    title: "Full Stack Developer",
    company: "Leela Hospitals",
    period: "March 2026 – April 2026",
    type: "Freelance / Contract",
    location: "Remote",
    description:
      "Developed and optimized the official website for Leela Hospitals using the MERN stack.",
    achievements: [
      "Cut average API response time from 5.5s to 1.1s (nearly 5x) with pagination, server-side caching, and database indexing",
      "Built a Reviews & Testimonials section by integrating curated Google Reviews data",
      "Implemented a privacy policy consent flow with checkbox validation and dynamic policy display",
      "Successfully deployed the application on Vercel and Hostinger with custom domain integration",
    ],
  },
];

export const milestones: Milestone[] = [
  {
    id: "lead-001",
    title: "Leadership & Athletics",
    organization: "High School & State Level",
    period: "2017 - 2020",
    description:
      "Served as School House Captain while competing as a state-level athlete. Led 200+ students and developed discipline, consistency, and leadership skills that I now bring into software engineering.",
  },
];

export const interests: Interest[] = [
  {
    id: "hobby-001",
    title: "Culinary Experiments",
    icon: "🍳",
    description:
      "Exploring flavors and techniques in the kitchen. Cooking teaches patience and precision—skills that translate directly to debugging complex systems.",
  },
  {
    id: "hobby-002",
    title: "Swimming",
    icon: "🏊",
    description:
      "Regular swimming keeps me physically and mentally sharp. The discipline from athletics continues to shape my approach to engineering.",
  },
  {
    id: "hobby-003",
    title: "Fashion & Style",
    icon: "👔",
    description:
      "Experimenting with personal style and aesthetics. Good design—whether in clothing or code—is about intentional choices and attention to detail.",
  },
  {
    id: "hobby-004",
    title: "Music",
    icon: "🎧",
    description:
      "I enjoy listening to a wide variety of music — from rock and heavy metal to Punjabi pop, Indian indie, and instrumental solos. It helps me relax, recharge, and stay creative after long coding sessions.",
  },
];
