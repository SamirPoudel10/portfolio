// lib/services/awardService.ts
import { strapiClient } from "../strapiClient"
import type { Award } from "../../types/award"

export const AwardService = {
  async getAll(): Promise<Award[]> {
    const res = await strapiClient
      .collection("awards")
      .find({ sort: ["year:desc"] })
    return res.data as unknown as Award[]
  },
}