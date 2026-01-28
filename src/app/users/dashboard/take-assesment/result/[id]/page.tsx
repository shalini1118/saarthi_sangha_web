"use client";

import { useState, useEffect, useCallback } from "react";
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
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Loader2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Loader from "@/components/ui/Loader";
import { useAuthStore } from "@/store/userAuthStore";

export default function ResultsPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { answers, status, reset } = useAssessmentStore();
  const { id } = useParams();

  const [userData] = useState({
    email: user?.email || "",
    phone: user?.mobile_no || "",
    user_id: user?.user_id,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const totalScore = Object.values(answers).reduce(
    (sum, value) => sum + value,
    0
  );

  let interpretation;
  if (id === "anxiety") {
    interpretation = interpretGad7Score(totalScore);
  } else if (id === "depression") {
    interpretation = interpretPhq9Score(totalScore);
  } else if (id === "well-being") {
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

  // ✅ Stable version of handleSubmit
const handleSubmit = useCallback(async () => {
  if (submitted) return;

  setIsLoading(true);

  try {
    if (!userData.email || !/^\S+@\S+\.\S+$/.test(userData.email)) {
      throw new Error("Please enter a valid email address");
    }

    const deviceType = () => {
      const userAgent = navigator.userAgent;
      if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(userAgent)) {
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

    const testData = {
      user_id: userData.user_id,
      is_registered_user: true,
      email: userData.email,
      phone: userData.phone || null,
      test_id: id,
      test_name:
        id === "anxiety"
          ? "GAD-7 Anxiety Assessment"
          : id === "depression"
          ? "PHQ-9 Depression Assessment"
          : "WHO-5 Well-Being Index",
      test_type: id === "anxiety" ? "GAD-7" : id === "depression" ? "PHQ-9" : "WHO-5",
      score: totalScore,
      percentage_score: id === "well-being" ? Math.round((totalScore / 25) * 100) : null,
      interpretation: level,
      severity_level: level.includes("Severe")
        ? "Severe"
        : level.includes("Moderate")
        ? "Moderate"
        : level.includes("Mild")
        ? "Mild"
        : "None",
      answers: Object.entries(answers).map(([questionId, value]) => ({
        questionId,
        value,
      })),
      device_type: deviceType(),
    };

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
      errorMessage = error.response?.data?.message || error.message || errorMessage;
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    toast.error(errorMessage);
  } finally {
    setIsLoading(false);
    setSubmitted(true);
  }
}, [submitted, userData, id, totalScore, level, answers]);

  // ✅ Now safe to include handleSubmit
  useEffect(() => {
    if (status !== "completed" || Object.keys(answers).length === 0) {
      router.push("/users/dashboard");
    } else {
      handleSubmit();
    }
  }, [status, answers, router, id, handleSubmit]);

  if (!interpretation && isLoading) {
    return <Loader />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto flex flex-col items-center justify-center min-h-screen py-12 text-center"
    >
      <Toaster />
      {submitted ? (
        <>
          <h1 className="text-3xl font-bold mb-2">Your Assessment Result</h1>
          <p className="text-muted-foreground mb-8">
            Based on the{" "}
            {id === "anxiety"
              ? "GAD-7 Anxiety Assessment"
              : id === "depression"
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

            {id === "well-being" ? (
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
            Back to Dashboard
          </Button>
        </>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p>Processing your results...</p>
        </div>
      )}
    </motion.div>
  );
}
