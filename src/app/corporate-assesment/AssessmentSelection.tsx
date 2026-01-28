// import React, { useState, useEffect, use } from "react";
// import { motion } from "framer-motion";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
//   CardFooter,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Progress } from "@/components/ui/progress";
// import { Badge } from "@/components/ui/badge";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Calendar,
//   CheckCircle,
//   Clock,
//   AlertCircle,
//   ArrowLeft,
//   Target,
//   Loader2,
//   Trophy,
//   CalendarCheck,
// } from "lucide-react";
// import useAssessmentStore from "@/store/corporateAssesmentStoreApi";
// import { transformApiDataToSections } from "@/store/corporateAssesmentStoreApi";
// import axios from "axios";

// interface Assessment {
//   id: string;
//   name: string;
//   quarter: string;
//   year: number;
//   status: "completed" | "available" | "upcoming" | "locked";
//   completionDate?: string;
//   progress?: number;
//   description: string;
// }

// const AssessmentSelection = () => {
//   const [assessments, setAssessments] = useState<Assessment[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isStarting, setIsStarting] = useState(false);
//   const [isAlreaadySubmitted, setIsAlreadySubmitted] = useState(false);
//   const {
//     goToPreviousSection,
//     setAssessmentData, // Use the new action
//   } = useAssessmentStore();

//   useEffect(() => {
//     // console.log("AssessmentSelection: Current UserInfo from store:", userInfo); // Debug userInfo
//     const fetchUserAssessments = async () => {
//       setIsLoading(true);
//       try {
//         setTimeout(() => {
//           const userAssessments: Assessment[] = [
//             {
//               id: "1",
//               name: "Q1 Mental Health Assessment",
//               quarter: "Q1",
//               year: 2025,
//               status: "available",
//               completionDate: "2025-03-15",
//               progress: 100,
//               description: "First quarter Mental Health evaluation for 2025",
//             },
//             {
//               id: "q2-2025",
//               name: "Q2 Mental Health Assessment",
//               quarter: "Q2",
//               year: 2025,
//               status: "locked",
//               progress: 0,
//               description: "Second quarter Mental Health evaluation for 2025",
//             },
//             {
//               id: "q3-2025",
//               name: "Q3 Mental Health Assessment",
//               quarter: "Q3",
//               year: 2025,
//               status: "locked",
//               progress: 0,
//               description: "Third quarter Mental Health evaluation for 2025",
//             },
//             {
//               id: "q4-2025",
//               name: "Q4 Mental Health Assessment",
//               quarter: "Q4",
//               year: 2025,
//               status: "locked",
//               progress: 0,
//               description: "Fourth quarter Mental Health evaluation for 2025",
//             },
//           ];
//           setAssessments(userAssessments);
//           setIsLoading(false);
//         }, 1000);
//       } catch (error) {
//         console.error("Failed to fetch assessments:", error);
//         setIsLoading(false);
//         toast.error("Failed to load assessments. Please try again.");
//       }
//     };

//     fetchUserAssessments();
//   }, []);

//   useEffect(() => {
//     // console.log("Fetched assessments:", assessments); // Debug fetched assessments
//     handleStartAssessment(assessments.length > 0 ? assessments[0].id : "")
//   } , [assessments]);

//   const handleStartAssessment = async (assessmentId: string) => {
//     if (!assessmentId) {
//       toast.error("Please select an assessment to continue.");
//       return;
//     }

//     setIsStarting(true);
//     try {
//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/check-assessment-status`,
//         {
//           assessment_id: assessmentId ||1,
//           user_id: useAssessmentStore.getState().userInfo.userId,
//           company_id: useAssessmentStore.getState().userInfo.companyId,
//         }
//       );

//       if (response.data.success && response.data.isCompleted) {
//         setIsAlreadySubmitted(true);
//         toast.error("You have already completed this assessment.");
//       } else if (response.data.success && !response.data.isCompleted) {
//         setIsAlreadySubmitted(false);
        // // toast.success("You can start or continue the assessment.");
        // const sectionsData = transformApiDataToSections(response.data.response);
        // // // Update the store with fetched data and trigger navigation
        // setAssessmentData(assessmentId, sectionsData);
        // toast.success("Assessment Started ");
        // // const sectionsData = transformApiDataToSections(response.data.response);
        // // // Update the store with fetched data and trigger navigation
        // // setAssessmentData(assessmentId, sectionsData);
        // // toast.success("Assessment Started ");
//       }
//     } catch (error) {
//       console.error("Failed to start assessment:", error);
//       setIsAlreadySubmitted(false);

