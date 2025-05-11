import type { BaseEntity } from "./common"

export type AbuseType = "physical" | "neglect" | "abandonment" | "hoarding" | "fighting" | "other"

export interface AbuseReport extends BaseEntity {
  type: AbuseType
  location: string
  description: string
  evidence?: File[]
  status: "submitted" | "under review" | "resolved"
}

export interface LegalGuide extends BaseEntity {
  title: string
  content: string
}
