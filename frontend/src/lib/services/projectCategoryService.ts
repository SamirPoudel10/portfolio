import type { ProjectCategory } from '../../types/engineeringWorks'
import { projectCategoryCollection } from '../strapiClient'

export const ProjectCategoryService = {
  async getAll(): Promise<ProjectCategory[]> {
    try {
      const res = await projectCategoryCollection.find({
        sort: ['name:asc'],
        populate: '*',
      })
      return res.data as unknown as ProjectCategory[]
    } catch (error) {
      console.error('Failed to fetch project categories:', error)
      throw error
    }
  },
}
