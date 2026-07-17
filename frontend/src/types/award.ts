import type { StrapiEntity } from "./strapiResponse";
import type {BlocksContent} from "./strapiResponse";
import type { StrapiMediaMultiple } from "./strapiResponse";
export type AwardCategory = "research" | "teaching" | "service" | "industry";

export interface Award extends StrapiEntity {
  title?: string;
  /** NOTE: typo present in source schema field name */
  issuingOrganizatoin?: string;
  year?: number;
  description?: BlocksContent;
  certificateFile?: StrapiMediaMultiple;
  category?: AwardCategory;
}
