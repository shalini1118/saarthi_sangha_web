// "use client";

// import { useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import { useAssessmentStore } from "@/store/assessmentStore";
// import {
//   interpretGad7Score,
//   interpretPhq9Score,
//   interpretWho5Score,
// } from "@/lib/calculations";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { motion, useMotionValue, useTransform, animate } from "framer-motion";

// export default function ResultsPage() {
//   const router = useRouter();
//   const { answers, status, reset } = useAssessmentStore();
//   const { assessmentId } = useParams();

//   useEffect(() => {
//     if (status !== "completed" || Object.keys(answers).length === 0) {
//       router.push("/");
//     }
//   }, [status, answers, router]);

//   const totalScore = Object.values(answers).reduce(
//     (sum, value) => sum + value,
//     0
//   );

//   let interpretation;

//   if (assessmentId === "anxiety") {
//     interpretation = interpretGad7Score(totalScore);
//   } else if (assessmentId === "depression") {
//     interpretation = interpretPhq9Score(totalScore);
//   } else if (assessmentId === "well-being") {
//     // This is the new part!
//     interpretation = interpretWho5Score(totalScore);
//   } else {
//     interpretation = {
//       level: "Unknown",
//       description: "Assessment type not recognized.",
//       color: "text-gray-500",
//     };
//   }

//   const { level, description, color } = interpretation;

//   const count = useMotionValue(0);
//   const roundedScore = useTransform(count, (latest) => Math.round(latest));

//   useEffect(() => {
//     const controls = animate(count, totalScore, {
//       duration: 1.5,
//       ease: "easeOut",
//     });
//     return controls.stop;
//   }, [totalScore,count]);

//   if (!interpretation) {
//     return <div>Loading results...</div>;
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.5 }}
//       className="container mx-auto flex flex-col items-center justify-center min-h-screen py-12 text-center"
//     >
//       <h1 className="text-3xl font-bold mb-2">Your Assessment Result</h1>
//       <p className="text-muted-foreground mb-8">
//         Based on the{" "}
//         {assessmentId === "anxiety"
//           ? "GAD-7 Anxiety Assessment"
//           : assessmentId === "depression"
//           ? "PHQ-9 Depression Assessment"
//           : "WHO-5 Well-Being Index"}{" "}
//         you completed.
//       </p>

//       <Card className="w-full max-w-md shadow-lg">
//         <CardHeader>
//           <CardTitle className="text-muted-foreground font-normal">
//             Your Score
//           </CardTitle>
//         </CardHeader>

//         {assessmentId === "well-being" && "percentageScore" in interpretation ? (
//           <CardContent>
//             <motion.h2 className={`text-7xl font-bold ${color}`}>
//               {interpretation.percentageScore + "%"}
//             </motion.h2>
//             <p className={`text-2xl font-semibold mt-2 ${color}`}>{level}</p>
//             <p className="text-muted-foreground mt-4 text-left">
//               {description}
//             </p>
//           </CardContent>
//         ) : (
//           <CardContent>
//             <motion.h2 className={`text-7xl font-bold ${color}`}>
//               {roundedScore}
//             </motion.h2>
//             <p className={`text-2xl font-semibold mt-2 ${color}`}>{level}</p>
//             <p className="text-muted-foreground mt-4 text-left">
//               {description}
//             </p>
//           </CardContent>
//         )}
//       </Card>

//       <div className="mt-10 max-w-2xl">
//         <div className="p-4 bg-yellow-900/10 border-l-4 border-yellow-400 text-yellow-500">
//           <h3 className="font-bold text-lg">Important Disclaimer</h3>
//           <p className="mt-2 text-sm text-yellow-500">
//             This result is not a diagnosis. It is an informational tool to help
//             you understand your symptoms. Please consult a qualified healthcare
//             professional for medical advice.
//           </p>
//         </div>
//       </div>
//       <Link href="/" passHref>
//         <Button onClick={reset} className="mt-8" size="lg">
//           Back to Home
//         </Button>
//       </Link>
//     </motion.div>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams, useRouter } from "next/navigation";
// import { useAssessmentStore } from "@/store/assessmentStore";
// import {
//   interpretGad7Score,
//   interpretPhq9Score,
//   interpretWho5Score,
// } from "@/lib/calculations";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { motion, useMotionValue, useTransform, animate } from "framer-motion";
// import toast from "react-hot-toast";

