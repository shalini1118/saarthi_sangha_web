import React, { useState, useEffect } from "react";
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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import toast, { Toaster } from "react-hot-toast";
import {
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
  Target,
  Trophy,
  CalendarCheck,
} from "lucide-react";
import useAssessmentStore from "@/store/corporateAssesmentStore";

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

const AssessmentSelection = () => {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { goToNextSection, initializeAssessment, goToPreviousSection } =
    useAssessmentStore();

  useEffect(() => {
    // Simulate API call to fetch user's assessment status
    const fetchUserAssessments = async () => {
      setIsLoading(true);
      try {
        // This would be an actual API call in a real application
        setTimeout(() => {
          const userAssessments: Assessment[] = [
            {
              id: "q1-2025",
              name: "Q1Mental Health Assessment",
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
              status: "upcoming",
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
          setAssessments(userAssessments);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Failed to fetch assessments:", error);
        setIsLoading(false);
        toast.error("Failed to load assessments. Please try again.");
      }
    };

    fetchUserAssessments();
  }, []);

  const handleStartAssessment = (assessmentId: string) => {
    if (!assessmentId) {
      toast.error("Please select an assessment to continue.");
      return;
    }

    // Initialize assessment and proceed
    initializeAssessment();
    goToNextSection();

    toast.success("Assessment Selected");
  };

  const getStatusIcon = (status: Assessment["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "available":
        return <Clock className="h-5 w-5 text-blue-500" />;
      case "upcoming":
        return <Calendar className="h-5 w-5 text-amber-500" />;
      case "locked":
        return <AlertCircle className="h-5 w-5 text-gray-400" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: Assessment["status"]) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "available":
        return "Available";
      case "upcoming":
        return "Upcoming";
      case "locked":
        return "Locked";
      default:
        return "Unknown";
    }
  };

  const getQuarterColor = (quarter: string) => {
    switch (quarter) {
      case "Q1":
        return "bg-pink-100 text-pink-800 border-pink-200";
      case "Q2":
        return "bg-green-100 text-green-800 border-green-200";
      case "Q3":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Q4":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Loading your assessments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button at Top */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Button
            onClick={goToPreviousSection}
            variant="outline"
            className="flex items-center gap-2"
          >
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
            Select a quarterly assessment to evaluate your Mental Health and track
            your progress throughout the year.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {assessments.map((assessment, index) => (
            <motion.div
              key={assessment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`h-full cursor-pointer transition-all duration-200 ${
                  assessment.status === "available" ||
                  assessment.status === "completed"
                    ? "hover:shadow-lg"
                    : "opacity-80"
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {assessment.name}
                        <Badge
                          variant="outline"
                          className={getQuarterColor(assessment.quarter)}
                        >
                          {assessment.quarter}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {assessment.description}
                      </CardDescription>
                    </div>
                    {getStatusIcon(assessment.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Status</span>
                    <Badge
                      variant={
                        assessment.status === "completed"
                          ? "default"
                          : assessment.status === "available"
                          ? "secondary"
                          : "outline"
                      }
                      className={
                        assessment.status === "completed"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : assessment.status === "available"
                          ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                          : ""
                      }
                    >
                      {getStatusText(assessment.status)}
                    </Badge>
                  </div>

                  {assessment.status === "completed" &&
                    assessment.completionDate && (
                      <div className="flex items-center text-sm text-gray-500 mt-3">
                        <CalendarCheck className="h-4 w-4 mr-1" />
                        Completed on{" "}
                        {new Date(
                          assessment.completionDate
                        ).toLocaleDateString()}
                      </div>
                    )}

                  {assessment.status === "available" && (
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{assessment.progress}%</span>
                      </div>
                      <Progress value={assessment.progress} className="h-2" />
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  {assessment.status === "completed" ? (
                    <div className="w-full flex justify-between items-center">
                      <span className="text-sm text-green-600 font-medium">
                        Assessment Completed
                      </span>
                      <Button variant="outline" size="sm">
                        View Results
                      </Button>
                    </div>
                  ) : assessment.status === "available" ? (
                    <div className="w-full">
                      <Button
                        className="w-full"
                        onClick={() => handleStartAssessment(assessment.id)}
                      >
                        {assessment.progress && assessment.progress > 0
                          ? "Continue Assessment"
                          : "Start Assessment"}
                      </Button>
                    </div>
                  ) : assessment.status === "upcoming" ? (
                    <div className="w-full text-center py-2">
                      <p className="text-sm text-amber-600">
                        Available from {assessment.quarter} 15th
                      </p>
                    </div>
                  ) : (
                    <div className="w-full text-center py-2">
                      <p className="text-sm text-gray-500">
                        Complete previous assessments to unlock
                      </p>
                    </div>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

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
                <li>• Quarterly assessments must be completed in sequence</li>
                <li>• Each assessment takes approximately 20-30 minutes</li>
                <li>• You can save your progress and return later</li>
                <li>• Results will be available after completion</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Back Button at Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Button
            onClick={goToPreviousSection}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Previous Step
          </Button>
        </motion.div>
      </div>
      <Toaster />
    </div>
  );
};

export default AssessmentSelection;