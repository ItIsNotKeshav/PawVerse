export interface User {
  id: string
  name: string
  email: string
  role: string
}

export interface BaseEntity {
  id: number
  createdAt?: string
  updatedAt?: string
}

export type LoadingState = "idle" | "loading" | "success" | "error"
