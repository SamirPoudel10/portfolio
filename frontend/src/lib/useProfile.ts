import { getRouteApi } from '@tanstack/react-router'
import type { Profile } from '../types/profile'

const rootRoute = getRouteApi('__root__')

export function useProfile(): Profile | null {
  return rootRoute.useLoaderData() as Profile | null
}
