import type { Course } from '../../types/course'
import { courseCollection } from '../strapiClient'

export const CourseService = {
  async getAll(): Promise<Course[]> {
    try {
      const res = await courseCollection.find({
        sort: ['year:desc'],
        populate: '*',
      })
      return res.data as unknown as Course[]
    } catch (error) {
      console.error('Failed to fetch courses:', error)
      throw error
    }
  },
}
