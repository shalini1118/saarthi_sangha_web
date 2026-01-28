"use client";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import YoutubeSection from "@/components/social-media/Youtube";
import InstagramSection from "@/components/social-media/Instagram";
import SocialQR from "@/components/social-media/Social-qr";
import MediaGalleryPage from "./SchoolCorporateGallery";
import { MentorshipBy } from "@/components/mentorship-provide";

export default function MediaGallery() {
  return (
    <div>
      <Header />
<MentorshipBy/>
      <div className="">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Media Gallery
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our latest videos and Instagram updates on mental health &
            wellness.
          </p>
        </motion.div>

        {/* YouTube Carousel */}
        <YoutubeSection />
        {/* Instagram Grid */}
        <InstagramSection />
        <MediaGalleryPage/>

        {/* Compact QR Code Section */}
        <div className="mt-10"></div>
        <SocialQR />
      </div>
      <Footer />
    </div>
  );
}
