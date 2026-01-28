"use client";

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, CloudRain, Sparkles } from 'lucide-react';

const assessmentData = [
  {
    href: "/users/dashboard/take-assesment/anxiety",
    title: "Anxiety Test",
    description: "Based on the GAD-7, this test helps identify key symptoms of generalized anxiety disorder.",
    icon: <BrainCircuit className="h-8 w-8" />,
    accentColor: "#6EC1E4", // Soft Blue from our theme
  },
  {
    href: "/users/dashboard/take-assesment/depression",
    title: "Depression Test",
    description: "Based on the PHQ-9, this widely used tool helps screen for the presence and severity of depression.",
    icon: <CloudRain className="h-8 w-8" />,
    accentColor: "#A8D5BA", // Leaf Green from our theme
  },
  {
    href: "/users/dashboard/take-assesment/well-being",
    title: "Well-being Test",
    description: "Based on the WHO-5 index, this quick assessment measures your subjective psychological well-being.",
    icon: <Sparkles className="h-8 w-8" />,
    accentColor: "#F4A261", // Calm Vibrant orange from our theme
  },
];

// Animation variants for a staggered entrance
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.3, duration: 0.8 } },
};

export default function Assessments() {
  return (
    <section id="assessments" className="w-full py-10 md:py-10">
      <div className="container mx-auto px-4">
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold ">
            Take a Mental Health Test
          </h2>
          <p className="mt-4 text-lg ">
            Online screening is one of the quickest and easiest ways to determine whether you are experiencing symptoms of a mental health condition.
          </p>
        </div>

        {/* Responsive Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {assessmentData.map((test) => (
            <motion.div key={test.title} variants={cardVariants}>
              <Link href={test.href} className="block h-full group">
                <Card className="h-full  shadow-md transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-2">
                  <CardHeader>
                    {/* Icon with a unique colored background */}
                    <div 
                      className="w-16 h-16 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: test.accentColor }}
                    >
                      {test.icon}
                    </div>
                    <CardTitle className="text-2xl ">{test.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base  mb-6">
                      {test.description}
                    </CardDescription>
                    {/* Explicit Call-to-Action that appears on hover */}
                    <div className="flex items-center font-semibold transition-all duration-300">
                      <span>Take the Test</span>
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}