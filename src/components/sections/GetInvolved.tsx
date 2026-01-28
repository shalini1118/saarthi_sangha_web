"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card"; // Using CardContent for better structure
import {
  Handshake,
  Heart,
  UserPlus,
  MessageSquareQuote,
  //  Gift,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const actions = [
  {
    icon: <Handshake className="h-8 w-8 text-[#8C6E58]" />,
    title: "Become a Mentor",
    link: "/join/become-a-mentor",
  },
  {
    icon: <UserPlus className="h-8 w-8 text-[#8C6E58]" />,
    title: "Join as a Counselor",
    link: "/join/join-as-a-counselor",
  },
  {
    icon: <Heart className="h-8 w-8 text-[#8C6E58]" />,
    title: "Volunteer With Us",
    link: "/join/volunteer-with-us",
  },
  {
    icon: <MessageSquareQuote className="h-8 w-8 text-[#8C6E58]" />,
    title: "Share Your Story",
    link: "/join/share-your-story",
  },
  // { icon: <Gift className="h-8 w-8 text-[#8C6E58]" />, title: "Donate & Support", link: "/join/donate-and-support" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export function GetInvolved() {
  return (
    <section id="get-involved" className="py-20 sm:py-28 bg-white w-full">
      <div className="lg:px-28 md:px-10 mx-auto px-4">
        <div className="text-center max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333]">
            You Matter. Your Support Makes a Difference.
          </h2>
          <p className="mt-4 text-lg text-[#666666]">
            Whether you’re looking for guidance, therapy, or a chance to uplift
            others, Saarthi Sangha is your sanctuary.
          </p>
        </div>

        <motion.div
          // className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 max-w-7xl mx-auto"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-8 max-w-screen mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {actions.map((action) => (
            <motion.div
              key={action.title}
              variants={cardVariants}
              className="h-full"
            >
              <Link href={action.link} className="block h-full group">
                <Card className="h-full border-2 border-transparent bg-slate-50 shadow-md transition-all duration-300 group-hover:border-[#A8D5BA] group-hover:shadow-xl group-hover:-translate-y-2">
                  <CardContent className="p-6 flex flex-col justify-between h-full text-left">
                    <div>
                      <div className="mb-4 bg-[#D2F8C3] w-14 h-14 rounded-lg flex items-center justify-center">
                        {action.icon}
                      </div>
                      <h3 className="text-lg font-bold text-[#333333]">
                        {action.title}
                      </h3>
                    </div>
                    <div className="mt-8 flex items-center text-[#666666] font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span>Get Started</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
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
