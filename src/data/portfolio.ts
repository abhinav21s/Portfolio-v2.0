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
  title: "Full Stack Developer",
  tagline: "Building reliable, scalable systems from backend to blockchain.",
  location: "Bengaluru, India",
  photo: "/profile.webp",
  bio: [
    "I am a Full Stack Developer with a strong focus on backend systems and modern web technologies. I design and develop secure, scalable, and high-performance applications from end to end.",
    "My journey into engineering was shaped by my background as a state-level athlete and former school house captain. The discipline, consistency, and attention to detail I learned on the track continue to influence how I approach system design and problem-solving.",
    "Currently, I build production-grade full stack applications while actively learning and working on Web3 projects, including smart contracts and decentralized applications. I strive to create systems that are not only functional but also clean, verifiable, and resilient.",
    "When I’m not coding, you’ll find me cooking, swimming, or experimenting with fashion and design — activities that help me stay balanced and maintain sharp focus.",
  ],
  education: [],
  interests: ["Backend engineering", "Full stack development", "Web3"],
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
        name: "Solidity",
        description: "Contract development for EVM networks.",
      },
      {
        name: "Smart Contracts",
        description: "On-chain application logic and token creation.",
      },
      {
        name: "Solana Concepts",
        description: "Solana accounts, programs and transactions.",
      },
      {
        name: "Web3.js",
        description: "JavaScript interfaces for blockchain applications.",
      },
      {
        name: "Merkle Trees",
        description: "Hash-based verification of structured data.",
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
    id: "exp-001",
    title: "Full Stack Developer",
    company: "Leela Hospitals",
    period: "March 2026 – April 2026",
    type: "Freelance / Contract",
    location: "Remote",
    description:
      "Developed and optimized the official website for Leela Hospitals using the MERN stack.",
    achievements: [
      "Built a Reviews & Testimonials section by integrating curated Google Reviews data",
      "Implemented a privacy policy consent flow with checkbox validation and dynamic policy display",
      "Improved API performance by implementing pagination, caching, and database indexing",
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
