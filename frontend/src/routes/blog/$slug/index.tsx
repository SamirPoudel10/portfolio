import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { mockBlogs } from '../../../data/data' // adjust path to your data.ts
import type { Blog } from '../../../types/blog' // adjust path to your Blog type
import type {
  BlocksContent,
  BlocksContentChild,
  BlocksContentNode,
} from '../../../types/strapiResponse' // adjust path to your strapiResponse types

export const Route = createFileRoute('/blog/$slug/')({
  loader: ({ params }) => {
    const post = mockBlogs.find((b) => b.slug === params.slug)
    if (!post) throw notFound()
    return post
  },
  component: BlogPostPage,
  notFoundComponent: BlogPostNotFound,
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatDate(dateString?: string): string {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function isBlockNode(node: BlocksContentChild | BlocksContentNode): node is BlocksContentNode {
  return Array.isArray((node as BlocksContentNode).children)
}

function renderInline(children: (BlocksContentChild | BlocksContentNode)[]) {
  return children.map((child, i) => {
    if (isBlockNode(child)) {
      // Nested node (e.g. a link wrapping text) — recurse into its children.
      return <span key={i}>{renderInline(child.children)}</span>
    }
    let node: ReactNode = child.text
    if (child.code) node = <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">{node}</code>
    if (child.bold) node = <strong>{node}</strong>
    if (child.italic) node = <em>{node}</em>
    if (child.underline) node = <u>{node}</u>
    if (child.strikethrough) node = <s>{node}</s>
    return <span key={i}>{node}</span>
  })
}

// Renders a single "code" block node (a fenced code block, distinct from
// inline `code` text) as a <pre><code> element.
function renderCodeNode(node: BlocksContentNode, key: number) {
  const text = node.children
    .map((c) => (isBlockNode(c) ? '' : c.text ?? ''))
    .join('\n')
  return (
    <pre
      key={key}
      className="mt-5 overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-sm leading-relaxed text-foreground first:mt-0"
    >
      <code>{text}</code>
    </pre>
  )
}

function renderBlocks(blocks?: BlocksContent) {
  if (!blocks || blocks.length === 0) return null
  return blocks.map((block, i) => {
    switch (block.type) {
      case 'code':
        return renderCodeNode(block, i)
      case 'heading': {
        const Tag = (`h${Math.min(Math.max(block.level ?? 2, 1), 6)}` as unknown) as keyof JSX.IntrinsicElements
        return (
          <Tag key={i} className="mt-8 font-serif text-2xl leading-tight text-foreground first:mt-0">
            {renderInline(block.children)}
          </Tag>
        )
      }
      case 'quote':
        return (
          <blockquote
            key={i}
            className="mt-5 border-l-2 border-primary pl-4 text-lg italic leading-relaxed text-muted-foreground first:mt-0"
          >
            {renderInline(block.children)}
          </blockquote>
        )
      case 'list':
        return (
          <ul
            key={i}
            className={`mt-5 flex flex-col gap-1 pl-6 text-lg leading-relaxed text-foreground first:mt-0 ${
              block.format === 'ordered' ? 'list-decimal' : 'list-disc'
            }`}
          >
            {block.children.map((item, j) =>
              isBlockNode(item) ? <li key={j}>{renderInline(item.children)}</li> : null,
            )}
          </ul>
        )
      case 'image':
        return block.image?.url ? (
          <img
            key={i}
            src={block.image.url}
            alt={block.image.alternativeText ?? ''}
            className="mt-5 w-full rounded-lg object-cover first:mt-0"
          />
        ) : null
      case 'paragraph':
      default: {
        const text = renderInline(block.children)
        return (
          <p key={i} className="mt-5 text-lg leading-relaxed text-foreground first:mt-0">
            {text}
          </p>
        )
      }
    }
  })
}

// Standalone code-file attachments (e.g. a .py/.cpp file uploaded alongside
// the post), as opposed to inline code blocks inside `post.content`.
function getCodeAttachments(attachments?: Blog['attachments']) {
  return (attachments ?? []).filter((file) => Boolean(file?.url))
}

// ---------------------------------------------------------------------------

function BlogPostPage() {
  const post = Route.useLoaderData() as Blog
  const categories = (post.blog_categories ?? []).map((c) => c.name).filter(Boolean)
  const tags = (post.tags ?? []).map((t) => t.label)
  const codeFiles = getCodeAttachments(post.attachments)
  const hasCode = Boolean(post.codeSnippetLang) || codeFiles.length > 0

  return (
    <div className="min-h-screen bg-background">
      <article className="px-8 pt-6 pb-20 sm:px-14 lg:pt-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            <span>Back to blogs</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-primary px-3 py-1 font-mono text-[0.62rem] tracking-wide text-primary uppercase"
              >
                {c}
              </span>
            ))}
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          {/* Meta + excerpt now sit above the image/content block */}
          <div className="mt-6 flex flex-col gap-4">
            {post.excerpt && (
              <p className="text-lg leading-snug text-muted-foreground">{post.excerpt}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 border-y border-border py-4 font-mono text-xs text-muted-foreground">
              <span>{formatDate(post.publishedDate)}</span>
              {post.readingTIme != null && (
                <>
                  <span>·</span>
                  <span>{post.readingTIme} min read</span>
                </>
              )}
              {post.viewCount != null && (
                <>
                  <span>·</span>
                  <span>{post.viewCount} views</span>
                </>
              )}
            </div>
          </div>

          {/*
            Image floats right; content flows beside it (via CSS float) until
            the image's height runs out, after which content continues full
            width. This requires a real `float`, not flex/grid, since those
            layouts can't "release" content back to full width partway down.
          */}
          <div className="mx-auto mt-8 max-w-3xl">
            {post.coverImage?.url && (
              <img
                src={post.coverImage.url}
                alt={post.title}
                className="float-right mb-4 ml-6 aspect-square w-48 shrink-0 rounded-lg bg-border object-cover sm:w-64 lg:w-72"
              />
            )}
            {renderBlocks(post.content)}
            <div className="clear-both" />
          </div>

          {hasCode && (
            <div className="mx-auto mt-10 max-w-3xl rounded-lg border border-border bg-muted/30 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg text-foreground">Code</h2>
                {post.codeSnippetLang && (
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-[0.62rem] tracking-wide text-muted-foreground uppercase">
                    {post.codeSnippetLang}
                  </span>
                )}
              </div>

              {codeFiles.length > 0 && (
                <ul className="mt-4 flex flex-col divide-y divide-border">
                  {codeFiles.map((file) => (
                    <li key={file.documentId} className="py-2">
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-sm text-primary transition-colors hover:text-foreground"
                      >
                        {file.name}
                        {file.size != null && (
                          <span className="ml-2 text-muted-foreground">
                            ({Math.round(file.size)} KB)
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-3 py-1 font-mono text-[0.62rem] tracking-wide text-muted-foreground uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif text-xl text-foreground">Related posts</h2>
              <div className="mt-4 flex flex-col divide-y divide-border">
                {post.relatedPosts.map((related) => (
                  <Link
                    key={related.documentId}
                    to="/blog/$slug"
                    params={{ slug: related.slug ?? '' }}
                    className="group py-4 font-mono text-sm text-foreground transition-colors hover:text-primary"
                  >
                    {related.title}
                    <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}

function BlogPostNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-8 text-center">
      <h1 className="font-serif text-2xl text-foreground">Post not found</h1>
      <p className="text-sm text-muted-foreground">This blog post doesn't exist or may have been removed.</p>
      <Link
        to="/blog"
        className="font-mono text-xs text-primary transition-colors hover:text-foreground"
      >
        ← Back to blogs
      </Link>
    </div>
  )
}