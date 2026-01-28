"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  Globe,
  Instagram,
  ArrowRight,
  ClipboardCheck,
  Users,
  HeartHandshake,
  Brain,
  Leaf,
  Palette,
  BookOpen,
  BarChart4,
  CalendarCheck,
  ShieldCheck,
  Smile,
  Lightbulb,
  TrendingUp,
  Clock,
  UserCheck,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import SocialQR from "@/components/social-media/Social-qr";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import CorporateWellnessPlan from "./plan";
import MethodologyPage from "./MethodologyPage";
import CorporateWellnessSection from "./CorporateWellnessSection";
// import FeaturesGridSection from "./FeaturesGridSection";
import FAQSection from "./FAQSection";
import BenefitsSection from "./FeaturesGridSection";
import { MentorshipBy } from "@/components/mentorship-provide";
// import Partners from "./Ourclients";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// const clients = [
//   { name: "Tata Consultancy Services", logo: "/images/logo.jpg" },
//   { name: "Infosys", logo: "/images/logo.jpg" },
//   { name: "Wipro", logo: "/images/logo.jpg" },
//   { name: "Tech Mahindra", logo: "/images/logo.jpg" },
//   { name: "HDFC Bank", logo: "/images/logo.jpg" },
// ];
const solutions = [
  {
    title: "Mental Health Assessment",
    icon: ClipboardCheck,
    description:
      "Confidential digital evaluations to identify stress points and wellness trends",
    features: [
      "Mobile-friendly, confidential questionnaire",
      "Anonymized team-wide reporting",
      "Quarterly assessments with optional follow-ups",
    ],
  },
  {
    title: "Group Workshops",
    icon: Users,
    description: "Building team resilience and psychological safety",
    features: [
      "Stress & Burnout Recovery",
      "Emotional Intelligence training",
      "Work-Life Balance strategies",
      "Empathy in Leadership",
    ],
  },
  {
    title: "One-to-One Sessions",
    icon: UserCheck,
    description: "Private consultations with licensed psychologists",
    features: [
      "45-minute confidential sessions",
      "Secure booking platform",
      "Focus on stress management, relationships, transitions",
    ],
  },
  {
    title: "Educational Webinars",
    icon: BookOpen,
    description: "Expert-led sessions on critical mental health topics",
    features: [
      "Monthly live sessions",
      "Interactive Q&A",
      "Department-specific customization",
    ],
  },
  {
    title: "Creative Therapy",
    icon: Palette,
    description: "Art, narrative, and expressive approaches to wellbeing",
    features: [
      "Art therapy sessions",
      "Storytelling workshops",
      "Mindfulness through creativity",
    ],
  },
  {
    title: "Implementation Support",
    icon: CalendarCheck,
    description: "Customized rollout plan for your organization",
    features: [
      "8-week implementation timeline",
      "Leadership training",
      "Ongoing optimization",
    ],
  },
];
const stats = [
  { value: "41%", label: "Increased Innovation", icon: Lightbulb },
  { value: "47%", label: "Enhanced Creativity", icon: Palette },
  { value: "30%", label: "Reduced Absences", icon: Clock },
  { value: "42%", label: "Higher Satisfaction", icon: Smile },
  { value: "2X", label: "Innovation Growth", icon: TrendingUp },
];
const plan = [
  {
    week: "Week 1",
    title: "Awareness",
    items: [
      "Internal communications",
      "Leadership orientation",
      "Engagement materials",
    ],
    icon: ClipboardCheck,
  },
  {
    week: "Weeks 2-3",
    title: "Assessment",
    items: ["Digital assessments", "Webinar series begins"],
    icon: BarChart4,
  },
  {
    week: "Weeks 4-5",
    title: "Support Launch",
    items: ["One-to-one sessions", "Therapy workshops", "Department programs"],
    icon: HeartHandshake,
  },
  {
    week: "Weeks 6-8",
    title: "Optimization",
    items: ["Impact assessment", "Program refinement", "Long-term strategy"],
    icon: TrendingUp,
  },
];
const therapyMethods = [
  {
    title: "Cognitive Behavioral Therapy",
    description: "Reshape thought patterns and behaviors",
    icon: Brain,
    color: "text-blue-500",
  },
  {
    title: "Mindfulness & Breathwork",
    description: "Present-moment awareness techniques",
    icon: Leaf,
    color: "text-green-500",
  },
  {
    title: "Art Therapy",
    description: "Creative expression for emotional processing",
    icon: Palette,
    color: "text-purple-500",
  },
  {
    title: "Narrative Therapy",
    description: "Storytelling to reshape personal narratives",
    icon: BookOpen,
    color: "text-orange-500",
  },
];

export interface ContactFormData {
  name: string;
  email: string;
  company: string; // School / College
  studentsRange: string;
  message: string;
}

