"use client";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { AI } from "@/components/sections/AI";
import { Testimonials } from "@/components/sections/Testimonials";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Assessments } from "@/components/sections/test";
import { DisclaimerModal } from "@/components/layout/DisclaimerModal";
import { WelcomeModal } from "@/components/layout/WelcomeModal";
import YoutubeSection from "@/components/social-media/Youtube";
import SocialQR from "@/components/social-media/Social-qr";
import UpcomingEvent from "./online-class/UpcomingEvent";
import { OngoingEventsStrip } from "@/components/ongoing-events";
import SaarthiSanghaPlatform from "@/components/sections/HomePageContent";
import CorporateSection from "@/components/sections/CorporateSection";
import FAQSection from "@/components/sections/FAQ";
import {  MentorshipByMain } from "@/components/mentorship-provide";
// import { FloatingPhoneButton } from "@/components/sections/FloatingPhoneButton";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      <WelcomeModal />
      <DisclaimerModal />
      <Header />
      <OngoingEventsStrip />
      <MentorshipByMain/>
      <Hero />
      <YoutubeSection />
      <SaarthiSanghaPlatform/>
      <Assessments />
      <Services />
      <AI />
      <About />
      <CorporateSection/>
      <Testimonials />
      <GetInvolved />
      <UpcomingEvent />
      <FAQSection/>
      <SocialQR />
      <Footer />
      {/* <FloatingPhoneButton/> */}
    </div>
  );
}
