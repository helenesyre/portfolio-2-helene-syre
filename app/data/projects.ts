import type { Project } from "../_lib/types";

export const projects: Project[] = [
  {
    id: 1,
    slug: "css-frameworks",
    title: "CSS Frameworks",
    subtitle: "Thread",
    description:
      "This project we had to use Tailwind CSS to style a social media application.",
    image: "/images/projects/thread.jpg",
    alt: "Thread project mockup",
    tags: [
      { label: "HTML", color: "html" },
      { label: "JS", color: "javascript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl:
      "https://github.com/helenesyre/CSS-frameworks-helene-syre/tree/css-frameworks",
    liveUrl: "https://helenesyre.github.io/CSS-frameworks-helene-syre/",
    details: {
      imageCaption: "Thread project mockup",
      timeline: "Spring 2023",
      slogan: "Style with Tailwind",
      detailedDescription:
        "A project to practice using Tailwind CSS in a social media app. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      sections: [
        {
          title: "Project information",
          content:
            "A project to practice using Tailwind CSS in a social media app. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?",
        },
      ],
    },
  },
  {
    id: 2,
    slug: "javascript-frameworks",
    title: "JavaScript Frameworks",
    subtitle: "Shopflow",
    description:
      "Shopflow is an online e-commerce store built with Noroff's Online Shop API.",
    image: "/images/projects/shopflow.jpg",
    alt: "Shopflow project mockup",
    tags: [
      { label: "React", color: "react" },
      { label: "TS", color: "typescript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl: "https://github.com/helenesyre/JSF-helene-syre",
    liveUrl: "https://jsf-helene-syre.vercel.app/",
    details: {
      imageCaption: "Shopflow project mockup",
      timeline: "Spring 2023",
      slogan: "Build with React",
      detailedDescription:
        "An e-commerce store built with React and Tailwind CSS. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      sections: [
        {
          title: "Project information",
          content:
            "This project focuses on building an e-commerce store using React and Tailwind CSS. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?",
        },
      ],
    },
  },
  {
    id: 3,
    slug: "semester-project-2",
    title: "Semester Project 2",
    subtitle: "Nudge",
    description:
      "An auction website built for students at Noroff. Students can create and bid on listings, and manage their profiles.",
    image: "/images/projects/nudge.jpg",
    alt: "Nudge project mockup",
    tags: [
      { label: "HTML", color: "html" },
      { label: "JS", color: "javascript" },
      { label: "Tailwind", color: "tailwind" },
    ],
    gitHubUrl: "https://github.com/helenesyre/SP2-helene-syre",
    liveUrl: "https://helenesyre.github.io/SP2-helene-syre/#/",
    details: {
      imageCaption: "Nudge project mockup",
      timeline: "Spring 2023",
      slogan: "Bid, sell and discover with fellow students.",
      detailedDescription:
        "An auction website built for students at Noroff. Students can create and bid on listings, and manage their profiles. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
      sections: [
        {
          title: "Project information",
          content:
            "This project focuses on building an auction website for students using HTML, JS, and Tailwind CSS. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?",
        },
      ],
    },
  },
];
