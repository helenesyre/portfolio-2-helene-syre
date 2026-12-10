import type { Project } from "../_lib/types";

export const projects: Project[] = [
  {
    id: 1,
    slug: "example-project",
    title: "Example Project",
    subtitle: "An example project subtitle",
    description: "This is an example project.",
    image: "/images/example.png",
    tags: ["example", "project"],
    gitHubUrl: "https://github.com/example",
    liveUrl: "https://example.com",
    projectUrl: "https://example.com",
  },
  {
    id: 2,
    slug: "another-project",
    title: "Another Project",
    subtitle: "Another example project subtitle",
    description: "This is another example project.",
    image: "/images/another.png",
    tags: ["another", "project"],
    gitHubUrl: "https://github.com/another",
    liveUrl: "https://another.com",
    projectUrl: "https://another.com",
  },
];
