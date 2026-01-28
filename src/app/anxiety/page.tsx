"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAssessmentStore } from "@/store/assessmentStore";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuestionItem } from "@/components/assesments/QuestionItem";
import { motion, AnimatePresence } from "framer-motion";
// import { Header } from "@/components/layout/Header";
// import { Footer } from "@/components/layout/Footer";
import { ChevronLeft } from "lucide-react";
import Loader from "@/components/ui/Loader";

export default function AnxietyPage() {
  const router = useRouter();
  const {
    startAnxietyAssessment,
    status,
    questions,
    answers,
    currentPage,
    questionsPerPage,
    nextPage,
    prevPage,
    from,
    finishAssessment,
  } = useAssessmentStore();

  useEffect(() => {
    startAnxietyAssessment();
  }, [startAnxietyAssessment]);

  useEffect(() => {
    if (status === "completed" && from === "website") {
      router.push("/results/anxiety");
    }else if (status === "completed" && from === "dashboard") {
      router.push("/users/dashboard/take-assesment/result/anxiety");
    }
  }, [status, router,from]);

  const totalPages = Math.ceil(questions.length / questionsPerPage);
  const progressValue = ((currentPage + 1) / totalPages) * 100;

  const startIndex = currentPage * questionsPerPage;
  const endIndex = startIndex + questionsPerPage;
  const questionsToShow = questions.slice(startIndex, endIndex);

  // Check if all questions on the current page have been answered
  const isPageComplete = questionsToShow.every(
    (q) => answers[q.id] !== undefined
  );

  if (status !== "in-progress") {
      return <div><Loader/></div>;
  }

  return (
    <div>
      {/* <Header /> */}

 <div className="max-w-7xl mx-auto mt-1">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 py-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to tests
          </Button>
        </motion.div>
      </div>
      <div className="container mx-auto flex flex-col items-center justify-center min-h-screen py-2 pt-1">
        <div className="w-full max-w-4xl px-6">
          <h1 className="text-3xl font-bold text-center">
            Anxiety Assessment (GAD-7)
          </h1>
          <p className="text-center text-muted-foreground mt-2 mb-8">
            Over the last 2 weeks, how often have you been bothered by the
            following problems?
          </p>

          <Progress value={progressValue} className="mb-8" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {questionsToShow.map((question) => (
                <QuestionItem key={question.id} question={question} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevPage}
              disabled={currentPage === 0}
            >
              Back
            </Button>

            {currentPage < totalPages - 1 ? (
              <Button onClick={nextPage} disabled={!isPageComplete}>
                Next
              </Button>
            ) : (
              <Button onClick={finishAssessment} disabled={!isPageComplete}>
                Finish & See Results
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
