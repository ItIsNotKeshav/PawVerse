import type { Campaign, PortalVolunteer, Stat } from "@/types/paw-portal"
import { BarChart3, Users, Calendar, Heart } from "lucide-react"

export const campaigns: Campaign[] = [
  {
    id: 1,
    name: "Winter Shelter Drive",
    description: "Providing shelter and warmth for stray animals during winter",
    startDate: "2023-11-01",
    endDate: "2023-12-31",
    goal: 800000,
    raised: 600000,
    volunteers: 12,
    status: "active",
  },
  {
    id: 2,
    name: "Vaccination Campaign",
    description: "Free vaccinations for pets in low-income neighborhoods",
    startDate: "2023-10-15",
    endDate: "2023-11-15",
    goal: 400000,
    raised: 400000,
    volunteers: 8,
    status: "completed",
  },
  {
    id: 3,
    name: "Spay/Neuter Program",
    description: "Reducing pet overpopulation through free spay/neuter services",
    startDate: "2023-12-01",
    endDate: "2024-02-28",
    goal: 1200000,
    raised: 240000,
    volunteers: 5,
    status: "active",
  },
  {
    id: 4,
    name: "Pet Food Bank",
    description: "Providing pet food to families in need",
    startDate: "2023-09-01",
    endDate: "2023-12-31",
    goal: 650000,
    raised: 480000,
    volunteers: 10,
    status: "active",
  },
]

export const portalVolunteers: PortalVolunteer[] = [
  { id: 1, name: "Sarah Johnson", role: "Coordinator", status: "Active", campaigns: 5, hours: 120 },
  { id: 2, name: "Michael Chen", role: "Veterinarian", status: "Active", campaigns: 3, hours: 45 },
  { id: 3, name: "Emma Wilson", role: "Feeder", status: "On Leave", campaigns: 2, hours: 30 },
  { id: 4, name: "David Kim", role: "Driver", status: "Active", campaigns: 4, hours: 60 },
  { id: 5, name: "Olivia Martinez", role: "Foster", status: "Active", campaigns: 1, hours: 200 },
  { id: 6, name: "James Taylor", role: "Fundraiser", status: "Active", campaigns: 3, hours: 40 },
]

export const stats: Stat[] = [
  { id: 1, name: "Active Campaigns", value: 3, icon: Calendar, color: "#58B8B2" },
  { id: 2, name: "Total Volunteers", value: 25, icon: Users, color: "#F65075" },
  { id: 3, name: "Animals Helped", value: 342, icon: Heart, color: "#FFC49B" },
  { id: 4, name: "Funds Raised", value: "₹13.2 Lakh", icon: BarChart3, color: "#2B6670" },
]
