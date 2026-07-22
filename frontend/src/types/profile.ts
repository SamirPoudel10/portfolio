import type { BlocksContent, StrapiEntity, StrapiMediaSingle } from "./strapiResponse";
import type { EngineeringPhilosophy, Location, SocialLink, SkillGroup, Seo } from "./sharedComponent";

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
  phone: number | string; // biginteger from Strapi
  location: Location | null;
  socialLinks: SocialLink[];
  engineeringPhilosophy: EngineeringPhilosophy[];
  skillGroups: SkillGroup[];
  seo: Seo[];
}
