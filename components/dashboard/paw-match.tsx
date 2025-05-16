"use client";

import type React from "react";
import { useRouter } from "next/navigation";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Filter, Search, MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AnimalCardSkeleton } from "@/components/ui/skeletons";
import { AddAnimalForm } from "@/components/dashboard/add-animal-form";
import type { AnimalFilters } from "@/types/paw-match";
import type { LoadingState } from "@/types/common";
import { toast } from "sonner";
import { supabase } from "@/lib/supabseclient";
interface Animal {
  id: number;
  name: string;
  breed: string;
  age: number;
  status: string;
  image?: string;
  description?: string;
  location: string;
  health?: string;
  type?: string;
}
export function PawMatch() {
  const router = useRouter();
  const [filters, setFilters] = useState<AnimalFilters>({
    searchTerm: "",
    animalType: "all",
    status: "all",
  });
  const [filteredAnimals, setFilteredAnimals] = useState<Animal[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>("loading");
  const [showAddForm, setShowAddForm] = useState(false);
  const [animals, setAnimals] = useState<Animal[]>([]);

  useEffect(() => {
    const gettingPetData = async () => {
      try {
        const { data: allPets, error: error } = await supabase
          .from("pets")
          .select("*");

        console.log(allPets);
        if (allPets) {
          const mappedPets = allPets?.map((pet) => ({
            id: pet.id || 0, // Fallback if id is missing
            name: pet.name || "Unnamed",
            breed: pet.breed || "Unknown Breed",
            age: pet.age || 0,
            status: pet.status || "Available",
            image: pet.image || "/placeholder.svg",
            description: pet.description || "",
            location: pet.location || "Unknown",
            health: pet.health || "",
            type: pet.type || "dog",
          }));
          console.log("here is mapepd pets");
          console.log(mappedPets);
          setAnimals(mappedPets);
        }
      } catch (Err) {
        toast(`Error fetching data! ${Err}`, {
          style: {
            color: "red",
          },
        });
      } finally {
        setLoadingState("success");
      }
    };
    gettingPetData();
  }, []);

  useEffect(() => {
    if (animals.length === 0) return;

    const timer = setTimeout(() => {
      const filtered = animals.filter((animal) => {
        const matchesSearch =
          animal.name
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase()) ||
          animal.breed
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase()) ||
          animal.location
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase());

        const matchesType =
          filters.animalType === "all" || animal.type === filters.animalType;

        const matchesStatus =
          filters.status === "all" ||
          (filters.status === "available" && animal.status === "Available") ||
          (filters.status === "foster" && animal.status === "Foster Only");

        return matchesSearch && matchesType && matchesStatus;
      });

      setFilteredAnimals(filtered);
      setLoadingState("success");
    }, 500); // reduced delay for better UX

    return () => clearTimeout(timer);
  }, [filters, animals]); // 👈 added `animals` here

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoadingState("loading");
    setFilters((prev) => ({ ...prev, searchTerm: e.target.value }));
  };

  const handleAnimalTypeChange = (value: string) => {
    setLoadingState("loading");
    setFilters((prev) => ({ ...prev, animalType: value }));
  };

  const handleStatusChange = (value: string) => {
    setLoadingState("loading");
    setFilters((prev) => ({ ...prev, status: value }));
  };

  const handleAdopt = (animalId: number) => {
    router.push(`/dashboard/adoption-interest?animalId=${animalId}`);
  };

  const handleFoster = () => {
    router.push("/dashboard/foster-interest");
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
            <div className="h-10 w-10 rounded-full bg-[#F65075]/20 flex items-center justify-center">
              <Heart className="h-5 w-5 text-[#F65075]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A4A52]">PawMatch</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#2B6670] max-w-2xl"
          >
            Connect with animals waiting for adoption or foster homes. Find your
            perfect companion and give them a forever home.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card rounded-xl shadow-md p-6 mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div className="grid md:grid-cols-3 gap-4 w-full md:w-auto">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
                size={18}
              />
              <Input
                placeholder="Search by name, breed, location..."
                className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                value={filters.searchTerm}
                onChange={handleSearchChange}
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-[#7AD3D1]" />
              <Select
                value={filters.animalType}
                onValueChange={handleAnimalTypeChange}
              >
                <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                  <SelectValue placeholder="Animal Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Animals</SelectItem>
                  <SelectItem value="dog">Dogs</SelectItem>
                  <SelectItem value="cat">Cats</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-[#7AD3D1]" />
              <Select value={filters.status} onValueChange={handleStatusChange}>
                <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="available">
                    Available for Adoption
                  </SelectItem>
                  <SelectItem value="foster">Foster Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full"
            onClick={() => setShowAddForm(true)}
          >
            <Plus size={16} className="mr-2" />
            Add Listing
          </Button>
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {loadingState === "loading"
          ? Array.from({ length: 6 }).map((_, index) => (
              <motion.div key={`skeleton-${index}`} variants={item}>
                <AnimalCardSkeleton />
              </motion.div>
            ))
          : filteredAnimals.map((animal) => (
              <motion.div
                key={animal.id}
                variants={item}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="overflow-hidden h-full border-none glass-card shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="relative h-64">
                    <Image
                      src={animal.image || "/placeholder.svg"}
                      alt={animal.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge
                        className={
                          animal.status === "Available"
                            ? "bg-[#58B8B2]"
                            : "bg-[#FFC49B]"
                        }
                      >
                        {animal.status}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-[#1A4A52]">
                        {animal.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="border-[#A0DADC] text-[#2B6670]"
                      >
                        {animal.type === "dog" ? "Dog" : "Cat"}
                      </Badge>
                    </div>
                    <p className="text-[#2B6670] mb-1">{animal.breed}</p>
                    <p className="text-[#2B6670] mb-3">{animal.age} years</p>

                    <div className="flex items-center gap-1 text-sm text-[#2B6670] mb-4">
                      <MapPin size={14} />
                      <span>{animal.location}</span>
                    </div>

                    <p className="text-sm text-[#2B6670] mb-6">
                      {animal.health}
                    </p>

                    <div className="flex gap-3">
                      {animal.status === "Available" && (
                        <Button
                          className="flex-1 bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full"
                          onClick={() => handleAdopt(animal.id)}
                        >
                          Adopt
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        className="flex-1 border-[#A0DADC] text-[#2B6670] hover:bg-[#2B6670]/10 rounded-full"
                        onClick={handleFoster}
                      >
                        {animal.status === "Available"
                          ? "Foster"
                          : "Foster Now"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </motion.div>

      {/* Add Animal Form Modal */}
      <AnimatePresence>
        {showAddForm && (
          <AddAnimalForm onCloseAction={() => setShowAddForm(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
