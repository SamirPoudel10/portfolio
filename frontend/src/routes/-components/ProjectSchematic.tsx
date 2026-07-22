import { Download, ExternalLink, FileText, Workflow } from 'lucide-react'
import { formatFileSize } from '../../lib/cvUtils'
import {
  getStrapiMediaAlt,
  getStrapiMediaDisplayName,
  getStrapiMediaUrl,
  isImageMedia,
  isPdfMedia,
} from '../../lib/mediaUtils'
import type { StrapiMediaSingle } from '../../types/strapiResponse'

type ProjectSchematicProps = {
  schematic: StrapiMediaSingle
  projectTitle: string
}

export function ProjectSchematic({ schematic, projectTitle }: ProjectSchematicProps) {
  if (!schematic) return null

  const url = getStrapiMediaUrl(schematic)
  if (!url) return null

  const displayName = getStrapiMediaDisplayName(schematic, `${projectTitle} schematic`)

  return (
    <section className="mb-12 max-w-4xl">
      <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
        <Workflow className="h-5 w-5 text-primary" />
        Schematic
      </h2>

      {isImageMedia(schematic) ? (
        <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex max-h-[32rem] items-center justify-center bg-muted/40 p-4 sm:p-6">
            <img
              src={url}
              alt={getStrapiMediaAlt(schematic, `${projectTitle} schematic`)}
              className="max-h-[28rem] w-full object-contain"
              loading="lazy"
            />
          </div>
          {(schematic.caption || schematic.name) && (
            <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
              {schematic.caption || displayName}
            </figcaption>
          )}
        </figure>
      ) : isPdfMedia(schematic) ? (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">{displayName}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                PDF · {formatFileSize(schematic.size)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={url}
              download={displayName}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ExternalLink className="h-4 w-4" />
              Open
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">{displayName}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {schematic.ext.replace('.', '').toUpperCase()} · {formatFileSize(schematic.size)}
              </p>
            </div>
          </div>

          <a
            href={url}
            download={displayName}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="h-4 w-4" />
            Download
          </a>
        </div>
      )}
    </section>
  )
}
