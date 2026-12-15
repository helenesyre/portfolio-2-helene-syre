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
    liveUrl: "https://css-frameworks-helene-syre.vercel.app/",
    details: {
      imageCaption:
        "Visual representation of the profile page and user interface of Thread",
      timeline: "Spring 2023",
      slogan: "Styling a social media app with Tailwind CSS",
      detailedDescription:
        "This project involved using Tailwind CSS to style a social media application, focusing on creating a responsive and visually appealing user interface.",
      sections: [
        {
          title: "Project information",
          content:
            "The project required implementing various Tailwind CSS utilities to achieve a modern and responsive design, ensuring consistency across different components and pages. This time we didn't connect an API, since the focus was solely on styling and layout.",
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
      imageCaption: "Preview of Shopflow homepage with products.",
      timeline: "Spring 2023",
      slogan: "Shop with ease using Shopflow",
      detailedDescription:
        "Shopflow is a fully functional e-commerce shop using React/ Next.js and Tailwind CSS. The API had to be displayed in an user-friendly layout, linking to a product detail page.",
      sections: [
        {
          title: "Project information",
          content:
            "To complete a fully functional online shop, we had to integrate the API and ensure that all product data was displayed correctly. This included search and sorting, and a complete shopping cart and checkout flow. To achieve this, the project was set up with Next.js, Tailwind CSS, Zod, React Hook Form and Zustand.",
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
      imageCaption:
        "Mobile view of Nudge. To the left is the profile page, and to the right is the homepage.",
      timeline: "Spring 2023",
      slogan: "Bid, sell and discover with fellow students.",
      detailedDescription:
        "Nudge is an auction website built for students at Noroff. Students can create and bid on listings, and manage their profiles. All users can browse and search for listings, but only registered students can participate in auctions.",
      sections: [
        {
          title: "Project information",
          content:
            "This project focuses on building an auction website for students using HTML, JS, and Tailwind CSS. The project is also connected to Noroff's Auction API. The page includes features for creating and bidding on listings, searching for listings, bid history, profile management, and more. Like every project, I also focused on the design and user experience to ensure a smooth and intuitive interface.",
        },
        {
          title: "Design & UX",
          content:
            "Nudge's visual identity is setup by a variety of blues and greens. The palette feels trustworthy and academic without being to corporate - approachable for a student audience while remaining polished and professional. Its also set up to feel modern, but not to neon and yelling in your face. The gradient \"N\" logo introduces energy and forward motion, reflecting the platform's core idea: a gentle nudge toward smarter, community-driven decisions. Layout and typography prioritise clean structure, generous whitespace, and clear hierarchy - keeping the focus on listings, bids, and actions at all times.",
        },
      ],
    },
  },
];
