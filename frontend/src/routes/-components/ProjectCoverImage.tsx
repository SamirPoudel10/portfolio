import {
  getStrapiMediaAlt,
  getStrapiMediaUrl,
  projectCoverImageClassName,
  projectCoverWrapperClassName,
  projectDetailCoverWrapperClassName,
} from '../../lib/mediaUtils'
import type { StrapiMediaSingle } from '../../types/strapiResponse'

type ProjectCoverImageProps = {
  media: StrapiMediaSingle
  alt: string
  className?: string
  priority?: boolean
  size?: 'card' | 'detail'
}

export function ProjectCoverImage({
  media,
  alt,
  className = '',
  priority = false,
  size = 'card',
}: ProjectCoverImageProps) {
  const src = getStrapiMediaUrl(media)
  if (!src) return null

  const wrapperClassName =
    size === 'detail' ? projectDetailCoverWrapperClassName : projectCoverWrapperClassName

  return (
    <div className={`${wrapperClassName} ${className}`.trim()}>
      <img
        src={src}
        alt={getStrapiMediaAlt(media, alt)}
        className={projectCoverImageClassName}
        loading={priority ? 'eager' : 'lazy'}
      />
    </div>
  )
}
