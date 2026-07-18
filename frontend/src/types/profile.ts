import type { BlocksContent, StrapiEntity, StrapiMediaSingle } from "./strapiResponse";
import type { SocialLink, TagItem, Seo, Location } from "./sharedComponent";

export interface Profile extends StrapiEntity {
  fullName: string;
  title: string;
  tagLine: string;
  bio: BlocksContent;
  shortBio: string;
  profileImage: StrapiMediaSingle;
  heroImage: StrapiMediaSingle;
  cvFile: StrapiMediaSingle;
  email: string;
  phone: number; // biginteger
  /** 
   * Updated to match schema: 'location' component 
   * repeatable: true in schema results in an array
   */
  location: Location[]; 
  socialLinks: SocialLink[];
  /** Corrected from 'researchInterestes' to 'researchInterest' per schema */
  researchInterest: TagItem[];
  seo: Seo[];
}