//       toast.error("Failed to start assessment. Please try again.");
//     } finally {
//       setIsStarting(false);
//     }
//   };


//   const getStatusIcon = (status: Assessment["status"]) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle className="h-5 w-5 text-green-500" />;
//       case "available":
//         return <Clock className="h-5 w-5 text-blue-500" />;
//       case "upcoming":
//         return <Calendar className="h-5 w-5 text-amber-500" />;
//       case "locked":
//         return <AlertCircle className="h-5 w-5 text-gray-400" />;
//       default:
//         return <AlertCircle className="h-5 w-5 text-gray-400" />;
//     }
//   };

//   const getStatusText = (status: Assessment["status"]) => {
//     switch (status) {
//       case "completed":
//         return "Completed";
//       case "available":
//         return "Available";
//       case "upcoming":
//         return "Upcoming";
//       case "locked":
//         return "Locked";
//       default:
//         return "Unknown";
//     }
//   };

//   const getQuarterColor = (quarter: string) => {
//     switch (quarter) {
//       case "Q1":
//         return "bg-pink-100 text-pink-800 border-pink-200";
//       case "Q2":
//         return "bg-green-100 text-green-800 border-green-200";
//       case "Q3":
//         return "bg-blue-100 text-blue-800 border-blue-200";
//       case "Q4":
//         return "bg-amber-100 text-amber-800 border-amber-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="flex flex-col items-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
//           <p className="text-gray-600">Loading your assessments...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         {/* Back Button at Top */}
//         <motion.div
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.3 }}
//           className="mb-6"
//         >
//           <Button
//             onClick={goToPreviousSection}
//             variant="outline"
//             className="flex items-center gap-2"
//           >
//             <ArrowLeft className="h-4 w-4" /> Back
//           </Button>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-center mb-10"
//         >
//           <div className="flex justify-center mb-4">
//             <div className="p-3 bg-blue-100 rounded-full">
//               <Target className="h-8 w-8 text-blue-600" />
//             </div>
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Mental Health Assessments
//           </h1>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Select a quarterly assessment to evaluate your Mental Health and
//             track your progress throughout the year.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
//           {assessments.map((assessment, index) => (
//             <motion.div
//               key={assessment.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <Card
//                 className={`h-full cursor-pointer transition-all duration-200 ${
//                   assessment.status === "available" ||
//                   assessment.status === "completed"
//                     ? "hover:shadow-lg"
//                     : "opacity-80"
//                 }`}
//               >
//                 <CardHeader className="pb-3">
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <CardTitle className="text-lg flex items-center gap-2">
//                         {assessment.name}
//                         <Badge
//                           variant="outline"
//                           className={getQuarterColor(assessment.quarter)}
//                         >
//                           {assessment.quarter}
//                         </Badge>
//                       </CardTitle>
//                       <CardDescription className="mt-2">
//                         {assessment.description}
//                       </CardDescription>
//                     </div>
//                     {getStatusIcon(assessment.status)}
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm text-gray-500">Status</span>
//                     <Badge
//                       variant={
//                         assessment.status === "completed"
//                           ? "default"
//                           : assessment.status === "available"
//                           ? "secondary"
//                           : "outline"
//                       }
//                       className={
//                         assessment.status === "completed"
//                           ? "bg-green-100 text-green-800 hover:bg-green-100"
//                           : assessment.status === "available"
//                           ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
//                           : ""
//                       }
//                     >
//                       {getStatusText(assessment.status)}
//                     </Badge>
//                   </div>

//                   {assessment.status === "completed" &&
//                     assessment.completionDate && (
//                       <div className="flex items-center text-sm text-gray-500 mt-3">
//                         <CalendarCheck className="h-4 w-4 mr-1" />
//                         Completed on
//                         {new Date(
//                           assessment.completionDate
//                         ).toLocaleDateString()}
//                       </div>
//                     )}

