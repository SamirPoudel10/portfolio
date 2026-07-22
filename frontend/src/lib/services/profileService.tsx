import type { Profile } from '../../types/profile'
import { profileSingle } from '../strapiClient'

export const ProfileService = {
  async getProfile(): Promise<Profile | null> {
    try {
      const response = await profileSingle.find({
        populate: {
          profileImage: true,
          heroImage: true,
          cvFile: true,
          location: true,
          socialLinks: true,
          engineeringPhilosophy: true,
          skillGroups: {
            populate: ['items'],
          },
          seo: {
            populate: ['ogImage'],
          },
        },
      })
      const profile = response.data ?? response
      return profile as Profile | null
    } catch (error) {
      console.error('Failed to fetch profile:', error)
      throw error
    }
  },
}
