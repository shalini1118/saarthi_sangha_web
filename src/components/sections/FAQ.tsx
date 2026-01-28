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
  Laptop,
  Shield,
  Users,
  Heart,
  IndianRupee,
  Video,
  CheckCircle,
  Star,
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
      question: "Can I Access Psychological Counselling Online in India?",
      answer:
        "Yes, you can easily access professional psychological counselling online through platforms like Saarthi Sangha. Our online counselling services connect you with qualified experts across India, including the best psychologists in Delhi NCR, via secure digital channels. This eliminates the need for in-person visits, making mental health support available from anywhere with an internet connection.",
      icon: <Laptop className="h-5 w-5 text-blue-600" />,
    },
    {
      id: "2",
      question: "What Are the Benefits of Online Counselling?",
      answer:
        "Online counselling offers numerous advantages, such as flexibility in scheduling sessions around your routine, privacy from the comfort of home, and reduced travel time—ideal for busy professionals or those in remote areas. At Saarthi Sangha, it also provides cost-effective access to online mental health services, personalized care from experienced therapists, and innovative tools like AI-powered support for ongoing wellness.",
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
    },
    {
      id: "3",
      question: "How Secure and Confidential Is Online Counselling?",
      answer:
        "Your privacy is our top priority in online counselling. Saarthi Sangha uses encrypted platforms compliant with data protection standards to ensure all sessions and personal information remain secure and confidential. We adhere to strict ethical guidelines, similar to in-person therapy, so you can discuss concerns openly without worry about breaches.",
      icon: <Shield className="h-5 w-5 text-purple-600" />,
    },
    {
      id: "4",
      question: "Who Can Benefit from Online Counselling and Therapy?",
      answer:
        "Anyone facing emotional challenges can benefit from online counselling and therapy, including those dealing with stress, anxiety, depression, relationship issues, or career pressures. It's especially helpful for students, working adults, or residents in Delhi NCR seeking convenient online therapy without disrupting daily life. Our services cater to diverse needs, promoting resilience and personal growth for all.",
      icon: <Users className="h-5 w-5 text-orange-600" />,
    },
    {
      id: "5",
      question: "What Mental Health Services Does Saarthi Sangha Offer?",
      answer:
        "Saarthi Sangha provides a comprehensive range of online mental health services, including 1-on-1 online therapy sessions, mentorship circles for group support, consultations with expert psychologists, free assessment tests (such as Anxiety Test, Depression Test, and Well-being Test), daily mental health check-ins, and AI-powered tools for 24/7 assistance. We're committed to holistic care tailored to your journey.",
      icon: <Heart className="h-5 w-5 text-red-600" />,
    },
    {
      id: "6",
      question: "How Can I Consult the Best Online Psychologists in India?",
      answer:
        "To consult the best online psychologists in India, start by visiting Saarthi Sangha's platform. Sign up for a free assessment to match with qualified experts, including top professionals from Delhi NCR. Book sessions directly online, choosing from video, voice, or chat modes for seamless, expert-guided online therapy anytime.",
      icon: <Star className="h-5 w-5 text-yellow-600" />,
    },
    {
      id: "7",
      question: "What Modes Are Available for Online Therapy Sessions?",
      answer:
        "Saarthi Sangha offers flexible modes for online therapy sessions, including secure video calls for interactive discussions, voice calls for focused audio support, and chat-based options for text-driven convenience. These mediums ensure accessibility on any device, making online counselling adaptable to your preferences and comfort level.",
      icon: <Video className="h-5 w-5 text-indigo-600" />,
    },
    {
      id: "8",
      question: "Is Online Counselling Affordable?",
      answer:
        "Yes, online counselling at Saarthi Sangha is designed to be affordable, with transparent pricing that often costs less than traditional in-person therapy due to no overhead expenses. We offer various packages, free initial assessments, and value-driven services to make high-quality online mental health services accessible without financial strain.",
      icon: <IndianRupee className="h-5 w-5 text-emerald-600" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        // type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-white to-blue-50/20">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text ">
            FAQ About Online Therapy and Counselling
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our online therapy services
            and mental health support
          </p>
        </motion.div>

        {/* FAQ Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Accordion type="multiple" className="space-y-4">
              {faqData.slice(0, 4).map((faq, index) => (
                <motion.div key={faq.id} variants={itemVariants} custom={index}>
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

          {/* Right Column */}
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="border-0 shadow-xl rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center text-white mb-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Ready to Start Your Mental Health Journey?
                </h3>
                <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                  Connect with our expert therapists and take the first step
                  towards better mental wellbeing today
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={() => router.push("/contact-us")}
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-xl px-8 py-3 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Still have a question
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
