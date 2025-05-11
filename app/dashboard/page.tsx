"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Heart, Menu, X, User, LogOut, Home, Map, Stethoscope, Scale, BarChart3, Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export default function DashboardPage() {
  const router = useRouter()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleLogout = () => {
    // Simulate logout
    setTimeout(() => {
      router.push("/")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#E0FFFF]/50 flex">
      {/* Sidebar - Desktop */}
      <div className="hidden md:flex w-64 bg-white flex-col fixed h-full shadow-lg">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#2B6670]">PawVerse</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            <li>
              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-4 py-3 text-[#2B6670] font-medium rounded-lg bg-[#A0DADC]/10"
              >
                <Home size={20} />
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
              >
                <Heart size={20} />
                PawMatch
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
              >
                <Map size={20} />
                FeedMap
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
              >
                <Stethoscope size={20} />
                VetNet
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
              >
                <Scale size={20} />
                LawPaw
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
              >
                <BarChart3 size={20} />
                PawPortal
              </Link>
            </li>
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

      {/* Sidebar - Mobile */}
      {isSidebarOpen && (
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          className="md:hidden fixed inset-0 z-50 flex"
        >
          <div className="w-64 bg-white h-full shadow-lg">
            <div className="p-6 flex justify-between items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full gradient-teal flex items-center justify-center">
                  <Heart className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold text-[#2B6670]">PawVerse</span>
              </Link>
              <button onClick={() => setIsSidebarOpen(false)}>
                <X size={24} className="text-[#2B6670]" />
              </button>
            </div>

            <nav className="px-4 py-6">
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-4 py-3 text-[#2B6670] font-medium rounded-lg bg-[#A0DADC]/10"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <Home size={20} />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <Heart size={20} />
                    PawMatch
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <Map size={20} />
                    FeedMap
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <Stethoscope size={20} />
                    VetNet
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <Scale size={20} />
                    LawPaw
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 text-[#7AD3D1] hover:text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-lg transition-colors"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <BarChart3 size={20} />
                    PawPortal
                  </Link>
                </li>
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
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm py-4 px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="md:hidden text-[#2B6670]" onClick={() => setIsSidebarOpen(true)}>
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-bold text-[#2B6670]">Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]" size={18} />
                <Input
                  placeholder="Search..."
                  className="pl-10 w-64 border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
                />
              </div>

              <button className="relative text-[#2B6670]">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F65075] rounded-full text-white text-xs flex items-center justify-center">
                  3
                </span>
              </button>

              <div className="h-8 w-8 rounded-full bg-[#A0DADC] flex items-center justify-center">
                <User className="h-5 w-5 text-[#2B6670]" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#2B6670] mb-2">Welcome back, Animal Lover!</h2>
            <p className="text-[#7AD3D1]">Here's what's happening in your PawVerse community today.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="border-none shadow-md hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#F65075]/20 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-[#F65075]" />
                  </div>
                  <span className="text-2xl font-bold text-[#2B6670]">12</span>
                </div>
                <h3 className="font-medium text-[#2B6670]">Animals Waiting for Adoption</h3>
                <p className="text-sm text-[#7AD3D1]">In your area</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#58B8B2]/20 flex items-center justify-center">
                    <Map className="h-6 w-6 text-[#58B8B2]" />
                  </div>
                  <span className="text-2xl font-bold text-[#2B6670]">5</span>
                </div>
                <h3 className="font-medium text-[#2B6670]">Feeding Drives This Week</h3>
                <p className="text-sm text-[#7AD3D1]">Join and make a difference</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#FFC49B]/20 flex items-center justify-center">
                    <Stethoscope className="h-6 w-6 text-[#FFC49B]" />
                  </div>
                  <span className="text-2xl font-bold text-[#2B6670]">3</span>
                </div>
                <h3 className="font-medium text-[#2B6670]">Vet Clinics Nearby</h3>
                <p className="text-sm text-[#7AD3D1]">For emergency care</p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h3 className="text-xl font-bold text-[#2B6670] mb-4">Your Impact</h3>
            <p className="text-[#7AD3D1] mb-6">Track your contributions to animal welfare</p>

            <div className="flex justify-center">
              <div className="text-center px-8 py-4 border-r border-[#A0DADC]/30">
                <p className="text-3xl font-bold text-[#2B6670]">0</p>
                <p className="text-sm text-[#7AD3D1]">Animals Adopted</p>
              </div>
              <div className="text-center px-8 py-4 border-r border-[#A0DADC]/30">
                <p className="text-3xl font-bold text-[#2B6670]">0</p>
                <p className="text-sm text-[#7AD3D1]">Feeding Drives</p>
              </div>
              <div className="text-center px-8 py-4">
                <p className="text-3xl font-bold text-[#2B6670]">0</p>
                <p className="text-sm text-[#7AD3D1]">Reports Filed</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-[#7AD3D1] mb-4">Ready to make a difference?</p>
            <Button className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full px-6">Get Started</Button>
          </div>
        </main>
      </div>
    </div>
  )
}
