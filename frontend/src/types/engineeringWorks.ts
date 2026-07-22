import type { StrapiEntity, StrapiMedia, StrapiMediaSingle, BlocksContent } from "./strapiResponse";

export interface ProjectCategory extends StrapiEntity {
  name: string;
  slug: string;
  description: BlocksContent;
  color: string;
  icon: string;
  engineering_works: EngineeringWorks[];
}

export interface EngineeringWorks extends StrapiEntity {
  title: string;
  slug: string;
  project_category: ProjectCategory | null;
  summary: string;
  description: BlocksContent;
  techStack: { id: number; label: string }[];
  role: string;
  images: StrapiMedia[];
  coverImage: StrapiMedia;
  schematic: StrapiMediaSingle;
  completedDate: string;
  isOngoing: boolean;
  featured: boolean;
}
