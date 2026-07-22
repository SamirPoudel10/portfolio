import type { Publication } from '../../types/publication'
import { publicationCollection } from '../strapiClient'

export const PublicationService = {
  async getAll(): Promise<Publication[]> {
    try {
      const res = await publicationCollection.find({
        sort: ['year:desc'],
        populate: '*',
      })
      return res.data as unknown as Publication[]
    } catch (error) {
      console.error('Failed to fetch publications:', error)
      throw error
    }
  },

  async getBySlug(slug: string): Promise<Publication | null> {
    try {
      const res = await publicationCollection.find({
        filters: { slug: { $eq: slug } },
        populate: '*',
      })
      return (res.data?.[0] as Publication | undefined) ?? null
    } catch (error) {
      console.error(`Failed to fetch publication "${slug}":`, error)
      throw error
    }
  },
}
