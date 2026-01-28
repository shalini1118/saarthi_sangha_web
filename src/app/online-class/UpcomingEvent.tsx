"use client";
import { motion } from "framer-motion";
import { Calendar, Clock, Repeat } from "lucide-react";
import Image from "next/image";
import RegistrationForm from "./RegistrationForm";
import { usePathname } from "next/navigation";

export default function UpcomingEvent() {
  const pathname = usePathname();
  // Don't show button on any route that includes "/admin"

  return (
    <section className="px-4 md:px-10 lg:px-28 xl:px-28">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Event Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <Image
              height={500}
              width={500}
              src="/online-class/class1.jpg" // IMPORTANT: Replace with the actual path to your flyer image
              alt="Saarthi Sangha Weekend Yoga & Meditation Online Class"
              className="round"
            />
          </motion.div>

          {/* Right Column: Event Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <span className="text-indigo-600 font-semibold">
                SAARTHI SANGHA PRESENTS
              </span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mt-2">
                Weekend Yoga & Meditation Online Class
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Starting Sunday, 17th August, give your mind and body the gift
                of peace, balance, and inner strength.
              </p>
            </div>

            {/* Key Details with Icons */}
            <div className="space-y-4 border-l-4 border-indigo-200 pl-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Starting:</strong> Sunday, August 17, 2025
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Time:</strong> 8:00 AM Onwards
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Repeat className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Schedule:</strong> Every  Sunday
                </span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="pt-4">
              <p className="text-gray-500">Limited Time Offer!</p>
              <div className="flex items-baseline gap-4 mt-1">
                <span className="text-5xl font-bold text-gray-900">₹99</span>
                <s className="text-2xl text-gray-400">₹1000</s>
              </div>
            </div>

            {/* Call to Action Button */}
            <div className="pt-4">
              {pathname.includes("/users/dashboard") ? (
                <RegistrationForm />
              ) : (
                <a href="/online-class#register">
                  <RegistrationForm />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
