import type { StrapiMedia, StrapiMediaSingle } from '../types/strapiResponse'

export function getCvFileUrl(cvFile: StrapiMediaSingle): string | null {
  if (!cvFile?.url) return null

  if (cvFile.url.startsWith('http://') || cvFile.url.startsWith('https://')) {
    return cvFile.url
  }

  const origin = ((import.meta.env.VITE_BACKEND_URL as string | undefined) ?? '').replace(/\/$/, '')
  const path = cvFile.url.startsWith('/') ? cvFile.url : `/${cvFile.url}`
  return origin ? `${origin}${path}` : path
}

export function formatFileSize(kilobytes: number): string {
  if (kilobytes < 1024) return `${kilobytes.toFixed(0)} KB`
  return `${(kilobytes / 1024).toFixed(1)} MB`
}

export function formatCvUpdatedDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

export function getCvDisplayName(cvFile: StrapiMedia, fullName: string): string {
  return cvFile.alternativeText || cvFile.name || `${fullName.replace(/\s+/g, '-')}-CV.pdf`
}

export function isPdfCv(cvFile: StrapiMedia): boolean {
  return cvFile.mime === 'application/pdf' || cvFile.ext.toLowerCase() === '.pdf'
}
