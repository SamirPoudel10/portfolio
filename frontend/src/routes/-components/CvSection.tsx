import { Download, ExternalLink, FileText, X, ZoomIn } from 'lucide-react'
import { useCallback, useEffect, useId, useState } from 'react'
import { useProfile } from '../../lib/useProfile'
import {
  formatCvUpdatedDate,
  formatFileSize,
  getCvDisplayName,
  getCvFileUrl,
  isPdfCv,
} from '../../lib/cvUtils'
import type { StrapiMediaSingle } from '../../types/strapiResponse'

interface CvPreviewModalProps {
  open: boolean
  onClose: () => void
  cvFile: NonNullable<StrapiMediaSingle>
}

export function CvPreviewModal({ open, onClose, cvFile }: CvPreviewModalProps) {
  const titleId = useId()
  const profile = useProfile()
  const fullName = profile?.fullName ?? 'CV'
  const url = getCvFileUrl(cvFile)
  const displayName = getCvDisplayName(cvFile, fullName)
  const canPreview = isPdfCv(cvFile) && url

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, handleKeyDown])

  return open ? (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close CV preview"
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl sm:h-[88vh] sm:rounded-2xl"
      >
            <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <h2 id={titleId} className="truncate text-base font-bold text-foreground sm:text-lg">
                  {displayName}
                </h2>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  PDF · {formatFileSize(cvFile.size)} · Updated {formatCvUpdatedDate(cvFile.updatedAt)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {url ? (
                  <>
                    <a
                      href={url}
                      download={displayName}
                      className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open tab
                    </a>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="relative min-h-0 flex-1 bg-muted/30">
              {canPreview ? (
                <iframe
                  src={`${url}#toolbar=1&navpanes=0`}
                  title={`Preview of ${displayName}`}
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Preview is unavailable for this file type. Download the CV to view it locally.
                  </p>
                  {url ? (
                    <a
                      href={url}
                      download={displayName}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                    >
                      <Download className="h-4 w-4" />
                      Download CV
                    </a>
                  ) : null}
                </div>
              )}
            </div>

            {url ? (
              <footer className="flex gap-2 border-t border-border p-3 sm:hidden">
                <a
                  href={url}
                  download={displayName}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open
                </a>
              </footer>
            ) : null}
      </div>
    </div>
  ) : null
}

interface CvSectionProps {
  variant?: 'section' | 'card' | 'inline' | 'embed'
  className?: string
}

export function CvSection({ variant = 'section', className = '' }: CvSectionProps) {
  const profile = useProfile()
  const cvFile = profile?.cvFile

  if (!cvFile) return null

  return <CvSectionContent cvFile={cvFile} fullName={profile?.fullName ?? 'CV'} variant={variant} className={className} />
}

function CvSectionContent({
  cvFile,
  fullName,
  variant,
  className,
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  variant: NonNullable<CvSectionProps['variant']>
  className: string
}) {
  const url = getCvFileUrl(cvFile)
  const displayName = getCvDisplayName(cvFile, fullName)
  const canPreview = isPdfCv(cvFile) && url

  if (variant === 'inline') {
    return <CvInlineActions cvFile={cvFile} fullName={fullName} className={className} />
  }

  if (variant === 'card') {
    return <CvCard cvFile={cvFile} fullName={fullName} className={className} />
  }

  if (variant === 'embed') {
    return (
      <section className={className}>
        <CvSectionHeader />
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <CvMetaPanel cvFile={cvFile} fullName={fullName} className="lg:col-span-2" />
          {canPreview ? (
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:col-span-3">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
                <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Live preview
                </span>
                <CvActionLinks cvFile={cvFile} fullName={fullName} compact />
              </div>
              <iframe
                src={`${url}#toolbar=0&navpanes=0&scrollbar=1`}
                title={`Preview of ${displayName}`}
                className="h-[min(70vh,520px)] w-full border-0 bg-card"
              />
            </div>
          ) : (
            <CvCard cvFile={cvFile} fullName={fullName} className="lg:col-span-3" />
          )}
        </div>
      </section>
    )
  }

  return (
    <section className={`rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8 ${className}`}>
      <CvSectionHeader />
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <CvMetaPanel cvFile={cvFile} fullName={fullName} className="flex-1" />
        <CvActionButtons cvFile={cvFile} fullName={fullName} />
      </div>
    </section>
  )
}

function CvSectionHeader() {
  return (
    <div>
      <span className="text-sm font-semibold uppercase tracking-widest text-primary">Resume</span>
      <h2 className="mt-2 text-2xl font-bold text-foreground">Curriculum Vitae</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Full professional history including engineering leadership roles, research publications,
        and technical achievements — preview inline or download for offline review.
      </p>
    </div>
  )
}

function CvMetaPanel({
  cvFile,
  fullName,
  className = '',
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  className?: string
}) {
  const displayName = getCvDisplayName(cvFile, fullName)

  return (
    <div className={`flex items-start gap-4 ${className}`}>
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <FileText className="h-7 w-7" />
      </div>
      <div>
        <p className="font-semibold text-foreground">{displayName}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {cvFile.ext.toUpperCase().replace('.', '')} document · {formatFileSize(cvFile.size)}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Last updated {formatCvUpdatedDate(cvFile.updatedAt)}
        </p>
      </div>
    </div>
  )
}

function CvActionButtons({
  cvFile,
  fullName,
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <CvPreviewTrigger cvFile={cvFile} fullName={fullName} />
      <CvDownloadLink cvFile={cvFile} fullName={fullName} />
    </div>
  )
}

function CvActionLinks({
  cvFile,
  fullName,
  compact = false,
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  compact?: boolean
}) {
  const url = getCvFileUrl(cvFile)
  const displayName = getCvDisplayName(cvFile, fullName)
  if (!url) return null

  return (
    <div className={`flex items-center gap-2 ${compact ? '' : 'mt-4'}`}>
      <CvPreviewTrigger cvFile={cvFile} fullName={fullName} size="sm" />
      <a
        href={url}
        download={displayName}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <Download className="h-3.5 w-3.5" />
        Download
      </a>
    </div>
  )
}

function CvDownloadLink({
  cvFile,
  fullName,
  className = '',
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  className?: string
}) {
  const url = getCvFileUrl(cvFile)
  const displayName = getCvDisplayName(cvFile, fullName)
  if (!url) return null

  return (
    <a
      href={url}
      download={displayName}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary ${className}`}
    >
      <Download className="h-4 w-4" />
      Download CV
    </a>
  )
}

function CvPreviewTrigger({
  cvFile,
  size = 'md',
  className = '',
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName?: string
  size?: 'sm' | 'md'
  className?: string
}) {
  const [open, setOpen] = useState(false)

  const sizeClasses =
    size === 'sm'
      ? 'gap-1 rounded-md px-2 py-1 text-xs font-medium'
      : 'gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center justify-center bg-primary text-primary-foreground transition-colors hover:bg-primary/90 ${sizeClasses} ${className}`}
      >
        <ZoomIn className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        Preview CV
      </button>
      <CvPreviewModal open={open} onClose={() => setOpen(false)} cvFile={cvFile} />
    </>
  )
}

function CvInlineActions({
  cvFile,
  className = '',
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  className?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className={className}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ZoomIn className="h-4 w-4" />
          Preview CV
        </button>
      </div>
      <CvPreviewModal open={open} onClose={() => setOpen(false)} cvFile={cvFile} />
    </>
  )
}

function CvCard({
  cvFile,
  fullName,
  className = '',
}: {
  cvFile: NonNullable<StrapiMediaSingle>
  fullName: string
  className?: string
}) {
  return (
    <article className={`rounded-xl border border-border bg-card p-5 shadow-sm ${className}`}>
      <CvMetaPanel cvFile={cvFile} fullName={fullName} />
      <div className="mt-4 flex flex-wrap gap-2">
        <CvPreviewTrigger cvFile={cvFile} fullName={fullName} size="sm" />
        <CvDownloadLink cvFile={cvFile} fullName={fullName} className="px-3 py-1 text-xs" />
      </div>
    </article>
  )
}
