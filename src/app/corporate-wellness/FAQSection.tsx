import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Heart,
  Users,
  Shield,
  Smartphone,
  Settings,
  BarChart3,
  MapPin,

} from "lucide-react";
import { useRouter } from "next/navigation";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  icon: React.ReactNode;
}

const FAQSection = () => {
  const router = useRouter();

  const faqData: FAQItem[] = [
    {
      id: "1",
      question: "What is a Corporate Wellness Program?",
      answer: "A corporate wellness program is a structured initiative designed to support the physical, mental, and emotional well-being of employees. Saarthi Sangha offers AI-powered wellness solutions, expert-led workshops, and personalized mental health support to help organizations build healthier workplaces.",
      icon: <Heart className="h-5 w-5 text-blue-600" />
    },
    {
      id: "2",
      question: "How does Saarthi Sangha's program benefit employees?",
      answer: "Our programs improve emotional resilience, reduce stress, and promote mindfulness. Employees gain access to mental health counseling, wellness assessments, and tools like Saarthi AI for ongoing support.",
      icon: <Users className="h-5 w-5 text-green-600" />
    },
    {
      id: "3",
      question: "What services are included in your Employee Assistance Program (EAP)?",
      answer: "Saarthi Sangha's EAP includes confidential counseling, stress management sessions, mental health assessments, and access to licensed psychologists. We also offer webinars, group therapy, and digital wellness tools tailored to corporate needs.",
      icon: <Shield className="h-5 w-5 text-purple-600" />
    },
    {
      id: "4",
      question: "Is your wellness program suitable for remote or hybrid teams?",
      answer: "Yes. Our solutions are designed for both in-office and remote teams. We offer virtual workshops, online therapy sessions, and mobile-accessible wellness tools to ensure seamless support across geographies.",
      icon: <Smartphone className="h-5 w-5 text-orange-600" />
    },
    {
      id: "5",
      question: "Can we customize the wellness program for our organization?",
      answer: "Absolutely. We tailor each program based on your team size, industry, and specific wellness goals. Whether you're a startup or a large enterprise, we create scalable solutions that align with your culture and values.",
      icon: <Settings className="h-5 w-5 text-indigo-600" />
    },
    {
      id: "6",
      question: "How do we measure the impact of your wellness program?",
      answer: "We provide detailed analytics and feedback reports that track employee engagement, stress levels, and overall well-being improvements. Our AI tools also offer predictive insights to help HR teams make informed decisions.",
      icon: <BarChart3 className="h-5 w-5 text-teal-600" />
    },
    {
      id: "7",
      question: "Do you offer services in Delhi NCR and other cities?",
      answer: "Yes. Saarthi Sangha serves clients across Delhi NCR, Mumbai, Bangalore, Hyderabad, and PAN India. Our team is equipped to deliver both on-site and virtual wellness experiences.",
      icon: <MapPin className="h-5 w-5 text-red-600" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        // type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-white to-blue-50/20">
      <div className="max-w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text ">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our corporate wellness programs and services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Accordion type="multiple" className="space-y-4">
              {faqData.slice(0, 4).map((faq, index) => (
                <motion.div
                  key={faq.id}
                  variants={itemVariants}
                  custom={index}
                >
                  <AccordionItem 
                    value={faq.id}
                    className="border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-blue-50/30 transition-colors duration-200 group">
                      <div className="flex items-start gap-4 text-left w-full">
                        <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                          {faq.icon}
                        </div>
                        <div className="flex-1">
                          <span className="font-semibold text-gray-900 text-lg leading-tight">
                            {faq.question}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 pt-2">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-gray-600 leading-relaxed pl-14"
                      >
                        {faq.answer}
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Accordion type="multiple" className="space-y-4">
              {faqData.slice(4).map((faq, index) => (
                <motion.div
                  key={faq.id}
                  variants={itemVariants}
                  custom={index + 4}
                >
                  <AccordionItem 
                    value={faq.id}
                    className="border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-blue-50/30 transition-colors duration-200 group">
                      <div className="flex items-start gap-4 text-left w-full">
                        <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                          {faq.icon}
                        </div>
                        <div className="flex-1">
                          <span className="font-semibold text-gray-900 text-lg leading-tight">
                            {faq.question}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 pt-2">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-gray-600 leading-relaxed pl-14"
                      >
                        {faq.answer}
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="border-0 shadow-xl rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center text-white mb-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Still have questions?
                </h3>
                <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                  Our wellness experts are here to help you create the perfect program for your organization
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => router.push("/contact-us")}
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-xl px-8 py-3 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Contact Our Team
                </Button>
               
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;