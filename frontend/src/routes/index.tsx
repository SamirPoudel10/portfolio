import { createFileRoute } from '@tanstack/react-router'
import { mockProfile, mockExperiences, mockPublications, mockResearchProjects, mockAwards } from "../data/data" // adjust path to your data.ts

export const Route = createFileRoute('/')({
  component: Index,
})

// Height of the fixed navbar rendered in __root.tsx. Bump this to match your
// navbar's real height — everything below (sticky sidebar offset, section
// scroll-margin, top page padding) derives from this one value.

// ---------------------------------------------------------------------------
// Helpers — pull plain text out of Strapi's BlocksContent (array of
// paragraph blocks) and format dates.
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
// Derived content from mockDatabase — swap these for live Strapi queries
// (ProfileService / ExperienceService / PublicationService / etc.) later.
// ---------------------------------------------------------------------------

const profile = mockProfile

const PROFILE = {
  name: profile.fullName,
  title: profile.title,
  location: profile.officeLocation,
  focus: profile.researchInterests.map((r) => r.label),
  summary: profile.shortBio,
  bio: blocksToText(profile.bio),
  email: profile.email,
  socials: profile.socialLinks.map((s) => ({
    label: s.platform.charAt(0).toUpperCase() + s.platform.slice(1),
    href: s.url,
  })),
}

// Unique collaborators across research projects, for the stats strip.
const uniqueCollaborators = new Set(
  mockResearchProjects.flatMap((p) => p.collaborators.map((c) => c.name))
)

const STATS = [
  { value: `${mockResearchProjects.length}+`, label: 'Projects' },
  { value: `${mockPublications.length}`, label: 'Publications' },
  { value: `${uniqueCollaborators.size}`, label: 'Collaborators' },
  { value: `${mockAwards.length}`, label: 'Awards' },
]

const EXPERIENCE = [...mockExperiences]
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  .map((exp) => ({
    when: `${formatYear(exp.startDate)} — ${exp.isCurrent ? 'Present' : formatYear(exp.endDate)}`,
    title: exp.title,
    org: exp.organization,
  }))

// "Selected work" = publications + research projects, newest first.
const WORK = [
  ...mockPublications.map((pub) => ({
    tag: pub.type,
    title: pub.title,
    meta: `${pub.year} · ${pub.journalOrCOnference}`,
    sortYear: pub.year,
  })),
  ...mockResearchProjects.map((proj) => ({
    tag: 'Research',
    title: proj.title,
    meta: `${new Date(proj.startDate).getFullYear()} · ${proj.fundingAgency}`,
    sortYear: new Date(proj.startDate).getFullYear(),
  })),
].sort((a, b) => b.sortYear - a.sortYear)

// ---------------------------------------------------------------------------

function Index() {
  return (
    <div
      className="min-h-screen bg-background pt-[var(--nav-h)] lg:grid lg:grid-cols-[340px_1fr]"
      
    >
      <Sidebar />
      <main className="lg:col-start-2">
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Sidebar — identity and contact only. Site-wide navigation already lives in
// the fixed navbar rendered from __root.tsx, so this panel doesn't duplicate
// it. Sticky offset starts just below the navbar.
// ---------------------------------------------------------------------------

function Sidebar() {
  return (
    <aside className="border-b border-border px-8 py-12 lg:sticky lg:top-[var(--nav-h)] lg:flex lg:h-[calc(100vh-var(--nav-h))] lg:flex-col lg:justify-between lg:border-b-0 lg:border-r lg:py-16">
      <div>
        <p className="font-mono text-xs tracking-widest text-primary uppercase">{PROFILE.location}</p>
        <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-foreground">{PROFILE.name}</h1>
        <p className="mt-2 text-base text-muted-foreground">{PROFILE.title}</p>

        <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">{PROFILE.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {PROFILE.focus.map((f) => (
            <span
              key={f}
              className="rounded-full border border-border px-3 py-1 font-mono text-[0.68rem] tracking-wide text-muted-foreground uppercase"
            >
              {f}
            </span>
          ))}
        </div>
        <a
        
          href={`mailto:${PROFILE.email}`}
          className="mt-8 inline-block rounded-md bg-primary px-5 py-2.5 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
        >
          Get in touch
        </a>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground lg:mt-0">
        {PROFILE.socials.map((s, i) => (
          <span key={s.label} className="flex items-center gap-3">
            {i > 0 && <span className="text-border">·</span>}
            <a href={s.href} className="hover:text-foreground">
              {s.label}
            </a>
          </span>
        ))}
        <span className="text-border">·</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </aside>
  )
}

// ---------------------------------------------------------------------------

function About() {
  return (
    <section id="about" className="scroll-mt-[var(--nav-h)] px-8 py-20 sm:px-14 lg:py-24">
      <SectionHeading num="01" title="About" />
      <p className="max-w-2xl text-lg leading-relaxed text-foreground">{PROFILE.bio}</p>

      <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-card px-6 py-7">
            <div className="font-serif text-3xl text-accent">{s.value}</div>
            <div className="mt-1 font-mono text-[0.68rem] tracking-wide text-muted-foreground uppercase">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-[var(--nav-h)] border-t border-border px-8 py-20 sm:px-14 lg:py-24">
      <SectionHeading num="02" title="Experience" />

      <ol className="max-w-2xl divide-y divide-border">
        {EXPERIENCE.map((item) => (
          <li key={item.title} className="grid grid-cols-[140px_1fr] gap-6 py-6 first:pt-0 last:pb-0">
            <p className="font-mono text-xs tracking-wide text-primary">{item.when}</p>
            <div>
              <p className="text-base font-medium text-foreground">{item.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{item.org}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-[var(--nav-h)] border-t border-border px-8 py-20 sm:px-14 lg:py-24">
      <SectionHeading num="03" title="Selected work" />

      <ul className="max-w-3xl divide-y divide-border">
        {WORK.map((item, i) => (
          <li key={item.title}>
              <a
              href="#"
              className="group grid grid-cols-[32px_1fr_auto] items-center gap-6 py-6 transition-colors first:pt-0 last:pb-0 hover:bg-card"
            >
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="font-mono text-[0.68rem] tracking-wide text-accent uppercase">{item.tag}</span>
                <p className="mt-1 text-base leading-snug text-foreground">{item.title}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{item.meta}</p>
              </span>
              <span className="justify-self-end text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-[var(--nav-h)] border-t border-border px-8 py-20 sm:px-14 lg:py-24">
      <SectionHeading num="04" title="Contact" />
      <h3 className="max-w-xl font-serif text-3xl leading-snug text-foreground">
        Let&apos;s talk about work or collaboration.
      </h3>
      <a
        href={`mailto:${PROFILE.email}`}
        className="mt-6 inline-block rounded-md bg-primary px-6 py-3 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
      >
        {PROFILE.email}
      </a>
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