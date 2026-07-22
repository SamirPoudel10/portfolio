import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react'
import { formatProfileLocation } from '../lib/locationUtils'
import { getStrapiMediaAlt, getStrapiMediaUrl } from '../lib/mediaUtils'
import { EngineeringWorkService } from '../lib/services'
import { useProfile } from '../lib/useProfile'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/')({
  loader: () => EngineeringWorkService.getAll(),
  component: HomePage,
})

function HomePage() {
  const profile = useProfile()
  const projects = Route.useLoaderData()
  const featuredProjects = projects.filter((project) => project.featured)
  const locationLabel = formatProfileLocation(profile?.location)
  const heroImageUrl = getStrapiMediaUrl(profile?.heroImage ?? profile?.profileImage)

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className={heroImageUrl ? 'grid gap-12 lg:grid-cols-12 lg:items-center' : 'max-w-4xl'}>
            <div className={heroImageUrl ? 'lg:col-span-7' : 'max-w-4xl'}>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {profile?.fullName ?? 'Anil Kumar Panjiyar'}
              </h1>

              <p className="mt-4 text-xl font-semibold text-primary sm:text-2xl">
                {profile?.title}
              </p>

              {locationLabel ? (
                <p className="mt-3 flex items-center gap-2 text-base text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  {locationLabel}
                </p>
              ) : null}

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {profile?.tagLine}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/projects"
                  search={{ category: 'all' }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Schedule a Conversation
                </Link>
              </div>
            </div>

            {heroImageUrl ? (
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-primary/10 transition-all hover:border-primary/40">
                  <div className="overflow-hidden rounded-xl bg-muted aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                    <img
                      src={heroImageUrl}
                      alt={getStrapiMediaAlt(profile?.heroImage ?? profile?.profileImage, profile?.fullName ?? 'Hero Image')}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Featured Work"
          title="Power systems engineered for reliability, safety, and scale"
          description="A selection of power systems, renewable grid integrations, and high-voltage electrical engineering solutions I've engineered and designed."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col rounded-xl border border-border bg-card"
            >
              <div className="flex flex-wrap items-center gap-2 border-b border-border px-5 py-3">
                  {project.project_category ? (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                      {project.project_category.name}
                    </span>
                  ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech.id}
                      className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>

                <Link
                  to="/projects/$projectId"
                  params={{ projectId: project.slug }}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Read case study
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/projects"
            search={{ category: 'all' }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Explore all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { value: '12+', label: 'Years in electrical engineering' },
              { value: '500+ MW', label: 'Grid power capacity integrated' },
              { value: '40+', label: 'Engineers & technical teams led' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card p-6 text-center"
              >
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
