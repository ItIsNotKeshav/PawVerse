import { getSupabaseBrowserClient } from "../client"
import type { FeedingPoint, Volunteer } from "@/types/feed-map"

export async function getFeedingPoints(searchTerm?: string) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("feeding_points").select("*")

  if (searchTerm) {
    query = query.or(`name.ilike.%${searchTerm}%,address.ilike.%${searchTerm}%`)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching feeding points:", error)
    return []
  }

  // Transform the data to match our FeedingPoint type
  return data.map((point) => ({
    ...point,
    maxVolunteers: point.max_volunteers,
    coordinates: { x: point.coordinates_x, y: point.coordinates_y },
  })) as FeedingPoint[]
}

export async function getFeedingPointById(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("feeding_points").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching feeding point:", error)
    return null
  }

  return {
    ...data,
    maxVolunteers: data.max_volunteers,
    coordinates: { x: data.coordinates_x, y: data.coordinates_y },
  } as FeedingPoint
}

export async function createFeedingPoint(point: Omit<FeedingPoint, "id">) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase
    .from("feeding_points")
    .insert([
      {
        name: point.name,
        address: point.address,
        time: point.time,
        date: point.date,
        volunteers: point.volunteers,
        max_volunteers: point.maxVolunteers,
        animals: point.animals,
        coordinates_x: point.coordinates.x,
        coordinates_y: point.coordinates.y,
      },
    ])
    .select()

  if (error) {
    console.error("Error creating feeding point:", error)
    return null
  }

  return {
    ...data[0],
    maxVolunteers: data[0].max_volunteers,
    coordinates: { x: data[0].coordinates_x, y: data[0].coordinates_y },
  } as FeedingPoint
}

export async function updateFeedingPoint(id: number, point: Partial<FeedingPoint>) {
  const supabase = getSupabaseBrowserClient()

  const updateData: any = { ...point }

  if (point.maxVolunteers !== undefined) {
    updateData.max_volunteers = point.maxVolunteers
    delete updateData.maxVolunteers
  }

  if (point.coordinates) {
    updateData.coordinates_x = point.coordinates.x
    updateData.coordinates_y = point.coordinates.y
    delete updateData.coordinates
  }

  const { data, error } = await supabase.from("feeding_points").update(updateData).eq("id", id).select()

  if (error) {
    console.error("Error updating feeding point:", error)
    return null
  }

  return {
    ...data[0],
    maxVolunteers: data[0].max_volunteers,
    coordinates: { x: data[0].coordinates_x, y: data[0].coordinates_y },
  } as FeedingPoint
}

export async function deleteFeedingPoint(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { error } = await supabase.from("feeding_points").delete().eq("id", id)

  if (error) {
    console.error("Error deleting feeding point:", error)
    return false
  }

  return true
}

export async function getVolunteers(searchTerm?: string) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("volunteers").select("*")

  if (searchTerm) {
    query = query.or(`name.ilike.%${searchTerm}%,role.ilike.%${searchTerm}%,schedule.ilike.%${searchTerm}%`)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching volunteers:", error)
    return []
  }

  return data as Volunteer[]
}
