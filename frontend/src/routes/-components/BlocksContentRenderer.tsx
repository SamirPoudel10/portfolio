import type { ReactNode } from 'react'
import { getBlocksMediaUrl, isBlocksContentChild, isBlocksContentNode } from '../../lib/blocksContent'
import type {
  BlocksContent,
  BlocksContentChild,
  BlocksContentNode,
} from '../../types/strapiResponse'

type BlocksContentVariant = 'default' | 'compact' | 'prose'

interface BlocksContentRendererProps {
  content: BlocksContent
  className?: string
  variant?: BlocksContentVariant
}

const variantRootClasses: Record<BlocksContentVariant, string> = {
  default: 'space-y-4 text-base leading-relaxed text-muted-foreground',
  compact: 'space-y-2 text-sm leading-relaxed text-muted-foreground',
  prose: 'prose prose-neutral max-w-none text-foreground',
}

export function BlocksContentRenderer({
  content,
  className = '',
  variant = 'default',
}: BlocksContentRendererProps) {
  if (!content.length) return null

  return (
    <div className={`${variantRootClasses[variant]} ${className}`.trim()}>
      {content.map((node, index) => (
        <BlockNode key={`${node.type}-${index}`} node={node} variant={variant} />
      ))}
    </div>
  )
}

function BlockNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  switch (node.type) {
    case 'heading':
      return <HeadingNode node={node} variant={variant} />
    case 'paragraph':
      return <ParagraphNode node={node} variant={variant} />
    case 'quote':
      return <QuoteNode node={node} variant={variant} />
    case 'code':
      return <CodeBlockNode node={node} variant={variant} />
    case 'list':
      return <ListNode node={node} variant={variant} />
    case 'list-item':
      return <ListItemNode node={node} variant={variant} />
    case 'image':
      return <ImageNode node={node} variant={variant} />
    case 'link':
      return <LinkBlockNode node={node} variant={variant} />
    default:
      return <FallbackBlockNode node={node} variant={variant} />
  }
}

function HeadingNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  const level = Math.min(Math.max(node.level || 2, 1), 6)
  const sizeClass =
    variant === 'compact'
      ? 'text-base font-bold text-foreground'
      : 'font-bold tracking-tight text-foreground'
  const content = <InlineChildren children={node.children} />

  switch (level) {
    case 1:
      return <h1 className={sizeClass}>{content}</h1>
    case 2:
      return <h2 className={sizeClass}>{content}</h2>
    case 3:
      return <h3 className={sizeClass}>{content}</h3>
    case 4:
      return <h4 className={sizeClass}>{content}</h4>
    case 5:
      return <h5 className={sizeClass}>{content}</h5>
    default:
      return <h6 className={sizeClass}>{content}</h6>
  }
}

function ParagraphNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  const textClass =
    variant === 'prose' ? 'leading-relaxed text-foreground' : 'leading-relaxed text-muted-foreground'

  return (
    <p className={textClass}>
      <InlineChildren children={node.children} />
    </p>
  )
}

function QuoteNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  return (
    <blockquote
      className={`border-l-4 border-primary/40 pl-4 italic ${
        variant === 'compact' ? 'text-sm' : 'text-base'
      } text-muted-foreground`}
    >
      <InlineChildren children={node.children} />
    </blockquote>
  )
}

function CodeBlockNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  return (
    <pre
      className={`overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono ${
        variant === 'compact' ? 'text-xs' : 'text-sm'
      } text-foreground`}
    >
      <code>
        <InlineChildren children={node.children} />
      </code>
    </pre>
  )
}

function ListNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  const ListTag = node.format === 'ordered' ? 'ol' : 'ul'
  const listClass =
    node.format === 'ordered'
      ? 'list-decimal space-y-1 pl-5'
      : 'list-disc space-y-1 pl-5'

  const items = node.children.filter(
    (child): child is BlocksContentNode =>
      isBlocksContentNode(child) && child.type === 'list-item',
  )

  return (
    <ListTag className={`${listClass} ${variant === 'compact' ? 'text-sm' : ''}`}>
      {items.length > 0
        ? items.map((item, index) => (
            <ListItemNode key={`list-item-${index}`} node={item} variant={variant} />
          ))
        : node.children.map((child, index) => (
            <li key={`list-fallback-${index}`}>
              <ChildRenderer child={child} />
            </li>
          ))}
    </ListTag>
  )
}

function ListItemNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  return (
    <li className={variant === 'compact' ? 'text-sm' : ''}>
      <InlineChildren children={node.children} />
    </li>
  )
}

function ImageNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  const src = getBlocksMediaUrl(node.url, node.image)
  if (!src) return null

  const alt = node.image?.alternativeText || node.image?.name || 'Content image'

  return (
    <figure className={variant === 'compact' ? 'my-2' : 'my-4'}>
      <img
        src={src}
        alt={alt}
        className="max-h-[480px] w-full rounded-lg border border-border object-cover"
        loading="lazy"
      />
      {node.image?.caption ? (
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          {node.image.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function LinkBlockNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  if (!node.url) {
    return <ParagraphNode node={node} variant={variant} />
  }

  return (
    <p className={variant === 'compact' ? 'text-sm' : ''}>
      <a
        href={node.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        <InlineChildren children={node.children} />
      </a>
    </p>
  )
}

function FallbackBlockNode({
  node,
  variant,
}: {
  node: BlocksContentNode
  variant: BlocksContentVariant
}) {
  if (!node.children.length) return null

  return (
    <div className={variant === 'compact' ? 'text-sm' : ''}>
      <InlineChildren children={node.children} />
    </div>
  )
}

function InlineChildren({ children }: { children: (BlocksContentChild | BlocksContentNode)[] }) {
  return (
    <>
      {children.map((child, index) => (
        <ChildRenderer key={`child-${index}`} child={child} />
      ))}
    </>
  )
}

function ChildRenderer({ child }: { child: BlocksContentChild | BlocksContentNode }) {
  if (isBlocksContentChild(child)) {
    return <TextNode child={child} />
  }

  if (child.type === 'link' && child.url) {
    return (
      <a
        href={child.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        <InlineChildren children={child.children} />
      </a>
    )
  }

  if (child.type === 'list-item') {
    return <InlineChildren children={child.children} />
  }

  return <BlockNode node={child} variant="default" />
}

function TextNode({ child }: { child: BlocksContentChild }) {
  if (!child.text) return null

  let element: ReactNode = child.text

  if (child.code) {
    element = (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">
        {element}
      </code>
    )
  }
  if (child.bold) {
    element = <strong className="font-semibold text-foreground">{element}</strong>
  }
  if (child.italic) {
    element = <em>{element}</em>
  }
  if (child.underline) {
    element = <u>{element}</u>
  }
  if (child.strikethrough) {
    element = <s>{element}</s>
  }

  return <>{element}</>
}
