// import React, { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import axios from "axios";
// import { motion } from "framer-motion";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardDescription,
// } from "@/components/ui/card";
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogHeader,
// //   DialogTitle,
// // } from "@/components/ui/dialog";
// import {
//   User,
//   ArrowRight,
//   ArrowLeft,
//   Mail,
//   Phone,
//   IdCard,
//   Loader2,
//   AlertCircle,
//   // CheckCircle,
//   // Shield,
// } from "lucide-react";
// import useAssessmentStore, {
//   UserInfo,
// } from "@/store/corporateAssesmentStoreApi-new";
// import toast, { Toaster } from "react-hot-toast";

// const DUMMY_COMPANY_NAME = "";

// // Validation functions
// const validateEmail = (email: string): boolean => {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   return emailRegex.test(email);
// };

// const validatePhone = (phone: string): boolean => {
//   const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
//   return phoneRegex.test(phone);
// };

// const validateRequired = (value: string): boolean => {
//   return value.trim().length > 0;
// };

// interface ValidationErrors {
//   name?: string;
//   email?: string;
//   employeeId?: string;
//   phone?: string;
//   company?: string;
//   otp?: string;
// }

// interface Company {
//   name: string;
//   city: string;
//   address: string;
//   country: string;
// }

// const UserForm = () => {
//   const { userInfo, setUserInfo, goToNextSection, goToPreviousSection } =
//     useAssessmentStore();
//   const params = useParams();
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [companyId, setCompanyId] = useState<string | null>(null);
//   const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
//     {}
//   );
//   const [company, setCompany] = useState<Company>({
//     name: "NO COMPANY NAME FOUND!",
//     city: "",
//     address: "",
//     country: "",
//   });

//   // Email verification states
//   // const [isVerificationDialogOpen, setIsVerificationDialogOpen] = useState(false);
//   // const [otp, setOtp] = useState("");
//   // const [isSendingOtp, setIsSendingOtp] = useState(false);
//   // const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
//   // const [isEmailVerified, setIsEmailVerified] = useState(false);
//   // const [otpSent, setOtpSent] = useState(false);
//   // const [otpCooldown, setOtpCooldown] = useState(0);

//   useEffect(() => {
//     setIsLoading(true);
//     const companyIdFromParams = (params as { id?: string })?.id;

//     if (companyIdFromParams) {
//       setCompanyId(companyIdFromParams);
//       axios
//         .get(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getCompanyById?company_id=${companyIdFromParams}`
//         )
//         .then((res) => {
//           setUserInfo({
//             companyName: res.data.data.company_name || DUMMY_COMPANY_NAME,
//             companyId: companyIdFromParams,
//           });
//           setCompany({
//             name: res.data.data.company_name || DUMMY_COMPANY_NAME,
//             city: res.data.data.city || "",
//             address: res.data.data.address || "",
//             country: res.data.data.country || "",
//           });
//           setIsLoading(false);
//         })
//         .catch(() => {
//           setUserInfo({ companyName: DUMMY_COMPANY_NAME });
//           setIsLoading(false);
//         });
//     } else {
//       setUserInfo({ companyName: DUMMY_COMPANY_NAME });
//       setIsLoading(false);
//     }
//   }, [params, setUserInfo]);

//   // // OTP cooldown timer
//   // useEffect(() => {
//   //   let timer: NodeJS.Timeout;
//   //   if (otpCooldown > 0) {
//   //     timer = setTimeout(() => setOtpCooldown(otpCooldown - 1), 1000);
//   //   }
//   //   return () => clearTimeout(timer);
//   // }, [otpCooldown]);

//   const validateField = (
//     field: keyof ValidationErrors,
//     value: string
//   ): string | undefined => {
//     switch (field) {
//       case "name":
//         if (!validateRequired(value)) return "Full name is required";
//         break;
//       case "email":
//         if (!validateRequired(value)) return "Email is required";
//         if (!validateEmail(value)) return "Please enter a valid email address";
//         break;
//       case "employeeId":
//         if (!validateRequired(value)) return "Employee ID is required";
//         break;
//       case "phone":
//         if (!validateRequired(value)) return "Phone number is required";
//         if (value.length < 10  || value.length > 10) return "Phone number must be exactly 10 digits";
//         if (value && !validatePhone(value))
//           return "Please enter a valid phone number";
//         break;
//       case "otp":
//         if (!validateRequired(value)) return "OTP is required";
//         if (value.length !== 6) return "OTP must be 6 digits";
//         break;
//     }
//     return undefined;
//   };

