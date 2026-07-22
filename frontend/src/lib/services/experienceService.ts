import type { Experience } from '../../types/experience'
import { experienceCollection } from '../strapiClient'

export const ExperienceService = {
  async getAll(): Promise<Experience[]> {
    try {
      const res = await experienceCollection.find({
        sort: ['order:asc'],
        populate: '*',
      })
      return res.data as unknown as Experience[]
    } catch (error) {
      console.error('Failed to fetch experiences:', error)
      throw error
    }
  },
}
