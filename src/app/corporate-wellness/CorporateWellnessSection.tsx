import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

import Image from "next/image";

const CorporateWellnessSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        // type: "spring",
        // type:"tween",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Corporate Wellness Program in Delhi NCR, India By Saarthi Sangha
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Organizations across industries are increasingly partnering with{" "}
                <span className="font-semibold">
                  leading corporate wellness providers like
                </span>{" "}
                <span className="font-bold text-blue-500"> Saarthi Sangha</span>{" "}
                to implement structured wellness programs that prioritize
                employee health. These initiatives are designed to foster a{" "}
                <span className="font-semibold">
                  holistic work environment-one{" "}
                </span>
                that supports the
                <span className="font-semibold">
                  physical, mental, and emotional well-being{" "}
                </span>{" "}
                of employees through expert-led interventions, AI-powered tools,
                and evidence-based practices.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                By integrating wellness into the workplace culture, companies
                not only enhance employee morale and productivity but also
                proactively reduce the risk of stress-related illnesses,
                burnout, and workplace injuries.
              </p>
              
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardContent className="p-3 items-center justify-center flex">
  

                <Image height={500} className="rounded-3xl w-full h-full object-cover" width={500} src ="/images/corporate2.jpg" alt="corporate image"/>
                
         
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white text-center"
        >
          <p className="text-xl md:text-2xl leading-relaxed mb-6">
            In today&apos;s fast-paced world, mental health at the workplace is just
            as important as physical health. Stress, anxiety, burnout, and low
            motivation directly impact employee productivity and overall
            business success.
          </p>
          <p className="text-xl md:text-2xl font-semibold">
            That&apos;s why Saarthi Sangha brings Corporate Wellness Programs in
            Delhi NCR, designed to support employees&apos; mental well-being,
            emotional balance, and workplace satisfaction.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CorporateWellnessSection;