//   const handleInputChange = (field: keyof UserInfo, value: string) => {
//     setUserInfo({ [field]: value });

//     // // Reset email verification if email changes
//     // if (field === 'email' && isEmailVerified) {
//     //   setIsEmailVerified(false);
//     //   setOtpSent(false);
//     // }

//     if (validationErrors[field as keyof ValidationErrors]) {
//       setValidationErrors((prev) => ({
//         ...prev,
//         [field]: undefined,
//       }));
//     }
//   };

//   const validateForm = (): boolean => {
//     const errors: ValidationErrors = {};

//     if (!validateRequired(userInfo.name || "")) {
//       errors.name = "Full name is required";
//     }

//     if (!validateRequired(userInfo.email || "")) {
//       errors.email = "Email is required";
//     } else if (!validateEmail(userInfo.email || "")) {
//       errors.email = "Please enter a valid email address";
//     }

//     if (!validateRequired(userInfo.employeeId || "")) {
//       errors.employeeId = "Employee ID is required";
//     }

//     if (userInfo.phone && !validatePhone(userInfo.phone)) {
//       errors.phone = "Please enter a valid phone number";
//     }

//     if (!companyId) {
//       errors.company = "Company information is missing";
//     }

//     // if (!isEmailVerified) {
//     //   errors.email = "Email must be verified before proceeding";
//     // }

//     setValidationErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   // const sendOtp = async () => {
//   //   if (!userInfo.email || !validateEmail(userInfo.email)) {
//   //     toast.error("Please enter a valid email address");
//   //     return;
//   //   }

//   //   if (!companyId) {
//   //     toast.error("Company information is missing");
//   //     return;
//   //   }

//   //   setIsSendingOtp(true);
//   //   try {
//   //     const response = await axios.post(
//   //       `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/common/generateOtp`,
//   //       {
//   //         identifier: userInfo.email,
//   //         // company_id: parseInt(companyId)
//   //       },
//   //       {
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //         },
//   //       }
//   //     );

//   //     if (response.data.success) {
//   //       setOtpSent(true);
//   //       setOtpCooldown(60);
//   //       toast.success("OTP sent to your email!");
//   //     } else {
//   //       throw new Error(response.data.message || "Failed to send OTP");
//   //     }
//   //   } catch (error: any) {
//   //     console.error("Error sending OTP:", error);
//   //     toast.error(error.response?.data?.message || "Failed to send OTP. Please try again.");
//   //   } finally {
//   //     setIsSendingOtp(false);
//   //   }
//   // };

//   // const verifyOtp = async () => {
//   //   if (!otp || otp.length !== 6) {
//   //     setValidationErrors(prev => ({ ...prev, otp: "Please enter a valid 6-digit OTP" }));
//   //     return;
//   //   }
//   //   console.log(otpSent);

//   //   setIsVerifyingOtp(true);
//   //   try {
//   //     const response = await axios.post(
//   //       `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/common/validateOtp`,
//   //       {
//   //         identifier: userInfo.email,
//   //         otp_no: otp,
//   //         company_id: companyId
//   //       },
//   //       {
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //         },
//   //       }
//   //     );

//   //     if (response.data.success) {
//   //       setIsEmailVerified(true);
//   //       setIsVerificationDialogOpen(false);
//   //       toast.success("Email verified successfully!");
//   //     } else {
//   //       throw new Error(response.data.message || "Invalid OTP");
//   //     }
//   //   } catch (error: any) {
//   //     console.error("Error verifying OTP:", error);
//   //     toast.error(error.response?.data?.message || "Invalid OTP. Please try again.");
//   //   } finally {
//   //     setIsVerifyingOtp(false);
//   //   }
//   // };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       toast.error("Please fix the validation errors");
//       return;
//     }