export default function CorporateWellnessPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    studentsRange: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  // Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id === "employees" ? "studentsRange" : id]: value,
    }));
  };

  // Handle Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/orginizationContact/create`,
        {
          name: formData.name,
          email: formData.email,
          organizationType: "corporate",
          organizationName: formData.company,
          numberOfMembers: formData.studentsRange,
          message: formData.message,
        }
      );

      if (res.status === 201) {
        setStatus("✅ Message sent successfully!");
        toast.success("Message sent successfully!");
        console.log("API Response:", res);
        // Clear form
        setFormData({
          name: "",
          email: "",
          company: "",
          studentsRange: "",
          message: "",
        });
      }
    } catch (err: unknown) {
      let errorMessage = "Failed to send message";

      if (axios.isAxiosError(err)) {
        errorMessage =
          err.response?.data?.message || err.message || errorMessage;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

      setStatus(`❌ ${errorMessage}`);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-white">
      <Toaster />
      <Header />
      <MentorshipBy/>
      {/* Animated Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative h-[90vh] w-full overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
        <Image
          src="/images/corporate.jpg"
          alt="Corporate team meeting"
          fill
          className="object-cover"
          priority
        />
        <motion.div
          variants={fadeIn}
          className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 text-white"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Badge variant="secondary" className="mb-6 text-sm">
              Corporate Wellness Program
            </Badge>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Empowering Workplaces with <br />
            <span className="bg-gradient-to-r from-primary to-blue-300 bg-clip-text text-transparent">
              Emotional Resilience
            </span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl max-w-3xl mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Comprehensive mental health solutions to build stigma-free
            workplaces where wellbeing is prioritized
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              size="lg"
              className="relative overflow-hidden group"
              //   whileHover={ {scale:1.05} }
              //   whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/corporate-wellness/#contact")}
            >
              <span className="relative z-10">Contact Us</span>
              <ArrowRight className="ml-2 h-4 w-4 relative z-10" />
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Animated scrolling indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        >
          <div className="w-8 h-14 rounded-full border-2 border-white flex justify-center">
            <motion.div
              className="w-1 h-3 rounded-full bg-white mt-2"
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: 0.5,
              }}
            />
          </div>
        </motion.div>
      </motion.section>
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className=""
      >
        <CorporateWellnessSection/>
        <BenefitsSection/>
      </motion.section>
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className=""
      >
        <CorporateWellnessPlan />
      </motion.section>
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className=""
      >
        <MethodologyPage />
      </motion.section>
       {/* <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className=""
      >
        <Partners/>
      </motion.section> */}
      {/* Who We Are - Animated Cards */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="py-20 px-4 md:px-10 lg:px-28  max-w-screen mx-auto"
      >
        <motion.div variants={fadeIn} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 relative inline-block">
            <span className="relative z-10">Who We Are</span>
            <span className="absolute bottom-0 left-0 w-full h-2 bg-primary/20 -z-1"></span>
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Saarthi Sangha is a{" "}
            <strong className="text-primary">
              non-clinical, awareness-driven initiative
            </strong>{" "}
            dedicated to promoting mental health, emotional well-being, and
            social empathy.
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/30"></div>
            <Image
              src={"/images/mission.jpg"}
              alt="Corporate counseling"
              width={600}
              height={400}
              className="rounded-2xl object-cover"
            />
          </motion.div>

          <div>
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mb-8"
            >
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <HeartHandshake className="text-primary h-8 w-8" />
                Our Objectives
              </h3>
              <p className="mb-6 text-gray-700">
                To make mental health{" "}
                <strong className="text-primary">
                  accessible, stigma-free, and actionable
                </strong>{" "}
                while empowering organizations to build emotionally resilient
                teams.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-primary/5 to-blue-50 rounded-xl p-8 border border-primary/10"
            >
              <p className="font-semibold mb-4 text-lg">We blend:</p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <Brain className="text-primary h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>Psychology-based approaches</span>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="text-primary h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>Nutritional wellness strategies</span>
                </li>
                <li className="flex items-start gap-3">
                  <Palette className="text-primary h-5 w-5 mt-0.5 flex-shrink-0" />
                  <span>Creative therapy techniques</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Corporate Mental Health Needs - Animated Stats */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                The Challenge
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Understanding Corporate Mental Health Needs
              </h2>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeIn} className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center gap-3">
                <BarChart4 className="h-8 w-8" />
                The Scale
              </h3>
              <ul className="space-y-4">
                <motion.li
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50"
                >
                  <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                    1
                  </span>
                  <span>
                    <strong>1 in 5 employees</strong> experience mental health
                    challenges annually
                  </span>
                </motion.li>
                <motion.li
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50"
                >
                  <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                    2
                  </span>
                  <span>
                    <strong>60% of professionals</strong> report burnout
                    symptoms (LinkedIn India, 2023)
                  </span>
                </motion.li>
                <motion.li
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50"
                >
                  <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                    3
                  </span>
                  <span>
                    Mental health issues cost Indian companies{" "}
                    <strong>₹1 trillion annually</strong> in lost productivity
                  </span>
                </motion.li>
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center gap-3">
                <ShieldCheck className="h-8 w-8" />
                Common Challenges
              </h3>
              <ul className="space-y-3 text-gray-700">
                {[
                  "Chronic stress and burnout",
                  "Work-life imbalance",
                  "Emotional fatigue and disengagement",
                  "Lack of safe spaces for expression",
                  "Stigma around seeking help",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50"
                  >
                    <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Clients - Logo Carousel */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Trusted By
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Corporate Partners
              </h2>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeIn} className="relative overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...clients, ...clients].map((client, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center mx-8 w-40 h-20"
                >
                  <Image
                    height={30}
                    width={50}
                    src={client.logo}
                    alt={client.name}
                    className="grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section> */}

      {/* Our Framework - Interactive Cards */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Our Solution
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Holistic Mental Health Framework
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                A comprehensive, modular approach tailored to your
                organization&apos;s specific needs
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {solutions.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <item.icon className="text-primary h-6 w-6" />
                      </div>
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">{item.description}</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {item.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 hover:text-primary transition-colors"
                        >
                          <span className="text-primary">&bull;</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Therapeutic Approaches - Animated Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Our Methods
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Diverse Therapeutic Approaches
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                &quot;Different minds need different pathways to healing. Our
                diverse therapeutic options ensure everyone finds their unique
                route to emotional resilience&quot;
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {therapyMethods.map((method, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-lg">
                  <CardHeader className="pb-3">
                    <div className={`${method.color} mb-3`}>
                      <method.icon className="h-8 w-8" />
                    </div>
                    <CardTitle>{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{method.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Implementation Plan - Timeline */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Our Process
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Implementation Plan
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Your 8-week journey to workplace wellbeing
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeIn} className="relative">
            {/* Horizontal Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden sm:block absolute left-4 right-4 top-8 h-1 bg-primary/20 z-0"></div>

              {/* Timeline items */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                {plan.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className="hidden sm:block absolute top-0 left-1/2 w-4 h-4 rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2 z-10"></div>

                    {/* Content */}
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-full"
                    >
                      <div className="flex flex-col items-center text-center sm:text-left sm:items-start">
                        <div className="flex items-center gap-3 mb-3">
                          <item.icon className="text-primary h-5 w-5" />
                          <h3 className="font-bold text-lg">{item.week}</h3>
                        </div>
                        <h4 className="font-semibold mb-3 text-primary">
                          {item.title}
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {item.items.map((point, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary text-xs mt-1">
                                •
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile timeline connector */}
            <div className="sm:hidden flex justify-center my-6">
              <div className="h-8 w-0.5 bg-primary/20"></div>
            </div>
          </motion.div>

          {/* Progress indicator for mobile */}
          <div className="sm:hidden mt-8 flex justify-center">
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((dot) => (
                <div
                  key={dot}
                  className="w-2 h-2 rounded-full bg-primary/30"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes - Animated Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                The Results
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Evidence-Based Outcomes
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Investing in mental health initiatives yields significant
                returns across your organization
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid md:grid-cols-2 lg:grid-cols-5 gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="text-center p-8 h-full hover:shadow-lg transition-shadow">
                    <div className="flex justify-center mb-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Icon className="text-primary h-6 w-6" />
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <p className="text-sm font-medium">{stat.label}</p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Gradient Background */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Begin Your Workplace Wellbeing Journey Today
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-xl mb-8 italic font-light"
            >
              &quot;Mental health is not a luxury – it&apos;s a strategic
              imperative for organizations that want to thrive in today&apos;s
              complex business environment.&quot;
            </motion.p>
            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="secondary"
                  size="lg"
                  className="shadow-lg hover:shadow-xl"
                  onClick={() => router.push("/corporate-wellness#contact")}
                >
                  Contact Us
                </Button>
              </motion.div>
              
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section - Interactive Form */}
      <section className="py-20 bg-gray-50" id="contact">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 ">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Get In Touch
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Contact Our Corporate Team
              </h2>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeIn} className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6">
                    Contact Our Team
                  </h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-gray-600">info@saarthisangha.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Phone className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-gray-600">+91-8448990696</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Globe className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-gray-600">www.saarthisangha.com</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() =>
                        (window.location.href =
                          "https://www.instagram.com/saarthisangha/")
                      }
                    >
                      <Instagram className="h-4 w-4 mr-2" /> Instagram
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() =>
                        (window.location.href =
                          "https://www.youtube.com/@saarthisangha")
                      }
                    >
                      <Globe className="h-4 w-4 mr-2" /> YouTube
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <h3 className="text-xl font-semibold mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium mb-1"
                  >
                    Company / Corporate Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="employees"
                    className="block text-sm font-medium mb-1"
                  >
                    Number of members
                  </label>
                  <select
                    id="employees"
                    value={formData.studentsRange}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  >
                    <option value="">Select range</option>
                    <option>1-100</option>
                    <option>101-500</option>
                    <option>501-1000</option>
                    <option>1000+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  ></textarea>
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full shadow-md hover:shadow-lg"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </motion.div>
                {status && <p className="text-sm mt-2">{status}</p>}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <FAQSection/>
      <SocialQR />
      <Footer />
    </div>
  );
}
