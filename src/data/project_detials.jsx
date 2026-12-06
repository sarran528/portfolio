// Same placeholder photo reused everywhere for now (duplicated on purpose).
const IMG =
  "https://images.unsplash.com/photo-1793651325466-f2d5d0c2f248?q=80&w=630&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

// Live links point to real docs pages so there is something to test.
const projectData = [
  {
    projectId: "project-001",
    projectName: "Study Group",
    description:
      "A collaborative learning platform developed during my Infosys internship, enabling users to join courses and study groups, share learning resources, schedule meetings and communicate through built-in chat and virtual classrooms.",
    techStack: ["Java", "Spring Boot", "Maven", "React", "JavaScript", "SQL"],
    isLive: true,
    githubLink: null,
    liveLink: "https://study-group-frontend-delta.vercel.app/",
    screenshots: [],
    screenRecording: null,
    dateStarted: "2025-08-01"
  },
  {
    projectId: "project-002",
    projectName: "Learn Mate",
    description:
      "A personalized learning resource and planning tool developed as part of an IBM Data Analysis project. Helps users discover learning resources, organize study materials and create structured plans for learning skills from online sources.",
    techStack: [
      "Python", "React", "TypeScript", "Vite", "Tailwind CSS",
      "Lucide React", "React Markdown", "remark-gfm", "ESLint",
      "PostCSS", "Autoprefixer"
    ],
    isLive: true,
    githubLink: null,
    liveLink: "https://learn-mate-five.vercel.app/",
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-01-01"
  },
  {
    projectId: "project-003",
    projectName: "Olai Suvadi",
    description:
      "A screen-friendly, card-based visual workspace designed for brainstorming, organizing ideas and writing scripts. Uses a visual card-based interface to structure thoughts and develop creative concepts.",
    techStack: [
      "React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui",
      "Radix UI", "React Router", "TanStack Query",
      "React Hook Form", "Zod", "Recharts"
    ],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-02-01"
  },
  {
    projectId: "project-004",
    projectName: "Wavly",
    description:
      "An AI-powered application development workspace designed to accelerate application scaffolding and prototyping. Combines AI-assisted workflows, code execution and a modern development interface to streamline the journey from idea to working prototype.",
    techStack: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui",
      "Radix UI", "Prisma", "tRPC", "TanStack Query", "Inngest",
      "E2B Code Interpreter", "React Hook Form", "Zod", "Recharts",
      "Lucide React", "SuperJSON", "Sonner", "Vaul", "cmdk",
      "date-fns", "Embla Carousel", "next-themes", "ESLint", "Turbopack"
    ],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-03-01"
  },
  {
    projectId: "project-005",
    projectName: "Low Vision",
    description:
      "An accessibility-focused mobile application for people with visual impairments. Uses OCR to extract text from images and documents, supports PDF reading and converts text into speech, with accessibility considered throughout the interaction design.",
    techStack: [
      "React Native", "Expo", "Expo Router", "TypeScript", "React",
      "React Navigation", "Tesseract.js", "Expo Speech",
      "Expo Image Manipulator", "Expo Haptics",
      "React Native Reanimated", "React Native Gesture Handler",
      "React Native PDF", "React Native WebView", "AsyncStorage",
      "React Native Web", "Jest", "Babel"
    ],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-04-01"
  },
  {
    projectId: "project-006",
    projectName: "Skill OS",
    description:
      "An adaptive skill-learning platform that evaluates learning capabilities through gamified assessments and generates personalized learning roadmaps and strategies. Combines assessment scores, skill profiling and structured learning plans to help users approach new skills more effectively.",
    techStack: [
      "Python", "FastAPI", "Uvicorn", "SQLAlchemy", "Alembic",
      "asyncpg", "PostgreSQL", "pgvector", "Celery", "Redis",
      "OpenAI SDK", "Anthropic SDK", "Pydantic", "python-jose",
      "Passlib", "bcrypt", "SlowAPI", "Prometheus Client", "NumPy",
      "BeautifulSoup4", "lxml", "python-docx", "HTTPX", "React",
      "TypeScript", "Vite", "Tailwind CSS", "Zustand",
      "TanStack Query", "React Router", "Prisma", "Supabase",
      "React Hook Form", "Zod", "Axios", "Lucide React", "Playwright"
    ],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-05-01"
  },
  {
    projectId: "project-007",
    projectName: "3D Portfolio",
    description:
      "An evolving creative portfolio built to explore interactive 3D experiences on the web. Experiments with Three.js, physics, 3D scenes and real-time interactions as an ongoing showcase of creative development and 3D web capabilities.",
    techStack: [
      "React", "TypeScript", "Vite", "Three.js",
      "React Three Fiber", "React Three Drei", "React Three Cannon",
      "React Three Rapier", "Tailwind CSS", "Zustand",
      "Lucide React", "ESLint", "PostCSS", "Autoprefixer"
    ],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: "2026-06-01"
  },
  {
    projectId: "project-008",
    projectName: "Quick Gig",
    description:
      "A gig-worker-focused application developed for a district-level hackathon. The project earned a hackathon prize, with recognition as a runner-up.",
    techStack: [],
    isLive: false,
    githubLink: null,
    liveLink: null,
    screenshots: [],
    screenRecording: null,
    dateStarted: null
  }
];

export default projectData;