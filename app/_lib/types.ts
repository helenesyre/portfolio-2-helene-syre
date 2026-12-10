export type Project = {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  tags?: string[];
  gitHubUrl?: string;
  liveUrl?: string;
  projectUrl?: string;
};
