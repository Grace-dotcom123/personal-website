export type PersonalInfo = {
  brand: string;
  name: string;
  role: string;
  heroDescription: string;
  email: string;
  resumeUrl: string;
  linkedin: string;
  github: string;
  twitter: string;
  profileImage: string;
  bio: string;
  coreSkillsSummary: string;
  keyValues: string[];
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export type Project = {
  title: string;
  audience: string;
  context: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  sourceUrl: string;
  situation: string;
  task: string;
  action: string;
  result: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  featured?: boolean;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  job: string;
  image: string;
  imageAlt: string;
};

export const personalInfo: PersonalInfo = {
  brand: "Grace Apriliani .",
  name: "Grace Apriliani",
  role: "Full-Stack Web Developer",
  heroDescription:
    "I design and build thoughtful web experiences that balance visual clarity, responsive front-end development, and reliable back-end structure.",
  email: "grace.apriliani@mail.com",
  resumeUrl: "#work",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  twitter: "https://x.com/",
  profileImage: "profile.jpg",
  bio:
    "I am a full-stack web developer with a strong interest in crafting digital products that feel refined, intuitive, and technically well organized. My work brings together interface sensitivity, front-end development, API integration, and database design to create solutions that serve both user experience and business functionality.",
  coreSkillsSummary:
    "My core strengths include building responsive interfaces with React and TypeScript, developing structured back-end logic with Node.js and Express, working with relational and non-relational databases, and maintaining clean development workflows through Git-based collaboration.",
  keyValues: [
    "Attention to Detail",
    "Clear Communication",
    "Structured Thinking",
    "Reliable Execution",
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Front-End Skills",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
    ],
  },
  {
    title: "Back-End Skills",
    items: ["Node.js", "Express.js", "REST API", "PostgreSQL", "MongoDB"],
  },
  {
    title: "DevOps & Tools",
    items: ["Git", "GitHub", "Vite", "Docker", "Figma", "CI/CD"],
  },
];

export const projects: Project[] = [
  {
    title: "Inventory Management Dashboard",
    audience: "Retail operations team",
    context:
      "A centralized dashboard created to monitor stock movement, product availability, and order activity within one connected workspace.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Inventory dashboard interface",
    liveUrl: "#",
    sourceUrl: "#",
    situation:
      "The business relied on manual spreadsheet-based inventory tracking, which often led to delayed updates, fragmented visibility, and inconsistent stock records.",
    task:
      "I was responsible for designing a dashboard experience that made inventory data easier to read while ensuring the front end and back end worked together in a dependable flow.",
    action:
      "I developed a responsive interface with React and TypeScript, built REST API endpoints with Node.js, structured product and transaction data in PostgreSQL, and organized the dashboard so key operational metrics were immediately visible.",
    result:
      "The final product created a clearer inventory workflow, reduced confusion in daily stock monitoring, and made internal reporting more efficient for ongoing operational review.",
  },
  {
    title: "StyleCart E-Commerce Website",
    audience: "Online fashion customers",
    context:
      "A mobile-friendly e-commerce platform focused on product discovery, clean visual merchandising, and a smoother checkout experience.",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "E-commerce website preview",
    liveUrl: "#",
    sourceUrl: "#",
    situation:
      "The project needed a more attractive and accessible storefront for users who expected a modern shopping experience across both desktop and mobile devices.",
    task:
      "My role was to build the main shopping interface, support product data presentation, and shape a browsing flow that felt clear, polished, and conversion-oriented.",
    action:
      "I designed reusable product cards, category layouts, and responsive page sections, then connected the interface to back-end product data while keeping the shopping flow visually cohesive and easy to navigate.",
    result:
      "The website delivered a smoother browsing experience, improved the visual presentation of products, and established a stronger foundation for future e-commerce feature growth.",
  },
  {
    title: "TaskFlow Collaboration Platform",
    audience: "Small teams and project members",
    context:
      "A collaborative task management platform designed to keep shared work visible, progress trackable, and communication more organized.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Task management platform",
    liveUrl: "#",
    sourceUrl: "#",
    situation:
      "Teams needed a lightweight workspace that could reduce scattered updates and make task progress easier to follow in one place.",
    task:
      "I needed to create an interface and system flow that allowed users to manage tasks, review progress, and interact with project information in a clean and structured environment.",
    action:
      "I built task-board components, organized API logic for projects and tasks, implemented status-based grouping, and optimized the layout for readability across responsive screen sizes.",
    result:
      "The platform improved task visibility, supported clearer collaboration between team members, and made project updates easier to review within a single shared dashboard.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Full-Stack Web Developer",
    company: "Freelance / Personal Projects",
    period: "2023 - Present",
    featured: true,
    bullets: [
      "Built responsive web applications with React, TypeScript, and Node.js for structured digital product experiences.",
      "Designed REST APIs and database architectures to support scalable and maintainable web solutions.",
      "Delivered interfaces that emphasized clarity, usability, and consistent visual presentation.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Creative Digital Projects",
    period: "2022 - 2023",
    bullets: [
      "Developed landing pages and dashboard interfaces for a range of web-based projects.",
      "Translated visual concepts into reusable and maintainable front-end components.",
      "Improved responsive behavior and layout consistency across multiple device sizes.",
    ],
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Grace works with clarity, communicates thoughtfully, and consistently delivers interfaces that feel polished, structured, and professional.",
    name: "Project Collaborator",
    job: "Product Team",
    image: "test1.jpg",
    imageAlt: "Project collaborator avatar",
  },
  {
    quote:
      "Her work reflects a strong balance between technical execution and visual refinement. The final outcome felt modern, organized, and presentation-ready.",
    name: "Team Lead",
    job: "Web Development Project",
    image: "test2.jpg",
    imageAlt: "Team lead avatar",
  },
];