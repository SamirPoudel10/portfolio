import { strapi } from '@strapi/client'

// For SSR: use server-side env var, for client: use build-time env var
const baseURL = import.meta.env.VITE_STRAPI_URL

export const strapiClient = strapi({
  baseURL,
  auth: import.meta.env.VITE_STRAPI_AUTH_TOKEN,
})

// Collection Types (plural API IDs per Strapi schema)
export const awardCollection = strapiClient.collection('awards')
export const blogCollection = strapiClient.collection('blogs')
export const blogCategoryCollection = strapiClient.collection('blog-categories')
export const courseCollection = strapiClient.collection('courses')
export const educationCollection = strapiClient.collection('educations')
export const engineeringWorkCollection = strapiClient.collection('engineering-works')
export const experienceCollection = strapiClient.collection('experiences')
export const projectCategoryCollection = strapiClient.collection('project-categories')
export const publicationCollection = strapiClient.collection('publications')
export const researchProjectCollection = strapiClient.collection('research-projects')
export const supervisionCollection = strapiClient.collection('supervisions')
export const userCollection = strapiClient.collection('users')

// Single Types
export const profileSingle = strapiClient.single('profile')