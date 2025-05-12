import { getSupabaseBrowserClient } from "../client"
import type { Vet } from "@/types/vet-net"

export async function getVets(filters?: { searchTerm?: string; specialty?: string; emergencyOnly?: boolean }) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("vets").select("*")

  if (filters?.searchTerm) {
    query = query.or(
      `name.ilike.%${filters.searchTerm}%,clinic.ilike.%${filters.searchTerm}%,address.ilike.%${filters.searchTerm}%`,
    )
  }

  if (filters?.specialty && filters.specialty !== "all") {
    query = query.ilike("specialty", filters.specialty)
  }

  if (filters?.emergencyOnly) {
    query = query.eq("emergency", true)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching vets:", error)
    return []
  }

  return data as Vet[]
}

export async function getVetById(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("vets").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching vet:", error)
    return null
  }

  return data as Vet
}

export async function createVet(vet: Omit<Vet, "id">) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("vets").insert([vet]).select()

  if (error) {
    console.error("Error creating vet:", error)
    return null
  }

  return data[0] as Vet
}

export async function updateVet(id: number, vet: Partial<Vet>) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("vets").update(vet).eq("id", id).select()

  if (error) {
    console.error("Error updating vet:", error)
    return null
  }

  return data[0] as Vet
}

export async function deleteVet(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { error } = await supabase.from("vets").delete().eq("id", id)

  if (error) {
    console.error("Error deleting vet:", error)
    return false
  }

  return true
}
