import type { BaseEntity } from "./common"

export type AnimalType = "dog" | "cat" | "other"
export type AnimalStatus = "Available" | "Foster Only" | "Adopted" | "Under Treatment"

export interface Animal extends BaseEntity {
  name: string
  image: string
  breed: string
  age: string
  location: string
  status: AnimalStatus
  health: string
  type: AnimalType
  description?: string
}

export interface AnimalFilters {
  searchTerm: string
  animalType: string
  status: string
}
