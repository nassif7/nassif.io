import { cache } from 'react'
import { fetchProfile, fetchProjects, fetchSite, fetchTimeline } from '@/lib/content'
import { PROJECT_TYPES } from './types'
import type { Project, TimelineEntry } from './types'

export { site, pad, isTall, timelineYear, formatDate, formatMonth } from './format'
export type { Project, TimelineEntry } from './types'

// Memoized per request so a page and its children share the same local data.
export const getProjects = cache(fetchProjects)
export const getTimeline = cache(fetchTimeline)
export const getProfile = cache(fetchProfile)
export const getSite = cache(fetchSite)

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find(p => p.slug === slug)
}

export async function getFeaturedProject(): Promise<Project | undefined> {
  const list = await getProjects()
  return list.find(p => p.featured) ?? list[0]
}

export async function getProjectIndex(slug: string): Promise<number> {
  return (await getProjects()).findIndex(p => p.slug === slug)
}

/** Chips: only values with at least one item, in canonical order. */
export async function projectTypeCounts() {
  const list = await getProjects()
  return PROJECT_TYPES.map(t => ({ value: t as string, count: list.filter(p => p.type === t).length })).filter(c => c.count > 0)
}
