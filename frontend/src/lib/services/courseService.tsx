// lib/services/courseService.ts
import { strapiClient } from "../strapiClient"
import type { Course } from "../../types/course"

export const CourseService = {
  async getAll(): Promise<Course[]> {
    const res = await strapiClient
      .collection("courses")
      .find({ sort: ["year:desc"] })
    return res.data as unknown as Course[]
  },
}