import { createFileRoute } from '@tanstack/react-router'
import { Briefcase, MapPin } from 'lucide-react'
import { ExperienceService } from '../lib/services'
import { BlocksContentRenderer } from './-components/BlocksContentRenderer'
import { CvSection } from './-components/CvSection'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/experience')({
  loader: () => ExperienceService.getAll(),
  component: ExperiencePage,
})

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function ExperiencePage() {
  const experiences = Route.useLoaderData()
  const sorted = [...experiences].sort((a, b) => a.order - b.order)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Career timeline"
        description="Electrical engineering roles where I've led power system designs, managed technical teams, and executed major engineering projects."
      />

      <div className="relative">
        <div className="absolute bottom-0 left-[19px] top-0 w-px bg-border md:left-1/2 md:-translate-x-px" aria-hidden />

        <ol className="space-y-12">
          {sorted.map((role, index) => (
            <li
              key={role.documentId}
              className={`relative flex flex-col md:flex-row ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="hidden w-1/2 md:block" />

              <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background md:left-1/2 md:-translate-x-1/2">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>

              <article
                className={`ml-14 w-full rounded-xl border border-border bg-card p-6 shadow-sm md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:mr-8 md:text-right' : 'md:ml-8'
                }`}
              >
                <div className={`flex flex-wrap items-center gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    {role.type}
                  </span>
                  {role.isCurrent ? (
                    <span className="rounded-full bg-accent/15 px-3 py-0.5 text-xs font-semibold text-accent">
                      Current
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-xl font-bold text-foreground">{role.title}</h3>
                <p className="mt-1 text-base font-semibold text-primary">{role.organization}</p>

                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground md:justify-end">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {role.location.city}, {role.location.country} ·{' '}
                    {formatDate(role.startDate)} — {role.isCurrent ? 'Present' : formatDate(role.endDate)}
                  </span>
                </p>

                <BlocksContentRenderer content={role.description} variant="compact" className="mt-4" />

                {'impactMetrics' in role && Array.isArray(role.impactMetrics) && role.impactMetrics.length > 0 ? (
                  <div className={`mt-5 grid gap-3 sm:grid-cols-2 ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                    {role.impactMetrics.map((metric: { label: string; value: string }) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-border bg-muted/40 px-4 py-3"
                      >
                        <p className="text-lg font-bold text-foreground">{metric.value}</p>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>

      <CvSection variant="section" className="mt-16" />
    </div>
  )
}
