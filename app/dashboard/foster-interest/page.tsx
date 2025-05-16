"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

export default function FosterInterestPage() {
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
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: send to API
    console.log(form);
    toast.success("Foster interest form submitted!");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold mb-4"
      >
        Pet Foster Interest Form
      </motion.h1>

      <div className="p-4 mb-6 bg-yellow-50 border-l-4 border-yellow-400">
        <p className="text-sm">
          <strong>Disclaimer:</strong> Please provide accurate and honest
          information. Submitting false or ambiguous responses may result in
          disqualification from the priority foster list.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ...existing form fields identical to adoption-interest... */}
        <Button type="submit" className="mt-4 bg-[#F65075] text-white">
          Submit Interest
        </Button>
      </form>
    </div>
  );
}
