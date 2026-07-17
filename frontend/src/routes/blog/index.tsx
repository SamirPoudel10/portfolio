import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { mockBlogs } from '../../data/data' // adjust path to your data.ts
import type { Blog } from '../../types/blog' // adjust path to your Blog type

export const Route = createFileRoute('/blog/')({
  component: BlogIndex,
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatDate(timestamp: number): string {
  if (!timestamp) return ''
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// ---------------------------------------------------------------------------
// Derived content
// ---------------------------------------------------------------------------

const BLOG_POSTS = mockBlogs.map((post: Blog) => ({
  id: post.documentId,
  title: post.title ?? 'Untitled',
  slug: post.slug ?? '',
  excerpt: post.excerpt ?? '',
  coverImage: post.coverImage?.url,
  categories: (post.blog_categories ?? []).map((c) => c.name).filter((n): n is string => Boolean(n)),
  tags: (post.tags ?? []).map((t) => t.label),
  publishedDate: post.publishedDate
    ? new Date(post.publishedDate).getTime()
    : post.publishedAt
      ? new Date(post.publishedAt).getTime()
      : 0,
  readingTime: post.readingTIme,
  featured: post.featured ?? false,
  viewCount: post.viewCount ?? 0,
}))

const BLOG_CATEGORIES = [
  'All',
  ...Array.from(new Set(BLOG_POSTS.flatMap((p) => p.categories))),
]

// ---------------------------------------------------------------------------

function BlogIndex() {
  return (
    <div className="min-h-screen bg-background">
      <BlogSection />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Search + category filter bar
// ---------------------------------------------------------------------------

function BlogFilterBar({
  query,
  onQueryChange,
  categoryFilter,
  onCategoryChange,
  resultCount,
}: {
  query: string
  onQueryChange: (val: string) => void
  categoryFilter: string
  onCategoryChange: (val: string) => void
  resultCount: number
}) {
  return (
    <div className="mb-8 flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <svg
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-md border border-border bg-card py-2 pr-3 pl-9 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-md border border-border bg-card px-3 py-2 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
        >
          {BLOG_CATEGORIES.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? 'All Categories' : opt}
            </option>
          ))}
        </select>

        <span className="font-mono text-xs text-muted-foreground sm:ml-auto">
          {resultCount} result{resultCount === 1 ? '' : 's'}
        </span>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

function BlogSection() {
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const filtered = useMemo(() => {
    const byCategory =
      categoryFilter === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.categories.includes(categoryFilter))

    const q = query.trim().toLowerCase()
    const byQuery = q
      ? byCategory.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        )
      : byCategory

    return [...byQuery].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return b.publishedDate - a.publishedDate
    })
  }, [query, categoryFilter])

  return (
    <section className="px-8 pt-10 pb-20 sm:px-14 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Blogs" subtitle="Read articles and insights from the club" />

        <BlogFilterBar
          query={query}
          onQueryChange={setQuery}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          resultCount={filtered.length}
        />

        {filtered.length > 0 ? (
          <div className="flex flex-col divide-y divide-border">
            {filtered.map((post) => (
              <BlogListItem key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No blogs found.</p>
        )}
      </div>
    </section>
  )
}

function BlogListItem({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-start"
    >
      {post.coverImage && (
        <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-lg bg-border sm:w-56">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.62rem] tracking-wide text-primary uppercase">
            {post.categories[0] ?? 'General'}
          </span>
          <span className="font-mono text-[0.62rem] text-muted-foreground">
            {formatDate(post.publishedDate)}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted-foreground">{post.excerpt}</p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.58rem] tracking-wide text-muted-foreground uppercase"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-3 font-mono text-xs text-muted-foreground">
            {post.readingTime != null && <span>{post.readingTime} min read</span>}
            <span>·</span>
            <span>{post.viewCount} views</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-baseline gap-4">
        <h2 className="font-serif text-3xl text-foreground">{title}</h2>
        <div className="h-px flex-1 bg-border" />
      </div>
      {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  )
}