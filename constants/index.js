export const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Me",
    path: "#about",
  },
  {
    name: "Skills",
    path: "#skills",
  },
  {
    name: "Projects",
    path: "#projects",
  },
  {
    name: "Contact",
    path: "#contact",
  },
];

export const experience = [
  {
    company: "Dimension Data",
    role: "Full Stack Engineer",
    period: "Jun 2023 - Present",
    summary:
      "Joined as a Graduate Trainee. I led development of an internal web app that monitors assets across multiple client sites, with performance and trend charts, unit and integration tests, and documentation for the team.",
    stack: ["React", "TypeScript", "Chart.js", "Recharts", "Cypress"],
  },
  {
    company: "ONSTROD",
    role: "Full Stack Engineer",
    period: "2024 - 2025",
    summary:
      "Built the API and web app for a platform where students buy course materials from lecturers, with lecturer and admin dashboards, lecturer wallets and Paystack payments.",
    stack: ["Next.js", "Node.js", "Express", "Prisma", "Paystack"],
  },
  {
    company: "Xenial Tech",
    role: "Frontend Engineer",
    period: "",
    summary:
      "Built clean, responsive interfaces for a modern HR product, turning user requirements into intuitive screens.",
    stack: ["Next.js", "TypeScript"],
  },
];

export const projects = [
  {
    title: "LofaBiz (Kilanta)",
    description:
      "A point-of-sale and stock app for Nigerian shops, with a web app, API, Android app and Windows desktop app. Sales keep working offline and sync later, with credit tracking, PDF receipts, per-staff permissions and profit reports.",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "React Native", "Expo", "Electron", "TypeScript"],
    image: "/lofabiz.png",
    link: "https://www.lofabiz.com/",
  },
  {
    title: "Scholaro - School Management SaaS",
    description:
      "A multi-tenant platform for Nigerian schools covering admissions, attendance, results, computer-based tests, fees with Paystack, and parent and student portals. Each school's data is isolated with PostgreSQL row-level security.",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "TypeScript", "Redux Toolkit", "Paystack"],
    image: "/scholaro.png",
    status: "In development, private code",
  },
  {
    title: "Lakes Flow",
    description:
      "An AI-assisted project management app with organisations, projects, sprints, task approvals and real-time team channels. A built-in assistant answers questions about tasks, sprints and team workload from your project data.",
    technologies: ["Next.js", "NestJS", "Neon Postgres", "Prisma", "Socket.io", "Groq API", "Redux"],
    image: "/lakes-flo.png",
    link: "https://lakes-flo.netlify.app/",
  },
  {
    title: "Survey Records Dashboard",
    description:
      "A records system where land surveyors track the projects in their pipeline, built on an ASP.NET Core Web API with cookie-based authentication and MongoDB.",
    technologies: ["Next.js", "ASP.NET Core", "C#", "MongoDB", "Tailwind CSS"],
    image: "/surv-records.png",
    link: "https://survrec.netlify.app/",
  },
  {
    title: "Lakes Chat",
    description:
      "Built a fullstack chat media app that allows users to send messages, emojis, use custom avatars and add other users on the application",
    technologies: ["Next.js", "Node.js", "Express", "MongoDB", "Socket.io"],
    image: "/Lakes-Chat.PNG",
    link: "https://lakeschat.netlify.app/",
  },
];
