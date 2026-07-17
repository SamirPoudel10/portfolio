import type { StrapiEntity } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { Collaborator } from "./sharedComponent";
import type { Publication } from "./publication";
import type { StrapiMediaMultiple } from "./strapiResponse";
export type ResearchProjectRole = "pi" | "co-pi" | "researcher" | "advisor";
export type ResearchProjectStatus = "ongoing" | "completed" | "on-hold";

export interface ResearchProject extends StrapiEntity {
  title?: string;
  slug?: string;
  summary?: string;
  description?: BlocksContent;
  fundingAgency?: string;
  role?: ResearchProjectRole;
  startDate?: string; // date
  endDate?: string; // date
  statusProject?: ResearchProjectStatus;
  collaborators?: Collaborator[];
  publications?: Publication[];
  images?: StrapiMediaMultiple;
  externalLink?: string;
  featured?: boolean; // default: true
}
