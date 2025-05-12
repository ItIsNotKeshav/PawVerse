import { getSupabaseBrowserClient } from "../client"
import type { Campaign, PortalVolunteer } from "@/types/paw-portal"

export async function getCampaigns(filters?: { searchTerm?: string; campaignStatus?: string }) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("campaigns").select("*")

  if (filters?.searchTerm) {
    query = query.or(`name.ilike.%${filters.searchTerm}%,description.ilike.%${filters.searchTerm}%`)
  }

  if (filters?.campaignStatus && filters.campaignStatus !== "all") {
    query = query.eq("status", filters.campaignStatus)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching campaigns:", error)
    return []
  }

  // Transform the data to match our Campaign type
  return data.map((campaign) => ({
    ...campaign,
    startDate: campaign.start_date,
    endDate: campaign.end_date,
  })) as Campaign[]
}

export async function getCampaignById(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("campaigns").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching campaign:", error)
    return null
  }

  return {
    ...data,
    startDate: data.start_date,
    endDate: data.end_date,
  } as Campaign
}

export async function createCampaign(campaign: Omit<Campaign, "id">) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase
    .from("campaigns")
    .insert([
      {
        name: campaign.name,
        description: campaign.description,
        start_date: campaign.startDate,
        end_date: campaign.endDate,
        goal: campaign.goal,
        raised: campaign.raised,
        volunteers: campaign.volunteers,
        status: campaign.status,
      },
    ])
    .select()

  if (error) {
    console.error("Error creating campaign:", error)
    return null
  }

  return {
    ...data[0],
    startDate: data[0].start_date,
    endDate: data[0].end_date,
  } as Campaign
}

export async function updateCampaign(id: number, campaign: Partial<Campaign>) {
  const supabase = getSupabaseBrowserClient()

  const updateData: any = { ...campaign }

  if (campaign.startDate !== undefined) {
    updateData.start_date = campaign.startDate
    delete updateData.startDate
  }

  if (campaign.endDate !== undefined) {
    updateData.end_date = campaign.endDate
    delete updateData.endDate
  }

  const { data, error } = await supabase.from("campaigns").update(updateData).eq("id", id).select()

  if (error) {
    console.error("Error updating campaign:", error)
    return null
  }

  return {
    ...data[0],
    startDate: data[0].start_date,
    endDate: data[0].end_date,
  } as Campaign
}

export async function deleteCampaign(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { error } = await supabase.from("campaigns").delete().eq("id", id)

  if (error) {
    console.error("Error deleting campaign:", error)
    return false
  }

  return true
}

export async function getPortalVolunteers(filters?: { searchTerm?: string; volunteerRole?: string }) {
  const supabase = getSupabaseBrowserClient()

  let query = supabase.from("portal_volunteers").select("*")

  if (filters?.searchTerm) {
    query = query.or(`name.ilike.%${filters.searchTerm}%,role.ilike.%${filters.searchTerm}%`)
  }

  if (filters?.volunteerRole && filters.volunteerRole !== "all") {
    query = query.eq("role", filters.volunteerRole)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching portal volunteers:", error)
    return []
  }

  return data as PortalVolunteer[]
}
