import type { BlocksContent, BlocksContentChild, BlocksContentNode } from '../types/strapiResponse'

export function paragraph(text: string): BlocksContent {
  return [
    {
      type: 'paragraph',
      level: 0,
      format: 'unordered',
      children: [
        {
          type: 'text',
          text,
          bold: false,
          italic: false,
          underline: false,
          strikethrough: false,
          code: false,
        },
      ],
      url: '',
      image: null as never,
    },
  ]
}

export function isBlocksContentChild(
  child: BlocksContentChild | BlocksContentNode,
): child is BlocksContentChild {
  return child.type === 'text'
}

export function isBlocksContentNode(
  child: BlocksContentChild | BlocksContentNode,
): child is BlocksContentNode {
  return child.type !== 'text'
}

export function getBlocksMediaUrl(url: string, image: BlocksContentNode['image']): string | null {
  if (url) {
    return url.startsWith('http') || url.startsWith('/') ? url : `/${url}`
  }
  if (image?.url) {
    return image.url.startsWith('http') || image.url.startsWith('/')
      ? image.url
      : `/${image.url}`
  }
  return null
}
