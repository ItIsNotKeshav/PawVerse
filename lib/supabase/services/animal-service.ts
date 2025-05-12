import { getSupabaseBrowserClient } from "../client"
import type { Animal } from "@/types/paw-match"

export async function getAnimals(filters?: { searchTerm?: string; animalType?: string; status?: string }) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("animals").select("*")

  if (filters?.searchTerm) {
    query = query.or(
      `name.ilike.%${filters.searchTerm}%,breed.ilike.%${filters.searchTerm}%,location.ilike.%${filters.searchTerm}%`,
    )
  }

  if (filters?.animalType && filters.animalType !== "all") {
    query = query.eq("type", filters.animalType)
  }

  if (filters?.status && filters.status !== "all") {
    if (filters.status === "available") {
      query = query.eq("status", "Available")
    } else if (filters.status === "foster") {
      query = query.eq("status", "Foster Only")
    }
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching animals:", error)
    return []
  }

  return data as Animal[]
}

export async function getAnimalById(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("animals").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching animal:", error)
    return null
  }

  return data as Animal
}

export async function createAnimal(animal: Omit<Animal, "id">) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("animals").insert([animal]).select()

  if (error) {
    console.error("Error creating animal:", error)
    return null
  }

  return data[0] as Animal
}

export async function updateAnimal(id: number, animal: Partial<Animal>) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("animals").update(animal).eq("id", id).select()

  if (error) {
    console.error("Error updating animal:", error)
    return null
  }

  return data[0] as Animal
}

export async function deleteAnimal(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { error } = await supabase.from("animals").delete().eq("id", id)

  if (error) {
    console.error("Error deleting animal:", error)
    return false
  }

  return true
}