//                   {assessment.status === "available" && (
//                     <div className="mt-4">
//                       {/* <div className="flex justify-between text-sm text-gray-500 mb-1">
//                         <span>Progress</span>
//                         <span>{assessment.progress}%</span>
//                       </div> */}
//                       {/* <Progress value={assessment.progress} className="h-2" /> */}
//                     </div>
//                   )}
//                 </CardContent>
//                 <CardFooter>
//                   {isAlreaadySubmitted == true && assessment.id=='1' ? (
//                     <div className="w-full flex justify-between items-center">
//                       <span className="text-sm text-green-600 font-medium">
//                         Assessment Completed
//                       </span>
//                       <Button variant="outline" size="sm">
//                         View Results
//                       </Button>
//                     </div>
//                   ) : isAlreaadySubmitted == false && assessment.status === "available"  ? (
//                     <div className="w-full">
//                       <Button
//                         className="w-full"
//                         disabled={isStarting}
//                       >
//                         {isStarting ? (
//                           <>
//                             <Loader2 className="h-4 w-4 animate-spin" />
//                             Loading...
//                           </>
//                         ) : (
//                           "Start Assessment"
//                         )}
//                       </Button>
//                     </div>
//                   ) : assessment.status === "upcoming" ? (
//                     <div className="w-full text-center py-2">
//                       <p className="text-sm text-amber-600">
//                         Available from {assessment.quarter} 15th
//                       </p>
//                     </div>
//                   ) : (
//                     <div className="w-full text-center py-2">
//                       <p className="text-sm text-gray-500">
//                         Complete previous assessments to unlock
//                       </p>
//                     </div>
//                   )}
//                 </CardFooter>
//               </Card>
//             </motion.div>
//           ))}
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.5 }}
//           className="mt-8 bg-blue-50 rounded-lg p-6 border border-blue-200"
//         >
//           <div className="flex items-start gap-4">
//             <Trophy className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
//             <div>
//               <h3 className="font-medium text-blue-900 mb-2">
//                 Assessment Guidelines
//               </h3>
//               <ul className="text-blue-800 text-sm space-y-1">
//                 <li>• Quarterly assessments must be completed in sequence</li>
//                 <li>• Each assessment takes approximately 20-30 minutes</li>
//                 <li>• You can save your progress and return later</li>
//                 <li>• Results will be available after completion</li>
//               </ul>
//             </div>
//           </div>
//         </motion.div>

//         {/* Back Button at Bottom */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.6 }}
//           className="mt-8 flex justify-center"
//         >
//           <Button
//             onClick={goToPreviousSection}
//             variant="outline"
//             className="flex items-center gap-2"
//           >
//             <ArrowLeft className="h-4 w-4" /> Back to Previous Step
//           </Button>
//         </motion.div>
//       </div>
//       <Toaster />
//     </div>
//   );
// };

// export default AssessmentSelection;
'use client';

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import toast,{  Toaster } from "react-hot-toast";
import {
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  Target,
  Loader2,
  Trophy,
  CalendarCheck,
} from "lucide-react";
import useAssessmentStore from "@/store/corporateAssesmentStoreApi";
import { transformApiDataToSections } from "@/store/corporateAssesmentStoreApi";
import axios from "axios";
import { useRouter } from "next/navigation";

// Types
interface Assessment {
  id: string;
  name: string;
  quarter: string;
  year: number;
  status: "completed" | "available" | "upcoming" | "locked";
  completionDate?: string;
  progress?: number;
  description: string;
}

interface AssessmentStatusResponse {
  success: boolean;
  isCompleted: boolean;
  response?: any;
}

// Constants
const ACTIVE_ASSESSMENT_ID = "1"; // Only test 1 is active
const MOCK_ASSESSMENTS: Assessment[] = [
  {
    id: "1",
    name: "Q1 Mental Health Assessment",
    quarter: "Q1",
    year: 2025,
    status: "available",
    completionDate: "2025-03-15",
    progress: 100,
    description: "First quarter Mental Health evaluation for 2025",
  },
  {
    id: "q2-2025",
    name: "Q2 Mental Health Assessment",
    quarter: "Q2",
    year: 2025,
    status: "locked",
    progress: 0,
    description: "Second quarter Mental Health evaluation for 2025",
  },
  {
    id: "q3-2025",
    name: "Q3 Mental Health Assessment",
    quarter: "Q3",
    year: 2025,
    status: "locked",
    progress: 0,
    description: "Third quarter Mental Health evaluation for 2025",
  },
  {
    id: "q4-2025",
    name: "Q4 Mental Health Assessment",
    quarter: "Q4",
    year: 2025,
    status: "locked",
    progress: 0,
    description: "Fourth quarter Mental Health evaluation for 2025",
  },
];

