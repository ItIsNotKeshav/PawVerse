"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabseclient";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

export default function AdoptionInterestPage() {
  const router = useRouter();
  const [petId, setPetId] = useState<number | null>(null);
  const searchParams = useSearchParams();
  useEffect(() => {
    const animalId = searchParams.get("animalId");
    if (animalId) {
      setPetId(parseInt(animalId, 10));
    }
  }, [searchParams]);
  const [form, setForm] = useState({
    full_name: "", //
    email: "", //
    phonenumber: "", //
    address: "", //
    employed: "", //
    salary: "", //
    pet_history: "no", //
    marital_status: "", //
    member_at_home: "no", //
    working_hours: "", //
    freq_transfers: "no", //
    pet_allergies: "no", //
    children: "no", //
    why_adopt: "", //
    what_led: "", //
  });

  // New handler: autofill form with Indian static data
  const handleAutoFill = () => {
    setForm({
      full_name: "Rajesh Kumar",
      email: "rajesh@example.com",
      phonenumber: "9876543210",
      address: "Mumbai, Maharashtra",
      employed: "yes",
      salary: "600000",
      pet_history: "yes",
      marital_status: "Married",
      member_at_home: "yes",
      working_hours: "9",
      freq_transfers: "no",
      pet_allergies: "no",
      children: "yes",
      why_adopt: "I've always loved pets and want a companion.",
      what_led: "Inspired by a family friend’s experience.",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pushRequest = async () => {
      const { error: isError } = await supabase
        .from("adoption_list")
        .insert({ ...form, pet_id: petId });

      if (isError) {
        toast("Failed to submit interest form!");
      } else {
        toast("Submitter");
      }
    };
    pushRequest();
    console.log({ ...form, pet_id: petId });
    toast.success("Interest form submitted!");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold"
        >
          Pet Adoption Interest Form {petId ? `#${petId}` : ""}
        </motion.h1>
        <Button
          type="button"
          variant="outline"
          onClick={handleAutoFill}
          className="px-4"
        >
          Auto Fill
        </Button>
      </div>

      <div className="p-4 mb-6 bg-yellow-50 border-l-4 border-yellow-400">
        <p className="text-sm">
          <strong>Disclaimer:</strong> Please provide accurate and honest
          information. Submitting false or ambiguous responses may result in
          disqualification from the priority adoption list.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contact Details */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Contact Details</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="full_name">Full Name *</Label>
              <Input
                id="full_name"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="phonenumber">Phone Number *</Label>
              <Input
                id="phonenumber"
                name="phonenumber"
                value={form.phonenumber}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="address">Address (optional)</Label>
              <Textarea
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="salary">Annual Salary *</Label>
              <Input
                id="salary"
                type="number"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </fieldset>

        {/* Previous Pet History */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Previous Pet History</legend>
          <RadioGroup
            value={form.pet_history}
            onValueChange={(v) => setForm((p) => ({ ...p, pet_history: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="prevYes" />
            <Label htmlFor="prevYes">Yes</Label>
            <RadioGroupItem value="no" id="prevNo" />
            <Label htmlFor="prevNo">No</Label>
          </RadioGroup>
        </fieldset>

        {/* Personal and Household */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Personal & Household Status</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="maritalStatus">Marital Status *</Label>
              <Select
                value={form.marital_status}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, marital_status: v }))
                }
                required
              >
                <SelectTrigger id="marital_status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single">Single</SelectItem>
                  <SelectItem value="Married">Married</SelectItem>
                  <SelectItem value="Divorced">Divorced</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Is at least one family member always at home? *</Label>
              <RadioGroup
                value={form.member_at_home}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, member_at_home: v }))
                }
                className="flex items-center gap-4"
              >
                <RadioGroupItem value="yes" id="homeYes" />
                <Label htmlFor="homeYes">Yes</Label>
                <RadioGroupItem value="no" id="homeNo" />
                <Label htmlFor="homeNo">No</Label>
              </RadioGroup>
              <p className="text-xs text-gray-500">
                (Household staff do not qualify.)
              </p>
            </div>
          </div>
        </fieldset>

        {/* Employment Details */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Employment Details</legend>
          <RadioGroup
            value={form.employed}
            onValueChange={(v) => setForm((p) => ({ ...p, employed: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="empYes" />
            <Label htmlFor="empYes">Yes</Label>
            <RadioGroupItem value="no" id="empNo" />
            <Label htmlFor="empNo">No</Label>
          </RadioGroup>

          {form.employed === "yes" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                name="working_hours"
                value={form.working_hours}
                onChange={handleChange}
                placeholder="Working Hours"
                required
              />
              <RadioGroup
                value={form.freq_transfers}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, freq_transfers: v }))
                }
                className="flex items-center gap-4"
              >
                <RadioGroupItem value="yes" id="transYes" />
                <Label htmlFor="transYes">Frequent transfers?</Label>
                <RadioGroupItem value="no" id="transNo" />
                <Label htmlFor="transNo">No</Label>
              </RadioGroup>
            </div>
          )}
        </fieldset>

        {/* Health & Living */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Health & Living Conditions</legend>
          <RadioGroup
            value={form.pet_allergies}
            onValueChange={(v) => setForm((p) => ({ ...p, pet_allergies: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="allergyYes" />
            <Label htmlFor="allergyYes">Any pet allergies?</Label>
            <RadioGroupItem value="no" id="allergyNo" />
            <Label htmlFor="allergyNo">No</Label>
          </RadioGroup>
          <RadioGroup
            value={form.children}
            onValueChange={(v) => setForm((p) => ({ ...p, children: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="childYes" />
            <Label htmlFor="childYes">Do you have children?</Label>
            <RadioGroupItem value="no" id="childNo" />
            <Label htmlFor="childNo">No</Label>
          </RadioGroup>
        </fieldset>

        {/* Motivation */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Motivation</legend>
          <Textarea
            name="what_led"
            value={form.what_led}
            onChange={handleChange}
            placeholder="Why do you want to adopt a pet?"
            required
          />
          <Textarea
            name="why_adopt"
            value={form.why_adopt}
            onChange={handleChange}
            placeholder="What led you to this decision?"
            required
          />
        </fieldset>

        {/* Closing Note & Submit */}
        <div className="space-y-2">
          <p className="text-sm text-gray-700">
            Thank you for your interest in adopting a pet. We will contact you
            when a suitable pet becomes available. We appreciate your patience.
          </p>
          <Button type="submit" className="mt-4 bg-[#F65075] text-white">
            Submit Interest
          </Button>
        </div>
      </form>
    </div>
  );
}
