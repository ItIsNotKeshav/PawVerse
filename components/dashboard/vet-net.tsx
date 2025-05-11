"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Stethoscope, MapPin, Phone, Calendar, Star, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { VetCardSkeleton } from "@/components/ui/skeletons"
import { vets } from "@/data/vet-net"
import type { Vet, VetFilters, AppointmentDetails } from "@/types/vet-net"
import type { LoadingState } from "@/types/common"

export function VetNet() {
  const [filters, setFilters] = useState<VetFilters>({
    searchTerm: "",
    specialty: "all",
    emergencyOnly: false,
  })
  const [appointmentDetails, setAppointmentDetails] = useState<AppointmentDetails>({
    date: "",
    time: "",
    reason: "",
  })
  const [filteredVets, setFilteredVets] = useState<Vet[]>([])
  const [loadingState, setLoadingState] = useState<LoadingState>("loading")

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      const filtered = vets.filter((vet) => {
        const matchesSearch =
          vet.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          vet.clinic.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          vet.address.toLowerCase().includes(filters.searchTerm.toLowerCase())

        const matchesSpecialty =
          filters.specialty === "all" || vet.specialty.toLowerCase() === filters.specialty.toLowerCase()
        const matchesEmergency = !filters.emergencyOnly || vet.emergency

        return matchesSearch && matchesSpecialty && matchesEmergency
      })

      setFilteredVets(filtered)
      setLoadingState("success")
    }, 1000)

    return () => clearTimeout(timer)
  }, [filters])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoadingState("loading")
    setFilters((prev) => ({ ...prev, searchTerm: e.target.value }))
  }

  const handleSpecialtyChange = (value: string) => {
    setLoadingState("loading")
    setFilters((prev) => ({ ...prev, specialty: value }))
  }

  const handleEmergencyOnlyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoadingState("loading")
    setFilters((prev) => ({ ...prev, emergencyOnly: e.target.checked }))
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAppointmentDetails((prev) => ({ ...prev, date: e.target.value }))
  }

  const handleTimeChange = (value: string) => {
    setAppointmentDetails((prev) => ({ ...prev, time: value }))
  }

  const handleReasonChange = (value: string) => {
    setAppointmentDetails((prev) => ({ ...prev, reason: value }))
  }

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
            <div className="h-10 w-10 rounded-full bg-[#A0DADC]/20 flex items-center justify-center">
              <Stethoscope className="h-5 w-5 text-[#A0DADC]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A4A52]">VetNet</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#2B6670] max-w-2xl"
          >
            Find veterinary support and emergency care for animals in need. Connect with verified veterinarians and
            clinics.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-xl shadow-md p-6 mb-8"
      >
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]" size={18} />
            <Input
              placeholder="Search vets or clinics..."
              className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
              value={filters.searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={18} className="text-[#7AD3D1]" />
            <Select value={filters.specialty} onValueChange={handleSpecialtyChange}>
              <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                <SelectValue placeholder="Specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                <SelectItem value="general practice">General Practice</SelectItem>
                <SelectItem value="surgery">Surgery</SelectItem>
                <SelectItem value="dermatology">Dermatology</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="emergency & critical care">Emergency & Critical Care</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.emergencyOnly}
                onChange={handleEmergencyOnlyChange}
                className="rounded border-[#A0DADC] text-[#F65075] focus:ring-[#F65075]"
              />
              <span className="text-[#1A4A52]">Emergency Services Only</span>
            </label>
          </div>
        </div>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        {loadingState === "loading"
          ? Array.from({ length: 3 }).map((_, index) => (
              <motion.div key={`skeleton-${index}`} variants={item}>
                <VetCardSkeleton />
              </motion.div>
            ))
          : filteredVets.map((vet) => (
              <motion.div key={vet.id} variants={item} whileHover={{ y: -5 }}>
                <Card className="border-none shadow-md hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/4">
                        <div className="flex flex-col items-center md:items-start">
                          <div className="w-24 h-24 rounded-full overflow-hidden mb-4 relative">
                            <img src={vet.image || "/placeholder.svg"} alt={vet.name} className="object-cover" />
                          </div>

                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={16}
                                className={
                                  i < Math.floor(vet.rating) ? "text-[#FFC49B] fill-[#FFC49B]" : "text-[#A0DADC]/30"
                                }
                              />
                            ))}
                            <span className="text-sm text-[#1A4A52] ml-1">{vet.rating}</span>
                          </div>

                          <p className="text-xs text-[#2B6670]">{vet.reviews} reviews</p>
                        </div>
                      </div>

                      <div className="md:w-2/4">
                        <div className="mb-4">
                          <h3 className="text-xl font-bold text-[#1A4A52]">{vet.name}</h3>
                          <p className="text-[#2B6670]">{vet.clinic}</p>
                          <Badge className="mt-2 bg-[#A0DADC]/20 text-[#1A4A52] hover:bg-[#A0DADC]/30">
                            {vet.specialty}
                          </Badge>
                          {vet.emergency && (
                            <Badge className="ml-2 mt-2 bg-[#F65075]/20 text-[#F65075] hover:bg-[#F65075]/30">
                              24/7 Emergency
                            </Badge>
                          )}
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <MapPin size={16} className="text-[#7AD3D1]" />
                            <span className="text-[#2B6670]">{vet.address}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Phone size={16} className="text-[#7AD3D1]" />
                            <span className="text-[#2B6670]">{vet.phone}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Calendar size={16} className="text-[#7AD3D1]" />
                            <span className="text-[#2B6670]">{vet.hours}</span>
                          </div>
                        </div>
                      </div>

                      <div className="md:w-1/4 flex flex-col justify-center items-center md:items-end gap-3">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="w-full md:w-auto bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full">
                              Book Appointment
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle className="text-[#1A4A52]">Book an Appointment</DialogTitle>
                            </DialogHeader>
                            <div className="py-4">
                              <div className="mb-4">
                                <h3 className="text-lg font-medium text-[#1A4A52] mb-1">{vet.name}</h3>
                                <p className="text-[#2B6670]">{vet.clinic}</p>
                              </div>

                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-medium text-[#1A4A52] mb-1">Select Date</label>
                                  <Input
                                    type="date"
                                    value={appointmentDetails.date}
                                    onChange={handleDateChange}
                                    className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-[#1A4A52] mb-1">Select Time</label>
                                  <Select value={appointmentDetails.time} onValueChange={handleTimeChange}>
                                    <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                                      <SelectValue placeholder="Choose a time" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                                      <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                                      <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                                      <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                                      <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                                      <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                                      <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-[#1A4A52] mb-1">
                                    Reason for Visit
                                  </label>
                                  <Select value={appointmentDetails.reason} onValueChange={handleReasonChange}>
                                    <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                                      <SelectValue placeholder="Select reason" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="check-up">Regular Check-up</SelectItem>
                                      <SelectItem value="vaccination">Vaccination</SelectItem>
                                      <SelectItem value="illness">Illness</SelectItem>
                                      <SelectItem value="injury">Injury</SelectItem>
                                      <SelectItem value="surgery">Surgery Consultation</SelectItem>
                                      <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <Button className="w-full bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full">
                                  Confirm Booking
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="outline"
                          className="w-full md:w-auto border-[#A0DADC] text-[#2B6670] hover:bg-[#A0DADC]/10 rounded-full"
                        >
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </motion.div>
    </div>
  )
}
