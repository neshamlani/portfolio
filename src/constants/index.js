import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  flutter,
  ciphernutz,
  mucrest,
  innodeed,
  codebuddy,
  aumnee,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Flutter Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Mobile App Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "flutter",
    icon: flutter,
  },
];

const experiences = [
  {
    title: "Frontend Developer",
    company_name: "Ciphernutz IT Services",
    icon: ciphernutz,
    iconBg: "#383E56",
    date: "September 2020 - March 2022",
    points: [
      "Developed responsive and mobile-first user interfaces using React, ensuring cross-browser and device compatibility.",
      "Implemented client-side routing and navigation flows to enhance user experience and application structure.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "MuCrest",
    icon: mucrest,
    iconBg: "#ffffff",
    date: "April 2022 - December 2022",
    points: [
      "Built modular UI components and reusable frontend libraries using ReactJS and Material UI (MUI).",
      "Worked closely with backend teams to support API integration and data flow using NodeJS.",
    ],
  },
  {
    title: "Mid Senior Software Engineer",
    company_name: "Innodeed",
    icon: innodeed,
    iconBg: "#ffffff",
    date: "January 2023 - February 2025",
    points: [
      "Spearheaded multiple cross-platform projects using React and Flutter, delivering scalable web and mobile solutions.",
      "Led frontend development for enterprise-grade portals, dashboards, and Progressive Web Applications (PWA).",
      "Integrated real-time chat systems and AI-driven features in financial, onboarding, and eKYC platforms.",
      "Collaborated closely with backend and product teams to translate complex business requirements into intuitive user experiences.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company_name: "Codebuddy",
    icon: codebuddy,
    iconBg: "#ffffff",
    date: "February 2025 — August 2025",
    points: [
      "Developed responsive web applications, collaborated on API design, and optimized frontend delivery pipelines.",
      "Implemented advanced frontend performance optimization techniques, reducing application load time by approximately 30%.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company_name: "Aumnee",
    icon: aumnee,
    iconBg: "#ffffff",
    date: "August 2025 — January 2026",
    points: [
      "Designed and developed custom internal npm packages used across multiple projects, standardizing common functionality and accelerating development velocity",
      "Led the frontend architecture and design of shared npm modules, ensuring scalability, versioning strategy, and ease of adoption across teams",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
