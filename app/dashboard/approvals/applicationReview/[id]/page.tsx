"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  X,
  Heart,
  User,
  Mail,
  Phone,
  Home,
  Briefcase,
  Calendar,
  DollarSign,
  FileText,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/lib/supabseclient";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const handleApplicationDecision = async (
  applicationId: number,
  decision: string,
) => {
  try {
    const { error: isError } = await supabase
      .from("adoption_list")
      .update({ status: decision })
      .eq("id", applicationId);
    toast("Success");
  } catch (error) {
    toast("Error updating application");
  }
};

export default function ApplicationReviewPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [application, setApplication] = useState<any | null>(null);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null,
  );

  useEffect(() => {
    const fetchData = async () => {
      const { data: applicantData, error: appError } = await supabase
        .from("adoption_list")
        .select("*")
        .eq("id", params.id)
        .single();

      if (appError) {
        console.error("Error fetching applicant:", appError);
        return;
      }

      const { data: petData, error: petError } = await supabase
        .from("pets")
        .select("*")
        .eq("id", applicantData.pet_id)
        .single();

      if (petError) {
        console.error("Error fetching pet:", petError);
        return;
      }

      setApplication({
        id: applicantData.id,
        status: applicantData.status,
        submittedDate: applicantData.created_at, // or formatted date
        applicant: {
          fullName: applicantData.full_name,
          email: applicantData.email,
          phone: applicantData.phonenumber,
          address: applicantData.address,
          annualSalary: applicantData.salary,
          previousPetHistory: applicantData.pet_history,
          maritalStatus: applicantData.marital_status,
          familyMemberAtHome: applicantData.member_at_home,
          employed: applicantData.employed,
          workHours: applicantData.working_hours,
          frequentTransfers: applicantData.freq_transfers,
          petAllergies: applicantData.pet_allergies,
          hasChildren: applicantData.has_children,
          motivation: applicantData.what_led,
          additionalInfo: applicantData.additional_info,
        },
        pet: {
          id: petData.id,
          name: petData.name,
          type: petData.type,
          breed: petData.breed,
          age: petData.age,
          location: petData.location,
          healthStatus: petData.health,
          imageUrl: petData.image_url || "/placeholder.svg",
        },
      });
    };

    fetchData();
  }, []);

  if (!application) return <div className="text-center py-20">Loading...</div>;
  return (
    <div className="container mx-auto py-6 max-w-6xl">
      <div className="flex items-center mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="mr-2"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-semibold text-gray-800">
          Adoption Application Review
        </h1>
        <Badge
          className="ml-4"
          variant={
            application.status === "Pending"
              ? "outline"
              : application.status === "Approved"
                ? "success"
                : "destructive"
          }
        >
          {application.status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card className="mb-6">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    Applicant Information
                  </h2>
                  <p className="text-sm text-gray-500">
                    Application #{application.id} • Submitted on{" "}
                    {application.submittedDate}
                  </p>
                </div>
              </div>

              <Tabs defaultValue="personal" className="mt-6">
                <TabsList className="mb-4">
                  <TabsTrigger value="personal">Personal Details</TabsTrigger>
                  <TabsTrigger value="household">Household</TabsTrigger>
                  <TabsTrigger value="employment">Employment</TabsTrigger>
                  <TabsTrigger value="motivation">Motivation</TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <User className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Full Name
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.fullName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Email
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Phone Number
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.phone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Home className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Address
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Heart className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Previous Pet History
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.previousPetHistory}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Pet Allergies
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.petAllergies}
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="household" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <User className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Marital Status
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.maritalStatus}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Home className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Family Member Always at Home
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.familyMemberAtHome}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <User className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Has Children
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.hasChildren}
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="employment" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <Briefcase className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Employment Status
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.employed}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Calendar className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Work Hours
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.workHours}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <DollarSign className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Annual Salary
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.annualSalary}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Home className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Frequent Transfers
                        </p>
                        <p className="text-gray-800">
                          {application.applicant.frequentTransfers}
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="motivation" className="space-y-4">
                  <div className="flex items-start">
                    <FileText className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Motivation for Adoption
                      </p>
                      <p className="text-gray-800">
                        {application.applicant.motivation}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <FileText className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Additional Information
                      </p>
                      <p className="text-gray-800">
                        {application.applicant.additionalInfo}
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Application Timeline
              </h2>
              <div className="space-y-4">
                <div className="flex">
                  <div className="mr-4 flex flex-col items-center">
                    <div className="rounded-full h-8 w-8 bg-pink-100 flex items-center justify-center">
                      <FileText className="h-4 w-4 text-pink-500" />
                    </div>
                    <div className="h-full w-0.5 bg-gray-200 mt-2"></div>
                  </div>
                  <div>
                    <p className="font-medium">Application Submitted</p>
                    <p className="text-sm text-gray-500">
                      {application.submittedDate}
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="mr-4 flex flex-col items-center">
                    <div className="rounded-full h-8 w-8 bg-gray-100 flex items-center justify-center">
                      <User className="h-4 w-4 text-gray-500" />
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">Under Review</p>
                    <p className="text-sm text-gray-500">
                      Waiting for admin decision
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="mb-6">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Pet Information
              </h2>
              <div className="flex flex-col items-center mb-4">
                <img
                  src={application.pet.imageUrl || "/placeholder.svg"}
                  alt={application.pet.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold">
                  {application.pet.name}
                </h3>
                <p className="text-gray-500">{application.pet.breed}</p>
              </div>
              <Separator className="my-4" />
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Type</span>
                  <span className="font-medium">{application.pet.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Age</span>
                  <span className="font-medium">{application.pet.age}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium">
                    {application.pet.location}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Health Status</span>
                  <span className="font-medium">
                    {application.pet.healthStatus}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Decision
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Review the application carefully before making a decision.
              </p>

              <div className="space-y-3">
                <Button
                  className="w-full bg-green-500 hover:bg-green-600"
                  onClick={() => {
                    setActionType("approve");
                    setIsConfirmDialogOpen(true);
                  }}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Approve Application
                </Button>

                <Button
                  variant="outline"
                  className="w-full border-red-500 text-red-500 hover:bg-red-50"
                  onClick={() => {
                    setActionType("reject");
                    setIsConfirmDialogOpen(true);
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  Reject Application
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approve" ? "Approve" : "Reject"} Application
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to{" "}
              {actionType === "approve" ? "approve" : "reject"} this
              application?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsConfirmDialogOpen(false);
                setActionType(null);
              }}
            >
              Cancel
            </Button>
            <Button
              className={
                actionType === "approve"
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600 text-white"
              }
              onClick={async () => {
                await handleApplicationDecision(
                  application.id,
                  actionType === "approve" ? "approved" : "rejected",
                );
                setIsConfirmDialogOpen(false);
                setActionType(null);
                router.push("/dashboard/approvals");
              }}
            >
              Confirm {actionType === "approve" ? "Approval" : "Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
