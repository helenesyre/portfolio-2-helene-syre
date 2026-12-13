import type { TagColorVariantType } from "../_components/ui/Tags";

// Projects related types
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

// Experience related types
export type Experience = {
  id: number;
  companyLogo?: React.ReactNode;
  role: string;
  company: string;
  startDate: string;
  endDate?: string;
};

// Education related types
export type Education = {
  id: number;
  schoolLogo?: React.ReactNode;
  degree: string;
  school: string;
  startDate: string;
  endDate?: string;
};

// Skills related types
export type Skill = {
  id: number;
  icon?: React.ReactNode;
  title: string;
  description: string;
};