//     if (!companyId) {
//       toast.error("Company information is missing");
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const employeeData = {
//         emp_id: userInfo.employeeId,
//         emp_name: userInfo.name,
//         emp_email: userInfo.email,
//         emp_contact_no: userInfo.phone || "",
//         company_id: parseInt(companyId),
//       };

//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/addCompanyEmployee`,
//         employeeData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success) {
//         setUserInfo({ userId: response.data.response.user_id });
//         goToNextSection();
//         toast.success("Employee details saved successfully!");
//       } else {
//         throw new Error(
//           response.data.message || "Failed to save employee details"
//         );
//       }
//     } catch (error: any) {
//       console.error("Error adding employee:", error);
//       if (error.response?.status === 400 && error.response?.data?.user_id) {
//         setUserInfo({ userId: error.response?.data?.user_id });
//         goToNextSection();
//       }
//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Failed to save employee details. Please try again."
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 120,
//         damping: 14,
//       } as const,
//     },
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center ">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.95, y: -20 }}
//         transition={{ duration: 0.5, ease: "easeOut" }}
//         className="w-full max-w-5xl mx-auto"
//       >
//         <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
//             <CardHeader className="pb-4">
//               <motion.div
//                 initial={{ opacity: 0, y: -10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2 }}
//                 className="flex items-center gap-3"
//               >
//                 <div className="p-2 bg-white/20 rounded-full">
//                   <User className="h-6 w-6" />
//                 </div>
//                 <CardTitle className="text-3xl font-bold">
//                   Your Corporate Details
//                 </CardTitle>
//               </motion.div>
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.4 }}
//               >
//                 <CardDescription className="text-blue-100 mt-2 text-lg">
//                   {isLoading ? (
//                     "Loading company information..."
//                   ) : (
//                     <>
//                       Company:{" "}
//                       <span className="font-semibold">
//                         {userInfo.companyName || DUMMY_COMPANY_NAME} ,
//                       </span>
//                       {company.city && (
//                         <span className="font-semibold">{company.city}</span>
//                       )}{" "}
//                       ,
//                       {company.address && (
//                         <span className="font-semibold">{company.address}</span>
//                       )}
//                       ,
//                       {company.country && (
//                         <span className="font-semibold">{company.country}</span>
//                       )}
//                     </>
//                   )}
//                 </CardDescription>
//                 {validationErrors.company && (
//                   <div className="flex items-center gap-1 mt-2 text-red-200 text-sm">
//                     <AlertCircle className="h-4 w-4" />
//                     {validationErrors.company}
//                   </div>
//                 )}
//               </motion.div>
//             </CardHeader>
//           </div>

//           <CardContent className="p-6 md:p-8">
//             <motion.form
//               onSubmit={handleSubmit}
//               className="space-y-6"
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//             >
//               <motion.div
//                 variants={itemVariants}
//                 className="grid grid-cols-1 md:grid-cols-2 gap-6"
//               >
//                 <div className="space-y-2">
//                   <Label
//                     htmlFor="employeeId"
//                     className="text-gray-700 flex items-center gap-2"
//                   >
//                     <IdCard className="h-4 w-4" /> Employee ID *
//                   </Label>
//                   <Input
//                     id="employeeId"
//                     type="text"
//                     placeholder="Your Employee ID"
//                     value={userInfo.employeeId || ""}
//                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//                       handleInputChange("employeeId", e.target.value)
//                     }
//                     className={`mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4 ${
//                       validationErrors.employeeId
//                         ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                         : ""
//                     }`}
//                     required
//                     disabled={isSubmitting}
//                     onBlur={() => {
//                       const error = validateField(
//                         "employeeId",
//                         userInfo.employeeId || ""
//                       );
//                       setValidationErrors((prev) => ({
//                         ...prev,
//                         employeeId: error,
//                       }));
//                     }}
//                   />
//                   {validationErrors.employeeId && (
//                     <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
//                       <AlertCircle className="h-3 w-3" />
//                       {validationErrors.employeeId}
//                     </p>
//                   )}
//                 </div>

//                 <div className="space-y-2">
//                   <Label
//                     htmlFor="name"
//                     className="text-gray-700 flex items-center gap-2"
//                   >
//                     <User className="h-4 w-4" /> Full Name *
//                   </Label>
//                   <Input
//                     id="name"
//                     type="text"
//                     placeholder="First Last"
//                     value={userInfo.name || ""}
//                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//                       handleInputChange("name", e.target.value)
//                     }
//                     className={`mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4 ${
//                       validationErrors.name
//                         ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                         : ""
//                     }`}
//                     required
//                     disabled={isSubmitting}
//                     onBlur={() => {
//                       const error = validateField("name", userInfo.name || "");
//                       setValidationErrors((prev) => ({ ...prev, name: error }));
//                     }}
//                   />
//                   {validationErrors.name && (
//                     <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
//                       <AlertCircle className="h-3 w-3" />
//                       {validationErrors.name}
//                     </p>
//                   )}
//                 </div>
//               </motion.div>

