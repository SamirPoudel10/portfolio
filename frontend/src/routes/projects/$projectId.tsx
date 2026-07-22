import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, Images, Layers } from 'lucide-react'
import { EngineeringWorkService } from '../../lib/services'
import { getStrapiMediaAlt, getStrapiMediaUrl } from '../../lib/mediaUtils'
import { BlocksContentRenderer } from '../-components/BlocksContentRenderer'
import { ProjectCoverImage } from '../-components/ProjectCoverImage'
import { ProjectSchematic } from '../-components/ProjectSchematic'

export const Route = createFileRoute('/projects/$projectId')({
  loader: async ({ params }) => {
    const project = await EngineeringWorkService.getBySlug(params.projectId)
    if (!project) throw notFound()
    return project
  },
  component: ProjectDetailPage,
})

function ProjectDetailPage() {
  const project = Route.useLoaderData()

  return (
    <article className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        to="/projects"
        search={{ category: 'all' }}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All projects
      </Link>

      {project.coverImage ? (
        <ProjectCoverImage
          media={project.coverImage}
          alt={project.title}
          className="mb-10 rounded-xl border border-border"
          size="detail"
          priority
        />
      ) : null}

      <header className="mb-12 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2">
          {project.project_category ? (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {project.project_category.name}
            </span>
          ) : null}
          {project.featured ? (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Featured
            </span>
          ) : null}
          {project.isOngoing ? (
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              Ongoing
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-medium text-primary">{project.role}</p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
      </header>

      <section className="mb-12 max-w-4xl">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Layers className="h-5 w-5 text-primary" />
          Project details
        </h2>
        <BlocksContentRenderer content={project.description} className="mt-4" />
      </section>

      <ProjectSchematic schematic={project.schematic} projectTitle={project.title} />

      {project.images?.length > 0 ? (
        <section className="mb-12">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <Images className="h-5 w-5 text-primary" />
            Gallery
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.map((image) => {
              const src = getStrapiMediaUrl(image)
              if (!src) return null

              return (
                <figure
                  key={image.id}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={src}
                      alt={getStrapiMediaAlt(image, project.title)}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {image.caption ? (
                    <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                      {image.caption}
                    </figcaption>
                  ) : null}
                </figure>
              )
            })}
          </div>
        </section>
      ) : null}

      <section className="max-w-4xl">
        <h2 className="text-xl font-bold text-foreground">Tech stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech.id}
              className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
            >
              {tech.label}
            </span>
          ))}
        </div>
      </section>
    </article>
  )
}
