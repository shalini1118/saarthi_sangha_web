"use client";
import React, { useEffect } from "react";
import AnxietyPage from "@/app/anxiety/page";
import DepressionPage from "@/app/depression/page";
import WellBeingPage from "@/app/well-being/page";
import { useParams } from "next/navigation";
import { useAssessmentStore } from "@/store/assessmentStore";
const TakeAssesments = () => {
  const { setFrom } = useAssessmentStore();
  const { id } = useParams();
  // If the 'from' is 'dashboard', we can assume the user is on the dashboard
  useEffect(() => {
    setFrom("dashboard");
  }, [setFrom]);
  // Render the appropriate component based on the id
  switch (id) {
    case "anxiety":
      return <AnxietyPage />;
    case "depression":
      return <DepressionPage />;
    case "well-being":
      return <WellBeingPage />;
    default:
      return (
        <div className="text-center text-gray-500">
          Select a valid assessment.
        </div>
      );
  }
};

export default TakeAssesments;
