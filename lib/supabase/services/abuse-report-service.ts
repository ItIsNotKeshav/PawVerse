import { getSupabaseBrowserClient } from "../client"
import type { AbuseReport } from "@/types/law-paw"

export async function createAbuseReport(report: Omit<AbuseReport, "id" | "status">) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase
    .from("abuse_reports")
    .insert([
      {
        ...report,
        status: "submitted",
      },
    ])
    .select()

  if (error) {
    console.error("Error creating abuse report:", error)
    return null
  }

  return data[0] as AbuseReport
}

export async function getAbuseReports() {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("abuse_reports").select("*")

  if (error) {
    console.error("Error fetching abuse reports:", error)
    return []
  }

  return data as AbuseReport[]
}

export async function getAbuseReportById(id: number) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("abuse_reports").select("*").eq("id", id).single()

  if (error) {
    console.error("Error fetching abuse report:", error)
    return null
  }

  return data as AbuseReport
}

export async function updateAbuseReport(id: number, report: Partial<AbuseReport>) {
  const supabase = getSupabaseBrowserClient()

  const { data, error } = await supabase.from("abuse_reports").update(report).eq("id", id).select()

  if (error) {
    console.error("Error updating abuse report:", error)
    return null
  }

  return data[0] as AbuseReport
}
