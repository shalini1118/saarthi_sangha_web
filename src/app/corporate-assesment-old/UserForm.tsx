import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  User,
  ArrowRight,
  ArrowLeft,
  Mail,
  Phone,
  IdCard,
  Loader2,
} from "lucide-react";
import useAssessmentStore from "@/store/corporateAssesmentStore";
import  toast, {Toaster } from "react-hot-toast";

const DUMMY_COMPANY_NAME = "NO COMPANY NAME FOUND !";

const UserForm = () => {
  const {
    userInfo,
    setUserInfo,
    goToNextSection,
    initializeAssessment,
    goToPreviousSection,
    goToSelectAssessment
  } = useAssessmentStore();
  const params = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [companyId, setCompanyId] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    // Get company ID from URL params
    const companyIdFromParams = (params as { id?: string })?.id;
     console.log(params);
    // console.log(companyIdFromParams);
    if (companyIdFromParams) {
      setCompanyId(companyIdFromParams);
      axios
        .get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/${companyIdFromParams}`)
        .then((res) => {
          setUserInfo({
            companyName: res.data.companyName || DUMMY_COMPANY_NAME,
          });
          setIsLoading(false);
        })
        .catch(() => {
          setUserInfo({ companyName: DUMMY_COMPANY_NAME });
          setIsLoading(false);
        });
    } else {
      setUserInfo({ companyName: DUMMY_COMPANY_NAME });
      setIsLoading(false);
    }
    // eslint-disable-next-line
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userInfo.name || !userInfo.email || !userInfo.employeeId) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!companyId) {
      toast.error("Company information is missing");
      return;
    }

    setIsSubmitting(true);

    try {
      // First, add the employee to the company
      const employeeData = {
        emp_id: userInfo.employeeId,
        emp_name: userInfo.name,
        emp_email: userInfo.email,
        emp_contact_no: userInfo.phone || "",
        company_id: parseInt(companyId),
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/addCompanyEmployee`,
        employeeData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        // Store the user ID returned from the API
        setUserInfo({ userId: response.data.response.user_id });

        // Initialize assessment and proceed
        initializeAssessment();
        goToNextSection();

        toast.success("Employee details saved successfully!");
      } else {
        throw new Error(
          response.data.message || "Failed to save employee details"
        );
      }
    } catch (error: any) {
      console.error("Error adding employee:", error);


        // Initialize assessment and proceed
        // initializeAssessment();
        goToSelectAssessment()
        // goToNextSection();
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.message) {
        toast.error(error.message);
      } else {
        toast.error("Failed to save employee details. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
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
        type: "spring",
        stiffness: 120,
        damping: 14,
      } as const,
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-3xl mx-auto"
      >
        <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
            <CardHeader className="pb-4">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="p-2 bg-white/20 rounded-full">
                  <User className="h-6 w-6" />
                </div>
                <CardTitle className="text-3xl font-bold">
                  Your Corporate Details
                </CardTitle>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <CardDescription className="text-blue-100 mt-2 text-lg">
                  {isLoading ? (
                    "Loading company information..."
                  ) : (
                    <>
                      Company:{" "}
                      <span className="font-semibold">
                        {userInfo.companyName || DUMMY_COMPANY_NAME}
                      </span>
                    </>
                  )}
                </CardDescription>
              </motion.div>
            </CardHeader>
          </div>

          <CardContent className="p-6 md:p-8">
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-2">
                  <Label
                    htmlFor="employeeId"
                    className="text-gray-700 flex items-center gap-2"
                  >
                    <IdCard className="h-4 w-4" /> Employee ID *
                  </Label>
                  <Input
                    id="employeeId"
                    type="text"
                    placeholder="Your Employee ID"
                    value={userInfo.employeeId}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setUserInfo({ employeeId: e.target.value })
                    }
                    className="mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-gray-700 flex items-center gap-2"
                  >
                    <User className="h-4 w-4" /> Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="First Last"
                    value={userInfo.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setUserInfo({ name: e.target.value })
                    }
                    className="mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-gray-700 flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" /> Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={userInfo.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setUserInfo({ email: e.target.value })
                  }
                  className="mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4"
                  required
                  disabled={isSubmitting}
                />
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="text-gray-700 flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" /> Phone Number (Optional)
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 xxxxx xxxxx"
                  value={userInfo.phone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setUserInfo({ phone: e.target.value })
                  }
                  className="mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4"
                  disabled={isSubmitting}
                />
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col-reverse sm:flex-row justify-between gap-4 mt-8 pt-4 border-t border-gray-100"
              >
                <Button
                  onClick={() => goToPreviousSection()}
                  type="button"
                  variant="outline"
                  className="rounded-lg py-3 px-6 flex items-center gap-2 w-full sm:w-auto justify-center"
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-lg py-3 px-6 shadow-md transition-all duration-200 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      Start Assessment <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.form>
          </CardContent>
        </Card>
      </motion.div>
      <Toaster />
    </div>
  );
};

export default UserForm;
