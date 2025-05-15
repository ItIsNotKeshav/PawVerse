"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "sonner"

export default function AdoptionInterestPage() {
  const [form, setForm] = useState({
    petType: "",
    breedPref: "",
    petAge: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    salary: "",
    prevOwned: "no",
    prevSpecies: "",
    prevDuration: "",
    prevFeel: "",
    prevOutcome: "",
    maritalStatus: "",
    homeCare: "no",
    employed: "no",
    workHours: "",
    transfers: "no",
    allergies: "no",
    allergyDetails: "",
    children: "no",
    childrenDetails: "",
    motivation1: "",
    motivation2: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: send to API
    console.log(form)
    toast.success("Interest form submitted!")
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.h1 initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-2xl font-bold mb-4">
        Pet Adoption Interest Form
      </motion.h1>

      <div className="p-4 mb-6 bg-yellow-50 border-l-4 border-yellow-400">
        <p className="text-sm">
          <strong>Disclaimer:</strong> Please provide accurate and honest information. Submitting false or ambiguous
          responses may result in disqualification from the priority adoption list.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Pet Interest */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Basic Pet Interest</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="petType">Interested in *</Label>
              <Select
                value={form.petType}
                onValueChange={(v) => setForm((p) => ({ ...p, petType: v }))}
                required
              >
                <SelectTrigger id="petType">
                  <SelectValue placeholder="Select species" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cat">Cat</SelectItem>
                  <SelectItem value="Dog">Dog</SelectItem>
                  <SelectItem value="Small Mammals">Small Mammals</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="breedPref">Breed preference (optional)</Label>
              <Input
                id="breedPref"
                name="breedPref"
                value={form.breedPref}
                onChange={handleChange}
                placeholder="e.g. Labrador"
              />
            </div>
            <div>
              <Label htmlFor="petAge">Preferred age *</Label>
              <Select
                value={form.petAge}
                onValueChange={(v) => setForm((p) => ({ ...p, petAge: v }))}
                required
              >
                <SelectTrigger id="petAge">
                  <SelectValue placeholder="Select age" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Newborn">Newborn</SelectItem>
                  <SelectItem value="Young">Young</SelectItem>
                  <SelectItem value="Adult">Adult</SelectItem>
                  <SelectItem value="Any">Open to Any</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </fieldset>

        {/* Contact Details */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Contact Details</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                name="fullName"
                value={form.fullName}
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
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                value={form.phone}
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
              <Label htmlFor="salary">Monthly/Annual Salary *</Label>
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
            value={form.prevOwned}
            onValueChange={(v) => setForm((p) => ({ ...p, prevOwned: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="prevYes" />
            <Label htmlFor="prevYes">Yes</Label>
            <RadioGroupItem value="no" id="prevNo" />
            <Label htmlFor="prevNo">No</Label>
          </RadioGroup>

          {form.prevOwned === "yes" && (
            <div className="space-y-4">
              <Input
                name="prevSpecies"
                value={form.prevSpecies}
                onChange={handleChange}
                placeholder="Species/Breed"
                required
              />
              <Input
                name="prevDuration"
                value={form.prevDuration}
                onChange={handleChange}
                placeholder="Duration of ownership"
                required
              />
              <Textarea
                name="prevFeel"
                value={form.prevFeel}
                onChange={handleChange}
                placeholder="How did you feel about your pet?"
                required
              />
              <Select
                value={form.prevOutcome}
                onValueChange={(v) => setForm((p) => ({ ...p, prevOutcome: v }))}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="What happened to the pet?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Still have">Still have</SelectItem>
                  <SelectItem value="Natural death">Natural death</SelectItem>
                  <SelectItem value="Had to give away">Had to give away</SelectItem>
                  <SelectItem value="Other">Other (explain)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </fieldset>

        {/* Personal and Household */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Personal & Household Status</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="maritalStatus">Marital Status *</Label>
              <Select
                value={form.maritalStatus}
                onValueChange={(v) => setForm((p) => ({ ...p, maritalStatus: v }))}
                required
              >
                <SelectTrigger id="maritalStatus">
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
                value={form.homeCare}
                onValueChange={(v) => setForm((p) => ({ ...p, homeCare: v }))}
                className="flex items-center gap-4"
              >
                <RadioGroupItem value="yes" id="homeYes" />
                <Label htmlFor="homeYes">Yes</Label>
                <RadioGroupItem value="no" id="homeNo" />
                <Label htmlFor="homeNo">No</Label>
              </RadioGroup>
              <p className="text-xs text-gray-500">(Household staff do not qualify.)</p>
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
                name="workHours"
                value={form.workHours}
                onChange={handleChange}
                placeholder="Working Hours"
                required
              />
              <RadioGroup
                value={form.transfers}
                onValueChange={(v) => setForm((p) => ({ ...p, transfers: v }))}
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
            value={form.allergies}
            onValueChange={(v) => setForm((p) => ({ ...p, allergies: v }))}
            className="flex items-center gap-4"
          >
            <RadioGroupItem value="yes" id="allergyYes" />
            <Label htmlFor="allergyYes">Any pet allergies?</Label>
            <RadioGroupItem value="no" id="allergyNo" />
            <Label htmlFor="allergyNo">No</Label>
          </RadioGroup>
          {form.allergies === "yes" && (
            <Textarea
              name="allergyDetails"
              value={form.allergyDetails}
              onChange={handleChange}
              placeholder="Please specify"
              required
            />
          )}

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
          {form.children === "yes" && (
            <Input
              name="childrenDetails"
              value={form.childrenDetails}
              onChange={handleChange}
              placeholder="Number and ages of children"
              required
            />
          )}
        </fieldset>

        {/* Motivation */}
        <fieldset className="space-y-4">
          <legend className="font-medium">Motivation</legend>
          <Textarea
            name="motivation1"
            value={form.motivation1}
            onChange={handleChange}
            placeholder="Why do you want to adopt a pet?"
            required
          />
          <Textarea
            name="motivation2"
            value={form.motivation2}
            onChange={handleChange}
            placeholder="What led you to this decision?"
            required
          />
        </fieldset>

        {/* Closing Note & Submit */}
        <div className="space-y-2">
          <p className="text-sm text-gray-700">
            Thank you for your interest in adopting a pet. We will contact you when a suitable pet becomes available. We appreciate your patience.
          </p>
          <Button type="submit" className="mt-4 bg-[#F65075] text-white">
            Submit Interest
          </Button>
        </div>
      </form>
    </div>
  )
}