//               <motion.div variants={itemVariants} className="space-y-2">
//                 <Label
//                   htmlFor="email"
//                   className="text-gray-700 flex items-center gap-2"
//                 >
//                   <Mail className="h-4 w-4" /> Email Address *
//                   {/* {isEmailVerified && (
//                     <CheckCircle className="h-4 w-4 text-green-500" />
//                   )} */}
//                 </Label>
//                 <div className="flex gap-2">
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="your.email@company.com"
//                     value={userInfo.email || ""}
//                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//                       handleInputChange("email", e.target.value)
//                     }
//                     className={`mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4 ${
//                       validationErrors.email
//                         ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                         : ""
//                     } : ""}`}
//                     // className={`mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4 ${
//                     //   validationErrors.email ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""
//                     // } ${isEmailVerified ? "bg-green-50 border-green-200" : ""}`}
//                     required
//                     disabled={isSubmitting }
//                     // disabled={isSubmitting || isEmailVerified}
//                     onBlur={() => {
//                       const error = validateField(
//                         "email",
//                         userInfo.email || ""
//                       );
//                       setValidationErrors((prev) => ({
//                         ...prev,
//                         email: error,
//                       }));
//                     }}
//                   />
//                   {/* {!isEmailVerified && (
//                     <Button
//                       type="button"
//                       onClick={() => {setIsVerificationDialogOpen(true); sendOtp();}}
//                       disabled={!userInfo.email || !validateEmail(userInfo.email) || isSubmitting}
//                       className="mt-1 whitespace-nowrap"
//                     >
//                       <Shield className="h-4 w-4 mr-1" />
//                       Verify
//                     </Button>
//                   )} */}
//                 </div>
//                 {validationErrors.email && (
//                   <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
//                     <AlertCircle className="h-3 w-3" />
//                     {validationErrors.email}
//                   </p>
//                 )}
//                 {/* {isEmailVerified && (
//                   <p className="text-green-600 text-sm flex items-center gap-1 mt-1">
//                     <CheckCircle className="h-3 w-3" />
//                     Email verified successfully
//                   </p>
//                 )} */}
//               </motion.div>

//               <motion.div variants={itemVariants} className="space-y-2">
//                 <Label
//                   htmlFor="phone"
//                   className="text-gray-700 flex items-center gap-2"
//                 >
//                   <Phone className="h-4 w-4" /> Phone Number *
//                 </Label>
//                 <Input
//                   id="phone"
//                   type="tel"
//                   placeholder="9648XXXXXX"
//                   value={userInfo.phone || ""}
//                   onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//                     handleInputChange("phone", e.target.value)
//                   }
//                   className={`mt-1 block w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 py-3 px-4 ${
//                     validationErrors.phone
//                       ? "border-red-500 focus:border-red-500 focus:ring-red-200"
//                       : ""
//                   }`}
//                   disabled={isSubmitting}
//                   onBlur={() => {
//                     const error = validateField("phone", userInfo.phone || "");
//                     setValidationErrors((prev) => ({ ...prev, phone: error }));
//                   }}
//                 />
//                 {validationErrors.phone && (
//                   <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
//                     <AlertCircle className="h-3 w-3" />
//                     {validationErrors.phone}
//                   </p>
//                 )}
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 className="flex flex-col-reverse sm:flex-row justify-between gap-4 mt-8 pt-4 border-t border-gray-100"
//               >
//                 <Button
//                   onClick={() => goToPreviousSection()}
//                   type="button"
//                   variant="outline"
//                   className="rounded-lg py-3 px-6 flex items-center gap-2 w-full sm:w-auto justify-center"
//                   disabled={isSubmitting}
//                 >
//                   <ArrowLeft className="h-4 w-4" /> Back
//                 </Button>
//                 <Button
//                   type="submit"
//                   disabled={isSubmitting}
//                   // disabled={isSubmitting || !isEmailVerified}
//                   className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-lg py-3 px-6 shadow-md transition-all duration-200 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-70"
//                 >
//                   {isSubmitting ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin" />
//                       Saving...
//                     </>
//                   ) : (
//                     <>
//                       Start Assessment <ArrowRight className="h-4 w-4" />
//                     </>
//                   )}
//                 </Button>
//               </motion.div>
//             </motion.form>
//           </CardContent>
//         </Card>

