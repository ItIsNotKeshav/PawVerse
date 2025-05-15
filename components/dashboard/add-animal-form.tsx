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

interface AddAnimalFormProps {
  onCloseAction: () => void;
}

export function AddAnimalForm({ onCloseAction }: AddAnimalFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    breed: "",
    age: "",
    location: "",
    status: "Available",
    health: "",
    description: "",
    image: null,
  });
  const { email } = useUserStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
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
            age: formData.age,
            description: formData.description,
            location: formData.location,
            image: formData.image,
            breed: formData.breed,
            status: formData.status,
            health: formData.health,
            type: formData.type,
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

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto"
      >
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-[#A0DADC]/30">
          <h2 className="text-xl font-bold text-[#1A4A52]">Add New Animal</h2>
          <button
            onClick={onCloseAction}
            className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-[#A0DADC]/10"
          >
            <X size={20} className="text-[#2B6670]" />
          </button>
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
                  placeholder="Animal's name"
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
                    <SelectValue placeholder="Select animal type" />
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
                  placeholder="Animal's breed"
                  className="border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                  required
                />
              </div>

              <div>
                <Label htmlFor="age" className="text-[#1A4A52]">
                  Age *
                </Label>
                <Input
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="e.g. 2 years"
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
                <Label htmlFor="description" className="text-[#1A4A52]">
                  Description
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
                <div className="flex items-center">
                  <Check size={16} className="mr-2" />
                  Add Animal
                </div>
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
