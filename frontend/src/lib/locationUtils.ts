import type { Location } from '../types/sharedComponent'

/** Profile location is geographic only — not an office or mailing address. */
export function hasProfileLocation(location: Location | null | undefined): boolean {
  if (!location) return false
  return Boolean(location.city || location.state || location.country)
}

export function formatProfileLocation(location: Location | null | undefined): string | null {
  if (!hasProfileLocation(location) || !location) return null

  const cityRegion = [location.city, location.state].filter(Boolean).join(', ')
  return [cityRegion, location.country].filter(Boolean).join(', ') || null
}

export function getProfileLocationHref(location: Location | null | undefined): string | undefined {
  if (!location?.mapUrl) return undefined
  return location.mapUrl
}

export function hasLocationData(location: Location | null | undefined): boolean {
  if (!location) return false

  return Boolean(
    location.name ||
      location.addressLine1 ||
      location.addressLine2 ||
      location.city ||
      location.state ||
      location.country ||
      location.mapUrl,
  )
}

export function formatLocationShort(location: Location | null | undefined): string | null {
  if (!hasLocationData(location) || !location) return null

  const cityRegion = [location.city, location.state].filter(Boolean).join(', ')
  const place = [cityRegion, location.country].filter(Boolean).join(', ')

  if (place && location.name) return `${location.name} · ${place}`
  return place || location.name || null
}

export function formatLocationFull(location: Location | null | undefined): string | null {
  if (!hasLocationData(location) || !location) return null

  const lines = [
    location.name,
    location.addressLine1,
    location.addressLine2,
    [location.city, location.state].filter(Boolean).join(', '),
    location.country,
  ].filter(Boolean)

  return lines.join(' · ') || null
}

export function getLocationHref(location: Location | null | undefined): string | undefined {
  if (!location?.mapUrl) return undefined
  return location.mapUrl
}