// export default function ResultsPage() {
//   const router = useRouter();
//   const { answers, status, reset } = useAssessmentStore();
//   const { assessmentId } = useParams();
//   const [userData, setUserData] = useState({
//     email: "",
//     phone: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     if (status !== "completed" || Object.keys(answers).length === 0) {
//       router.push("/");
//     }
//   }, [status, answers, router]);

//   const totalScore = Object.values(answers).reduce(
//     (sum, value) => sum + value,
//     0
//   );

//   let interpretation;

//   if (assessmentId === "anxiety") {
//     interpretation = interpretGad7Score(totalScore);
//   } else if (assessmentId === "depression") {
//     interpretation = interpretPhq9Score(totalScore);
//   } else if (assessmentId === "well-being") {
//     interpretation = interpretWho5Score(totalScore);
//     console.log("Interpreting :", interpretation);
//   } else {
//     interpretation = {
//       level: "Unknown",
//       description: "Assessment type not recognized.",
//       color: "text-gray-500",
//     };
//   }

//   const { level, description, color } = interpretation;

//   const count = useMotionValue(0);
//   const roundedScore = useTransform(count, (latest) => Math.round(latest));

//   useEffect(() => {
//     if (submitted) {
//       const controls = animate(count, totalScore, {
//         duration: 1.5,
//         ease: "easeOut",
//       });
//       return controls.stop;
//     }
//   }, [totalScore, count, submitted]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       // Validate email
//       if (!userData.email || !/^\S+@\S+\.\S+$/.test(userData.email)) {
//         throw new Error("Please enter a valid email address");
//       }

//       // Prepare data to send
//       const assessmentData = {
//         assessmentType: assessmentId,
//         score: totalScore,
//         interpretation: level,
//         userEmail: userData.email,
//         userPhone: userData.phone || null,
//         answers: Object.entries(answers).map(([questionId, value]) => ({
//           questionId,
//           value,
//         })),
//       };

//       // Send to your backend API
//       await axios.post(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessments`,
//         assessmentData
//       );

//       setSubmitted(true);

//       toast.success(
//         "Your results have been recorded. You can now view your assessment results."
//       );
//     } catch (error) {
//       toast.error("Failed to submit assessment. Please try again.");
//     } finally {
//       setIsLoading(false);
//       setSubmitted(true); // Set submitted to true to show results
//     }
//   };

//   if (!interpretation) {
//     return <div>Loading results...</div>;
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.5 }}
//       className="container mx-auto flex flex-col items-center justify-center min-h-screen py-12 text-center"
//     >
//       {!submitted ? (
//         <div className="w-full max-w-md">
//           <h1 className="text-3xl font-bold mb-6">Almost There!</h1>
//           <p className="text-muted-foreground mb-8">
//             Please provide your email to view your assessment results.
//           </p>

//           <Card className="w-full shadow-lg">
//             <CardHeader>
//               <CardTitle className="font-normal">Your Information</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="space-y-2 text-left">
//                   <Label htmlFor="email">Email *</Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="your@email.com"
//                     required
//                     value={userData.email}
//                     onChange={(e) =>
//                       setUserData({ ...userData, email: e.target.value })
//                     }
//                   />
//                 </div>

//                 <div className="space-y-2 text-left">
//                   <Label htmlFor="phone">Phone Number (Optional)</Label>
//                   <Input
//                     id="phone"
//                     type="tel"
//                     placeholder="+1 (123) 456-7890"
//                     value={userData.phone}
//                     onChange={(e) =>
//                       setUserData({ ...userData, phone: e.target.value })
//                     }
//                   />
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full mt-4"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Submitting..." : "View My Results"}
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>

