import type{ BlocksContent } from "./strapiResponse";
import type { StrapiEntity } from "./strapiResponse";
import  type{ StrapiMediaSingle } from "./strapiResponse";
import type { SocialLink } from "./sharedComponent";
import type  { TagItem } from "./sharedComponent";
import type { Seo } from "./sharedComponent";
export interface Profile extends StrapiEntity {
  fullName?: string;
  title?: string;
  tagLine?: string;
  bio?: BlocksContent;
  shortBio?: string; // text
  profileImage?: StrapiMediaSingle;
  heroImage?: StrapiMediaSingle;
  cvFile?: StrapiMediaSingle;
  email?: string;
  phone?: number; // biginteger
  officeLocation?: string;
  socialLinks?: SocialLink[];
  /** NOTE: typo present in source schema field name (researchInterestes) */
  researchInterests?: TagItem[];
  seo?: Seo[];
}