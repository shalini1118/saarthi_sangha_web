import React, { useState } from "react";
import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  AlertCircle,
  Loader2,
} from "lucide-react";
import useAssessmentStore, {
  Section,
} from "@/store/corporateAssesmentStoreApi-new";
import { useParams } from "next/navigation";

// Tooltip component for section information
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

interface SectionDescription {
  title: string;
  description: string;
  scoring: string;
}

interface SectionDescriptions {
  [key: number]: SectionDescription;
}

// Section descriptions for each test type
const SECTION_DESCRIPTIONS: SectionDescriptions = {
  1: {
    title: "Generalized Anxiety Disorder Screener (GAD-7)",
    description:
      "Measures anxiety severity by assessing how often you've been bothered by anxiety-related problems over the last 2 weeks.",
    scoring:
      "Scores range from 0-21: 0-4 (Minimal), 5-9 (Mild), 10-14 (Moderate), 15-21 (Severe)",
  },
  2: {
    title: "Patient Health Questionnaire-9 (PHQ-9)",
    description:
      "Assesses depression severity by evaluating how often you've been bothered by various problems over the last 2 weeks.",
    scoring:
      "Scores range from 0-27: 0-4 (Minimal), 5-9 (Mild), 10-14 (Moderate), 15-19 (Moderately Severe), 20-27 (Severe)",
  },
  // 3: {
  //   title: "Minnesota Satisfaction Questionnaire (MSQ)",
  //   description:
  //     "Measures job satisfaction across various dimensions of work experience.",
  //   scoring:
  //     "Scores range from 0-100: 0-39 (Very Low), 40-59 (Low), 60-79 (Moderate), 80-100 (High)",
  // },
  4: {
    title: "Perceived Stress Scale (PSS)",
    description:
      "Evaluates how unpredictable, uncontrollable, and overloaded you find your life.",
    scoring:
      "Scores range from 0-40: 0-13 (Low), 14-26 (Moderate), 27-40 (High)",
  },
};

// Letter labels for options
const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

