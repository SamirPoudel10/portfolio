import type { ResearchProject } from '../../types/researchProject'
import { researchProjectCollection } from '../strapiClient'

export const ResearchProjectService = {
  async getAll(): Promise<ResearchProject[]> {
    try {
      const res = await researchProjectCollection.find({
        sort: ['startDate:desc'],
        populate: '*',
      })
      return res.data as unknown as ResearchProject[]
    } catch (error) {
      console.error('Failed to fetch research projects:', error)
      throw error
    }
  },

  async getBySlug(slug: string): Promise<ResearchProject | null> {
    try {
      const res = await researchProjectCollection.find({
        filters: { slug: { $eq: slug } },
        populate: '*',
      })
      return (res.data?.[0] as ResearchProject | undefined) ?? null
    } catch (error) {
      console.error(`Failed to fetch research project "${slug}":`, error)
      throw error
    }
  },
}
