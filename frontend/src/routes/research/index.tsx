import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  FileText,
  FlaskConical,
  GraduationCap,
  Users,
} from 'lucide-react'
import {
  CourseService,
  PublicationService,
  ResearchProjectService,
  SupervisionService,
} from '../../lib/services'
import { SectionHeading } from '../-components/SectionHeading'

export const Route = createFileRoute('/research/')({
  loader: () =>
    Promise.all([
      ResearchProjectService.getAll(),
      PublicationService.getAll(),
      CourseService.getAll(),
      SupervisionService.getAll(),
    ]).then(([researchProjects, publications, courses, supervisions]) => ({
      researchProjects,
      publications,
      courses,
      supervisions,
    })),
  component: ResearchHubPage,
})

function ResearchHubPage() {
  const { researchProjects, publications, courses, supervisions } = Route.useLoaderData()

  const academicLinks = [
    {
      to: '/publications' as const,
      search: { type: 'all' as const },
      label: 'Publications',
      description: `${publications.length} peer-reviewed papers and preprints`,
      icon: FileText,
    },
    {
      to: '/courses' as const,
      label: 'Courses',
      description: `${courses.length} graduate and undergraduate courses taught`,
      icon: GraduationCap,
    },
    {
      to: '/supervision' as const,
      label: 'Supervision',
      description: `${supervisions.length} students supervised across degree levels`,
      icon: Users,
    },
  ]

  const featured = researchProjects.filter((p) => p.featured)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Research and Academia"
        title="Research portfolio"
        description="Funded research projects, publications, teaching, and student supervision spanning power systems, renewable grid integration, microgrids, and smart control systems."
      />

      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {academicLinks.map((link) => {
          const Icon = link.icon
          return (
            <Link
              key={link.label}
              to={link.to}
              {...('search' in link ? { search: link.search } : {})}
              className="flex h-full flex-col rounded-xl border border-border bg-card p-5"
            >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground group-hover:text-primary">{link.label}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{link.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Explore
                  <ArrowRight className="h-4 w-4" />
                </span>
            </Link>
          )
        })}
      </div>

      <SectionHeading
        eyebrow="Projects"
        title="Research projects"
        description="Funded research spanning power grid stability, renewable energy integration, microgrid controls, and high-voltage protection."
      />

      <div className="space-y-6">
        {featured.map((project) => (
          <article
            key={project.slug}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <FlaskConical className="h-4 w-4 text-primary" />
                  <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    {project.role.replace('-', ' ')}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      project.statusProject === 'ongoing'
                        ? 'bg-accent/15 text-accent'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {project.statusProject}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-foreground">{project.title}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {project.fundingAgency} ·{' '}
                  {new Date(project.startDate).getFullYear()} —{' '}
                  {new Date(project.endDate).getFullYear()}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
              </div>

              <Link
                to="/research/$slug"
                params={{ slug: project.slug }}
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary"
              >
                View project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
