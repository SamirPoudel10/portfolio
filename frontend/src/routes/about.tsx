import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Compass, Layers, MapPin, Users } from 'lucide-react'
import { AwardService, EducationService } from '../lib/services'
import { formatProfileLocation } from '../lib/locationUtils'
import { getStrapiMediaAlt, getStrapiMediaUrl } from '../lib/mediaUtils'
import { useProfile } from '../lib/useProfile'
import { BlocksContentRenderer } from './-components/BlocksContentRenderer'
import { CvSection } from './-components/CvSection'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/about')({
  loader: () =>
    Promise.all([EducationService.getAll(), AwardService.getAll()]).then(
      ([education, awards]) => ({ education, awards }),
    ),
  component: AboutPage,
})

const philosophyIcons = [Compass, Layers, Users, ArrowRight]

function AboutPage() {
  const profile = useProfile()
  const { education, awards } = Route.useLoaderData()
  const engineeringPhilosophy = profile?.engineeringPhilosophy ?? []
  const skillGroups = profile?.skillGroups ?? []
  const locationLabel = formatProfileLocation(profile?.location)
  const heroImageUrl = getStrapiMediaUrl(profile?.heroImage ?? profile?.profileImage)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-20 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className={heroImageUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <SectionHeading
            eyebrow="About"
            title={`Hi, I'm ${profile?.fullName.split(' ')[0] ?? 'there'}`}
            description={profile?.shortBio ?? ''}
          />

          {locationLabel ? (
            <p className="-mt-6 mb-8 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              {locationLabel}
            </p>
          ) : null}

          <div className="mt-6">
            {profile?.bio?.length ? <BlocksContentRenderer content={profile.bio} /> : null}
          </div>
        </div>

        {heroImageUrl ? (
          <div className="lg:col-span-5 flex justify-center lg:sticky lg:top-24">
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

      <section className="mb-20">
        <SectionHeading
          eyebrow="Philosophy"
          title="How I approach engineering"
          description="Principles that guide architecture decisions, team culture, and delivery."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {engineeringPhilosophy.map((point, index) => {
            const Icon = philosophyIcons[index] ?? Compass
            return (
              <article
                key={point.id}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mb-20">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Formal training in electrical engineering and power systems fundamentals."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((entry) => (
            <article
              key={entry.documentId}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {entry.degreeLabel} · {entry.degree}
              </p>
              <h3 className="mt-2 text-lg font-bold text-foreground">{entry.field}</h3>
              <p className="mt-1 font-medium text-foreground">{entry.institution}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {new Date(entry.startYear).getFullYear()} — {new Date(entry.endYear).getFullYear()}
              </p>
              <BlocksContentRenderer content={entry.description} variant="compact" className="mt-3" />
            </article>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards & honors"
          description="Industry and research recognition for engineering leadership and technical contributions."
        />

        <div className="space-y-4">
          {awards.map((award) => (
            <article
              key={award.documentId}
              className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <h3 className="font-bold text-foreground">{award.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {award.issuingOrganizatoin} · {award.year}
                </p>
                {award.description ? (
                  <BlocksContentRenderer content={award.description} variant="compact" className="mt-2" />
                ) : null}
              </div>
              {award.category ? (
                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  {award.category}
                </span>
              ) : null}
            </article>
          ))}
        </div>
      </section>
     <section>
        <SectionHeading
          eyebrow="Expertise"
          title="Core technical skills & tooling"
          description="Technologies, simulation tools, and standards I use to design, analyze, and operate electrical power systems."
        />
         {skillGroups && 
        <div className="grid gap-6 lg:grid-cols-2">
          
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-foreground">{group.category}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
              
            </div>
          ))}
        </div>
 }

      </section>
      
      <div id="cv">
        <CvSection variant="embed" className="mb-16" />
      </div>

      <div className="mt-16 flex flex-col items-start gap-4 rounded-xl border border-primary/20 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">Interested in working together?</p>
          <p className="mt-1 text-sm text-muted-foreground">
            I am open to electrical engineering consulting, power system design, and technical advisory engagements.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get in Touch
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
