"use client";

import { motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Star,
  Users,
  TrendingUp,
  Heart,
} from "lucide-react";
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

export default function CorporateWellnessPlan() {
  // Using a more reliable placeholder image
  const imageUrl = "/images/office.jpg";

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 py-16 sm:py-24"
      id="plans"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-blue-100 opacity-30 mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 opacity-20 mix-blend-multiply rounded-full transform translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge
            variant="outline"
            className="mb-4 bg-blue-100 text-blue-800 px-4 py-1 rounded-full"
          >
            <Heart className="w-4 h-4 mr-1" /> Workplace Wellness Solutions
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Corporate Wellness Engagement Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible, Impact-Driven Mental Health Solutions for Every Workplace
          </p>
        </motion.div>

        {/* Pricing Cards - All three in one row */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Starter Wellness Pack */}
            <motion.div variants={itemVariants}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Starter Wellness Pack
                    </Badge>
                    <div className="flex items-center text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-xs ml-1">Popular</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl mt-2">
                    ₹13,000
                    <span className="text-sm font-normal text-gray-500 block mt-1">
                      One-Time Engagement
                    </span>
                  </CardTitle>
                  <CardDescription>
                    Ideal for pilot programs or small teams exploring mental
                    wellness.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-600 mb-6">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>1 Mental Health Assessment (₹5,000)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>1 Awareness Webinar (₹8,000)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Assessment Report & Analytics Dashboard</span>
                    </li>
                  </ul>
                  <div className="flex items-center gap-2 text-green-600 font-medium text-sm mb-4">
                    <ChevronRight className="h-4 w-4" />
                    Quick emotional health snapshot + awareness boost
                  </div>
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    asChild
                  >
                    <a href="#contact">Contact Us</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quarterly Assessment Engagement */}
            <motion.div variants={itemVariants}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 w-fit">
                    Quarterly Assessment
                  </Badge>
                  <CardTitle className="text-2xl mt-2">
                    Custom
                    {/* ₹20,000
                    <span className="text-sm font-normal text-gray-500 block mt-1">Annual Commitment</span> */}
                  </CardTitle>
                  <CardDescription>
                    Focused on consistent emotional health tracking.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-600 mb-6">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span> Mental Health Assessments </span>
                      {/* <span>4 Mental Health Assessments (₹5,000 x 4)</span> */}
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>Quarterly Analytics & Risk Mapping</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>Priority Email Support</span>
                    </li>
                  </ul>
                  <div className="flex items-center gap-2 text-blue-600 font-medium text-sm mb-4">
                    <ChevronRight className="h-4 w-4" />
                    Early detection + data-backed HR planning
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-blue-300 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <a href="#contact">Contact Us</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Comprehensive Corporate Wellness Tie-Up */}
            <motion.div variants={itemVariants}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100 w-fit">
                    Comprehensive Wellness
                  </Badge>
                  <CardTitle className="text-2xl mt-2">
                    Custom
                    {/* ₹54,000
                    <span className="text-sm font-normal text-gray-500 block mt-1">Annual Partnership</span> */}
                  </CardTitle>
                  <CardDescription>
                    Our most holistic offering for culture transformation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-600 mb-6">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Mental Health Assessments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span> Awareness Webinars</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Flexible 1:1 Mental Mentor Sessions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>Quarterly Reports & Recommendations</span>
                    </li>
                  </ul>
                  <div className="flex items-center gap-2 text-purple-600 font-medium text-sm mb-4">
                    <ChevronRight className="h-4 w-4" />
                    Full-spectrum support for retention & engagement
                  </div>
                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    asChild
                  >
                    <a href="#contact">Contact Us</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Image and additional content below the cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                height={500}
                width={500}
                src={imageUrl}
                alt="A diverse group of professionals smiling and collaborating in a modern office, representing corporate wellness."
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <p className="text-sm font-medium">
                    Building healthier, more productive workplaces together
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Why Invest in Employee Wellness?
              </h2>
              <p className="text-gray-600">
                Organizations that prioritize mental health see significant
                returns through increased productivity, reduced absenteeism, and
                improved employee retention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Increased Employee Engagement
                </h3>
                <p className="text-gray-600 text-sm">
                  Boost morale and productivity with our wellness programs.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Better Retention Rates
                </h3>
                <p className="text-gray-600 text-sm">
                  Invest in your team&apos;s wellbeing to keep your best talent.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Optional Add-Ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <Card className="bg-white border-0 shadow-lg">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">
                Optional Add-Ons (Customizable)
              </CardTitle>
              <CardDescription>
                Add these to any plan based on your team&apos;s size, needs, or
                seasonal priorities.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2 text-lg">
                    Additional Awareness Webinar
                  </h4>
                  <p className="text-md text-gray-600 mb-3 font-semibold">
                    ₹8,000 / webinar
                  </p>
                  <p className="text-sm text-gray-500">
                    Expert-led sessions on stress, resilience, and stigma-free
                    dialogue
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2 text-lg">
                    1:1 Mental Health Coach Session
                  </h4>
                  <p className="text-md text-gray-600 mb-3 font-semibold">
                    ₹800 / session
                  </p>
                  <p className="text-sm text-gray-500">
                    Confidential mentoring to support emotional well-being and
                    personal growth
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
