"use client";

import type React from "react";

import { useState } from "react";
import { motion } from "framer-motion";
import { Scale, Upload, AlertTriangle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const legalGuides = [
  {
    id: "animal-cruelty",
    title: "Animal Cruelty Laws",
    content:
      "Animal cruelty laws prohibit causing unnecessary or unjustifiable pain, suffering, or death to an animal. This includes neglect, physical abuse, abandonment, and failure to provide necessary food, water, shelter, or veterinary care. Penalties can include fines, imprisonment, and prohibition from owning animals in the future.",
  },
  {
    id: "reporting-obligations",
    title: "Reporting Obligations",
    content:
      "In many jurisdictions, certain professionals (like veterinarians) are mandated reporters of suspected animal abuse. However, any person who witnesses animal cruelty can and should report it to local animal control, humane society, or law enforcement. Reports can often be made anonymously.",
  },
  {
    id: "evidence-collection",
    title: "Evidence Collection Guidelines",
    content:
      "When reporting animal abuse, it's important to document as much information as possible. This includes dates, times, locations, descriptions of the animals involved, and specific details of the abuse or neglect. Photographs or videos can be particularly valuable evidence, but should be collected safely and legally.",
  },
  {
    id: "legal-protections",
    title: "Legal Protections for Reporters",
    content:
      "Many jurisdictions have laws protecting those who report animal abuse in good faith from civil liability. Additionally, some areas have anti-SLAPP (Strategic Lawsuit Against Public Participation) laws that protect individuals from being sued for speaking out on matters of public concern.",
  },
  {
    id: "animal-seizure",
    title: "Animal Seizure and Custody",
    content:
      "Law enforcement and animal control officers may have the authority to seize animals they reasonably believe are being abused or neglected. The legal standard for seizure varies by jurisdiction, but generally requires evidence that the animal is in immediate danger or suffering.",
  },
];

export function LawPaw() {
  const [abuseType, setAbuseType] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // New handler: autofill report form with Indian static data
  const handleAutoFill = () => {
    setAbuseType("neglect");
    setLocation("Mumbai, Maharashtra");
    setDescription(
      "I have witnessed severe neglect in my area; animals are left unattended and suffering in poor conditions. Please investigate."
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after showing success message
      setTimeout(() => {
        setAbuseType("");
        setLocation("");
        setDescription("");
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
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
            <div className="h-10 w-10 rounded-full bg-[#2B6670]/20 flex items-center justify-center">
              <Scale className="h-5 w-5 text-[#2B6670]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2B6670]">LawPaw</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#2B6670]/75 max-w-2xl"
          >
            Report animal abuse and access legal resources. Help protect animals
            by reporting violations and learning about animal protection laws.
          </motion.p>
        </div>
      </div>

      <Tabs defaultValue="report">
        <TabsList className="mb-6">
          <TabsTrigger value="report">Report Abuse</TabsTrigger>
          <TabsTrigger value="guide">Legal Guide</TabsTrigger>
        </TabsList>

        <TabsContent value="report" className="mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <Card className="border-none glass-card shadow-md">
              <CardContent className="p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#2B6670] mb-2">
                    Report Animal Abuse
                  </h3>
                  <p className="text-[#2B6670]/75">
                    Fill out this form to report animal abuse or neglect. Your
                    report will be handled confidentially.
                  </p>
                </div>
                {/* New Auto Fill button */}
                <div className="flex justify-end mb-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAutoFill}
                    className="px-4"
                  >
                    Auto Fill
                  </Button>
                </div>
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#58B8B2]/20 p-4 rounded-lg text-center"
                  >
                    <div className="flex justify-center mb-2">
                      <div className="h-12 w-12 rounded-full bg-[#58B8B2]/30 flex items-center justify-center">
                        <Scale className="h-6 w-6 text-[#58B8B2]" />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-[#2B6670] mb-1">
                      Report Submitted
                    </h4>
                    <p className="text-[#2B6670]/75">
                      Thank you for your report. Our team will review it and
                      take appropriate action.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="abuse-type">Type of Abuse</Label>
                      <Select
                        value={abuseType}
                        onValueChange={setAbuseType}
                        required
                      >
                        <SelectTrigger
                          id="abuse-type"
                          className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
                        >
                          <SelectValue placeholder="Select type of abuse" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="physical">
                            Physical Abuse
                          </SelectItem>
                          <SelectItem value="neglect">Neglect</SelectItem>
                          <SelectItem value="abandonment">
                            Abandonment
                          </SelectItem>
                          <SelectItem value="hoarding">
                            Animal Hoarding
                          </SelectItem>
                          <SelectItem value="fighting">
                            Animal Fighting
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="Enter address or location description"
                        className="border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe what you witnessed, including details about the animals involved"
                        className="min-h-[120px] border-[#A0DADC] focus:border-[#58B8B2] focus:ring-[#58B8B2]"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="evidence">Evidence (Optional)</Label>
                      <div className="border-2 border-dashed border-[#A0DADC] rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 text-[#2B6670]/75 mx-auto mb-2" />
                        <p className="text-[#2B6670]/75 mb-2">
                          Drag and drop files here or click to browse
                        </p>
                        <p className="text-xs text-[#2B6670]/75/70">
                          Accepted formats: JPG, PNG, MP4, MOV (Max size: 10MB)
                        </p>
                        <Input
                          id="evidence"
                          type="file"
                          className="hidden"
                          accept="image/jpeg,image/png,video/mp4,video/quicktime"
                          multiple
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            document.getElementById("evidence")?.click()
                          }
                          className="mt-4 border-[#A0DADC] text-[#58B8B2] hover:bg-[#A0DADC]/10 rounded-full"
                        >
                          Browse Files
                        </Button>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        className="w-full bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Submitting Report...
                          </div>
                        ) : (
                          "Submit Report"
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>

            <Card className="border-none glass-card shadow-md">
              <CardContent className="p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#2B6670] mb-2">
                    Reporting Guidelines
                  </h3>
                  <p className="text-[#2B6670]/75">
                    Follow these guidelines to ensure your report is effective
                    and actionable.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-[#F65075]/20 flex-shrink-0 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-[#F65075]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B6670] mb-1">
                        Emergency Situations
                      </h4>
                      <p className="text-sm text-[#2B6670]/75">
                        If an animal is in immediate danger, contact local
                        animal control or law enforcement directly.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-[#58B8B2]/20 flex-shrink-0 flex items-center justify-center">
                      <Info className="h-4 w-4 text-[#58B8B2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B6670] mb-1">
                        Be Specific
                      </h4>
                      <p className="text-sm text-[#2B6670]/75">
                        Include as many details as possible: dates, times,
                        locations, descriptions of the animals and the abuse.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-[#A0DADC]/20 flex-shrink-0 flex items-center justify-center">
                      <Upload className="h-4 w-4 text-[#A0DADC]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B6670] mb-1">
                        Document Evidence
                      </h4>
                      <p className="text-sm text-[#2B6670]/75">
                        Photos, videos, and other documentation can
                        significantly strengthen your report.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-[#FFC49B]/20 flex-shrink-0 flex items-center justify-center">
                      <Scale className="h-4 w-4 text-[#FFC49B]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B6670] mb-1">
                        Stay Safe
                      </h4>
                      <p className="text-sm text-[#2B6670]/75">
                        Never put yourself in danger to document abuse. Your
                        safety comes first.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#A0DADC]/30">
                  <h4 className="font-bold text-[#2B6670] mb-3">
                    What Happens Next?
                  </h4>
                  <ol className="space-y-2 text-[#2B6670]/75 list-decimal list-inside">
                    <li>Our team reviews your report within 24-48 hours</li>
                    <li>We may contact you for additional information</li>
                    <li>Reports are forwarded to appropriate authorities</li>
                    <li>You'll receive updates on the status of your report</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="guide" className="mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-xl shadow-md p-6"
          >
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[#2B6670] mb-2">
                Animal Protection Laws
              </h3>
              <p className="text-[#2B6670]/75">
                Understanding animal protection laws can help you identify and
                report violations effectively.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {legalGuides.map((guide) => (
                <AccordionItem
                  key={guide.id}
                  value={guide.id}
                  className="border-b border-[#A0DADC]/30"
                >
                  <AccordionTrigger className="text-[#2B6670] hover:text-[#2B6670] hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      <div className="h-8 w-8 rounded-full bg-[#2B6670]/10 flex items-center justify-center">
                        <Scale className="h-4 w-4 text-[#2B6670]" />
                      </div>
                      <span className="font-medium">{guide.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#2B6670]/75 pl-11 pr-4 pb-4">
                    {guide.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 p-4 bg-[#F65075]/10 rounded-lg">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-[#F65075]/20 flex-shrink-0 flex items-center justify-center">
                  <Info className="h-4 w-4 text-[#F65075]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2B6670] mb-1">Disclaimer</h4>
                  <p className="text-sm text-[#2B6670]/75">
                    This information is provided for educational purposes only
                    and does not constitute legal advice. Laws vary by
                    jurisdiction. Consult with a qualified attorney for specific
                    legal guidance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
