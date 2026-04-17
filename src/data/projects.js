export const projects = [
  {
    slug: "jobmatch-ai",
    category: "AI RECRUITMENT PLATFORM",
    title: "JobMatch AI",
    subtitle: "AI-Powered Recruitment Platform",
    description:
      "Built a full-stack, microservices-integrated ATS platform for Admin, Recruiter, and Candidate workflows with secure role-based access control (RBAC). Developed AI-driven candidate matching and skill-gap detection; integrated Jitsi for real-time interview scheduling using React.js and TanStack Query.",
    tags: ["Next.js", "Node.js", "MongoDB", "Firebase", "Jitsi", "RBAC"],
    image: "/jobmatch-ai.png",
    liveDemo: "https://job-match-lkqwmdmak-diptesemons-projects.vercel.app",
    githubRepo: "https://github.com/Dipteskundu/JobMatch-AI",
    projectColor: "#22c55e",
    caseStudy: {
      overview:
        "An ATS-style recruitment platform with role-based dashboards for Admin, Recruiter, and Candidate, featuring AI-powered matching and real-time interview scheduling.",
      responsibilities: [
        "Designed and developed the full-stack architecture for a multi-role recruitment platform using Next.js, Node.js, Express.js, MongoDB, and Firebase.",
        "Built Admin, Recruiter, and Candidate workflows including job posting, application handling, profile management, and hiring pipeline stages.",
        "Implemented REST APIs, authentication, role-based access control, realtime updates, and interview scheduling.",
      ],
      highlights: [
        "Role-based access control (RBAC) across multi-role workflows.",
        "AI-driven candidate matching and skill-gap detection UX.",
        "Interview scheduling + real-time meeting experience (Jitsi).",
      ],
      challenges: [
        "Managing a complex multi-stage hiring workflow across Admin, Recruiter, and Candidate roles while keeping data consistent.",
        "Solving stale UI and asynchronous state synchronization issues in realtime dashboards and pipeline updates.",
        "Ensuring secure role-based access control, workflow validation, and smooth integration of interview scheduling with shared Jitsi links.",
      ],
      moreDetails: [
        "Built as a production - ready scalable system with modular APIs, reusable frontend components, and realtime workflow tracking.",
        "Focused on automation, usability, and system reliability for modern hiring and recruitment management.",
      ],
    },
  },
  {
    slug: "etuitionbd",
    category: "EDTECH PLATFORM",
    title: "eTuitionBd",
    subtitle: "Tuition Management Platform",
    description:
      "Architected multi-role dashboards (Student, Tutor, Admin) with protected role-based routing and clean separation of UI concerns. Integrated Stripe API for secure payment processing and built real-time notification + tracking with TanStack Query to reduce redundant fetching.",
    tags: ["React.js 19", "Firebase", "TanStack Query", "Stripe", "RBAC"],
    image: "/etuitionbd.png",
    liveDemo: "https://etutionbd-best-tution-media.netlify.app",
    githubRepo: "https://github.com/Dipteskundu/eTuitionBd",
    projectColor: "#f59e0b",
    caseStudy: {
      overview:
        "A tuition management platform with Student, Tutor, and Admin dashboards, Stripe payment flows, and real-time notification + tracking.",
      responsibilities: [
        "Built role-based dashboards and protected routing across user roles.",
        "Integrated Stripe payment flows end-to-end (client-side experience).",
        "Optimized server-state fetching with TanStack Query to reduce redundant calls.",
        "Implemented real-time notifications and tracking UX patterns.",
      ],
      highlights: [
        "Multi-role dashboard architecture (Student/Tutor/Admin).",
        "Stripe payment integration with transaction flow UX.",
        "TanStack Query caching and invalidation strategy.",
      ],
      challenges: [
        "Implementing protected routes and role-based UI rendering across 3 user roles.",
        "Ensuring safe, predictable payment UX around Stripe redirects and status handling.",
        "Avoiding duplicated API calls by setting clear query keys and invalidation rules.",
      ],
      moreDetails: [
        "Student: browse tutors, book sessions, and manage payments.",
        "Tutor: manage availability, respond to requests, and track earnings.",
        "Admin: approve users, manage disputes, and monitor platform activity.",
      ],
    },
  },
  {
    slug: "ecofine",
    category: "ENVIRONMENTAL IMPACT",
    title: "EcoFine",
    subtitle: "Environmental Action Platform",
    description:
      "Built a citizen reporting system with real-time image uploads and location tracking via Firebase. Designed an interactive analytics dashboard using Recharts and crafted a reusable green-themed UI system with smooth Framer Motion animations for consistent UX.",
    tags: ["React.js 19", "Vite", "Firebase", "Recharts", "Framer Motion"],
    image: "/ecofine.png",
    liveDemo: "https://ecofine.netlify.app/",
    githubRepo: "https://github.com/Dipteskundu/Ecofine",
    projectColor: "#16a34a",
    caseStudy: {
      overview:
        "An environmental action platform that enables citizens to submit reports with images and location data, plus analytics dashboards for impact tracking.",
      responsibilities: [
        "Built reporting flows with image uploads and location capture using Firebase services.",
        "Created an analytics dashboard using Recharts to visualize impact metrics.",
        "Designed a reusable green-themed design system and smooth UI animations.",
      ],
      highlights: [
        "Real-time image upload and location capture workflow.",
        "Data visualization dashboard with Recharts.",
        "Reusable UI system + Framer Motion micro-interactions.",
      ],
      challenges: [
        "Handling image upload reliability and user feedback during slow networks.",
        "Designing charts that stay readable across devices and dark/light themes.",
        "Keeping forms accessible while adding motion and interactive UI elements.",
      ],
      moreDetails: [
        "Reporting: upload images, add notes, and capture location context.",
        "Dashboard: visualize trends and impact metrics with Recharts.",
        "UX: consistent design system + motion for clear feedback.",
      ],
    },
  },
];

export const getProjectBySlug = (slug) =>
  projects.find(
    (p) => p.slug.toLowerCase() === String(slug || "").toLowerCase()
  );