//           <p className="text-sm text-muted-foreground mt-4">
//             We'll only use this information to send you your results and won't
//             share it with third parties.
//           </p>
//         </div>
//       ) : (
//         <>
//           <h1 className="text-3xl font-bold mb-2">Your Assessment Result</h1>
//           <p className="text-muted-foreground mb-8">
//             Based on the{" "}
//             {assessmentId === "anxiety"
//               ? "GAD-7 Anxiety Assessment"
//               : assessmentId === "depression"
//               ? "PHQ-9 Depression Assessment"
//               : "WHO-5 Well-Being Index"}{" "}
//             you completed.
//           </p>

//           <Card className="w-full max-w-md shadow-lg">
//             <CardHeader>
//               <CardTitle className="text-muted-foreground font-normal">
//                 Your Score
//               </CardTitle>
//             </CardHeader>

//             {assessmentId === "well-being" &&
//             "percentageScore" in interpretation ? (
//               <CardContent>
//                 <motion.h2 className={`text-7xl font-bold ${color}`}>
//                   {interpretation.percentageScore + "%"}
//                 </motion.h2>
//                 <p className={`text-2xl font-semibold mt-2 ${color}`}>
//                   {level}
//                 </p>
//                 <p className="text-muted-foreground mt-4 text-left">
//                   {description}
//                 </p>
//               </CardContent>
//             ) : (
//               <CardContent>
//                 <motion.h2 className={`text-7xl font-bold ${color}`}>
//                   {roundedScore}
//                 </motion.h2>
//                 <p className={`text-2xl font-semibold mt-2 ${color}`}>
//                   {level}
//                 </p>
//                 <p className="text-muted-foreground mt-4 text-left">
//                   {description}
//                 </p>
//               </CardContent>
//             )}
//           </Card>

//           <div className="mt-10 max-w-2xl">
//             <div className="p-4 bg-yellow-900/10 border-l-4 border-yellow-400 text-yellow-500">
//               <h3 className="font-bold text-lg">Important Disclaimer</h3>
//               <p className="mt-2 text-sm text-yellow-500">
//                 This result is not a diagnosis. It is an informational tool to
//                 help you understand your symptoms. Please consult a qualified
//                 healthcare professional for medical advice.
//               </p>
//             </div>
//           </div>
//           <Button onClick={reset} className="mt-8" size="lg">
//             Back to Home
//           </Button>
//         </>
//       )}
//     </motion.div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useAssessmentStore } from "@/store/assessmentStore";
import {
  interpretGad7Score,
  interpretPhq9Score,
  interpretWho5Score,
} from "@/lib/calculations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Loader2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Loader from "@/components/ui/Loader";

