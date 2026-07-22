import type { StrapiEntity } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { StrapiMediaSingle } from "./strapiResponse";
import type { Location } from "./sharedComponent";
export type EducationDegree =
  | "Phd"
  | "Master"
  | "Bachelor"
  | "Diploma"
  | "High School"
  | "School";

export interface Education extends StrapiEntity {
  degree: EducationDegree;
  degreeLabel: string;
  field: string; // required
  institution: string;
  location: Location[]; // repeatable component
  startYear: string; // date
  endYear: string; // date
  thesisTitle: string;
  advisor: string;
  description: BlocksContent;
  institutionLogo: StrapiMediaSingle;
  order: number; // unique
}