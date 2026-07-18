// lib/services/educationService.ts
import { strapiClient } from "../strapiClient" // adjust to your actual client export
import type { Education } from "../../types/education"
export const EducationService = {
  async getAll(): Promise<Education[]> {
    const res = await strapiClient
      .collection("educations")
      .find({ sort: ["endYear:asc"] }) // adjust sort field to match your schema
    return res.data as unknown as Education[]
  },
}