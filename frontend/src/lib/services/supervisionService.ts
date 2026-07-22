import type { Supervision } from '../../types/supervision'
import { supervisionCollection } from '../strapiClient'

export const SupervisionService = {
  async getAll(): Promise<Supervision[]> {
    try {
      const res = await supervisionCollection.find({
        sort: ['startYear:desc'],
        populate: '*',
      })
      return res.data as unknown as Supervision[]
    } catch (error) {
      console.error('Failed to fetch supervisions:', error)
      throw error
    }
  },
}
