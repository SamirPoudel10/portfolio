import type { StrapiMedia, StrapiMediaSingle } from '../types/strapiResponse'

export function getStrapiMediaUrl(media: StrapiMediaSingle | undefined | null): string | null {
  if (!media?.url) return null

  if (media.url.startsWith('http://') || media.url.startsWith('https://')) {
    return media.url
  }

  const origin = ((import.meta.env.VITE_BACKEND_URL as string | undefined) ?? '').replace(/\/$/, '')
  const path = media.url.startsWith('/') ? media.url : `/${media.url}`
  return origin ? `${origin}${path}` : path
}

export function getStrapiMediaThumbnailUrl(media: StrapiMediaSingle | undefined | null): string | null {
  if (!media) return null

  const thumbnailUrl = media.formats?.thumbnail?.url || media.url
  if (!thumbnailUrl) return null

  if (thumbnailUrl.startsWith('http://') || thumbnailUrl.startsWith('https://')) {
    return thumbnailUrl
  }

  const origin = ((import.meta.env.VITE_BACKEND_URL as string | undefined) ?? '').replace(/\/$/, '')
  const path = thumbnailUrl.startsWith('/') ? thumbnailUrl : `/${thumbnailUrl}`
  return origin ? `${origin}${path}` : path
}

export function getStrapiMediaAlt(media: StrapiMediaSingle | undefined | null, fallback = 'Image'): string {
  return media?.alternativeText || media?.name || fallback
}

export function isPdfMedia(media: StrapiMedia): boolean {
  return media.mime === 'application/pdf' || media.ext.toLowerCase() === '.pdf'
}

export function isImageMedia(media: StrapiMedia): boolean {
  return media.mime.startsWith('image/')
}

export function getStrapiMediaDisplayName(media: StrapiMedia, fallback: string): string {
  return media.alternativeText || media.name || fallback
}

export const projectCoverImageClassName = 'h-full w-full object-cover'

export const projectCoverWrapperClassName =
  'aspect-video overflow-hidden bg-muted'

export const projectDetailCoverWrapperClassName =
  'aspect-[2/1] max-h-56 max-w-3xl overflow-hidden bg-muted'
