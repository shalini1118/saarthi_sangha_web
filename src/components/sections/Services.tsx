"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, HeartHandshake, BrainCircuit, NotebookText, Waves } from "lucide-react";

const servicesData = [
  {
    icon: <Users className="h-10 w-10 text-[#F4A261]" />,
    title: "Mentorship Circles",
    description: "Connect with experienced mentors who have overcome life challenges and are ready to guide others.",
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-[#F4A261]" />,
    title: "Affordable Online Therapy",
    description: "Access licensed counselors and psychologists for cost-effective mental health support.",
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-[#F4A261]" />,
    title: "AI-Powered Support",
    description: "Engage with Sangi AI for daily mindfulness & Saarthi AI for structured health insights.",
  },
  {
    icon: <NotebookText className="h-10 w-10 text-[#F4A261]" />,
    title: "Daily Mental Health Support",
    description: "Navigate relationship struggles, workplace stress, academic challenges, and personal growth.",
  },
  {
    icon: <Waves className="h-10 w-10 text-[#F4A261]" />,
    title: "Community Initiatives",
    description: "Participate in outreach programs, peer support groups, and guided mindfulness activities.",
  },
];


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function Services() {
  return (
    <section id="services" className=" services-section py-20 sm:py-28  bg-white  ">
      {/*  background image */}
      {/* <div className="absolute  bg-[url('/images/hero7.jpg')] bg-cover bg-center  opacity-30"></div> */}
      <div className=" lg:px-28 md:px-10 sm:px-4 mx-auto px-4">
        <div className="text-center max-w-7xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333]">
            Our Services at a Glance
          </h2>
          <p className="mt-4 text-lg text-[#666666]">
            A complete ecosystem of care, designed to meet you where you are on your  journey.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  max-w-screen mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {servicesData.map((service, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full bg-white border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-col items-center text-center">
                  {service.icon}
                  <CardTitle className="mt-4 text-[#333333]">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-[#666666]">
                  <p>{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}