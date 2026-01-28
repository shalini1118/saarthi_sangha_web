
"use client";
import { motion } from "framer-motion";
import {
  Leaf,
} from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import RegistrationForm from "./RegistrationForm";
import UpcomingEvent from "./UpcomingEvent";
import { MentorshipBy } from "@/components/mentorship-provide";

export default function YogaMeditationPage() {
 
  return (
    <div className="bg-white">
      <Header />
      <MentorshipBy/>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-to-b from-green-50 to-green-100">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/online-class/yoga.jpg"
            alt="Yoga background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 py-24 relative z-10 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-center mx-auto"
          >
            <Badge
              variant="secondary"
              className="mb-6 bg-green-100 text-green-800 hover:bg-green-100"
            >
              <Leaf className="h-4 w-4 mr-2" />
              Community Wellness Initiative
            </Badge>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              <span className="text-green-600">Weekend Wellness</span> with
              Saarthi Sangha
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto"
            >
              Yoga & Meditation Sessions | Every  Sunday | 8:00–9:00
              AM
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {/* <Button
                size="lg"
                className="rounded-full shadow-lg px-8 py-6 text-lg"
                asChild
              >
                <a href="#register">
                  Join Now <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
           */}
            <RegistrationForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

     <div className="py-16 lg:py-24 bg-white lg:px-28 xl:px-28  md:px-10 px-4">

      <UpcomingEvent />
     </div>
      {/* Registration Form */}
      {/* <section id="register" className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <RegistrationForm />
        </div>
      </section> */}

      <Footer />
    </div>
  );
}
