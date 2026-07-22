import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, FileText, Quote } from 'lucide-react'
import type { CoAuthor } from '../../types/sharedComponent'
import { getCvFileUrl } from '../../lib/cvUtils'
import { PublicationService } from '../../lib/services'
import { BlocksContentRenderer } from '../-components/BlocksContentRenderer'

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

export const Route = createFileRoute('/publications/$slug')({
  loader: async ({ params }) => {
    const pub = await PublicationService.getBySlug(params.slug)
    if (!pub) throw notFound()
    return pub
  },
  component: PublicationDetailPage,
})

function PublicationDetailPage() {
  const pub = Route.useLoaderData()
  const pdfUrl = getCvFileUrl(pub.pdfFile)

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        to="/publications"
        search={{ type: 'all' }}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All publications
      </Link>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          {pub.type ? (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {pub.type.trim()}
            </span>
          ) : null}
          {pub.featured ? (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Featured
            </span>
          ) : null}
          {pub.year ? (
            <span className="text-sm font-medium text-muted-foreground">{pub.year}</span>
          ) : null}
          {typeof pub.citationCount === 'number' ? (
            <span className="flex items-center gap-1 text-sm font-semibold text-primary">
              <Quote className="h-4 w-4" />
              {pub.citationCount} citations
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">{pub.title}</h1>
        <p className="mt-3 text-base text-muted-foreground">{formatAuthors(pub.authors)}</p>
        {formatVenue(pub) ? (
          <p className="mt-1 text-sm italic text-muted-foreground">{formatVenue(pub)}</p>
        ) : null}

        {pub.authors?.some((author) => author.affiliation) ? (
          <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
            {pub.authors
              .filter((author) => author.affiliation)
              .map((author) => (
                <li key={author.id}>
                  {author.profileUrl ? (
                    <a
                      href={author.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary"
                    >
                      {author.name}
                    </a>
                  ) : (
                    author.name
                  )}
                  {' — '}
                  {author.affiliation}
                </li>
              ))}
          </ul>
        ) : null}
      </header>

      {pub.abstract?.length ? (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-foreground">Abstract</h2>
          <BlocksContentRenderer content={pub.abstract} className="mt-3" />
        </section>
      ) : null}

      {pub.keywords?.length ? (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-foreground">Keywords</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {pub.keywords.map((kw) => (
              <span
                key={kw.id}
                className="rounded-md border border-border bg-muted/50 px-3 py-1 text-sm font-medium text-foreground"
              >
                {kw.label}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {pub.research_projects?.length ? (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-foreground">Related research</h2>
          <ul className="mt-3 space-y-2">
            {pub.research_projects.map((project) => (
              <li key={project.documentId ?? project.slug}>
                <Link
                  to="/research/$slug"
                  params={{ slug: project.slug }}
                  className="text-sm font-medium text-primary hover:text-primary/80"
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {pub.supervisions?.length ? (
        <section className="mt-8">
          <h2 className="text-lg font-bold text-foreground">Related supervision</h2>
          <ul className="mt-3 space-y-2">
            {pub.supervisions.map((supervision) => (
              <li key={supervision.documentId ?? supervision.id} className="text-sm text-muted-foreground">
                {supervision.studentName}
                {supervision.degreeLevel ? ` — ${supervision.degreeLevel}` : ''}
                {supervision.thesisTitle ? `: ${supervision.thesisTitle}` : ''}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-4 border-t border-border pt-8">
        {pub.doi ? (
          <a
            href={`https://doi.org/${pub.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            DOI: {pub.doi}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : null}
        {pdfUrl ? (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <FileText className="h-4 w-4" />
            PDF
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : null}
        {pub.url ? (
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View publication
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
