"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  Clock,
  TrendingUp,
  Users,
  Heart,
  Shield,
  ChevronLeft,
  Target,
  BarChart3,
  DollarSign,
} from "lucide-react";
import { Variants } from "framer-motion";
// import AuthorSection from "../../../components/blog/AuthorSection";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// const authorDetails = {
//   name: "Ms. Manasi Chaudhary",
//   role: "Professional Psychologist at Saarthi Sangha",
//   socialHandle: "/find-psychologist/13",
//   socialLink: "https://twitter.com/",
//   avatar: "/mentors/manasi.jpg",
// };

export default function EmployeeWellnessProgram() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto mt-1">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 py-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to All Blogs
          </Button>
        </motion.div>
      </div>
      <main className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto py-6">
        {/* Hero Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4"
          >
            Boost Productivity with Employee Wellness Programs
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Corporate Wellness
            </Badge>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>October 05, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>8 min read</span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/5] w-full rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/blogs/71.jpg"
              alt="Happy diverse team collaborating in modern office"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </motion.section>

        {/* Content Section */}
        <motion.article
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="prose prose-lg max-w-screen mx-auto"
        >
          <motion.p
            variants={fadeIn}
            className="lead text-xl text-gray-600 mb-8"
          >
            In today&apos;s dynamic and demanding work environments,
            organizations are increasingly recognizing that employee well-being
            is not just a moral responsibility—it&apos;s a strategic advantage.
            One of the most effective ways to support workforce health and
            engagement is through a structured Employee Wellness Program. . But
            what exactly does this entail, and why is it essential for modern
            businesses?
            <br />
            At Saarthi Sangha, we specialize in holistic mental wellness
            solutions that empower organizations to build resilient, emotionally
            healthy teams.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Target className="text-blue-500" size={28} />
            What Is an Employee Wellness Program?
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            An Employee Wellness Program is a formal initiative designed to
            promote the physical, emotional, and mental health of employees.
            These programs go beyond traditional healthcare benefits by offering
            proactive resources that help individuals manage stress, build
            resilience, and thrive both personally and professionally.
          </motion.p>

          <motion.p variants={fadeIn} className="mb-6">
            While many wellness programs include physical health components like
            gym memberships or fitness challenges, Saarthi Sangha focuses on
            mental and emotional wellness, recognizing that psychological
            well-being is foundational to long-term performance and
            satisfaction.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/72.jpg"
              alt="Team meeting discussing wellness initiatives"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Users className="text-blue-500" size={28} />
            Common Features Include
          </motion.h2>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🧘</span>
                <span>
                  <strong>Mental wellness:</strong> mindfulness workshops,
                  stress management sessions, access to counseling
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🧠</span>
                <span>
                  <strong>Emotional support:</strong> peer circles, resilience
                  training, empathetic leadership coaching
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">💸</span>
                <span>
                  <strong>Financial literacy:</strong> budgeting tools, debt
                  management guidance, retirement planning
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🤝</span>
                <span>
                  <strong>Social connection:</strong> team-building activities,
                  community service, inclusive events
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">🌱</span>
                <span>
                  <strong>Lifestyle coaching:</strong> nutrition guidance, sleep
                  hygiene, work-life balance strategies
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn} className="mb-8 text-center">
            <a
              href="/corporate-wellness"
              className="text-blue-600 hover:text-blue-800 font-semibold underline"
            >
              Learn more about our unique approach on the Corporate Wellness
              page →
            </a>
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Shield className="text-blue-500" size={28} />A Proven Approach to
            Workplace Wellness
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Saarthi Sangha has worked with a wide spectrum of organizations—from
            agile startups to multinational corporations—delivering tailored
            wellness interventions that align with each company&apos;s unique
            culture and goals. Their programs are built on a foundation of
            psychological science, behavioral health, and mindfulness practices,
            ensuring that every initiative is both impactful and sustainable.
          </motion.p>

          <motion.p variants={fadeIn} className="mb-6">
            With a team of certified professionals in mental health, yoga
            therapy, and organizational development, Saarthi Sangha brings deep
            domain expertise to every engagement. Their facilitators understand
            the pressures of corporate life and design wellness experiences that
            are practical, inclusive, and results-driven.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/74.jpg"
              alt="Wellness workshop in progress"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <TrendingUp className="text-blue-500" size={28} />
            Why Mental Wellness Matters in the Workplace
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Mental health challenges—such as anxiety, burnout, and chronic
            stress—are among the leading causes of absenteeism, disengagement,
            and turnover. A well-designed wellness program can transform your
            workplace culture and drive measurable business results.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-green-50 rounded-xl p-6 my-8 border border-green-100"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Key Benefits:
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <BarChart3
                  className="text-green-500 mt-1 flex-shrink-0"
                  size={18}
                />
                <span>
                  <strong>Boosts productivity</strong> through healthier habits
                  and reduced burnout
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Users
                  className="text-green-500 mt-1 flex-shrink-0"
                  size={18}
                />
                <span>
                  <strong>Lowers absenteeism</strong> by promoting preventive
                  care
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Heart
                  className="text-green-500 mt-1 flex-shrink-0"
                  size={18}
                />
                <span>
                  <strong>Improves retention</strong> and attracts top talent
                </span>
              </div>
              <div className="flex items-start gap-3">
                <DollarSign
                  className="text-green-500 mt-1 flex-shrink-0"
                  size={18}
                />
                <span>
                  <strong>Reduces healthcare costs</strong> for both employees
                  and employers
                </span>
              </div>
            </div>
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Target className="text-blue-500" size={28} />
            How to Build a Successful Employee Wellness Program
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Whether you&apos;re a startup or a multinational, here&apos;s how to
            get started with building an effective wellness program:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ol className="space-y-4 text-gray-700 list-decimal list-inside">
              <li className="pb-2">
                <strong>Assess employee needs</strong> through surveys and
                feedback
              </li>
              <li className="pb-2">
                <strong>Secure leadership support</strong> for long-term success
              </li>
              <li className="pb-2">
                <strong>Design inclusive programs</strong> that reflect diverse
                lifestyles
              </li>
              <li className="pb-2">
                <strong>Communicate clearly</strong> and encourage participation
              </li>
              <li className="pb-2">
                <strong>Measure impact</strong> using KPIs like engagement,
                retention, and health outcomes
              </li>
            </ol>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/73.jpg"
              alt="Employees participating in wellness activity"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Final Thoughts: Wellness Is a Culture, Not a Campaign
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            An employee wellness program is more than a checklist—it&apos;s a
            reflection of your company&apos;s values. By investing in mental
            wellness, organizations signal that they care about their people,
            not just their output. At Saarthi Sangha, we help businesses build
            emotionally intelligent cultures where employees feel seen,
            supported, and empowered.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-2xl font-bold text-blue-600 mb-4">
              Ready to transform your workplace?
            </p>
            <p className="text-lg text-gray-700">
              Visit Saarthi Sangha to explore our Corporate Wellness Programs
              and take the first step toward a healthier, more resilient
              workforce.
            </p>
            <Button
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => router.push("/corporate-wellness")}
            >
              Explore Corporate Wellness Programs
            </Button>
          </motion.div>
        </motion.article>
        {/* <AuthorSection author={authorDetails} /> */}
      </main>

      <Footer />
    </div>
  );
}
