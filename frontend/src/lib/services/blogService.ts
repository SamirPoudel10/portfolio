import type { Blog } from '../../types/blog'
import { blogCollection } from '../strapiClient'

export const BlogService = {
  async getAll(): Promise<Blog[]> {
    try {
      const res = await blogCollection.find({
        sort: ['publishedDate:desc'],
        populate: '*',
      })
      return res.data as unknown as Blog[]
    } catch (error) {
      console.error('Failed to fetch blogs:', error)
      throw error
    }
  },

  async getBySlug(slug: string): Promise<Blog | null> {
    try {
      const res = await blogCollection.find({
        filters: { slug: { $eq: slug } },
        populate: '*',
      })
      return (res.data?.[0] as Blog | undefined) ?? null
    } catch (error) {
      console.error(`Failed to fetch blog "${slug}":`, error)
      throw error
    }
  },
}
