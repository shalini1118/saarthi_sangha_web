"use client";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { OngoingEventsStrip } from "../ongoing-events";
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const qrVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      delay: 0.5,
      duration: 0.5,
      type: "spring",
      stiffness: 100,
    },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="  lg:px-24 relative w-full min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#AEDFF7] to-white"
    >
      <div className="absolute inset-0 bg-[url('/images/hero2.jpg')] bg-cover bg-center opacity-30"></div>
      <div className="container relative z-10 px-4">
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content - Takes 70% on desktop */}
          <div className="text-center lg:text-left lg:w-[70%]">
            <motion.h1
              className="text-4xl md:text-6xl font-bold tracking-tight text-[#333333]"
              variants={itemVariants}
            >
              Saarthi Sangha
            </motion.h1>

            <motion.h2
              className="mt-4 text-lg md:text-2xl font-medium text-[#1b1a1a]"
              variants={itemVariants}
            >
              Best Psychologists, Mentorship, Counseling & AI – Guiding the
              Chariot of Hope
            </motion.h2>

            <motion.p
              className="mt-6 text-base md:text-lg text-[#323131]"
              variants={itemVariants}
            >
              At Saarthi Sangha, we blend compassion, resilience, and community
              care. With best psychologists, empathetic mentors, and AI-powered
              support, we provide personalized guidance for emotional, personal,
              and professional well-being.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4"
              variants={itemVariants}
            >
              <Link href="/find-psychologist" passHref>
                <Button
                  size="lg"
                  className="bg-[#A8D5BA] text-black hover:bg-[#5aa8c9]"
                >
                  Find a Psychologist
                </Button>
              </Link>
              <Link href="/find-mentor" passHref>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-[#F4A261] hover:bg-[#a1c9bb]"
                >
                  Find a Mentor
                </Button>
              </Link>
              <Link href="#assessments" passHref>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-[#5cb7e4] hover:bg-[#a1c9bb]"
                >
                  Take your Mental Health Assessment
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* QR Codes - Takes 30% on desktop, inline on mobile */}

          <motion.div
            className="w-full lg:w-[30%] flex flex-row lg:flex-col gap-4 lg:gap-6 mt-6 lg:mt-0"
            variants={qrVariants}
          >
            <Card className="bg-transparent shadow-none border-none w-full">
              {/* <CardHeader className="p-4 lg:p-6">
      <CardTitle className="text-center text-sm lg:text-base text-white">Follow Us</CardTitle>
    </CardHeader> */}
              <CardTitle className="text-center text-sm lg:text-base text-gray-900 p-0 my-0">
                Follow Us
              </CardTitle>
              <CardContent className="flex flex-row lg:flex-col gap-4 p-4 lg:p-6">
                <div className="text-center flex-1">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 mx-auto relative bg-red rounded-lg p-2">
                    <Image
                      src="/images/youtube-qr.png"
                      alt="YouTube QR Code"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                  <p className="mt-1 text-xs lg:text-sm font-medium text-black">
                    <a
                      href="http://www.youtube.com/@saarthisangha"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {" "}
                      Youtube
                    </a>
                  </p>
                </div>
                <div className="text-center flex-1">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 mx-auto relative bg-white rounded-lg p-2">
                    <Image
                      src="/images/insta-qr.png"
                      alt="Instagram QR Code"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                  <p className="mt-2 text-xs lg:text-sm font-medium text-black">
                    {" "}
                    <a
                      href="http://www.instagram.com/saarthisangha"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
