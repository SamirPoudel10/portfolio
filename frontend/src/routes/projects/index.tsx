import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Filter } from 'lucide-react'
import { EngineeringWorkService, ProjectCategoryService } from '../../lib/services'
import { ProjectCoverImage } from '../-components/ProjectCoverImage'

export const Route = createFileRoute('/projects/')({
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || 'all',
  }),
  loader: () =>
    Promise.all([EngineeringWorkService.getAll(), ProjectCategoryService.getAll()]).then(
      ([projects, categories]) => ({ projects, categories }),
    ),
  component: ProjectsPage,
})

function ProjectsPage() {
  const { category } = Route.useSearch()
  const { projects, categories } = Route.useLoaderData()

  const filtered =
    category === 'all'
      ? projects
      : projects.filter((project) => project.project_category?.slug === category)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Projects</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Engineering portfolio
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Power grid infrastructure, renewable energy systems, microgrids, and electrical engineering work — filter by
          category to explore specific domains.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-2">
        <Filter className="mr-1 h-4 w-4 text-muted-foreground" aria-hidden />
        <Link
          to="/projects"
          search={{ category: 'all' }}
          className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          activeProps={{
            className:
              'rounded-full border border-primary bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary',
          }}
          activeOptions={{ exact: true }}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to="/projects"
            search={{ category: cat.slug }}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            activeProps={{
              className:
                'rounded-full border border-primary bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary',
            }}
            activeOptions={{ exact: true }}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          No projects found in this category.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              {project.coverImage ? (
                <ProjectCoverImage
                  media={project.coverImage}
                  alt={project.title}
                  className="border-b border-border"
                />
              ) : null}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
                  {project.project_category ? (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                      {project.project_category.name}
                    </span>
                  ) : null}
                  {project.isOngoing ? (
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                      Ongoing
                    </span>
                  ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold text-foreground">{project.title}</h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {project.role}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack?.slice(0, 5).map((tech) => (
                    <span
                      key={tech.id}
                      className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: project.slug }}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    View case study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