export default function ResultsPage() {
  const router = useRouter();

  const { answers, status, reset } = useAssessmentStore();
  const { assessmentId } = useParams();
  const [userData, setUserData] = useState({
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status !== "completed" || Object.keys(answers).length === 0) {
      router.push("/");
    }
  }, [status, answers, router]);

  const totalScore = Object.values(answers).reduce(
    (sum, value) => sum + value,
    0
  );

  let interpretation;

  if (assessmentId === "anxiety") {
    interpretation = interpretGad7Score(totalScore);
  } else if (assessmentId === "depression") {
    interpretation = interpretPhq9Score(totalScore);
  } else if (assessmentId === "well-being") {
    interpretation = interpretWho5Score(totalScore);
  } else {
    interpretation = {
      level: "Unknown",
      description: "Assessment type not recognized.",
      color: "text-gray-500",
    };
  }

  const { level, description, color } = interpretation;

  const count = useMotionValue(0);
  const roundedScore = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (submitted) {
      const controls = animate(count, totalScore, {
        duration: 1.5,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [totalScore, count, submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate email
      if (!userData.email || !/^\S+@\S+\.\S+$/.test(userData.email)) {
        throw new Error("Please enter a valid email address");
      }

      // Get device type
      const deviceType = () => {
        const userAgent = navigator.userAgent;
        if (
          /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(userAgent)
        ) {
          return "tablet";
        }
        if (
          /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
            userAgent
          )
        ) {
          return "mobile";
        }
        return "desktop";
      };

      // Prepare data for API
      const testData = {
        email: userData.email,
        phone: userData.phone || null,
        test_id: assessmentId,
        test_name:
          assessmentId === "anxiety"
            ? "GAD-7 Anxiety Assessment"
            : assessmentId === "depression"
            ? "PHQ-9 Depression Assessment"
            : "WHO-5 Well-Being Index",
        test_type:
          assessmentId === "anxiety"
            ? "GAD-7"
            : assessmentId === "depression"
            ? "PHQ-9"
            : "WHO-5",
        score: totalScore,
        percentage_score:
          assessmentId === "well-being"
            ? Math.round((totalScore / 25) * 100)
            : null,
        interpretation: level,
        severity_level: interpretation.level.includes("Severe")
          ? "Severe"
          : interpretation.level.includes("Moderate")
          ? "Moderate"
          : interpretation.level.includes("Mild")
          ? "Mild"
          : "None",
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          value,
        })),
        device_type: deviceType(),
      };

      // Send to your backend API
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/test-results/create`,
        testData
      );
      if (response.status === 200) {
        setSubmitted(true);
        toast.success("Your results have been recorded.");
      }
    } catch (error: unknown) {
      let errorMessage = "Failed to submit assessment";

      if (axios.isAxiosError(error)) {
        // Handle Axios errors (response errors)
        errorMessage =
          error.response?.data?.message || error.message || errorMessage;
      } else if (error instanceof Error) {
        // Handle standard JavaScript errors
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setSubmitted(true);
    }
  };

  if (!interpretation) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto flex flex-col items-center justify-center min-h-screen py-12 text-center"
    >
      <Toaster />
      {!submitted ? (
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold mb-6">Almost There!</h1>
          <p className="text-muted-foreground mb-8">
            Please provide your email to view your assessment results.
          </p>

          <Card className="w-full shadow-lg">
            <CardHeader>
              <CardTitle className="font-normal">Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={userData.email}
                    onChange={(e) =>
                      setUserData({ ...userData, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2 text-left">
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (123) 456-7890"
                    value={userData.phone}
                    onChange={(e) =>
                      setUserData({ ...userData, phone: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full mt-4"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "View My Results"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground mt-4">
            We&apos;ll only use this information to send you your results and
            won&apos;t share it with third parties.
          </p>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-2">Your Assessment Result</h1>
          <p className="text-muted-foreground mb-8">
            Based on the{" "}
            {assessmentId === "anxiety"
              ? "GAD-7 Anxiety Assessment"
              : assessmentId === "depression"
              ? "PHQ-9 Depression Assessment"
              : "WHO-5 Well-Being Index"}{" "}
            you completed.
          </p>

          <Card className="w-full max-w-md shadow-lg">
            <CardHeader>
              <CardTitle className="text-muted-foreground font-normal">
                Your Score
              </CardTitle>
            </CardHeader>

            {assessmentId === "well-being" ? (
              <CardContent>
                <motion.h2 className={`text-7xl font-bold ${color}`}>
                  {Math.round((totalScore / 25) * 100)}%
                </motion.h2>
                <p className={`text-2xl font-semibold mt-2 ${color}`}>
                  {level}
                </p>
                <p className="text-muted-foreground mt-4 text-left">
                  {description}
                </p>
              </CardContent>
            ) : (
              <CardContent>
                <motion.h2 className={`text-7xl font-bold ${color}`}>
                  {roundedScore}
                </motion.h2>
                <p className={`text-2xl font-semibold mt-2 ${color}`}>
                  {level}
                </p>
                <p className="text-muted-foreground mt-4 text-left">
                  {description}
                </p>
              </CardContent>
            )}
          </Card>

          <div className="mt-10 max-w-2xl">
            <div className="p-4 bg-yellow-900/10 border-l-4 border-yellow-400 text-yellow-500">
              <h3 className="font-bold text-lg">Important Disclaimer</h3>
              <p className="mt-2 text-sm text-yellow-500">
                This result is not a diagnosis. It is an informational tool to
                help you understand your symptoms. Please consult a qualified
                healthcare professional for medical advice.
              </p>
            </div>
          </div>
          <Button onClick={reset} className="mt-8" size="lg">
            Back to Home
          </Button>
        </>
      )}
    </motion.div>
  );
}