// --- AssessmentSection Component (components/AssessmentSection.jsx) ---
const AssessmentSection = ({
  sectionData,
  sectionIndex,
}: {
  sectionData: Section | undefined;
  sectionIndex: number;
}) => {
  const {
    updateUserAnswer,
    goToNextSection,
    goToPreviousSection,
    sectionsData,
    currentQuestionPageIndex,
    questionsPerPage,
    goToNextQuestionPage,
    goToPreviousQuestionPage,
    goToUserForm,
  } = useAssessmentStore();

  const params = useParams();
    const companyIdFromParams = (params as { id?: string })?.id;
    const [loading, setLoading] = useState(false);

  const currentSection = sectionsData[sectionIndex - 1];
  console.log(sectionData);
  if (!currentSection) return null;

  const totalQuestions = currentSection.questions.length;
  const totalQuestionPages = Math.ceil(totalQuestions / questionsPerPage);

  const startIndex = currentQuestionPageIndex * questionsPerPage;
  const endIndex = Math.min(startIndex + questionsPerPage, totalQuestions);
  const paginatedQuestions = currentSection.questions.slice(
    startIndex,
    endIndex
  );

  const isLastSection = sectionIndex === sectionsData.length;
  const isLastQuestionPage =
    currentQuestionPageIndex === totalQuestionPages - 1;

  // Calculate progress for the current section
  const answeredQuestions = currentSection.questions.filter(
    (q) => q.selectedOptionId !== null
  ).length;
  const sectionProgress = (answeredQuestions / totalQuestions) * 100;

  // Calculate overall assessment progress
  // const totalAssessmentQuestions = sectionsData.reduce(
  //   (total, section) => total + section.questions.length, 0
  // );
  // const totalAnsweredQuestions = sectionsData.reduce(
  //   (total, section) => total + section.questions.filter(
  //     q => q.selectedOptionId !== null
  //   ).length, 0
  // );
  // const overallProgress = (totalAnsweredQuestions / totalAssessmentQuestions) * 100;

  // Check if ALL questions in the current section have been answered
  const allQuestionsInCurrentSectionAnswered = currentSection.questions.every(
    (q) => q.selectedOptionId !== null
  );
  const handleNextSectionOrResults = async () => {
    
    if (isLastSection) {
      console.log("Submitting assessment...");
      try {
        setLoading(true);
        const { userInfo, sectionsData, selectedAssessmentId } =
          useAssessmentStore.getState();

        //  Build answers array
        const answers = sectionsData.flatMap((section) =>
          section.questions.map((q) => {
            const selected = q.options.find(
              (opt) => opt.id === q.selectedOptionId
            );
            return {
              question_id: q.id.replace("q_", ""), // remove "q_" prefix
              answer: selected?.text || "",
              marks: selected?.mark || 0,
            };
          })
        );

        const payload = {
          assessment_id: selectedAssessmentId,
          user_id: userInfo.userId,
          answers,
          company_id: companyIdFromParams || userInfo.companyId ,
        };

        // console.log("Submitting payload:", payload);

        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/submitAssessment`,
          payload
        );

        if (res.data.success) {
          console.log("Submission success:", res.data);
          useAssessmentStore.getState().goToResults(); // navigate to results
        }
      } catch (error:any) {
        console.error("Error saving assessment:", error);
        console.log(error)
        toast.error(error.response?.data?.message || "Error submitting assessment" );
        if(error.response?.data?.message=="Already submitted"){
          useAssessmentStore.getState().goToResults(); // navigate to results
        }

      }
      finally { 
        setLoading(false);
      }
    } else {
      goToNextSection();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionPageIndex > 0) {
      goToPreviousQuestionPage();
    } else if (sectionIndex === 1) {
      // If it's the first section and first page, go back to UserForm
      goToUserForm();
    } else {
      goToPreviousSection();
    }
  };
  const handleNextPage = () => {
    goToNextQuestionPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6"
    >
      {/* Overall Progress Bar */}
      {/* <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-blue-700">
              Overall Progress
            </span>
            <span className="text-sm text-blue-600">
              {totalAnsweredQuestions} / {totalAssessmentQuestions} questions
            </span>
          </div>
          <Progress value={overallProgress} className="h-3" />
        </CardContent>
      </Card> */}

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div className="flex-1">
              <CardTitle className="text-xl md:text-2xl font-bold flex items-start gap-2">
                {currentSection.title === "Section 4: Perceived Stress Scale (PSS)" ? "Section 3: Perceived Stress Scale (PSS)" : currentSection.title} 
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 flex-shrink-0"
                      >
                        <Info className="h-4 w-4 text-gray-500" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-sm p-4">
                      <h4 className="font-bold mb-2">
                        {SECTION_DESCRIPTIONS[sectionIndex]?.title}
                      </h4>
                      <p className="mb-2">
                        {SECTION_DESCRIPTIONS[sectionIndex]?.description}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Scoring:</strong>{" "}
                        {SECTION_DESCRIPTIONS[sectionIndex]?.scoring}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </CardTitle>
              <CardDescription className="mt-2">
                Answer all questions to proceed. (Page{" "}
                {currentQuestionPageIndex + 1} of {totalQuestionPages})
              </CardDescription>
            </div>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium self-start">
              {answeredQuestions}/{totalQuestions} answered
            </div>
            {isLastQuestionPage ? (
              <div className="flex flex-col items-end">
            <Button
              onClick={handleNextSectionOrResults}
              disabled={!allQuestionsInCurrentSectionAnswered}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-colors duration-200 flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {isLastSection ? "View Results" : "Next Section"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
            {!allQuestionsInCurrentSectionAnswered && !isLastSection && (
              <span className="text-red-600 text-sm mt-2 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              Please answer all questions in this section to proceed.
              </span>
            )}
            </div>
            ) : (
              <Button
                onClick={handleNextPage}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-colors duration-200 flex items-center gap-2"
              >
                Next Page <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Section Progress Bar */}
          <div className="mt-4">
            <Progress value={sectionProgress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {paginatedQuestions.map((question, qIdx) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: qIdx * 0.1 }}
                className="p-4 md:p-6 border rounded-lg shadow-sm bg-white relative"
              >
                {question.selectedOptionId && (
                  <div className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}

                <p className="font-semibold text-base md:text-lg mb-4">
                  <span className="text-blue-600 mr-2">
                    {startIndex + qIdx + 1}.
                  </span>
                  {question.text}
                </p>

                <RadioGroup
                  onValueChange={(value: string) =>
                    updateUserAnswer(currentSection.id, question.id, value)
                  }
                  value={question.selectedOptionId || ""}
                  className="space-y-2 mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  {question.options.map((option, oIdx) => (
                    <div
                      key={option.id}
                      className={`flex items-start space-x-3 p-3 rounded-md border transition-colors ${
                        question.selectedOptionId === option.id
                          ? "bg-blue-50 border-blue-200"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                      <Label
                        htmlFor={option.id}
                        className="text-base cursor-pointer flex-1 flex items-start"
                      >
                        <span className="font-medium mr-2 ">
                          {OPTION_LETTERS[oIdx]}.
                        </span>
                        <span>{option.text}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </motion.div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between mt-6 flex-wrap gap-4">
            {/* Previous Section / Previous Page Button */}
            <div className="flex flex-col items-start">
            <Button
              onClick={handlePrevious}
              disabled={sectionIndex === 1 && currentQuestionPageIndex === 0}
              variant="outline"
              className="font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />{" "}
              {currentQuestionPageIndex === 0 && sectionIndex === 1
              ? "Back to Info"
              : currentQuestionPageIndex === 0
              ? "Previous Section"
              : "Previous Page"}
            </Button>
            
            </div>

          {/* Next Page / Next Section/Results Button */}
          {isLastQuestionPage ? (
            <div className="flex flex-col items-end">
            <Button
              onClick={handleNextSectionOrResults}
              disabled={!allQuestionsInCurrentSectionAnswered}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-colors duration-200 flex items-center gap-2"
            >
               {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {isLastSection ? "View Results" : "Next Section"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
            {!allQuestionsInCurrentSectionAnswered && !isLastSection && (
              <span className="text-red-600 text-sm mt-2 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              Please answer all questions in this section to proceed.
              </span>
            )}
            </div>
          ) : (
            <Button
              onClick={handleNextPage}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-colors duration-200 flex items-center gap-2"
            >
              Next Page <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>

      {/* Help Card */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="flex items-start gap-3 pt-6">
          <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-amber-800 mb-1">
              Need help with your answers?
            </h4>
            <p className="text-amber-700 text-sm">
              Answer based on how you&apos;ve been feeling over the last 2
              weeks. There are no right or wrong answers - be honest for the
              most accurate results.
            </p>
          </div>
        </CardContent>
      </Card>
      <Toaster/>
    </motion.div>
  );
};
export default AssessmentSection;