//         {/* Email Verification Dialog */}
//         {/* <Dialog open={isVerificationDialogOpen} onOpenChange={setIsVerificationDialogOpen}>
//           <DialogContent className="sm:max-w-md">
//             <DialogHeader>
//               <DialogTitle className="flex items-center gap-2">
//                 <Shield className="h-5 w-5" />
//                 Verify Your Email
//               </DialogTitle>
//               <DialogDescription>
//                 We&apos;ve sent a 6-digit verification code to {userInfo.email}. Please enter it below to verify your email address.
//               </DialogDescription>
//             </DialogHeader>

//             <div className="space-y-4 py-4">
//               <div className="space-y-2">
//                 <Label htmlFor="otp">Verification Code</Label>
//                 <Input
//                   id="otp"
//                   type="text"
//                   placeholder="Enter 6-digit code"
//                   value={otp}
//                   onChange={(e) => {
//                     setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
//                     if (validationErrors.otp) {
//                       setValidationErrors(prev => ({ ...prev, otp: undefined }));
//                     }
//                   }}
//                   className={validationErrors.otp ? "border-red-500" : ""}
//                 />
//                 {validationErrors.otp && (
//                   <p className="text-red-500 text-sm">{validationErrors.otp}</p>
//                 )}
//               </div>

//               <div className="flex gap-2">
//                 <Button
//                   type="button"
//                   onClick={sendOtp}
//                   disabled={isSendingOtp || otpCooldown > 0}
//                   variant="outline"
//                   className="flex-1"
//                 >
//                   {isSendingOtp ? (
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   ) : otpCooldown > 0 ? (
//                     `Resend in ${otpCooldown}s`
//                   ) : (
//                     "Resend Code"
//                   )}
//                 </Button>
//                 <Button
//                   type="button"
//                   onClick={verifyOtp}
//                   disabled={isVerifyingOtp || otp.length !== 6}
//                   className="flex-1"
//                 >
//                   {isVerifyingOtp ? (
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   ) : (
//                     "Verify"
//                   )}
//                 </Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog> */}
//       </motion.div>
//       <Toaster />
//     </div>
//   );
// };

// export default UserForm;

import React, { useEffect, useState, useCallback } from "react";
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
  AlertCircle,
  Building,
} from "lucide-react";
import useAssessmentStore, { UserInfo } from "@/store/corporateAssesmentStoreApi-new";
import toast, { Toaster } from "react-hot-toast";

const DUMMY_COMPANY_NAME = "Unknown Company";

// Validation functions
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

const validateName = (name: string): boolean => {
  const nameRegex = /^[a-zA-Z\s]*$/;
  return nameRegex.test(name) && name.trim().length >= 2;
};

const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

interface ValidationErrors {
  name?: string;
  email?: string;
  employeeId?: string;
  phone?: string;
  company?: string;
}

interface Company {
  name: string;
  city: string;
  address: string;
  country: string;
}

