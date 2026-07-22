import type { BlogCategory } from '../../types/blog'
import { blogCategoryCollection } from '../strapiClient'

export const BlogCategoryService = {
  async getAll(): Promise<BlogCategory[]> {
    try {
      const res = await blogCategoryCollection.find({
        sort: ['name:asc'],
        populate: '*',
      })
      return res.data as unknown as BlogCategory[]
    } catch (error) {
      console.error('Failed to fetch blog categories:', error)
      throw error
    }
  },
}
