import type { StrapiEntity } from "./strapiResponse";
import type { StrapiMediaSingle } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { TagItem } from "./sharedComponent";

export type CourseLevel = "Undergraduate" | "Graduate";
export type CourseSemester = "Spring" | "Fall" | "Summer";

export interface Course extends StrapiEntity {
  /** NOTE: typed as boolean in source schema (likely should be string/uid) */
  courseCode?: boolean;
  courseName?: string;
  level?: CourseLevel;
  semester?: CourseSemester;
  year?: number;
  institution?: string;
  syllabus?: StrapiMediaSingle;
  description?: BlocksContent;
  topics?: TagItem[];
  isCurrent?: boolean; // default: false
}