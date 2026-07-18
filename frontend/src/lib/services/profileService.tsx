import type { Profile } from "../../types/profile"
import { profileSingle } from "../strapiClient" // Ensure this points to where your client is exported

export const ProfileService = {
  async getProfile(): Promise<Profile | null> {
    try {
      // Single types in the Strapi SDK are fetched using find()
      const response = await profileSingle.find({
        populate: '*',
      })
      
      // Strapi SDK v4+ typically returns the result directly for find() on single types
      // or within a 'data' property depending on your specific version/setup.
      const setting = response.data || response
      console.log(setting)
      return setting as Profile | null
     
    } catch (error) {
      console.error("Failed to fetch profile:", error)
      console.log(error)
      return null
    }
  },
}