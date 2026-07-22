import type { Award } from '../../types/award'
import { awardCollection } from '../strapiClient'

export const AwardService = {
  async getAll(): Promise<Award[]> {
    try {
      const res = await awardCollection.find({
        sort: ['year:desc'],
        populate: '*',
      })
      return res.data as unknown as Award[]
    } catch (error) {
      console.error('Failed to fetch awards:', error)
      throw error
    }
  },
}
