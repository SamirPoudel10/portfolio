import type { StrapiEntity } from "./strapiResponse";
import type { CoAuthor } from "./sharedComponent";
import type { StrapiMediaSingle } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { TagItem } from "./sharedComponent";
import type { ResearchProject } from "./researchProject";
import type { Supervision } from "./supervision";
export type PublicationType =
  | "journal"
  | "conference"
  | " book-chapter" // NOTE: leading space present in source schema enum
  | "patent"
  | "thesis"
  | " preprint"; // NOTE: leading space present in source schema enum

export interface Publication extends StrapiEntity {
  title?: string;
  slug?: string;
  authors?: CoAuthor[];
  type?: PublicationType;
  /** NOTE: capitalization as in source schema field name (journalOrCOnference) */
  journalOrCOnference?: string;
  year?: number;
  volume?: string;
  /** NOTE: typo present in source schema field name (issu -> issue) */
  issu?: string;
  pages?: string;
  doi?: string;
  url?: string;
  pdfFile?: StrapiMediaSingle;
  abstract?: BlocksContent;
  citationCount?: number;
  featured?: boolean; // default: false
  keywords?: TagItem[];
  research_projects?: ResearchProject[];
  supervisions?: Supervision[];
}