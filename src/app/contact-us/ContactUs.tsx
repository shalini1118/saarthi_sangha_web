"use client"
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MentorshipBy } from "@/components/mentorship-provide";
import { ContactSection } from "@/components/sections/contact";
import React from "react";

const Contact = () => {
  return (
    <div>
      <Header />
      <MentorshipBy/>
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Contact;
