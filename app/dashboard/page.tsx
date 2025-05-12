"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Heart,
  Menu,
  X,
  User,
  LogOut,
  Home,
  MapPin,
  Stethoscope,
  Scale,
  BarChart3,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PawMatch } from "@/components/dashboard/paw-match"
import { FeedMap } from "@/components/dashboard/feed-map"
import { VetNet } from "@/components/dashboard/vet-net"
import { LawPaw } from "@/components/dashboard/law-paw"
import { PawPortal } from "@/components/dashboard/paw-portal"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"

export default function DashboardPage() {
  const router = useRouter()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [activeSection, setActiveSection] = useState("dashboard")

  const handleLogout = () => {
    // Simulate logout
    setTimeout(() => {
      router.push("/")
    }, 500)
  }

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "pawmatch", label: "PawMatch", icon: Heart },
    { id: "feedmap", label: "FeedMap", icon: MapPin },
    { id: "vetnet", label: "VetNet", icon: Stethoscope },
    { id: "lawpaw", label: "LawPaw", icon: Scale },
    { id: "pawportal", label: "PawPortal", icon: BarChart3 },
  ]

  const renderActiveSection = () => {
    switch (activeSection) {
      case "pawmatch":
        return <PawMatch />
      case "feedmap":
        return <FeedMap />
      case "vetnet":
        return <VetNet />
      case "lawpaw":
        return <LawPaw />
      case "pawportal":
        return <PawPortal />
      default:
        return <DashboardOverview onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="min-h-screen bg-[#E0FFFF]/50 flex pet-emoji-pattern">
      {/* Floating Sidebar - Desktop */}
      <div
        className={`hidden md:flex floating-sidebar fixed h-[90vh] my-[5vh] z-30 flex-col ${isSidebarCollapsed ? "collapsed w-16" : "w-64"}`}
      >
        <div className="p-6 flex items-center justify-between">
          {!isSidebarCollapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-[#1A4A52]">PawVerse</span>
            </Link>
          )}
          {isSidebarCollapsed && (
            <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center mx-auto">
              <Heart className="h-5 w-5 text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-colors ${
                    activeSection === item.id
                      ? "bg-[#A0DADC]/10 text-[#1A4A52] font-medium"
                      : "text-[#2B6670] hover:text-[#1A4A52] hover:bg-[#A0DADC]/10"
                  }`}
                >
                  <item.icon size={20} />
                  {!isSidebarCollapsed && item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-[#A0DADC]/30">
          <Button
            variant="ghost"
            className={`w-full justify-${isSidebarCollapsed ? "center" : "start"} text-[#F65075] hover:text-[#F65075]/90 hover:bg-[#F65075]/10`}
            onClick={handleLogout}
          >
            <LogOut size={18} className={isSidebarCollapsed ? "" : "mr-2"} />
            {!isSidebarCollapsed && "Log Out"}
          </Button>
        </div>

        {/* Sidebar toggle button */}
        <div className="sidebar-toggle" onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}>
          {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </div>
      </div>

      {/* Sidebar - Mobile */}
      {isSidebarOpen && (
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="md:hidden fixed inset-0 z-50 flex"
        >
          <div className="w-64 bg-white h-full shadow-lg">
            <div className="p-6 flex justify-between items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full gradient-teal flex items-center justify-center">
                  <Heart className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold text-[#1A4A52]">PawVerse</span>
              </Link>
              <button onClick={() => setIsSidebarOpen(false)}>
                <X size={24} className="text-[#1A4A52]" />
              </button>
            </div>

            <nav className="px-4 py-6">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActiveSection(item.id)
                        setIsSidebarOpen(false)
                      }}
                      className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-colors ${
                        activeSection === item.id
                          ? "bg-[#A0DADC]/10 text-[#1A4A52] font-medium"
                          : "text-[#2B6670] hover:text-[#1A4A52] hover:bg-[#A0DADC]/10"
                      }`}
                    >
                      <item.icon size={20} />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="p-4 border-t border-[#A0DADC]/30">
              <Button
                variant="ghost"
                className="w-full justify-start text-[#F65075] hover:text-[#F65075]/90 hover:bg-[#F65075]/10"
                onClick={handleLogout}
              >
                <LogOut size={18} className="mr-2" />
                Log Out
              </Button>
            </div>
          </div>

          <div className="flex-1 bg-black/20" onClick={() => setIsSidebarOpen(false)}></div>
        </motion.div>
      )}

      {/* Main Content */}
      <div className={`flex-1 ${!isSidebarCollapsed ? "md:ml-64" : "md:ml-16"} transition-all duration-300`}>
        {/* Header */}
        <header className="glass-card shadow-sm py-4 px-6 sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="md:hidden text-[#1A4A52]" onClick={() => setIsSidebarOpen(true)}>
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-bold text-[#1A4A52]">
                {navItems.find((item) => item.id === activeSection)?.label || "Dashboard"}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]" size={18} />
                <Input
                  placeholder="Search..."
                  className="pl-10 w-64 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                />
              </div>

              <button className="relative text-[#1A4A52]">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F65075] rounded-full text-white text-xs flex items-center justify-center">
                  3
                </span>
              </button>

              <div className="h-8 w-8 rounded-full bg-[#A0DADC] flex items-center justify-center">
                <User className="h-5 w-5 text-[#1A4A52]" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">{renderActiveSection()}</main>
      </div>
    </div>
  )
}
