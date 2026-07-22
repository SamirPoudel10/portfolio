import type  { StrapiMediaSingle } from "./strapiResponse";
export interface CoAuthor {
  id: number;
  name: string;
  affiliation: string;
  profileUrl: string;
  isSelf: boolean;
}

export interface Collaborator {
  id: number;
  name: string;
  affiliation: string;
  role: string;
}

export interface Location {
  id: number;
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  mapUrl: string;
}

export interface Seo {
  id: number;
  /** max length 60 */
  metaTitle: string;
  /** max length 160 */
  metaDescription: string;
  ogImage: StrapiMediaSingle;
  canonicalUrl: string;
  noindex: boolean; // default: false
}

export type SocialLinkPlatform =
  | "linkedin"
  | "github"
  | "google-scholar"
  | "researchgate"
  | "twitter"
  | "instagram"
  | "facebook "; // NOTE: trailing space present in source schema enum

export interface SocialLink {
  id: number;
  platform: SocialLinkPlatform;
  url: string;
}

export interface TagItem {
  id: number;
  label: string;
}

export interface EngineeringPhilosophy {
  id: number;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: number;
  category: string;
  description: string;
  items: TagItem[];
}
