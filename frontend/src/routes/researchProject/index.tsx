import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { mockResearchProjects } from '../../data/data'

export const Route = createFileRoute('/researchProject/')({
  component: ResearchProjects,
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function blocksToText(blocks?: { children?: { text?: string }[] }[]): string {
  if (!blocks || blocks.length === 0) return ''
  return blocks
    .map((block) => block.children?.map((c) => c.text ?? '').join('') ?? '')
    .join(' ')
}

const STATUS_LABEL: Record<string, string> = {
  ongoing: 'Ongoing',
  completed: 'Completed',
  'on-hold': 'On hold',
}

type SortOption = 'featured' | 'newest' | 'oldest'

const SORT_LABEL: Record<SortOption, string> = {
  featured: 'Featured',
  newest: 'Newest first',
  oldest: 'Oldest first',
}

// ---------------------------------------------------------------------------
// Derived content
// ---------------------------------------------------------------------------

const publicationCountByProjectId = mockResearchProjects.reduce<Record<string, number>>((acc, proj) => {
  acc[proj.documentId] = proj.publications?.length ?? 0
  return acc
}, {})

const RESEARCH_PROJECTS = mockResearchProjects.map((proj) => ({
  id: proj.documentId,
  title: proj.title,
  summary: proj.summary,
  description: blocksToText(proj.description),
  status: STATUS_LABEL[proj.statusProject] ?? proj.statusProject,
  role: proj.role,
  fundingAgency: proj.fundingAgency,
  startYear: new Date(proj.startDate).getFullYear(),
  startDate: new Date(proj.startDate).getTime(),
  endYear: proj.endDate ? new Date(proj.endDate).getFullYear() : undefined,
  collaborators: proj.collaborators.map((c) => c.name),
  images: proj.images?.map((img) => img.url) ?? [],
  externalLink: proj.externalLink,
  featured: proj.featured,
  publicationCount: publicationCountByProjectId[proj.documentId] ?? 0,
}))

const RESEARCH_STATUSES = ['All', ...Array.from(new Set(RESEARCH_PROJECTS.map((p) => p.status)))]

function sortByOption<T extends { featured: boolean }>(
  items: T[],
  sort: SortOption,
  dateKey: (item: T) => number
): T[] {
  const copy = [...items]
  if (sort === 'featured') return copy.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  if (sort === 'newest') return copy.sort((a, b) => dateKey(b) - dateKey(a))
  return copy.sort((a, b) => dateKey(a) - dateKey(b))
}

// ---------------------------------------------------------------------------

function ResearchProjects() {
  return (
    <div className="min-h-screen bg-background">
      <ResearchProjectsSection />
    </div>
  )
}

function ProjectTypeNav() {
  return (
    <div className="flex items-center">
      <Link
        to="/project"
        className="group flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs text-muted-foreground transition-all hover:border-primary hover:text-foreground"
      >
        <span className="text-primary transition-transform group-hover:-translate-x-1">←</span>
        <span>Back to engineering works</span>
      </Link>
    </div>
  )
}

function FilterBar({
  filterOptions,
  activeFilter,
  onFilterChange,
  sort,
  onSortChange,
  resultCount,
}: {
  filterOptions: string[]
  activeFilter: string
  onFilterChange: (val: string) => void
  sort: SortOption
  onSortChange: (val: SortOption) => void
  resultCount: number
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onFilterChange(opt)}
            className={`rounded-full border px-3 py-1 font-mono text-[0.68rem] tracking-wide uppercase transition-colors ${
              activeFilter === opt
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-muted-foreground">
          {resultCount} result{resultCount === 1 ? '' : 's'}
        </span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
        >
          {(Object.keys(SORT_LABEL) as SortOption[]).map((key) => (
            <option key={key} value={key}>
              {SORT_LABEL[key]}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

function ResearchProjectsSection() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [sort, setSort] = useState<SortOption>('featured')

  const filtered = useMemo(() => {
    const byStatus =
      statusFilter === 'All' ? RESEARCH_PROJECTS : RESEARCH_PROJECTS.filter((p) => p.status === statusFilter)
    return sortByOption(byStatus, sort, (p) => p.startDate)
  }, [statusFilter, sort])

  return (
    <section className="px-8 pt-10 pb-20 sm:px-14 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading title="Research projects" />
          <ProjectTypeNav />
        </div>

        <FilterBar
          filterOptions={RESEARCH_STATUSES}
          activeFilter={statusFilter}
          onFilterChange={setStatusFilter}
          sort={sort}
          onSortChange={setSort}
          resultCount={filtered.length}
        />

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No projects match this filter.</p>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: (typeof RESEARCH_PROJECTS)[number] }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary">
      {project.images[0] && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-border">
          <img
            src={project.images[0]}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[0.68rem] tracking-wide text-primary uppercase">
            {project.startYear}
            {project.endYear ? ` — ${project.endYear}` : ' — Present'}
          </span>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.6rem] tracking-wide uppercase ${
              project.status === 'Ongoing'
                ? 'border-primary text-primary'
                : 'border-border text-muted-foreground'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl leading-snug text-foreground">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] text-muted-foreground">
          <span>{project.role}</span>
          {project.publicationCount > 0 && (
            <>
              <span className="text-border">·</span>
              <span>
                {project.publicationCount} publication{project.publicationCount === 1 ? '' : 's'}
              </span>
            </>
          )}
          {project.collaborators.length > 0 && (
            <>
              <span className="text-border">·</span>
              <span>
                {project.collaborators.length} collaborator{project.collaborators.length === 1 ? '' : 's'}
              </span>
            </>
          )}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">Funded by {project.fundingAgency}</p>

        {project.externalLink && (
          <a
            href={project.externalLink}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-foreground transition-colors hover:text-primary"
          >
            View project
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        )}
      </div>
    </article>
  )
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <h2 className="font-serif text-3xl text-foreground">{title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  )
}