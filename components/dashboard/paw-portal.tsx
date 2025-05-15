"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BarChart3, Users, Calendar, Heart, Plus, Search, Filter, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Convert to Indian currency format (₹)
const formatIndianCurrency = (amount: number) => {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  return formatter.format(amount)
}

const campaigns = [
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
    goal: 640000,
    raised: 480000,
    volunteers: 10,
    status: "active",
  },
]

const volunteers = [
  { id: 1, name: "Sarah Johnson", role: "Coordinator", status: "Active", campaigns: 5, hours: 120 },
  { id: 2, name: "Michael Chen", role: "Veterinarian", status: "Active", campaigns: 3, hours: 45 },
  { id: 3, name: "Emma Wilson", role: "Feeder", status: "On Leave", campaigns: 2, hours: 30 },
  { id: 4, name: "David Kim", role: "Driver", status: "Active", campaigns: 4, hours: 60 },
  { id: 5, name: "Olivia Martinez", role: "Foster", status: "Active", campaigns: 1, hours: 200 },
  { id: 6, name: "James Taylor", role: "Fundraiser", status: "Active", campaigns: 3, hours: 40 },
]

const stats = [
  { id: 1, name: "Active Campaigns", value: 3, icon: Calendar, color: "#58B8B2" },
  { id: 2, name: "Total Volunteers", value: 25, icon: Users, color: "#F65075" },
  { id: 3, name: "Animals Helped", value: 342, icon: Heart, color: "#FFC49B" },
  { id: 4, name: "Funds Raised", value: "₹13,20,000", icon: BarChart3, color: "#2B6670" },
]

export function PawPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [campaignStatus, setCampaignStatus] = useState("all")
  const [volunteerRole, setVolunteerRole] = useState("all")

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = campaignStatus === "all" || campaign.status === campaignStatus

    return matchesSearch && matchesStatus
  })

  const filteredVolunteers = volunteers.filter((volunteer) => {
    const matchesSearch = volunteer.name.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = volunteerRole === "all" || volunteer.role.toLowerCase() === volunteerRole.toLowerCase()

    return matchesSearch && matchesRole
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="py-8">
      <div className="relative mb-10">
        <div className="absolute inset-0 paw-pattern opacity-[0.03]" />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="h-10 w-10 rounded-full bg-[#FFC49B]/20 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-[#FFC49B]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2B6670]">PawPortal</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#7AD3D1] max-w-2xl"
          >
            Dashboard for NGOs to manage resources and volunteers. Track campaigns, coordinate volunteers, and measure
            impact.
          </motion.p>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {stats.map((stat) => (
          <motion.div key={stat.id} variants={item} whileHover={{ y: -5 }}>
            <Card className="border-none glass-card shadow-md hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#7AD3D1]" />
                </div>
                <h3 className="text-2xl font-bold text-[#2B6670] mb-1">{stat.value}</h3>
                <p className="text-[#7AD3D1]">{stat.name}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card rounded-xl shadow-md p-6 mb-8"
      >
        <Tabs defaultValue="campaigns">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <TabsList>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
            </TabsList>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]" size={18} />
                <Input
                  placeholder="Search..."
                  className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter size={18} className="text-[#7AD3D1]" />
                <Select value={campaignStatus} onValueChange={setCampaignStatus} className="w-full md:w-auto">
                  <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full px-4 py-2">
                <Plus size={16} className="mr-2" />
                New Campaign
              </Button>
            </div>
          </div>

          <TabsContent value="campaigns" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCampaigns.map((campaign) => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="border-none glass-card shadow-md hover:shadow-lg transition-all duration-300 h-full">
                    <CardContent className="p-6 h-full flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-[#2B6670]">{campaign.name}</h3>
                        <Badge className={campaign.status === "active" ? "bg-[#58B8B2]" : "bg-[#A0DADC]/50"}>
                          {campaign.status === "active" ? "Active" : "Completed"}
                        </Badge>
                      </div>

                      <p className="text-sm text-[#7AD3D1] mb-4 flex-grow">{campaign.description}</p>

                      <div className="space-y-4 mb-4">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-[#7AD3D1]">Fundraising Goal</span>
                            <span className="text-xs font-medium text-[#2B6670]">
                              {formatIndianCurrency(campaign.raised)} / {formatIndianCurrency(campaign.goal)}
                            </span>
                          </div>
                          <Progress
                            value={(campaign.raised / campaign.goal) * 100}
                            className="h-2 bg-[#A0DADC]/30"
                            indicatorClassName="bg-[#F65075]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-[#7AD3D1]">Start Date:</span>
                            <span className="ml-1 text-[#2B6670]">{campaign.startDate}</span>
                          </div>

                          <div>
                            <span className="text-[#7AD3D1]">End Date:</span>
                            <span className="ml-1 text-[#2B6670]">{campaign.endDate}</span>
                          </div>

                          <div>
                            <span className="text-[#7AD3D1]">Volunteers:</span>
                            <span className="ml-1 text-[#2B6670]">{campaign.volunteers}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-[#F65075] hover:bg-[#F65075]/90 text-white text-sm rounded-full px-4 py-2">
                          Manage
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 border-[#A0DADC] text-[#58B8B2] hover:bg-[#2B6670]/10 text-sm rounded-full px-4 py-2"
                        >
                          Reports
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="volunteers" className="mt-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#A0DADC]/30">
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Role</th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Campaigns</th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Hours</th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVolunteers.map((volunteer, index) => (
                    <motion.tr
                      key={volunteer.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b border-[#A0DADC]/30 hover:bg-[#E0FFFF]/30"
                    >
                      <td className="py-3 px-4 text-[#1A4A52] font-medium">{volunteer.name}</td>
                      <td className="py-3 px-4 text-[#2B6670]">{volunteer.role}</td>
                      <td className="py-3 px-4">
                        <Badge className={volunteer.status === "Active" ? "bg-[#58B8B2]" : "bg-[#FFC49B]"}>
                          {volunteer.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-[#2B6670]">{volunteer.campaigns}</td>
                      <td className="py-3 px-4 text-[#2B6670]">{volunteer.hours}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-[#F65075] hover:bg-[#F65075]/90 text-white text-xs rounded-full"
                          >
                            Assign
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-[#A0DADC] text-[#2B6670] hover:bg-[#2B6670]/10 text-xs rounded-full"
                          >
                            Profile
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
