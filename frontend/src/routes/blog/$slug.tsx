import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, Clock, Eye, Tag } from 'lucide-react'
import { BlogService } from '../../lib/services'
import { BlocksContentRenderer } from '../-components/BlocksContentRenderer'

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => {
    const post = await BlogService.getBySlug(params.slug)
    if (!post) throw notFound()
    return post
  },
  component: BlogDetailPage,
})

function BlogDetailPage() {
  const post = Route.useLoaderData()

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        to="/blog"
        search={{ category: 'all' }}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        All articles
      </Link>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          {post.blog_categories.map((cat) => (
            <span
              key={cat.slug}
              className="rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground"
              style={{ backgroundColor: cat.color }}
            >
              {cat.name}
            </span>
          ))}
          {post.featured ? (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Featured
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{post.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {post.readingTIme} min read
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            {post.viewCount.toLocaleString()} views
          </span>
          <time dateTime={post.publishedDate}>
            {new Date(post.publishedDate).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </time>
        </div>
      </header>

      <div className="prose prose-neutral mt-10 max-w-none">
        <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <BlocksContentRenderer content={post.content} variant="prose" className="mt-6" />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-8">
        <Tag className="h-4 w-4 text-muted-foreground" />
        {post.tags.map((tag) => (
          <span key={tag.id} className="rounded-md border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-foreground">
            {tag.label}
          </span>
        ))}
      </div>

      {post.codeSnippetLang ? (
        <p className="mt-4 text-xs text-muted-foreground">
          Code examples in {post.codeSnippetLang}
        </p>
      ) : null}
    </article>
  )
}
