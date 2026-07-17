import type { StrapiEntity } from "./strapiResponse";
import type { Publication } from "./publication";

export type SupervisionDegreeLevel = "Bachelor" | "Master" | "HighSchool";
export type SupervisionStatus = "ongoing" | "graduated";
export type SupervisionRole = "Supervisor" | "Co-Supervisor";

export interface Supervision extends StrapiEntity {
  studentName?: string;
  degreeLevel?: SupervisionDegreeLevel;
  thesisTitle?: string;
  startYear?: number;
  endYear?: number;
  status_student?: SupervisionStatus;
  role?: SupervisionRole;
  currentPosition?: string;
  publications?: Publication[];
}