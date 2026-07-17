import { createFileRoute } from '@tanstack/react-router'
import {
  mockProfile,
  mockEducation,
  mockCourses,
  mockAwards,
} from '../../data/data' // adjust path to your data.ts

export const Route = createFileRoute('/about/')({
  component: About,
})

const NAVBAR_HEIGHT = '4rem'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function blocksToText(blocks?: { children?: { text?: string }[] }[]): string {
  if (!blocks || blocks.length === 0) return ''
  return blocks
    .map((block) => block.children?.map((c) => c.text ?? '').join('') ?? '')
    .join(' ')
}

function formatYear(dateStr?: string): string {
  if (!dateStr) return 'Present'
  return new Date(dateStr).getFullYear().toString()
}

// ---------------------------------------------------------------------------
// Derived content
// ---------------------------------------------------------------------------

const profile = mockProfile

const PROFILE = {
  name: profile.fullName,
  title: profile.title,
  tagLine: profile.tagLine,
  bio: blocksToText(profile.bio),
  focus: profile.researchInterests.map((r) => r.label),
  email: profile.email,
  officeLocation: profile.officeLocation,
  profileImage: profile.profileImage?.url,
  cvUrl: profile.cvFile?.url,
}

const EDUCATION = [...mockEducation]
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  .map((edu) => ({
    when: `${formatYear(edu.startYear)} — ${formatYear(edu.endYear)}`,
    degree: edu.degreeLabel,
    institution: edu.institution,
    location: edu.location?.[0]
      ? `${edu.location[0].city}, ${edu.location[0].country}`
      : undefined,
    description: blocksToText(edu.description),
  }))

const COURSES_TAUGHT = [...mockCourses]
  .sort((a, b) => b.year - a.year)
  .map((c) => ({
    name: c.courseName,
    when: `${c.semester} ${c.year}`,
    level: c.level,
    institution: c.institution,
    isCurrent: c.isCurrent,
    topics: c.topics.map((t) => t.label),
  }))

const AWARDS = [...mockAwards]
  .sort((a, b) => b.year - a.year)
  .map((a) => ({
    title: a.title,
    org: a.issuingOrganizatoin,
    year: a.year,
    category: a.category,
    description: blocksToText(a.description),
  }))

// ---------------------------------------------------------------------------

function About() {
  return (
    <div className="min-h-screen bg-background pt-[var(--nav-h)]" >
      <Hero />
      <Bio />
      <EducationSection />
      <TeachingSection />
      <AwardsSection />
    </div>
  )
}

// ---------------------------------------------------------------------------

function Hero() {
  return (
    <section className="border-b border-border px-8 py-16 sm:px-14 lg:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-8 sm:flex-row sm:items-center">
        {PROFILE.profileImage && (
          <img
            src={PROFILE.profileImage}
            alt={PROFILE.name}
            className="h-28 w-28 shrink-0 rounded-full border border-border object-cover sm:h-32 sm:w-32"
          />
        )}
        <div>
          <p className="font-mono text-xs tracking-widest text-primary uppercase">About</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] text-foreground sm:text-5xl">{PROFILE.name}</h1>
          <p className="mt-2 text-base text-muted-foreground">{PROFILE.title}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground">{PROFILE.tagLine}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                className="inline-block rounded-md bg-primary px-5 py-2.5 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
                download
              >
                Download CV
              </a>
            )}
              <a
              href={`mailto:${PROFILE.email}`}
              className="inline-block rounded-md border border-border px-5 py-2.5 font-mono text-sm font-medium text-foreground transition-colors hover:bg-card"
            >
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bio() {
  return (
    <section id="bio" className="scroll-mt-[var(--nav-h)] border-b border-border px-8 py-20 sm:px-14 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading num="01" title="Bio" />
        <p className="max-w-2xl text-lg leading-relaxed text-foreground">{PROFILE.bio}</p>

        <div className="mt-10 flex flex-wrap gap-2">
          {PROFILE.focus.map((f) => (
            <span
              key={f}
              className="rounded-full border border-border px-3 py-1 font-mono text-[0.68rem] tracking-wide text-muted-foreground uppercase"
            >
              {f}
            </span>
          ))}
        </div>

        {PROFILE.officeLocation && (
          <p className="mt-8 font-mono text-xs text-muted-foreground">{PROFILE.officeLocation}</p>
        )}
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section id="education" className="scroll-mt-[var(--nav-h)] border-b border-border px-8 py-20 sm:px-14 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading num="02" title="Education" />

        <ol className="max-w-2xl divide-y divide-border">
          {EDUCATION.map((item) => (
            <li key={item.degree} className="grid grid-cols-[140px_1fr] gap-6 py-6 first:pt-0 last:pb-0">
              <p className="font-mono text-xs tracking-wide text-primary">{item.when}</p>
              <div>
                <p className="text-base font-medium text-foreground">{item.degree}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.institution}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function TeachingSection() {
  return (
    <section id="teaching" className="scroll-mt-[var(--nav-h)] border-b border-border px-8 py-20 sm:px-14 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading num="03" title="Teaching" />

        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {COURSES_TAUGHT.map((course) => (
            <li key={course.name} className="bg-card px-6 py-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-base font-medium text-foreground">{course.name}</p>
                {course.isCurrent && (
                  <span className="shrink-0 rounded-full border border-primary px-2 py-0.5 font-mono text-[0.6rem] tracking-wide text-primary uppercase">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {course.level} · {course.when}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{course.institution}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {course.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.62rem] tracking-wide text-muted-foreground uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function AwardsSection() {
  return (
    <section id="awards" className="scroll-mt-[var(--nav-h)] px-8 py-20 sm:px-14 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading num="04" title="Awards" />

        <ul className="max-w-2xl divide-y divide-border">
          {AWARDS.map((award) => (
            <li key={award.title} className="grid grid-cols-[80px_1fr] gap-6 py-6 first:pt-0 last:pb-0">
              <p className="font-mono text-xs tracking-wide text-primary">{award.year}</p>
              <div>
                <div className="flex items-baseline gap-2">
                  <p className="text-base font-medium text-foreground">{award.title}</p>
                  <span className="font-mono text-[0.62rem] tracking-wide text-accent uppercase">
                    {award.category}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{award.org}</p>
                {award.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{award.description}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-sm text-primary">{num}</span>
      <h2 className="font-serif text-3xl text-foreground">{title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  )
}