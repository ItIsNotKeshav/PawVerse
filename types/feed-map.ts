import type { BaseEntity } from "./common"

export interface Coordinates {
  x: number
  y: number
}

export interface FeedingPoint extends BaseEntity {
  name: string
  address: string
  time: string
  date: string
  volunteers: number
  maxVolunteers: number
  animals: string
  coordinates: Coordinates
}

export interface Volunteer extends BaseEntity {
  name: string
  role: string
  status: string
  schedule: string
}

export interface FeedMapFilters {
  searchTerm: string
}
