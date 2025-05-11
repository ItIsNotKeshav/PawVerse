import type { BaseEntity } from "./common"

export type CampaignStatus = "active" | "completed" | "planned"

export interface Campaign extends BaseEntity {
  name: string
  description: string
  startDate: string
  endDate: string
  goal: number
  raised: number
  volunteers: number
  status: CampaignStatus
}

export interface PortalVolunteer extends BaseEntity {
  name: string
  role: string
  status: string
  campaigns: number
  hours: number
}

export interface Stat extends BaseEntity {
  name: string
  value: string | number
  icon: any
  color: string
}

export interface PortalFilters {
  searchTerm: string
  campaignStatus: string
  volunteerRole: string
}
