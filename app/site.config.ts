export type SitePerson = {
  name: string;
  title: string;
  location: string;
  /** Omit when there is no current employer; the JSON-LD then leaves out worksFor. */
  currentEmployer?: string;
  profilePhoto: string;
  knowsAbout: string[];
};

const person: SitePerson = {
  name: "Shrikant Havale",
  title: "Senior Java Backend Engineer",
  location: "Pune, India",
  profilePhoto: "/profile.jpg",
  knowsAbout: ["Java", "Spring Boot", "Microservices", "RabbitMQ", "Redis", "Distributed Systems"],
};

export const siteConfig = {
  person,

  /**
   * All social profiles.
   * navbarVisible: true  → rendered in Navbar icon row and ContactSection buttons
   * navbarVisible: false → rendered in Footer only
   */
  social: [
    {
      label: "GitHub",
      href: "https://github.com/shrikanthavale",
      icon: "Github",
      navbarVisible: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shrikanthavale/",
      icon: "Linkedin",
      navbarVisible: true,
    },
    {
      label: "Stack Overflow",
      href: "https://stackoverflow.com/users/2931342/shrikant-havale",
      icon: "Code2",
      navbarVisible: false,
    },
    {
      label: "HackerRank",
      href: "https://www.hackerrank.com/shrikant_havale",
      icon: "TerminalSquare",
      navbarVisible: false,
    },
  ],

  navbar: {
    cta: { label: "Let's talk", href: "#contact" },
    navItems: [
      { label: "Home", href: "#hero" },
      { label: "Projects", href: "#projects" },
      { label: "Tech Stack", href: "#tech" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ],
  },

  hero: {
    tagline: "Senior Java Backend Engineer · Pune, India · Available immediately",
    headline: "Java backend engineer for mission-critical systems",
    bio: "15+ years of Java backend experience, including 11 years building Spring Boot services for 24x7 command-center systems in public safety. Creator of TestHoop, a live exam-practice platform. Looking for a full-time senior backend or lead role in India, and open to relocation.",
    credentials: "Oracle Certified Professional · Java SE 17 · Spring Certified Professional 2024",
    cta: {
      primary: { label: "Get in touch", href: "#contact-form" },
      secondary: { label: "View Projects", href: "#projects" },
    },
    services: [
      {
        title: "Reliable backend services",
        description: "Java, Spring Boot, Hibernate and REST APIs for systems that must stay up",
        icon: "LayoutTemplate",
        colors: {
          border: "border-sky-200 dark:border-sky-800/60",
          bg: "bg-sky-50 dark:bg-sky-900/30",
          icon: "text-sky-600 dark:text-sky-400",
        },
      },
      {
        title: "Event-driven systems",
        description: "RabbitMQ and Redis for asynchronous processing and fast shared state",
        icon: "Zap",
        colors: {
          border: "border-violet-200 dark:border-violet-800/60",
          bg: "bg-violet-50 dark:bg-violet-900/30",
          icon: "text-violet-600 dark:text-violet-400",
        },
      },
      {
        title: "Quality and delivery",
        description: "Automated testing, CI pipelines and architecture rules that hold",
        icon: "ShieldCheck",
        colors: {
          border: "border-emerald-200 dark:border-emerald-800/60",
          bg: "bg-emerald-50 dark:bg-emerald-900/30",
          icon: "text-emerald-600 dark:text-emerald-400",
        },
      },
    ],
    stats: [
      { value: "15+ years", label: "Java backend development" },
      { value: "11 years", label: "24x7 public-safety systems" },
      { value: "Java SE 17 + Spring", label: "certified professional" },
      { value: "TestHoop", label: "live product, designed solo" },
    ],
  },

  contact: {
    heading: "Hiring for a backend or lead role?",
    subheading:
      "I am looking for a full-time senior Java backend or lead position in India. I am based in Pune, open to relocation and available immediately.",
    hintsTitle: "To help me respond faster, please include:",
    hints: ["Role and company", "Location and work model", "Link to the job description"],
    messagePlaceholder: "Tell me about the role, the team and the tech stack.",
    responseTime: "Usually responds within 24 hours",
    successMessage: "Thanks for reaching out. I will get back to you within 24 hours.",
  },

  footer: {
    copyright: "Built with Next.js & Tailwind CSS.",
    templateRepo: "https://github.com/shrikanthavale/shrikant-portfolio",
    quickLinks: [
      {
        heading: "Work",
        links: [
          { label: "Featured projects", href: "#projects" },
          { label: "Tech stack", href: "#tech" },
          { label: "All Projects", href: "/projects" },
          { label: "Career journey", href: "/journey" },
          { label: "Certifications", href: "/certifications" },
        ],
      },
      {
        heading: "Writing",
        links: [
          { label: "Latest posts", href: "#blog" },
          { label: "All blogs", href: "/blog" },
        ],
      },
    ],
  },

  seo: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shrikant-havale.in",
    siteName: "Shrikant Havale Portfolio",
    description:
      "Shrikant Havale is a Senior Java Backend Engineer in Pune, India, with 15+ years of experience in Spring Boot services, event-driven systems and mission-critical platforms.",
    ogDescription:
      "Portfolio showcasing Java backend engineering work in resilient microservices, distributed systems, and technical architecture.",
    ogImage: "/profile.jpg",
    keywords: [
      "Shrikant Havale",
      "Senior Java Backend Engineer",
      "Java Backend Developer",
      "Spring Boot",
      "Hibernate",
      "RabbitMQ",
      "Redis",
      "Pune",
      "Microservices",
      "Distributed Systems",
      "Portfolio",
    ],
    googleVerification: "vdT2Qx0QvbFBMDrxdEFqrntWgxIPbf6v5MA6fqGGy_Q",
  },

  resume: {
    path: "/Havale_Shrikant.pdf",
  },
};
