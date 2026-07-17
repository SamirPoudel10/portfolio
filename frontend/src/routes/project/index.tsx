import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { mockEngineeringWorks, mockResearchProjects } from '../../data/data' // adjust path to your data.ts

export const Route = createFileRoute('/project/')({
  component: Projects,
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

type SortOption = 'featured' | 'newest' | 'oldest'

const SORT_LABEL: Record<SortOption, string> = {
  featured: 'Featured',
  newest: 'Newest first',
  oldest: 'Oldest first',
}

// ---------------------------------------------------------------------------
// Derived content
// ---------------------------------------------------------------------------

const ENGINEERING_WORKS = mockEngineeringWorks.map((work) => ({
  id: work.documentId,
  title: work.title,
  category: work.category,
  summary: work.summary,
  description: blocksToText(work.description),
  techStack: work.techStack.map((t) => t.label),
  role: work.role,
  coverImage: work.coverImage?.url ?? work.images?.[0]?.url,
  repoUrl: work.repoUrl,
  demoUrl: work.demoUrl,
  schematicUrl: work.schematic?.url,
  completedYear: new Date(work.completedDate).getFullYear(),
  completedDate: new Date(work.completedDate).getTime(),
  isOngoing: work.isOngoing,
  featured: work.featured,
}))

const WORK_CATEGORIES = ['All', ...Array.from(new Set(ENGINEERING_WORKS.map((w) => w.category)))]

const RESEARCH_PROJECT_COUNT = mockResearchProjects.length
const RESEARCH_ONGOING_COUNT = mockResearchProjects.filter((p) => p.statusProject === 'ongoing').length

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

function Projects() {
  return (
    <div className="min-h-screen bg-background">
      <EngineeringWorksSection />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Top tab-style nav between the two project types
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Professional call-to-action for the Research Projects page
// ---------------------------------------------------------------------------

function ProjectTypeNav() {
  return (
    <div className="flex items-center">
      <Link
        to="/researchProject"
        className="group flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs text-muted-foreground transition-all hover:border-primary hover:text-foreground"
      >
        <span>View Research Projects</span>
        <span className="text-primary transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Filter/sort bar
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
function EngineeringWorksSection() {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sort, setSort] = useState<SortOption>('featured')

  const filtered = useMemo(() => {
    const byCategory =
      categoryFilter === 'All' ? ENGINEERING_WORKS : ENGINEERING_WORKS.filter((w) => w.category === categoryFilter)
    return sortByOption(byCategory, sort, (w) => w.completedDate)
  }, [categoryFilter, sort])

  return (
    <section  className="px-8 pt-10 pb-20 sm:px-14 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Aligning SectionHeading and ProjectTypeNav on the same line */}
        <div className="mb-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading  title="Engineering works" />
          <ProjectTypeNav />
        </div>

        <FilterBar
          filterOptions={WORK_CATEGORIES}
          activeFilter={categoryFilter}
          onFilterChange={setCategoryFilter}
          sort={sort}
          onSortChange={setSort}
          resultCount={filtered.length}
        />

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((work) => (
              <EngineeringWorkCard key={work.id} work={work} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No builds match this filter.</p>
        )}
      </div>
    </section>
  )
}

function EngineeringWorkCard({ work }: { work: (typeof ENGINEERING_WORKS)[number] }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary">
      {work.coverImage && (
        <div className="aspect-[21/9] w-full overflow-hidden bg-border">
          <img
            src={work.coverImage}
            alt={work.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[0.62rem] tracking-wide text-primary uppercase">{work.category}</span>
          <span className="font-mono text-[0.62rem] text-muted-foreground">
            {work.isOngoing ? 'In progress' : work.completedYear}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-lg leading-snug text-foreground">{work.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted-foreground">{work.summary}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {work.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.58rem] tracking-wide text-muted-foreground uppercase"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-3 font-mono text-xs">
          {work.repoUrl && (
            <a href={work.repoUrl} className="text-foreground transition-colors hover:text-primary">
              Code →
            </a>
          )}
          {work.demoUrl && (
            <a href={work.demoUrl} className="text-foreground transition-colors hover:text-primary">
              Demo →
            </a>
          )}
          {work.schematicUrl && (
            <a href={work.schematicUrl} className="text-foreground transition-colors hover:text-primary">
              Schematic →
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
// ---------------------------------------------------------------------------
// Link-out card to the separate Research Projects page
// ---------------------------------------------------------------------------

function SectionHeading({ title }: {  title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <h2 className="font-serif text-3xl text-foreground">{title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  )
}