import type { Education } from '../../types/education'
import { educationCollection } from '../strapiClient'

export const EducationService = {
  async getAll(): Promise<Education[]> {
    try {
      const res = await educationCollection.find({
        sort: ['order:asc'],
        populate: '*',
      })
      return res.data as unknown as Education[]
    } catch (error) {
      console.error('Failed to fetch education records:', error)
      throw error
    }
  },
}
