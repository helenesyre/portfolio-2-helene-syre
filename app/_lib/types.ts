import type { TagColorVariantType } from "../_components/ui/Tags";

export type ProjectTag = {
  label: string;
  color: TagColorVariantType;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  tags?: ProjectTag[];
  gitHubUrl?: string;
  liveUrl?: string;
};
