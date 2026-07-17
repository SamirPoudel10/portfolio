import type { StrapiEntity, StrapiMedia, BlocksContent } from "./strapiResponse";

export type EngineeringWorkCategory = "hardware" | "software" | "firmware" | "mechanical" | "mixed";

export interface EngineeringWorks extends StrapiEntity {
  title: string;
  slug: string;
  category: EngineeringWorkCategory;
  summary: string;
  description: BlocksContent;
  techStack: { id: number; label: string }[];
  role: string;
  images: StrapiMedia[];
  coverImage?: StrapiMedia;
  repoUrl?: string;
  demoUrl?: string;
  schematic?: StrapiMedia;
  completedDate: string;
  isOngoing: boolean;
  featured: boolean;
}