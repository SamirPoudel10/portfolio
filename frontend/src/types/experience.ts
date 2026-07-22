import type { StrapiEntity } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { StrapiMediaSingle } from "./strapiResponse";
import type { Location } from "./sharedComponent";
export type ExperienceType = "academic" | "industry" | "consulting" | "research";

export interface Experience extends StrapiEntity {
  title: string;
  organization: string;
  location: Location; // repeatable: false -> single component
  startDate: string; // date
  endDate: string; // date
  isCurrent: boolean;
  type: ExperienceType;
  description: BlocksContent;
  logo: StrapiMediaSingle;
  order: number;
}
