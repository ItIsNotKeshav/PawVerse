"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, MapPin, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatCardSkeleton } from "@/components/ui/skeletons"
import type { LoadingState } from "@/types/common"

interface DashboardOverviewProps {
  onNavigate: (section: string) => void
}

export function DashboardOverview({ onNavigate }: DashboardOverviewProps) {
  const [loadingState, setLoadingState] = useState<LoadingState>("loading")

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setLoadingState("success")
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const stats = [
    {
      id: 1,
      icon: Heart,
      color: "#F65075",
      value: 12,
      label: "Animals Waiting for Adoption",
      description: "In your area",
      section: "pawmatch",
    },
    {
      id: 2,
      icon: MapPin,
      color: "#58B8B2",
      value: 5,
      label: "Feeding Drives This Week",
      description: "Join and make a difference",
      section: "feedmap",
    },
    {
      id: 3,
      icon: Stethoscope,
      color: "#FFC49B",
      value: 3,
      label: "Vet Clinics Nearby",
      description: "For emergency care",
      section: "vetnet",
    },
  ]

  const navItems = [
    { id: "pawmatch", label: "PawMatch", icon: Heart, color: "#F65075" },
    { id: "feedmap", label: "FeedMap", icon: MapPin, color: "#58B8B2" },
    { id: "vetnet", label: "VetNet", icon: Stethoscope, color: "#FFC49B" },
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1A4A52] mb-2">Welcome back, Animal Lover!</h2>
        <p className="text-[#2B6670]">Here's what's happening in your PawVerse community today.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {loadingState === "loading"
          ? Array.from({ length: 3 }).map((_, index) => <StatCardSkeleton key={`skeleton-${index}`} />)
          : stats.map((stat) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: stat.id * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="glass-card rounded-xl shadow-md p-6 h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                    </div>
                    <span className="text-2xl font-bold text-[#1A4A52]">{stat.value}</span>
                  </div>
                  <h3 className="font-medium text-[#1A4A52]">{stat.label}</h3>
                  <p className="text-sm text-[#2B6670]">{stat.description}</p>
                  <Button
                    onClick={() => onNavigate(stat.section)}
                    variant="link"
                    className="px-0 hover:text-opacity-80 mt-4"
                    style={{ color: stat.color }}
                  >
                    View in {navItems.find((item) => item.id === stat.section)?.label}
                  </Button>
                </div>
              </motion.div>
            ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="glass-card rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-[#1A4A52] mb-4">Your Impact</h3>
          <p className="text-[#2B6670] mb-6">Track your contributions to animal welfare</p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-0">
            <div className="text-center px-8 py-4 md:border-r border-[#A0DADC]/30">
              <p className="text-3xl font-bold text-[#1A4A52]">0</p>
              <p className="text-sm text-[#2B6670]">Animals Adopted</p>
            </div>
            <div className="text-center px-8 py-4 md:border-r border-[#A0DADC]/30">
              <p className="text-3xl font-bold text-[#1A4A52]">0</p>
              <p className="text-sm text-[#2B6670]">Feeding Drives</p>
            </div>
            <div className="text-center px-8 py-4">
              <p className="text-3xl font-bold text-[#1A4A52]">0</p>
              <p className="text-sm text-[#2B6670]">Reports Filed</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <p className="text-[#2B6670] mb-4">Ready to make a difference?</p>
        <div className="flex flex-wrap justify-center gap-4">
          {navItems.map((item) => (
            <Button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="bg-white hover:bg-white/90 border border-[#A0DADC] shadow-sm rounded-full"
              style={{ color: item.color }}
            >
              <item.icon size={16} className="mr-2" />
              {item.label}
            </Button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
