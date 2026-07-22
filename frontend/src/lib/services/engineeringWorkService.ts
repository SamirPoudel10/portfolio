import type { EngineeringWorks } from '../../types/engineeringWorks'
import { engineeringWorkCollection } from '../strapiClient'

export const EngineeringWorkService = {
  async getAll(): Promise<EngineeringWorks[]> {
    try {
      const res = await engineeringWorkCollection.find({
        sort: ['completedDate:desc'],
        populate: '*',
      })
      return res.data as unknown as EngineeringWorks[]
    } catch (error) {
      console.error('Failed to fetch engineering works:', error)
      throw error
    }
  },

  async getBySlug(slug: string): Promise<EngineeringWorks | null> {
    try {
      const res = await engineeringWorkCollection.find({
        filters: { slug: { $eq: slug } },
        populate: '*',
      })
      return (res.data?.[0] as EngineeringWorks | undefined) ?? null
    } catch (error) {
      console.error(`Failed to fetch engineering work "${slug}":`, error)
      throw error
    }
  },
}
