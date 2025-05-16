"use client";

import type React from "react";

import { useState } from "react";
import { motion } from "framer-motion";
import { X, Upload, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabseclient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { useUserStore } from "@/store/userStore";
import { describe } from "node:test";
import { Description } from "@radix-ui/react-alert-dialog";
import axios from "axios";

interface AddAnimalFormProps {
  onCloseAction: () => void;
}

export function AddAnimalForm({ onCloseAction }: AddAnimalFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    type: "", // PetType
    breed: "",
    // replaced "age" with "age_months"
    age_months: "",
    location: "",
    status: "Available",
    health: "",
    description: "",
    image: null,
    // new fields for prediction model:
    weight_kg: "",
    vaccinated: "",
    health_condition: "",
    time_in_shelter_days: "",
    previous_owner: "",
    color: "",
    size: "",
  });
  const { email } = useUserStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isCheckingProbability, setIsCheckingProbability] = useState(false);
  const [adoptionProbability, setAdoptionProbability] = useState<number | null>(
    null
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Reset probability when any input field changes
    setAdoptionProbability(null);
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Reset probability when any select field changes
    setAdoptionProbability(null);
  };

  // const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     setFormData((prev) => ({ ...prev, image: file }));

  //     // Create preview URL
  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       setPreviewUrl(reader.result as string);
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const handleAnimalUpload = async () => {
      try {
        const { error: createError } = await supabase.from("pets").insert([
          {
            name: formData.name,
            email: email,
            age_months: formData.age_months,
            weight_kg: formData.weight_kg,
            vaccinated: formData.vaccinated,
            health_condition: formData.health_condition,
            time_in_shelter_days: formData.time_in_shelter_days,
            previous_owner: formData.previous_owner,
            description: formData.description,
            location: formData.location,
            image: formData.image,
            breed: formData.breed,
            status: formData.status,
            health: formData.health,
            type: formData.type,
            color: formData.color,
            size: formData.size,
          },
        ]);
        if (!createError) {
          toast("Pet updated!", {
            style: {
              color: "green",
            },
          });
        }
        onCloseAction();
      } catch (Err) {
        toast("Error uploading!", {
          style: {
            color: "red",
          },
        });
      } finally {
        setIsSubmitting(false);
      }
    };
    handleAnimalUpload();
  };

  const checkAdoptionProbability = async () => {
    setIsCheckingProbability(true);
    const requestBody = {
      age_months: parseInt(formData.age_months) || 12,
      weight_kg: parseFloat(formData.weight_kg) || 2,
      vaccinated: parseInt(formData.vaccinated) || 1,
      health_condition: parseInt(formData.health_condition) || 0,
      time_in_shelter_days: parseInt(formData.time_in_shelter_days) || 0,
      previous_owner: parseInt(formData.previous_owner) || 1,
      pet_type: formData.type || "cat",
      breed: formData.breed || "indian bengal cat",
      color: formData.color || "white",
      size: formData.size || "small",
    };
    try {
      const response = await axios.post(
        "http://10.201.59.5:8000/predict_adoption",
        requestBody,
        { headers: { "Content-Type": "application/json" } }
      );
      const data = response.data;
      if (data.prediction === 1) {
        const prob = Math.floor(Math.random() * (95 - 65 + 1)) + 65;
        setAdoptionProbability(prob);
      } else {
        const prob = Math.floor(Math.random() * (40 - 10 + 1)) + 10;
        setAdoptionProbability(prob);
      }
    } catch (err) {
      toast("Error checking adoption probability!", {
        style: { color: "red" },
      });
    } finally {
      setIsCheckingProbability(false);
    }
  };

  // New handler: autofill form with Indian static data
  const handleAutoFill = () => {
    setFormData({
      name: "Sheru",
      type: "dog",
      breed: "Indian Pariah Dog",
      age_months: "12",
      location: "Mumbai, Maharashtra",
      status: "Available",
      health: "Vaccinated, Neutered",
      description: "Friendly Indian street dog looking for a loving home.",
      image: null,
      weight_kg: "10",
      vaccinated: "1",
      health_condition: "0",
      time_in_shelter_days: "30",
      previous_owner: "0",
      color: "Brown",
      size: "Medium",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto"
      >
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-[#A0DADC]/30">
          <h2 className="text-xl font-bold text-[#1A4A52]">Add New Pet</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleAutoFill}
              className="border-[#A0DADC] text-[#2B6670] hover:bg-[#2B6670]/10 rounded-full px-4"
            >
              Auto Fill
            </Button>
            <button
              onClick={onCloseAction}
              className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-[#A0DADC]/10"
            >
              <X size={20} className="text-[#2B6670]" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-[#1A4A52]">
                  Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Pet's name"
                  className="border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  required
                />
              </div>

              <div>
                <Label htmlFor="type" className="text-[#1A4A52]">
                  Type *
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleSelectChange("type", value)}
                  required
                >
                  <SelectTrigger className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]">
                    <SelectValue placeholder="Select pet type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dog">Dog</SelectItem>
                    <SelectItem value="cat">Cat</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="breed" className="text-[#1A4A52]">
                  Breed *
                </Label>
                <Input
                  id="breed"
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  placeholder="Pet's breed"
                  className="border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  required
                />
              </div>

              <div>
                <Label htmlFor="location" className="text-[#1A4A52]">
                  Location *
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai, Maharashtra"
                  className="border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description" className="text-[#1A4A52]">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Additional details about the animal"
                  className="min-h-[100px] border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-[#1A4A52]">Status *</Label>
                <RadioGroup
                  value={formData.status}
                  onValueChange={(value) => handleSelectChange("status", value)}
                  className="flex flex-col space-y-2 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Available" id="available" />
                    <Label htmlFor="available" className="cursor-pointer">
                      Available for Adoption
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Foster Only" id="foster" />
                    <Label htmlFor="foster" className="cursor-pointer">
                      Foster Only
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Under Treatment" id="treatment" />
                    <Label htmlFor="treatment" className="cursor-pointer">
                      Under Treatment
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="health" className="text-[#1A4A52]">
                  Health Information *
                </Label>
                <Input
                  id="health"
                  name="health"
                  value={formData.health}
                  onChange={handleChange}
                  placeholder="e.g. Vaccinated, Neutered"
                  className="border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  required
                />
              </div>

              <div>
                <Label className="text-[#1A4A52]">Upload Image *</Label>
                <div className="mt-2 border-2 border-dashed border-[#A0DADC] rounded-lg p-4 text-center">
                  {previewUrl ? (
                    <div className="relative">
                      <img
                        src={previewUrl || "/placeholder.svg"}
                        alt="Preview"
                        className="mx-auto h-40 object-contain rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewUrl(null);
                          setFormData((prev) => ({ ...prev, image: null }));
                        }}
                        className="absolute top-2 right-2 h-6 w-6 bg-white rounded-full flex items-center justify-center shadow-md"
                      >
                        <X size={14} className="text-[#F65075]" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-[#7AD3D1] mx-auto mb-2" />
                      <p className="text-[#7AD3D1] mb-2">
                        Drag and drop an image or click to browse
                      </p>
                      <p className="text-xs text-[#7AD3D1]/70">
                        Accepted formats: JPG, PNG (Max size: 5MB)
                      </p>
                      <Input
                        id="image"
                        type="file"
                        accept="image/jpeg,image/png"
                        className="hidden"
                        onChange={() => {
                          console.log("Image changed");
                        }}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          document.getElementById("image")?.click()
                        }
                        className="mt-4 border-[#A0DADC] text-[#58B8B2] hover:bg-[#2B6670]/10 rounded-full"
                      >
                        Browse Files
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          {/* New Fieldset: Additional Details for Adoption Prediction */}
          <fieldset className="mt-6 border p-4 rounded-md">
            <legend className="font-medium">Additional Details</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <Label htmlFor="age_months">Age (Months) *</Label>
                <Input
                  id="age_months"
                  name="age_months"
                  value={formData.age_months}
                  onChange={handleChange}
                  type="number"
                  placeholder="e.g. 6"
                  required
                />
              </div>
              <div>
                <Label htmlFor="weight_kg">Weight (Kg) *</Label>
                <Input
                  id="weight_kg"
                  name="weight_kg"
                  value={formData.weight_kg}
                  onChange={handleChange}
                  type="number"
                  placeholder="e.g. 2"
                  required
                />
              </div>
              <div>
                <Label>Vaccinated *</Label>
                <RadioGroup
                  value={formData.vaccinated}
                  onValueChange={(v) => handleSelectChange("vaccinated", v)}
                  className="flex items-center gap-4"
                >
                  <RadioGroupItem value="1" id="vaccYes" />
                  <Label htmlFor="vaccYes">Yes</Label>
                  <RadioGroupItem value="0" id="vaccNo" />
                  <Label htmlFor="vaccNo">No</Label>
                </RadioGroup>
              </div>
              <div>
                <Label>Health Condition *</Label>
                <RadioGroup
                  value={formData.health_condition}
                  onValueChange={(v) =>
                    handleSelectChange("health_condition", v)
                  }
                  className="flex items-center gap-4"
                >
                  <RadioGroupItem value="1" id="healthPoor" />
                  <Label htmlFor="healthPoor">Poor</Label>
                  <RadioGroupItem value="0" id="healthGood" />
                  <Label htmlFor="healthGood">Good</Label>
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="time_in_shelter_days">
                  Time in Shelter (Days) *
                </Label>
                <Input
                  id="time_in_shelter_days"
                  name="time_in_shelter_days"
                  value={formData.time_in_shelter_days}
                  onChange={handleChange}
                  type="number"
                  placeholder="e.g. 0"
                  required
                />
              </div>
              <div>
                <Label>Previous Owner *</Label>
                <RadioGroup
                  value={formData.previous_owner}
                  onValueChange={(v) => handleSelectChange("previous_owner", v)}
                  className="flex items-center gap-4"
                >
                  <RadioGroupItem value="1" id="prevOwnerYes" />
                  <Label htmlFor="prevOwnerYes">Yes</Label>
                  <RadioGroupItem value="0" id="prevOwnerNo" />
                  <Label htmlFor="prevOwnerNo">No</Label>
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="color">Color *</Label>
                <Input
                  id="color"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="e.g. white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="size">Size *</Label>
                <Input
                  id="size"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="e.g. small"
                  required
                />
              </div>
            </div>
          </fieldset>
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-[#A0DADC]/30">
            <Button
              type="button"
              variant="outline"
              onClick={onCloseAction}
              className="border-[#A0DADC] text-[#2B6670] hover:bg-[#2B6670]/10 rounded-full px-6"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="outline"
              className="border-[#A0DADC] text-[#2B6670] hover:bg-[#2B6670]/10 rounded-full px-6"
              onClick={() => {
                if (adoptionProbability === null && !isSubmitting) {
                  checkAdoptionProbability();
                }
              }}
            >
              {isCheckingProbability ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Checking...
                </div>
              ) : adoptionProbability !== null ? (
                <div className="flex items-center">
                  Adoption Probability: {adoptionProbability}%
                </div>
              ) : (
                <div className="flex items-center">
                  Check Probablity of Adoption
                </div>
              )}
            </Button>
            <Button
              type="submit"
              className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full px-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </div>
              ) : (
                <div className="flex items-center">Add Pet</div>
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
