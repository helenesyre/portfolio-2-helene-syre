import type { TagColorVariantType } from "../_components/ui/Tags";

export type ProjectTag = {
  label: string;
  color: TagColorVariantType;
};

export type ProjectSection = {
  title: string;
  content: string;
};

export type ProjectDetails = {
  imageCaption?: string;
  timeline?: string;
  slogan?: string;
  detailedDescription?: string;
  sections?: ProjectSection[];
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  alt: string;
  tags?: ProjectTag[];
  gitHubUrl?: string;
  liveUrl?: string;
  details?: ProjectDetails;
};
