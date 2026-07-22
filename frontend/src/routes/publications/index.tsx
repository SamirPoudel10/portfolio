import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, ExternalLink, Filter, Quote } from 'lucide-react'
import type { CoAuthor } from '../../types/sharedComponent'
import type { PublicationType } from '../../types/publication'
import { PublicationService } from '../../lib/services'
import { BlocksContentRenderer } from '../-components/BlocksContentRenderer'

const PUBLICATION_TYPES: { value: PublicationType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'journal', label: 'Journal' },
  { value: 'conference', label: 'Conference' },
  { value: ' book-chapter', label: 'Book chapter' },
  { value: 'patent', label: 'Patent' },
  { value: 'thesis', label: 'Thesis' },
  { value: ' preprint', label: 'Preprint' },
]

function formatAuthors(authors: CoAuthor[] | null | undefined): string {
  if (!authors?.length) return 'Unknown authors'
  return authors
    .map((author) => (author.isSelf ? `${author.name}*` : author.name))
    .join(', ')
}

function formatVenue(pub: {
  journalOrCOnference?: string
  volume?: string
  issu?: string
  pages?: string
}): string {
  const parts = [
    pub.journalOrCOnference,
    pub.volume ? `Vol. ${pub.volume}` : null,
    pub.issu ? `Issue ${pub.issu}` : null,
    pub.pages ? `pp. ${pub.pages}` : null,
  ].filter(Boolean)
  return parts.join(', ')
}

export const Route = createFileRoute('/publications/')({
  validateSearch: (search: Record<string, unknown>) => ({
    type: (search.type as string) || 'all',
  }),
  loader: () => PublicationService.getAll(),
  component: PublicationsPage,
})

function PublicationsPage() {
  const { type } = Route.useSearch()
  const publications = Route.useLoaderData()
  const activeType = type as PublicationType | 'all'

  const filtered =
    activeType === 'all'
      ? publications
      : publications.filter((pub) => pub.type === activeType)

  const sorted = [...filtered].sort((a, b) => (b.year ?? 0) - (a.year ?? 0))

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Publications</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Research publications & papers
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Peer-reviewed journal articles, conference papers, and preprints spanning power systems,
          renewable grid integration, microgrids, and high-voltage electrical engineering.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-2">
        <Filter className="mr-1 h-4 w-4 text-muted-foreground" aria-hidden />
        {PUBLICATION_TYPES.map(({ value, label }) => (
          <Link
            key={value}
            to="/publications"
            search={{ type: value }}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            activeProps={{
              className:
                'rounded-full border border-primary bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary',
            }}
            activeOptions={{ exact: true }}
          >
            {label}
          </Link>
        ))}
      </div>

      {sorted.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          No publications found for this type.
        </p>
      ) : (
        <div className="space-y-6">
          {sorted.map((pub) => (
            <article
              key={pub.documentId ?? pub.slug}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {pub.type ? (
                      <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                        {pub.type.trim()}
                      </span>
                    ) : null}
                    {pub.featured ? (
                      <span className="rounded-full bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground">
                        Featured
                      </span>
                    ) : null}
                    {pub.year ? (
                      <span className="text-sm font-medium text-muted-foreground">{pub.year}</span>
                    ) : null}
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-foreground">{pub.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{formatAuthors(pub.authors)}</p>
                  {formatVenue(pub) ? (
                    <p className="mt-1 text-sm italic text-muted-foreground">{formatVenue(pub)}</p>
                  ) : null}

                  {pub.abstract?.length ? (
                    <div className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      <BlocksContentRenderer content={pub.abstract} variant="compact" />
                    </div>
                  ) : null}

                  {pub.keywords?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {pub.keywords.map((kw) => (
                        <span
                          key={kw.id}
                          className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {kw.label}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2 text-right">
                  {typeof pub.citationCount === 'number' ? (
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                      <Quote className="h-4 w-4" />
                      {pub.citationCount} citations
                    </div>
                  ) : null}
                  <div className="flex gap-2">
                    <Link
                      to="/publications/$slug"
                      params={{ slug: pub.slug }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
                    >
                      Details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {pub.url ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
