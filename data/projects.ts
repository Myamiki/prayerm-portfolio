import type { SkillName } from "@/components/skill-icon";

export type ProjectLink = {
  label: "GitHub" | "Live Demo";
  href: string;
  type: "github" | "demo";
};

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: SkillName[];
  highlights?: string[];
  links: ProjectLink[];
  visual:
    | "serviceflow"
    | "sacrament"
    | "wdd130"
    | "movies-api"
    | "sleepoutside"
    | "feast"
    | "cse212";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "ServiceFlow – Customer Management Interface",
    category: "Collaborative Team Project",
    description:
      "Contributed to the customer management interface as part of a collaborative team project, including customer listings and functionality for creating, viewing, editing and deleting customer records.",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript"],
    highlights: [
      "Customer listing",
      "Create, view, edit and delete customers",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://service-flow-psi-lyart.vercel.app/",
        type: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/AbelChiwandire/service-flow",
        type: "github",
      },
    ],
    visual: "serviceflow",
    featured: true,
  },
  {
    number: "02",
    title: "Sacrament Meetings",
    category: "Web Project",
    description: "A web project.",
    technologies: [],
    links: [
      {
        label: "Live Demo",
        href: "https://sacrament-meetings-ashy.vercel.app/",
        type: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/sacrament-meetings",
        type: "github",
      },
    ],
    visual: "sacrament",
  },
  {
    number: "03",
    title: "WDD130 – White Water Rafting",
    category: "HTML & CSS Website",
    description:
      "A website developed using HTML and CSS, demonstrating website structure, navigation and responsive web design.",
    technologies: ["HTML", "CSS"],
    links: [
      {
        label: "Live Demo",
        href: "https://myamiki.github.io/wdd130/wwr/index.html",
        type: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/wdd130",
        type: "github",
      },
    ],
    visual: "wdd130",
  },
  {
    number: "04",
    title: "Movies and Actors REST API",
    category: "Backend API",
    description:
      "A backend REST API for managing movie and actor information, demonstrating database integration, CRUD operations, authentication, API documentation and testing.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Swagger", "Jest"],
    highlights: [
      "REST API development",
      "MongoDB integration",
      "CRUD operations",
      "Swagger documentation",
      "Jest testing",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/cse341-project2",
        type: "github",
      },
    ],
    visual: "movies-api",
  },
  {
    number: "05",
    title: "SleepOutside – E-commerce Website",
    category: "E-commerce Website",
    description:
      "A responsive e-commerce website for outdoor equipment, demonstrating frontend development, interactive functionality and responsive design.",
    technologies: ["HTML", "CSS", "JavaScript", "Vite"],
    links: [
      {
        label: "Live Demo",
        href: "https://bespoke-axolotl-b4fc60.netlify.app/",
        type: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/sleepout",
        type: "github",
      },
    ],
    visual: "sleepoutside",
  },
  {
    number: "06",
    title: "Let’s Feast Together – Meal Planning Website",
    category: "Meal Planning Website",
    description:
      "A meal-planning application designed to help users discover recipes, organise meals and manage shopping lists.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        label: "Live Demo",
        href: "https://myamiki.github.io/finalproject/",
        type: "demo",
      },
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/finalproject",
        type: "github",
      },
    ],
    visual: "feast",
  },
  {
    number: "07",
    title: "Data Structures and Algorithms",
    category: "CSE212 · C#",
    description:
      "A collection of programming exercises demonstrating my understanding of data structures, algorithms and problem-solving.",
    technologies: ["C#"],
    highlights: [
      "Dynamic arrays",
      "Linked lists",
      "Sets and maps",
      "Recursion",
      "Binary search trees",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Myamiki/cse212-projects",
        type: "github",
      },
    ],
    visual: "cse212",
  },
];
