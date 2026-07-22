import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Clock, Eye, Filter } from 'lucide-react'
import { BlogCategoryService, BlogService } from '../../lib/services'

export const Route = createFileRoute('/blog/')({
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || 'all',
  }),
  loader: () =>
    Promise.all([BlogService.getAll(), BlogCategoryService.getAll()]).then(([blogs, categories]) => ({
      blogs,
      categories,
    })),
  component: BlogIndexPage,
})

function BlogIndexPage() {
  const { category } = Route.useSearch()
  const { blogs, categories } = Route.useLoaderData()

  const filtered =
    category === 'all'
      ? blogs
      : blogs.filter((post) => post.blog_categories.some((cat) => cat.slug === category))

  const sorted = [...filtered].sort((a, b) => {
    if (a.pinnedOrder && b.pinnedOrder) return a.pinnedOrder - b.pinnedOrder
    return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Blog</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Engineering insights & architecture notes
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Technical writing on power systems, renewable grid integration, smart grid controls, and electrical engineering leadership from real-world project experience.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-2">
        <Filter className="mr-1 h-4 w-4 text-muted-foreground" aria-hidden />
        <Link
          to="/blog"
          search={{ category: 'all' }}
          className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          activeProps={{
            className:
              'rounded-full border border-primary bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary',
          }}
        >
          All Posts
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to="/blog"
            search={{ category: cat.slug }}
            className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            activeProps={{
              className:
                'rounded-full border border-primary bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary',
            }}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col rounded-xl border border-border bg-card"
          >
            <div className="border-b border-border px-5 py-3">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {post.blog_categories[0]?.name ?? 'General'}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-lg font-bold text-foreground">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTIme} min read
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {post.viewCount.toLocaleString()} views
                </span>
                <span>
                  {new Date(post.publishedDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag.id} className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                    {tag.label}
                  </span>
                ))}
              </div>

              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary"
              >
                Read article
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
