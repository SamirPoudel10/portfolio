
export interface StrapiMediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width?: number;
  height?: number;
  size: number;
  url: string;
}

export interface StrapiMedia {
  id: number;
  documentId: string;
  name: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  formats?: {
    thumbnail?: StrapiMediaFormat;
    small?: StrapiMediaFormat;
    medium?: StrapiMediaFormat;
    large?: StrapiMediaFormat;
  } | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string | null;
  provider: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

/** Single media relation (multiple: false) */
export type StrapiMediaSingle = StrapiMedia | null;
/** Multiple media relation (multiple: true) */
export type StrapiMediaMultiple = StrapiMedia[];

/** Strapi "blocks" rich text field (Blocks/Slate-style JSON nodes) */
export interface BlocksContentChild {
  type: "text";
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  code: boolean;
}

export interface BlocksContentNode {
  type: string; // "paragraph" | "heading" | "list" | "list-item" | "quote" | "code" | "image" | "link" | ...
  level: number; // for headings
  format: "ordered" | "unordered"; // for lists
  children: (BlocksContentChild | BlocksContentNode)[];
  url: string; // for links/images
  image: StrapiMedia; // for image nodes
}

export type BlocksContent = BlocksContentNode[];

/** Base fields present on every Strapi v5 entity */
export interface StrapiEntity {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  locale: string | null;
}
export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiMeta {
  pagination?: StrapiPagination;
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: StrapiMeta;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta: StrapiMeta;
}