import type { StrapiEntity } from "./strapiResponse";
import type { BlocksContent } from "./strapiResponse";
import type { StrapiMediaSingle } from "./strapiResponse";
import type { TagItem } from "./sharedComponent";
import type { StrapiMediaMultiple } from "./strapiResponse";
import type  { Seo } from "./sharedComponent";
export type BlogCodeSnippetLang = "matlab" | "C" | "Cpp" | "Java" | "Python";

export interface Blog extends StrapiEntity {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: BlocksContent;
  coverImage?: StrapiMediaSingle;
  blog_categories?: BlogCategory[];
  tags?: TagItem[];
  publishedDate?: string; // date (YYYY-MM-DD)
  /** NOTE: typo present in source schema field name (readingTIme) */
  readingTIme?: number; // min: 1
  featured?: boolean; // default: false
  pinnedOrder?: number;
  relatedPosts?: Blog[];
  blogs?: Blog[]; // inverse side of relatedPosts (mappedBy)
  viewCount?: number;
  attachments?: StrapiMediaMultiple;
  codeSnippetLang?: BlogCodeSnippetLang;
  seo?: Seo[]; // repeatable component
  /** NOTE: typo present in source schema field name (isArchieve) */
  isArchieve?: boolean; // default: false
}

// ----------------------------------------------------------------------------
// api::blog-category.blog-category
// ----------------------------------------------------------------------------

export interface BlogCategory extends StrapiEntity {
  name?: string;
  slug?: string;
  description?: BlocksContent;
  color?: string;
  icon?: string;
  blogs?: Blog[];
}
