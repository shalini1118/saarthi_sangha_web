"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  ClipboardList,
  Activity,
  Target,
  Shield,
  Languages,
  Heart,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function MethodologyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8" id="method">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Evidence-Based Assessments That Drive Real Change
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At Saarthi Sangha, we don&apos;t guess—we measure. Our approach combines
            globally validated mental health assessment tools with Indian
            cultural context to deliver accurate, actionable insights.
          </p>
        </motion.div>

        {/* Assessment Tools Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {/* GAD-7 Card */}
          <motion.div variants={fadeIn}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg ml-3">GAD-7 Scale</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-3">
                  Generalized Anxiety Disorder Assessment
                </CardDescription>
                <p className="text-sm text-gray-600">
                  Measures anxiety severity across seven key symptoms. A 4-point
                  reduction indicates reliable clinical improvement , providing
                  clear benchmarks for progress tracking.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* PHQ-9 Card */}
          <motion.div variants={fadeIn}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg ml-3">
                  PHQ-9 Questionnaire
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-3">
                  Patient Health Questionnaire for Depression
                </CardDescription>
                <p className="text-sm text-gray-600">
                  Evaluates depression symptoms using nine evidence-based
                  criteria. A 6-point reduction reflects meaningful symptom
                  relief and improved mental health outcomes.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* PSS Card */}
          <motion.div variants={fadeIn}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg ml-3">PSS Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-3">
                  Perceived Stress Scale
                </CardDescription>
                <p className="text-sm text-gray-600">
                  Evaluates stress levels over the past month to identify
                  chronic stress patterns and burnout risk.Essential for
                  workplace mental health monitoring.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* MSQ Card */}
          <motion.div variants={fadeIn}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <ClipboardList className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-lg ml-3">
                  Minnesota Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-3">
                  Life & Job Satisfaction Measurement
                </CardDescription>
                <p className="text-sm text-gray-600">
                  Captures overall satisfaction metrics, helping link emotional
                  wellbeing to workplace engagement, productivity, and retention
                  rates.{" "}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Why These Tools Matter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-sm border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Why These Tools Matter
            </h2>
            <p className="text-gray-600 mb-6">
              Our evidence-based assessment framework transforms mental health
              from guesswork into measurable outcomes. Each tool is culturally
              adapted for Indian contexts and available in multiple languages to
              ensure inclusivity and accuracy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Languages className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {" "}
                    Track Individual Progress
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {" "}
                    Confidential dashboards allow participants to monitor their
                    journey and celebrate improvements in real-time
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Deliver Group Insights
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Anonymized organizational reports help HR and leadership
                    understand wellbeing trends without compromising privacy.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Design Targeted Interventions
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Data-driven insights enable compassionate, cost-effective
                    programs tailored to specific needs and risk factors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Impact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-sm border">
            <div className="flex justify-center mb-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Impact-Driven Results
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We don&apos;t just assess—we activate change. Every score becomes a
              stepping stone toward building a healthier, more resilient
              organizational ecosystem.
            </p>
            <a href="#contact" className="mt-6 inline-block">
              <Button size="lg">
                Contact Us to Learn More About Our Approach
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
