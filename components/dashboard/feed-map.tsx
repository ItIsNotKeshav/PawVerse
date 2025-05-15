"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, Users, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TableRowSkeleton } from "@/components/ui/skeletons";
import { feedingPoints, volunteers } from "@/data/feed-map";
import type { FeedingPoint, Volunteer, FeedMapFilters } from "@/types/feed-map";
import type { LoadingState } from "@/types/common";

export function FeedMap() {
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
  const [filters, setFilters] = useState<FeedMapFilters>({
    searchTerm: "",
  });
  const [filteredPoints, setFilteredPoints] = useState<FeedingPoint[]>([]);
  const [filteredVolunteers, setFilteredVolunteers] = useState<Volunteer[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>("loading");

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      const filteredPts = feedingPoints.filter(
        (point) =>
          point.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          point.address.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );

      const filteredVols = volunteers.filter(
        (volunteer) =>
          volunteer.name
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase()) ||
          volunteer.role
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase()) ||
          volunteer.schedule
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase())
      );

      setFilteredPoints(filteredPts);
      setFilteredVolunteers(filteredVols);
      setLoadingState("success");
    }, 1000);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoadingState("loading");
    setFilters((prev) => ({ ...prev, searchTerm: e.target.value }));
  };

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
            <div className="h-10 w-10 rounded-full bg-[#58B8B2]/20 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-[#58B8B2]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A4A52]">FeedMap</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#2B6670] max-w-2xl"
          >
            Organize and track community feeding drives. Coordinate with
            volunteers to ensure regular feeding schedules for stray animals.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card rounded-xl shadow-md p-6 mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="relative w-full md:w-64">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
              size={18}
            />
            <Input
              placeholder="Search locations or volunteers..."
              className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
              value={filters.searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <Button className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full">
            <Plus size={16} className="mr-2" />
            Add Feeding Point
          </Button>
        </div>

        <Tabs defaultValue="list">
          <TabsList className="mb-6">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-0">
            <div className="grid md:grid-cols-2 gap-4">
              {loadingState === "loading"
                ? Array.from({ length: 4 }).map((_, index) => (
                    <Card
                      key={`skeleton-${index}`}
                      className="border-none shadow-md"
                    >
                      <CardContent className="p-6">
                        <div className="animate-pulse space-y-4">
                          <div className="flex justify-between">
                            <div className="h-6 bg-[#A0DADC]/30 rounded w-1/2"></div>
                            <div className="h-6 bg-[#A0DADC]/30 rounded-full w-1/4"></div>
                          </div>
                          <div className="h-4 bg-[#A0DADC]/30 rounded w-3/4"></div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="h-4 bg-[#A0DADC]/30 rounded w-full"></div>
                            <div className="h-4 bg-[#A0DADC]/30 rounded w-full"></div>
                            <div className="h-4 bg-[#A0DADC]/30 rounded w-full"></div>
                          </div>
                          <div className="h-4 bg-[#A0DADC]/30 rounded w-full"></div>
                          <div className="flex gap-2">
                            <div className="h-9 bg-[#A0DADC]/30 rounded-full w-1/2"></div>
                            <div className="h-9 bg-[#A0DADC]/30 rounded-full w-1/2"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                : filteredPoints.map((point) => (
                    <motion.div
                      key={point.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="border-none glass-card shadow-md hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold text-[#1A4A52]">
                              {point.name}
                            </h3>
                            <Badge
                              className={
                                point.volunteers < point.maxVolunteers
                                  ? "bg-[#58B8B2]"
                                  : "bg-[#F65075]"
                              }
                            >
                              {point.volunteers < point.maxVolunteers
                                ? "Needs Volunteers"
                                : "Full"}
                            </Badge>
                          </div>

                          <p className="text-sm text-[#2B6670] mb-4">
                            {point.address}
                          </p>

                          <div className="grid grid-cols-2 gap-2 mb-4">
                            <div className="flex items-center gap-1 text-xs text-[#2B6670]">
                              <Calendar size={12} />
                              <span>{point.date}</span>
                            </div>

                            <div className="flex items-center gap-1 text-xs text-[#2B6670]">
                              <Clock size={12} />
                              <span>{point.time}</span>
                            </div>

                            <div className="flex items-center gap-1 text-xs text-[#2B6670]">
                              <Users size={12} />
                              <span>
                                {point.volunteers}/{point.maxVolunteers}{" "}
                                volunteers
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-[#2B6670] mb-4">
                            Animals: {point.animals}
                          </p>

                          <div className="flex gap-2">
                            <Button
                              className="flex-1 bg-[#F65075] hover:bg-[#F65075]/90 text-white text-sm rounded-full"
                              disabled={point.volunteers >= point.maxVolunteers}
                            >
                              Join Drive
                            </Button>
                            <Button
                              variant="outline"
                              className="flex-1 border-[#A0DADC] text-[#2B6670] hover:bg-[#A0DADC]/10 text-sm rounded-full"
                            >
                              Details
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
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">
                      Schedule
                    </th>
                    <th className="text-left py-3 px-4 text-[#1A4A52] font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loadingState === "loading"
                    ? Array.from({ length: 5 }).map((_, index) => (
                        <TableRowSkeleton key={`skeleton-${index}`} />
                      ))
                    : filteredVolunteers.map((volunteer, index) => (
                        <motion.tr
                          key={volunteer.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="border-b border-[#A0DADC]/30 hover:bg-[#E0FFFF]/30"
                        >
                          <td className="py-3 px-4 text-[#1A4A52] font-medium">
                            {volunteer.name}
                          </td>
                          <td className="py-3 px-4 text-[#2B6670]">
                            {volunteer.role}
                          </td>
                          <td className="py-3 px-4">
                            <Badge
                              className={
                                volunteer.status === "Active"
                                  ? "bg-[#58B8B2]"
                                  : "bg-[#FFC49B]"
                              }
                            >
                              {volunteer.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-[#2B6670]">
                            {volunteer.schedule}
                          </td>
                          <td className="py-3 px-4">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-[#A0DADC] text-[#2B6670] hover:bg-[#A0DADC]/10 text-xs rounded-full"
                            >
                              Contact
                            </Button>
                          </td>
                        </motion.tr>
                      ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="map" className="mt-0">
            <div className="relative h-[500px] bg-[#E0FFFF]/50 rounded-lg overflow-hidden border border-[#A0DADC]/30">
              {/* Map simulation */}
              <div className="absolute inset-0 paw-pattern opacity-[0.03]" />

              {loadingState === "loading" ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#58B8B2]"></div>
                </div>
              ) : (
                filteredPoints.map((point) => (
                  <motion.div
                    key={point.id}
                    className="absolute cursor-pointer"
                    style={{
                      left: `${point.coordinates.x}%`,
                      top: `${point.coordinates.y}%`,
                    }}
                    whileHover={{ scale: 1.2 }}
                    onClick={() =>
                      setSelectedPoint(
                        point.id === selectedPoint ? null : point.id
                      )
                    }
                  >
                    <div className="relative">
                      <MapPin
                        size={30}
                        className={`text-[#58B8B2] ${
                          selectedPoint === point.id ? "fill-[#58B8B2]" : ""
                        }`}
                      />
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="absolute -inset-1 rounded-full bg-[#58B8B2]/30 -z-10"
                      />
                    </div>

                    {selectedPoint === point.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 z-10"
                      >
                        <Card className="border-none shadow-lg">
                          <CardContent className="p-4">
                            <h3 className="font-bold text-[#1A4A52] mb-1">
                              {point.name}
                            </h3>
                            <p className="text-sm text-[#2B6670] mb-2">
                              {point.address}
                            </p>

                            <div className="flex items-center gap-1 text-xs text-[#2B6670] mb-1">
                              <Calendar size={12} />
                              <span>{point.date}</span>
                            </div>

                            <div className="flex items-center gap-1 text-xs text-[#2B6670] mb-1">
                              <Clock size={12} />
                              <span>{point.time}</span>
                            </div>

                            <div className="flex items-center gap-1 text-xs text-[#2B6670] mb-3">
                              <Users size={12} />
                              <span>
                                {point.volunteers}/{point.maxVolunteers}{" "}
                                volunteers
                              </span>
                            </div>

                            <Button
                              size="sm"
                              className="w-full bg-[#F65075] hover:bg-[#F65075]/90 text-white text-xs rounded-full"
                            >
                              Join This Drive
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
