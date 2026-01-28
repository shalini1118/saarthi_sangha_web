"use client";
import React from "react";
import MethodologyPage from "../corporate-wellness/MethodologyPage";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MentorshipBy } from "@/components/mentorship-provide";

const Methodology = () => {
  return (
    <div>
      <Header />
      <MentorshipBy/>
      <MethodologyPage />
      <Footer />
    </div>
  );
};

export default Methodology;
