// Same placeholder photo reused everywhere for now (duplicated on purpose).
const IMG =
  "https://images.unsplash.com/photo-1793651325466-f2d5d0c2f248?q=80&w=630&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

// Live links point to real docs pages so there is something to test.
const projectData = [
  {
    "projectId": "project-001",
    "projectName": "Institutional CMS Platform",
    "description": "A complete institutional website with a custom admin CMS. Editors manage pages, news and galleries while the public site stays fast and SEO friendly.",
    "techStack": ["React", "Node.js", "Express", "MongoDB"],
    "isLive": true,
    "githubLink": "https://github.com",
    "liveLink": "https://react.dev/",
    "screenshots": [IMG, IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-01-15"
  },
  {
    "projectId": "project-002",
    "projectName": "E-Commerce Storefront",
    "description": "A modern storefront with product listing, cart, checkout and a responsive layout. Built with server components for fast first paint.",
    "techStack": ["Next.js", "TypeScript", "Tailwind CSS"],
    "isLive": true,
    "githubLink": "https://github.com",
    "liveLink": "https://www.typescriptlang.org/docs/",
    "screenshots": [IMG, IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-02-10"
  },
  {
    "projectId": "project-003",
    "projectName": "Task Manager App",
    "description": "A drag and drop task board with boards, lists and cards. Data is kept in local storage so the app works fully offline.",
    "techStack": ["React", "JavaScript", "CSS"],
    "isLive": true,
    "githubLink": "https://github.com",
    "liveLink": "https://docs.python.org/3/",
    "screenshots": [IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-03-05"
  },
  {
    "projectId": "project-004",
    "projectName": "Banking REST API",
    "description": "A secure banking API handling accounts, transfers and statements. Includes authentication, validation and audit logging.",
    "techStack": ["Java", "Spring Boot", "MySQL"],
    "isLive": false,
    "githubLink": "https://github.com",
    "liveLink": null,
    "screenshots": [IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-04-12"
  },
  {
    "projectId": "project-005",
    "projectName": "Fitness Tracker",
    "description": "A mobile app to log workouts, track steps and view weekly progress. Syncs data in real time across devices.",
    "techStack": ["React Native", "Firebase"],
    "isLive": true,
    "githubLink": "https://github.com",
    "liveLink": "https://react.dev/learn",
    "screenshots": [IMG, IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-05-20"
  },
  {
    "projectId": "project-006",
    "projectName": "Blog Platform",
    "description": "A multi author blog with markdown editing, comments and role based access. Content is served from a PostgreSQL database.",
    "techStack": ["Node.js", "Express", "PostgreSQL"],
    "isLive": false,
    "githubLink": "https://github.com",
    "liveLink": null,
    "screenshots": [IMG],
    "screenRecording": null,
    "dateStarted": "2026-06-18"
  },
  {
    "projectId": "project-007",
    "projectName": "3D Portfolio",
    "description": "An interactive 3D portfolio with animated models, camera moves and smooth scrolling. Built with Three.js and React Three Fiber.",
    "techStack": ["Three.js", "React Three Fiber", "Blender"],
    "isLive": true,
    "githubLink": "https://github.com",
    "liveLink": "https://www.typescriptlang.org/docs/handbook/intro.html",
    "screenshots": [IMG, IMG],
    "screenRecording": null,
    "dateStarted": "2026-07-01"
  }
]

export default projectData
