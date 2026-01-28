"use client";

import { motion } from "framer-motion";
import { Check, Users, BookOpen, Heart, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function Plan() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 to-blue-50 py-16 sm:py-24 max-w-screen mx-auto px-4" id="plans">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-green-100 opacity-30 mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 opacity-20 mix-blend-multiply rounded-full transform translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge
            variant="outline"
            className="mb-4 bg-green-100 text-green-800 px-4 py-1 rounded-full"
          >
            <Heart className="w-4 h-4 mr-1" /> School Wellness Initiative
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            🌟 FREE Mental Health Awareness Seminar
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let&apos;s Make Every School a Safe Space for Every Mind
          </p>
          <p className="text-lg text-gray-500 mt-4 max-w-4xl mx-auto">
            Brought to you by Saarthi Sangha – India&apos;s First Tech-Powered,
            Community-Driven Wellness Ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left side with image and audience info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-8"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={"/images/school.jpg"}
                height={500}
                width={500}
                alt="Students and teachers in a classroom setting, engaged in discussion about mental health."
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <p className="text-sm font-medium">
                    Creating safe spaces for mental health conversations in
                    schools
                  </p>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Users className="w-6 h-6 text-blue-600" />
                  🎯 Who Is It For?
                </CardTitle>
                <CardDescription>
                  Because mental health isn&apos;t just a student issue—it&apos;s a
                  school-wide responsibility.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">
                      👩 Teachers & Educators
                    </h4>
                    <p className="text-sm text-gray-600">
                      Equipping those who shape young minds with mental health
                      awareness
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">
                      👨Students
                    </h4>
                    <p className="text-sm text-gray-600">
                      Age-appropriate sessions tailored to different grade
                      levels
                    </p>
                  </div>
                  <div className="bg-amber-50 p-4 rounded-lg md:col-span-2">
                    <h4 className="font-medium text-gray-900 mb-2">
                      💼 Admin & Support Staff
                    </h4>
                    <p className="text-sm text-gray-600">
                      Creating a holistic supportive environment throughout the
                      school
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right side with seminar details */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-8"
          >
            {/* What&apos;s Inside Section */}
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                    💬 What&apos;s Inside the Seminar?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-purple-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          🧠 Interactive Awareness Session
                        </h4>
                        <p className="text-gray-600">
                          Break the silence around stress, anxiety, and
                          emotional well-being
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          🎤 Real Talk, Real Stories
                        </h4>
                        <p className="text-gray-600">
                          Relatable examples and myth-busting conversations
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          📘 Practical Tools
                        </h4>
                        <p className="text-gray-600">
                          Easy-to-use techniques for emotional regulation, peer
                          support, and self-care
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-amber-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          🤝 Open Q&A
                        </h4>
                        <p className="text-gray-600">
                          Safe space to ask questions and share concerns
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          🎁 Free Resource Kit
                        </h4>
                        <p className="text-gray-600">
                          Posters, guides, and follow-up support for your school
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
                <CardHeader>
                  <CardTitle className="text-2xl">📈 Why It Matters</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-700 text-sm">1</span>
                      </div>
                      <span>
                        1 in 4 students face emotional challenges—but most never
                        speak up
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-green-100 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-700 text-sm">2</span>
                      </div>
                      <span>
                        Teachers and staff often carry invisible emotional loads
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-purple-100 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-purple-700 text-sm">3</span>
                      </div>
                      <span>
                        Schools that prioritize mental wellness see better
                        attendance, stronger engagement, and safer classrooms
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Booking Section */}
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg bg-amber-50">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-amber-600" />
                    📅 Book Your Free Seminar Now
                  </CardTitle>
                  <CardDescription>
                    Limited slots available for September–October 2025
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">
                    Let&apos;s bring empathy, awareness, and resilience into your
                    classrooms.
                  </p>
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    asChild
                  >
                    <a href="#contact"> Reserve Your Spot</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
