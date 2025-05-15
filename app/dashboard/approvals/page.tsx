"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabseclient";
import { Search, Filter, User, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Application = {
  id: string;
  applicantName: string;
  petName: string;
  petBreed: string;
  petType: string;
  submittedDate: string;
  status: string;
  location: string;
};

type SupabaseApplication = {
  id: string;
  created_at: string;
  full_name: string;
  status: string;
  address: string;
  pets: {
    name: string;
    breed: string;
    type: string;
    location: string;
  } | null;
};
export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const fetchApplications = async () => {
      const { data, error } = await supabase
        .from("adoption_list")
        .select(
          `id, created_at, full_name, status, address, pet_id, pets(name, breed, type, location)`,
        )
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching applications:", error);
        return;
      }
      const typedData = data as unknown as SupabaseApplication[];
      const formattedApps = typedData.map((app) => ({
        id: app.id.toString(),
        applicantName: app.full_name,
        petName: app.pets?.name || "Unknown",
        petBreed: app.pets?.breed || "Unknown",
        petType: app.pets?.type || "Unknown",
        submittedDate: new Date(app.created_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        status: app.status,
        location: app.pets?.location || "Unknown",
      }));

      setApplications(formattedApps);
    };

    fetchApplications();
  }, []);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      app.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container mx-auto py-6 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Adoption Applications
          </h1>
          <p className="text-gray-500">
            Review and manage adoption applications
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by applicant, pet, or location..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <div className="flex items-center">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Applications</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all" className="mb-6">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">
              No applications found matching your criteria.
            </p>
          </Card>
        ) : (
          filteredApplications.map((application) => (
            <Link
              href={`/dashboard/approvals/applicationReview/${application.id}`}
              key={application.id}
            >
              <Card className="p-4 my-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex flex-col md:flex-row justify-between">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="rounded-full bg-pink-100 p-3 h-12 w-12 flex items-center justify-center">
                      <User className="h-6 w-6 text-pink-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">
                          {application.applicantName}
                        </h3>
                        <Badge
                          variant={
                            application.status.toLowerCase() === "pending"
                              ? "outline"
                              : application.status.toLowerCase() === "approved"
                                ? "success"
                                : "destructive"
                          }
                        >
                          {application.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          <span>
                            {application.petName} ({application.petBreed})
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{application.submittedDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center mt-4 md:mt-0">
                    <Button variant="outline" size="sm" className="ml-auto">
                      Review
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
