"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
// import axios from "axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";
import { useRouter } from "next/navigation";

interface ProfessionalData {
  fname: string;
  lname: string;
  email: string;
  mobile_no: string;
  gender: string;
  role_id: string;
  specialties: string;
  experience: string;
  qualification: string;
  degree: string;
  bio: string;
  fee_amount: string;
  discount_fee_amount: string;
  about_description: string;
  provider_type: string;
  user_type: string;
  profileImage?: string;
}

const dummyData: ProfessionalData = {
  fname: "Ravindra",
  lname: "Kumar",
  email: "ravindraietbu@gmail.com",
  mobile_no: "9648316865",
  gender: "male",
  role_id: "3",
  specialties: "Anxiety, CBT",
  experience: "2",
  qualification: "B. Tech",
  degree: "CSE, Btech",
  bio: "Implemented API integration using FormData to handle file upload\n\nProperly structured the request to match backend expectations",
  fee_amount: "1000",
  discount_fee_amount: "600",
  about_description:
    "Implemented API integration using FormData to handle file upload\n\nProperly structured the request to match backend expectations\n\nUI Improvements:\n\nAdded radio buttons for gender selection\n\nImproved layout with grid for fields that should appear side by side\n\nAdded proper select dropdowns for all choice fields\n\nField Types:\n\nEnsured correct input types (number for fees, experience, etc.)",
  provider_type: "Internal",
  user_type: "Member",
  profileImage: "https://randomuser.me/api/portraits/men/1.jpg",
};

export default function ProfessionalSettings() {
  const [professional, setProfessional] = useState<ProfessionalData>(dummyData);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("profile");
  const router = useRouter();
  useEffect(() => {
    // Simulate API call with Axios
    const fetchData = async () => {
      setIsLoading(true);
      try {
      
        setTimeout(() => {
          setProfessional(dummyData);
          setIsLoading(false);
        }, 2000);
      } catch (error) {
        console.error("Error fetching professional data:", error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const getRoleLabel = (roleId: string) => {
    const roles: Record<string, string> = {
      "2": "Psychologist",
      "3": "Dietician",
      "4": "Mentor",
      "5": "Life Coach",
    };
    return roles[roleId] || "Professional";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  if (isLoading) {
    return (
      <ProcessingModal
        processing={true}
        title=" Your data is loading ....."
        description=" Please wait while we are fetching your details."
      />
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-6"
      >
       
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold">Professional Settings</h1>
          <p className="text-muted-foreground">
            Manage your profile and availability settings
          </p>
        </motion.div>

        
        <motion.div variants={itemVariants}>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="slots">Slot Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        {activeTab === "profile" && (
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader className="border-b">
                  <div className="flex justify-between items-center">
                    <CardTitle>Profile Information</CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() =>
                          router.push("/professional/dashboard/setting/profile")
                        }
                      >
                        Profile Setting
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex flex-col items-center space-y-4">
                      <Avatar className="h-32 w-32">
                        <AvatarImage src={professional.profileImage} />
                        <AvatarFallback>
                          {professional.fname.charAt(0)}
                          {professional.lname.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-muted-foreground">
                          First Name
                        </span>
                        <div className="font-medium">{professional.fname}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Name</span>
                        <div className="font-medium">{professional.lname}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Email</span>
                        <div className="font-medium">{professional.email}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Phone</span>
                        <div className="font-medium">
                          {professional.mobile_no}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Gender</span>
                        <div className="font-medium capitalize">
                          {professional.gender}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Role</span>
                        <div className="font-medium">
                          {getRoleLabel(professional.role_id)}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader className="border-b">
                  <CardTitle>Professional Details</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground">Specialties</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {professional.specialties.split(",").map((spec, i) => (
                        <Badge key={i} variant="secondary">
                          {spec.trim()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Experience</span>
                    <div className="font-medium">
                      {professional.experience} years
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Qualification</span>
                    <div className="font-medium">
                      {professional.qualification}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Degree</span>
                    <div className="font-medium">{professional.degree}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Fee Amount</span>
                    <div className="font-medium">
                      ₹{professional.fee_amount}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">
                      Discounted Fee
                    </span>
                    <div className="font-medium">
                      ₹{professional.discount_fee_amount}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader className="border-b">
                  <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <span className="text-muted-foreground">Bio</span>
                      <p className="whitespace-pre-line font-medium">
                        {professional.bio}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">
                        Detailed Description
                      </span>
                      <p className="whitespace-pre-line font-medium">
                        {professional.about_description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}

        {activeTab === "slots" && (
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader className="border-b">
                  <div className="flex justify-between items-center">
                    <CardTitle>Availability Slots</CardTitle>
                    <Button>Slot Settings</Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium">Default Availability</h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9:00 AM - 5:00 PM
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium">Slot Duration</h3>
                      <p className="text-muted-foreground">30 minutes</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium">Upcoming Booked Slots</h3>
                      <p className="text-muted-foreground">
                        5 appointments this week
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-center">
                  <Button variant="outline" className="w-full">
                    View Full Calendar
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