const UserForm: React.FC = () => {
  const { userInfo, setUserInfo, goToNextSection, goToPreviousSection } = useAssessmentStore();
  const params = useParams();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [company, setCompany] = useState<Company>({
    name: DUMMY_COMPANY_NAME,
    city: "",
    address: "",
    country: "",
  });

  // Field validation
  const validateField = useCallback((
    field: keyof ValidationErrors,
    value: string
  ): string | undefined => {
    switch (field) {
      case "name":
        if (!validateRequired(value)) return "Full name is required";
        if (!validateName(value)) return "Name should contain only letters and spaces";
        if (value.trim().length < 2) return "Full name must be at least 2 characters";
        break;
      case "email":
        if (!validateRequired(value)) return "Email is required";
        if (!validateEmail(value)) return "Please enter a valid email address";
        break;
      case "employeeId":
        if (!validateRequired(value)) return "Employee ID is required";
        if (value.trim().length < 2) return "Employee ID must be at least 2 characters";
        break;
      case "phone":
        if (!validateRequired(value)) return "Phone number is required";
        if (!validatePhone(value)) return "Phone number must be exactly 10 digits";
        break;
    }
    return undefined;
  }, []);

  // Enhanced input handlers with real-time validation
  const handleNameChange = useCallback((value: string) => {
    // Only allow letters and spaces
    const filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
    setUserInfo({ name: filteredValue });
    
    if (touchedFields.has('name')) {
      const error = validateField('name', filteredValue);
      setValidationErrors(prev => ({ ...prev, name: error }));
    }
  }, [touchedFields, setUserInfo, validateField]);

  const handlePhoneChange = useCallback((value: string) => {
    // Only allow numbers and limit to 10 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 10);
    setUserInfo({ phone: numericValue });
    
    if (touchedFields.has('phone')) {
      const error = validateField('phone', numericValue);
      setValidationErrors(prev => ({ ...prev, phone: error }));
    }
  }, [touchedFields, setUserInfo, validateField]);

  const handleEmployeeIdChange = useCallback((value: string) => {
    setUserInfo({ employeeId: value });
    
    if (touchedFields.has('employeeId')) {
      const error = validateField('employeeId', value);
      setValidationErrors(prev => ({ ...prev, employeeId: error }));
    }
  }, [touchedFields, setUserInfo, validateField]);

  const handleEmailChange = useCallback((value: string) => {
    setUserInfo({ email: value });
    
    if (touchedFields.has('email')) {
      const error = validateField('email', value);
      setValidationErrors(prev => ({ ...prev, email: error }));
    }
  }, [touchedFields, setUserInfo, validateField]);

  // Handle blur events
  const handleBlur = useCallback((field: keyof UserInfo) => {
    setTouchedFields(prev => new Set(prev).add(field));
    
    const error = validateField(field as keyof ValidationErrors, userInfo[field] || "");
    setValidationErrors(prev => ({ ...prev, [field]: error }));
  }, [userInfo, validateField]);

  // Form validation
  const validateForm = useCallback((): boolean => {
    const errors: ValidationErrors = {};
    const fieldsToValidate: (keyof ValidationErrors)[] = ['name', 'email', 'employeeId', 'phone'];

    fieldsToValidate.forEach(field => {
      const error = validateField(field, userInfo[field as keyof UserInfo] || "");
      if (error) {
        errors[field] = error;
      }
    });

    if (!companyId) {
      errors.company = "Company information is missing";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [userInfo, companyId, validateField]);

  // Check if form is valid
  const isFormValid = useCallback((): boolean => {
    return validateRequired(userInfo.name || "") &&
           validateName(userInfo.name || "") &&
           validateRequired(userInfo.email || "") &&
           validateEmail(userInfo.email || "") &&
           validateRequired(userInfo.employeeId || "") &&
           validateRequired(userInfo.phone || "") &&
           validatePhone(userInfo.phone || "") &&
           !!companyId;
  }, [userInfo, companyId]);

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouchedFields(new Set(['name', 'email', 'employeeId', 'phone']));

    if (!validateForm()) {
      toast.error("Please fix all validation errors before submitting");
      return;
    }

    if (!isFormValid()) {
      toast.error("Please complete all required fields correctly");
      return;
    }

    setIsSubmitting(true);

    try {
      const employeeData = {
        emp_id: userInfo.employeeId,
        emp_name: userInfo.name,
        emp_email: userInfo.email,
        emp_contact_no: userInfo.phone,
        company_id: parseInt(companyId!),
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/addCompanyEmployee`,
        employeeData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setUserInfo({ userId: response.data.response.user_id });
        goToNextSection();
        toast.success("Employee details saved successfully!");
      } else {
        throw new Error(response.data.message || "Failed to save employee details");
      }
    } catch (error: any) {
      console.error("Error adding employee:", error);
      if (error.response?.status === 400 && error.response?.data?.user_id) {
        setUserInfo({ userId: error.response.data.user_id });
        goToNextSection();
        return;
      }
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Failed to save employee details. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load company data
  useEffect(() => {
    const loadCompanyData = async () => {
      setIsLoading(true);
      const companyIdFromParams = (params as { id?: string })?.id;

      if (companyIdFromParams) {
        setCompanyId(companyIdFromParams);
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getCompanyById?company_id=${companyIdFromParams}`
          );
          const companyData = response.data.data;
          setUserInfo({
            companyName: companyData.company_name || DUMMY_COMPANY_NAME,
            companyId: companyIdFromParams,
          });
          setCompany({
            name: companyData.company_name || DUMMY_COMPANY_NAME,
            city: companyData.city || "",
            address: companyData.address || "",
            country: companyData.country || "",
          });
        } catch (error) {
          console.log(error)
          setUserInfo({ companyName: DUMMY_COMPANY_NAME });
        }
      } else {
        setUserInfo({ companyName: DUMMY_COMPANY_NAME });
      }
      setIsLoading(false);
    };

    loadCompanyData();
  }, [params, setUserInfo]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/30 p-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl mx-auto"
      >
        <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm py-2">
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 p-3 text-white">
            <CardHeader className="pb-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="p-1 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <Building className="h-7 w-7" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold tracking-tight">
                    Corporate Details
                  </CardTitle>
                  <CardDescription className="text-blue-100/90 mt-1 text-base">
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Loading company information...
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="font-medium">{company.name}</div>
                        {(company.city || company.address || company.country) && (
                          <div className="text-sm text-blue-100/70">
                            {[company.city, company.address, company.country]
                              .filter(Boolean)
                              .join(", ")}
                          </div>
                        )}
                      </div>
                    )}
                  </CardDescription>
                </div>
              </motion.div>
            </CardHeader>
          </div>

          <CardContent className="p-4">
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              noValidate
            >
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-3">
                  <Label htmlFor="employeeId" className="text-gray-700 font-medium flex items-center gap-2">
                    <IdCard className="h-4 w-4" />
                    Employee ID *
                  </Label>
                  <Input
                    id="employeeId"
                    type="text"
                    placeholder="Enter your employee ID"
                    value={userInfo.employeeId || ""}
                    onChange={(e) => handleEmployeeIdChange(e.target.value)}
                    onBlur={() => handleBlur("employeeId")}
                    className={`h-12 transition-all duration-200 ${
                      validationErrors.employeeId
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-blue-500 focus:ring-blue-200"
                    }`}
                    disabled={isSubmitting}
                  />
                  {validationErrors.employeeId && (
                    <p className="text-red-600 text-sm flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {validationErrors.employeeId}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <Label htmlFor="name" className="text-gray-700 font-medium flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={userInfo.name || ""}
                    onChange={(e) => handleNameChange(e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={`h-12 transition-all duration-200 ${
                      validationErrors.name
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : "focus:border-blue-500 focus:ring-blue-200"
                    }`}
                    disabled={isSubmitting}
                  />
                  {validationErrors.name && (
                    <p className="text-red-600 text-sm flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {validationErrors.name}
                    </p>
                  )}
                </div>
              </motion.div>

              <motion.div className="space-y-3">
                <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={userInfo.email || ""}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  onBlur={() => handleBlur("email")}
                  className={`h-12 transition-all duration-200 ${
                    validationErrors.email
                      ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-blue-500 focus:ring-blue-200"
                  }`}
                  disabled={isSubmitting}
                />
                {validationErrors.email && (
                  <p className="text-red-600 text-sm flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {validationErrors.email}
                  </p>
                )}
              </motion.div>

              <motion.div className="space-y-3">
                <Label htmlFor="phone" className="text-gray-700 font-medium flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Phone Number * ( Phone Number  Must be 10 digits)
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={userInfo.phone || ""}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  onBlur={() => handleBlur("phone")}
                  className={`h-12 transition-all duration-200 ${
                    validationErrors.phone
                      ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                      : "focus:border-blue-500 focus:ring-blue-200"
                  }`}
                  disabled={isSubmitting}
                  maxLength={10}
                />
                {validationErrors.phone && (
                  <p className="text-red-600 text-sm flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {validationErrors.phone}
                  </p>
                )}
              </motion.div>

              <motion.div
                className="flex flex-col-reverse sm:flex-row justify-between gap-4 mt-8 pt-6 border-t border-gray-100"
              >
                <Button
                  onClick={goToPreviousSection}
                  type="button"
                  variant="outline"
                  className="h-12 rounded-xl border-2 flex items-center gap-2 w-full sm:w-auto justify-center"
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting || !isFormValid()}
                  className="h-12 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving Details...
                    </>
                  ) : (
                    <>
                      Start Assessment
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.form>
          </CardContent>
        </Card>
      </motion.div>
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
};

export default UserForm;