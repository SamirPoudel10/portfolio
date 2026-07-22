import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, FlaskConical, Users } from 'lucide-react'
import { ResearchProjectService } from '../../lib/services'
import { BlocksContentRenderer } from '../-components/BlocksContentRenderer'

export const Route = createFileRoute('/research/$slug')({
  loader: async ({ params }) => {
    const project = await ResearchProjectService.getBySlug(params.slug)
    if (!project) throw notFound()
    return project
  },
  component: ResearchDetailPage,
})

function ResearchDetailPage() {
  const project = Route.useLoaderData()

  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        to="/research"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All research
      </Link>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <FlaskConical className="h-5 w-5 text-primary" />
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {project.role.replace('-', ' ')}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              project.statusProject === 'ongoing'
                ? 'bg-accent/15 text-accent'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            {project.statusProject}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">{project.title}</h1>
        <p className="mt-2 text-base font-medium text-primary">{project.fundingAgency}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {new Date(project.startDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} —{' '}
          {new Date(project.endDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
      </header>

      <section className="mt-10">
        <p className="text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <BlocksContentRenderer content={project.description} className="mt-4" />
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Users className="h-5 w-5 text-primary" />
          Collaborators
        </h2>
        <ul className="mt-4 space-y-3">
          {project.collaborators.map((person) => (
            <li
              key={person.id}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
            >
              <div>
                <p className="font-medium text-foreground">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.affiliation}</p>
              </div>
              <span className="rounded-full bg-muted px-3 py-0.5 text-xs font-semibold text-muted-foreground">
                {person.role}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {project.externalLink ? (
        <div className="mt-10 border-t border-border pt-8">
          <a
            href={project.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            External project page
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </article>
  )
}
