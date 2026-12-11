import type { Project } from "../_lib/types";

export const projects: Project[] = [
  {
    id: 1,
    slug: "semester-project-2",
    title: "Semester Project 2",
    subtitle: "Nudge",
    description:
      "An auction website built for students at Noroff. Students can create and bid on listings, and manage their profiles.",
    image: "/images/projects/nudge.jpg",
    tags: [
      { label: "HTML", color: "html" },
      { label: "JS", color: "javascript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl: "https://github.com/helenesyre/SP2-helene-syre",
    liveUrl: "https://helenesyre.github.io/SP2-helene-syre/#/",
  },
  {
    id: 2,
    slug: "javascript-frameworks",
    title: "JavaScript Frameworks",
    subtitle: "Shopflow",
    description:
      "Shopflow is an online e-commerce store built with Noroff's Online Shop API.",
    image: "/images/projects/shopflow.jpg",
    tags: [
      { label: "React", color: "react" },
      { label: "TS", color: "typescript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl: "https://github.com/helenesyre/JSF-helene-syre",
    liveUrl: "https://jsf-helene-syre.vercel.app/",
  },
  {
    id: 3,
    slug: "project-exam-2",
    title: "Project Exam 2",
    subtitle: "Holidaze",
    description:
      "Holidaze is a booking platform for holiday accommodations built with Noroff's Online Shop API.",
    image: "/images/projects/holidaze.jpg",
    tags: [
      { label: "React", color: "react" },
      { label: "TS", color: "typescript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl: "https://github.com/helenesyre/PE2-helene-syre",
    liveUrl: "https://pe2-helene-syre.vercel.app/",
  },
];
