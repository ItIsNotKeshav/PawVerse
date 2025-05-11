import type { BaseEntity } from "./common"

export interface Vet extends BaseEntity {
  name: string
  clinic: string
  specialty: string
  address: string
  phone: string
  hours: string
  rating: number
  reviews: number
  emergency: boolean
  image: string
}

export interface AppointmentDetails {
  date: string
  time: string
  reason: string
}

export interface VetFilters {
  searchTerm: string
  specialty: string
  emergencyOnly: boolean
}
