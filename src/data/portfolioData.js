// ============================================================
//  portfolioData.js — CENTRAL CONTENT FILE
//  Edit this file to update your portfolio without touching UI
// ============================================================

// ── PERSONAL INFO ────────────────────────────────────────────
export const personalInfo = {
  name: "Sitanshu Sarode",
  title: "Full Stack Developer  ·  Data Analyst  ·  AI/ML Enthusiast",
  tagline:
    "Building intelligent web experiences at the intersection of modern engineering and data-driven thinking.",
  about: `I am a passionate and driven Computer Science student with a strong foundation in full stack development, data analysis, and artificial intelligence. I specialize in crafting scalable web applications using the MERN stack and designing data-driven solutions through machine learning and analytical tools. With a keen eye for modern UI design and a deep curiosity for intelligent systems, I aim to bridge the gap between thoughtful engineering and impactful user experiences. I am actively seeking opportunities where I can contribute meaningful work, grow alongside accomplished teams, and continue building projects that solve real-world problems through technology.`,
  highlights: [
    { label: "Full Stack Development", icon: "code" },
    { label: "Data Analysis & Visualization", icon: "chart" },
    { label: "AI / ML Projects", icon: "brain" },
  ],

  // ── CONTACT — update these ──────────────────────────────────
  email: "sitanshu.sarode@email.com",          // ← PLACEHOLDER
  phone: "+91 98765 43210",                     // ← PLACEHOLDER
  location: "Pune, Maharashtra, India",          // ← PLACEHOLDER

  // ── SOCIAL LINKS — update these ────────────────────────────
  github: "https://github.com/sitanshu-sarode", // ← PLACEHOLDER
  linkedin: "https://linkedin.com/in/sitanshu-sarode", // ← PLACEHOLDER

  // ── RESUME — point to your PDF inside /public ───────────────
  resumeLink: "/resume.pdf",                    // ← PLACEHOLDER (place PDF in /public)
};

// ── SKILLS ───────────────────────────────────────────────────
// Add/remove skills by editing the arrays below.
export const skills = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "Backend",
    items: ["Node.js"],
  },
  {
    category: "Database",
    items: ["MongoDB"],
  },
  {
    category: "Programming",
    items: ["Python"],
  },
  {
    category: "Data & AI",
    items: ["Machine Learning", "Power BI"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

// ── PROJECTS ─────────────────────────────────────────────────
// Add a new project by adding an object to this array.
// Supported categories: "Web", "Data", "AI/ML", "Full Stack"
export const projects = [
  {
    id: 1,
    title: "V-Safe World Website",
    description:
      "A professional corporate website for V-Safe World Pvt Ltd, featuring service showcases, company info, and a contact section. Built with Next.js and deployed on GitHub Pages.",
    tech: ["Next.js", "React", "CSS"],
    category: "Web",
    github: "https://github.com/sitanshu-sarode/vsafe-world", // ← Update
    demo: "https://sitanshu-sarode.github.io/vsafe-world",    // ← Update
    image: null, // ← Set to image path e.g. "/projects/vsafe.png" (place in /public/projects)
  },
  {
    id: 2,
    title: "Attendance Management System",
    description:
      "A cloud-ready, role-based attendance tracking system featuring JWT authentication, admin and employee dashboards, and real-time data management powered by Node.js and SQLite.",
    tech: ["Node.js", "Express", "SQLite", "JavaScript"],
    category: "Full Stack",
    github: "https://github.com/sitanshu-sarode/attendance-system", // ← Update
    demo: null, // ← Set to live demo URL when available
    image: null,
  },
  {
    id: 3,
    title: "Waste Segregation Classifier",
    description:
      "An AI-powered waste classification system using K-Means clustering and deep learning features, featuring an interactive Streamlit dashboard and image recognition module.",
    tech: ["Python", "Machine Learning", "Streamlit", "K-Means"],
    category: "AI/ML",
    github: "https://github.com/sitanshu-sarode/waste-segregation", // ← Update
    demo: null,
    image: null,
  },
  {
    id: 4,
    title: "Prescription Simplifier (ProMed AI)",
    description:
      "A medical AI tool that leverages Google Gemini's multimodal LLM to extract and simplify prescription data from images, integrated with OpenFDA for drug safety information.",
    tech: ["Python", "Gemini API", "Flask", "OpenFDA"],
    category: "AI/ML",
    github: "https://github.com/sitanshu-sarode/promed-ai", // ← Update
    demo: null,
    image: null,
  },
  {
    id: 5,
    title: "CA Coaching Landing Page",
    description:
      "A premium, conversion-optimized landing page for a CA coaching business — fully responsive with animated sections, testimonials, and urgency-driven CTAs.",
    tech: ["React", "CSS", "Framer Motion"],
    category: "Web",
    github: "https://github.com/sitanshu-sarode/ca-coaching", // ← Update
    demo: null,
    image: null,
  },
];

// ── NAVBAR LINKS ─────────────────────────────────────────────
export const navLinks = [
  { label: "Home",     href: "#hero" },
  { label: "About",    href: "#about" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume",   href: "#resume" },
  { label: "Contact",  href: "#contact" },
];
