import { strapi } from '@strapi/client'

// For SSR: use server-side env var, for client: use build-time env var
const baseURL = import.meta.env.VITE_STRAPI_URL

export const strapiClient = strapi({
  baseURL,
  auth: import.meta.env.VITE_STRAPI_AUTH_TOKEN,
})

// Collection Types
export const awardCollection = strapiClient.collection('award')
export const blogCollection = strapiClient.collection('blog')
export const blogCategoryCollection = strapiClient.collection('blog-category')
export const courseCollection = strapiClient.collection('course')
export const educationCollection = strapiClient.collection('education')
export const engineeringWorkCollection = strapiClient.collection('engineering-work')
export const experienceCollection = strapiClient.collection('experience')
export const publicationCollection = strapiClient.collection('publication')
export const researchProjectCollection = strapiClient.collection('research-project')
export const supervisionCollection = strapiClient.collection('supervision')
export const userCollection = strapiClient.collection('user')

// Single Types
export const profileSingle = strapiClient.single('profile')