// Status configuration
const STATUS_CONFIG = {
  completed: {
    icon: CheckCircle,
    text: "Completed",
    badgeVariant: "default" as const,
    badgeClass: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  available: {
    icon: Clock,
    text: "Available",
    badgeVariant: "secondary" as const,
    badgeClass: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  },
  upcoming: {
    icon: Calendar,
    text: "Upcoming",
    badgeVariant: "outline" as const,
    badgeClass: "",
  },
  locked: {
    icon: AlertCircle,
    text: "Locked",
    badgeVariant: "outline" as const,
    badgeClass: "",
  },
};

const QUARTER_COLORS: Record<string, string> = {
  Q1: "bg-pink-100 text-pink-800 border-pink-200",
  Q2: "bg-green-100 text-green-800 border-green-200",
  Q3: "bg-blue-100 text-blue-800 border-blue-200",
  Q4: "bg-amber-100 text-amber-800 border-amber-200",
  default: "bg-gray-100 text-gray-800 border-gray-200",
};

const AssessmentSelection = () => {
  // State management
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [isAlreadySubmitted, setIsAlreadySubmitted] = useState(false);
  const router = useRouter();
  // Store actions
  const { goToPreviousSection, setAssessmentData, userInfo } = useAssessmentStore();

  // Memoized helper functions
  const getQuarterColor = useCallback((quarter: string): string => {
    return QUARTER_COLORS[quarter] || QUARTER_COLORS.default;
  }, []);

  const getStatusConfig = useCallback((status: Assessment["status"]) => {
    return STATUS_CONFIG[status] || STATUS_CONFIG.locked;
  }, []);

  // Data fetching
  useEffect(() => {
    const fetchUserAssessments = async () => {
      setIsLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Only set active assessment, others remain locked
        const activeAssessments = MOCK_ASSESSMENTS.map(assessment => ({
          ...assessment,
          status: (assessment.id === ACTIVE_ASSESSMENT_ID ? "available" : "locked") as Assessment["status"]
        }));
        
        setAssessments(activeAssessments);
      } catch (error) {
        console.error("Failed to fetch assessments:", error);
        toast.error("Failed to load assessments. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAssessments();
  }, []);

  // Auto-start active assessment
  useEffect(() => {
    if (assessments.length > 0) {
      const activeAssessment = assessments.find(a => a.id === ACTIVE_ASSESSMENT_ID);
      if (activeAssessment?.status === "available") {
        checkAssessmentStatus(ACTIVE_ASSESSMENT_ID);
      }
    }
  }, [assessments]);

  // API calls
  const checkAssessmentStatus = async (assessmentId: string): Promise<AssessmentStatusResponse> => {
    try {
      const response = await axios.post<AssessmentStatusResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/check-assessment-status`,
        {
          assessment_id: parseInt(assessmentId) || 1,
          user_id: userInfo.userId,
          company_id: userInfo.companyId,
        }
      );
      return response.data;
      
    } catch (error) {
      console.error("Assessment status check failed:", error);
      throw error;
    }
  };

  const handleStartAssessment = async (assessmentId: string) => {
    if (!assessmentId) {
      toast.error("Please select an assessment to continue.");
      return;
    }

    if (assessmentId !== ACTIVE_ASSESSMENT_ID) {
      toast.error("Only Q1 Assessment is currently available.");
      return;
    }

    setIsStarting(true);
    try {
      const statusResponse = await checkAssessmentStatus(assessmentId);

      if (statusResponse.success && statusResponse.isCompleted) {
        setIsAlreadySubmitted(true);
        toast.error("You have already completed this assessment.");
      } else if (statusResponse.success && statusResponse.isCompleted === false) {
        
        setIsAlreadySubmitted(false);
        // const sectionsData = transformApiDataToSections(statusResponse.response);
        // setAssessmentData(assessmentId, sectionsData);
        await StartAssessment(assessmentId);
        toast.success("Assessment Started");
      }
    } catch (error) {
      console.error("Failed to start assessment:", error);
      setIsAlreadySubmitted(false);
      toast.error("Failed to start assessment. Please try again.");
    } finally {
      setIsStarting(false);
    }
  };
  const StartAssessment = async (assessmentId: string) => {
    if (!assessmentId) {
      toast.error("Please select an assessment to continue.");
      return;
    }

    setIsStarting(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getAssessment`,
        { assessment_id: assessmentId }
      );

      if (response.data.success && response.data.response) {
        const sectionsData = transformApiDataToSections(response.data.response);

        // Update the store with fetched data and trigger navigation
        setAssessmentData(assessmentId, sectionsData);

        toast.success("Assessment Started ");
      } else {
        throw new Error(
          response.data.message || "No assessment data received"
        );
      }
    } catch (error) {
      console.error("Failed to start assessment:", error);
      toast.error("Failed to start assessment. Please try again.");
    } finally {
      setIsStarting(false);
    }
  };


  const handleAssessmentClick = (assessment: Assessment) => {
    if (assessment.status === "available") {
      handleStartAssessment(assessment.id);
    } else if (assessment.status === "locked") {
      toast.error("This assessment is locked. Complete previous assessments first.");
    } else if (assessment.status === "upcoming") {
      toast.success("This assessment will be available soon.");
    }
  };

  // Render helpers
  const renderStatusBadge = (assessment: Assessment) => {
    const config = getStatusConfig(assessment.status);
    const IconComponent = config.icon;

    return (
      <div className="flex items-center gap-2">
        <IconComponent className="h-5 w-5" />
        <Badge
          variant={config.badgeVariant}
          className={config.badgeClass}
        >
          {config.text}
        </Badge>
      </div>
    );
  };

  const renderAssessmentCard = (assessment: Assessment, index: number) => {
    const isActive = assessment.id === ACTIVE_ASSESSMENT_ID;
    // const config = getStatusConfig(assessment.status);

    return (
      <motion.div
        key={assessment.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Card
          className={`h-full transition-all duration-200 ${
            assessment.status === "available" ? "cursor-pointer hover:shadow-lg" : "cursor-not-allowed opacity-80"
          } ${isActive ? "ring-2 ring-blue-500" : ""}`}
          onClick={() => handleAssessmentClick(assessment)}
        >
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  {assessment.name}
                  <Badge variant="outline" className={getQuarterColor(assessment.quarter)}>
                    {assessment.quarter}
                  </Badge>
                  {isActive && (
                    <Badge variant="default" className="bg-blue-100 text-blue-800">
                      Active
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription className="mt-2">
                  {assessment.description}
                </CardDescription>
              </div>
              {renderStatusBadge(assessment)}
            </div>
          </CardHeader>

          <CardContent>
            {assessment.status === "completed" && assessment.completionDate && (
              <div className="flex items-center text-sm text-gray-500 mt-3">
                <CalendarCheck className="h-4 w-4 mr-1" />
                Completed on {new Date(assessment.completionDate).toLocaleDateString()}
              </div>
            )}
          </CardContent>

          <CardFooter>
            {renderCardFooter(assessment)}
          </CardFooter>
        </Card>
      </motion.div>
    );
  };

  const renderCardFooter = (assessment: Assessment) => {
    if (isAlreadySubmitted && assessment.id === ACTIVE_ASSESSMENT_ID) {
      return (
        <div className="w-full flex justify-between items-center">
          <span className="text-sm text-green-600 font-medium">
            Assessment Completed
          </span>
          <Button variant="outline" size="sm" onClick={() => router.push(`/corporate-assesment/userResult/${userInfo.userId}`)}>
            View Results
          </Button>
        </div>
      );
    }

    if (assessment.status === "available" && assessment.id === ACTIVE_ASSESSMENT_ID) {
      return (
        <Button className="w-full" disabled={isStarting}>
          {isStarting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Loading...
            </>
          ) : (
            "Start Assessment"
          )}
        </Button>
      );
    }

    if (assessment.status === "upcoming") {
      return (
        <div className="w-full text-center py-2">
          <p className="text-sm text-amber-600">
            Available from {assessment.quarter} 15th
          </p>
        </div>
      );
    }

    return (
      <div className="w-full text-center py-2">
        <p className="text-sm text-gray-500">
          {assessment.id === ACTIVE_ASSESSMENT_ID 
            ? "Complete previous assessments to unlock"
            : "Locked - Complete Q1 first"
          }
        </p>
      </div>
    );
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
          <p className="text-gray-600">Loading your assessments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button onClick={goToPreviousSection} variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mental Health Assessments
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select a quarterly assessment to evaluate your Mental Health and
            track your progress throughout the year.
          </p>
        </motion.div>

        {/* Assessments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {assessments.map((assessment, index) => renderAssessmentCard(assessment, index))}
        </div>

        {/* Guidelines Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 bg-blue-50 rounded-lg p-6 border border-blue-200"
        >
          <div className="flex items-start gap-4">
            <Trophy className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-blue-900 mb-2">
                Assessment Guidelines
              </h3>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Only Q1 Assessment is currently active and available</li>
                <li>• Complete Q1 to unlock subsequent quarters</li>
                <li>• Each assessment takes approximately 20-30 minutes</li>
                <li>• Results will be available after completion</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Button onClick={goToPreviousSection} variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Previous Step
          </Button>
        </motion.div>
      </div>
      <Toaster />
    </div>
  );
};

export default AssessmentSelection;