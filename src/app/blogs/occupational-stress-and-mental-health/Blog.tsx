"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, ChevronLeft, Clock, Target, Shield, Heart, Users, Brain, ArrowRight } from "lucide-react";
import { Variants } from "framer-motion";
import AuthorSection from "../../../components/blog/AuthorSection";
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

const authorDetails = {
    name: "Ms. Manasi Chaudhary",
    role: "Professional Psychologist at Saarthi Sangha",
    socialHandle: "/find-psychologist/13",
    socialLink: "https://twitter.com/",
    avatar: "/mentors/manasi.jpg",
  };

export default function OccupationalStressBlogPage() {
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
            Occupational Stress and Mental Health: Understanding the Challenge and Finding a Way Forward
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6 flex flex-wrap gap-2">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Workplace Wellness
            </Badge>
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Mental Health
            </Badge>
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Stress Management
            </Badge>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>June 20, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>10 min read</span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/5] w-full rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/blogs/blog61.jpg"
              alt="Workplace stress"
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
            Occupational stress has been called a &quot;modern epidemic&quot; by both the United Nations and the World Health Organization, reflecting its overwhelming prevalence and impact across workplaces worldwide. While every profession has its unique challenges, the underlying principles of stress and mental health hold critical lessons for everyone in the working world whether you&apos;re in a corporate office, a factory, a hospital, or working from home.
          </motion.p>

          <motion.p variants={fadeIn}>
            In this post, we&apos;ll explore the dynamics of occupational stress, its effect on mental health, and—importantly—what each of us can do to foster resilience and hope in ourselves and our organizations.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            What Is Occupational Stress?
          </motion.h2>

          <motion.p variants={fadeIn}>
            Occupational stress arises from excessive pressures and demands at work. The Health and Safety Executive (HSE) describes it as &quot;the adverse reaction people have to excessive pressures or other types of demand placed on them.&quot; These pressures can come from various sources:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-slate-50 rounded-xl p-6 my-8 border border-slate-200"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold mt-0.5">1</span>
                <span><strong>Work Characteristics:</strong> Unpredictable workloads, tight deadlines, ambiguous roles.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold mt-0.5">2</span>
                <span><strong>Organizational Environment:</strong> Poor management, lack of participation in decisions, unclear communication.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold mt-0.5">3</span>
                <span><strong>Personal Factors:</strong> Individual coping styles, personality, and outside-of-work stressors.</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            When prolonged, occupational stress doesn&apos;t just lower productivity; it can fundamentally impact our mental and physical health.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog62.jpg"
              alt="Team meeting under stress"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Occupational Stress and Mental Health
          </motion.h2>

          <motion.p variants={fadeIn}>
            The World Health Organization defines mental health as &quot;a state of well-being in which every individual realizes his or her own potential, can cope with the normal stresses of life, can work productively and fruitfully, and is able to contribute to his or her commu&quot; Occupational stress is a major obstacle to achieving this state.
          </motion.p>

          <motion.p variants={fadeIn}>
            Chronic work-related stress can manifest as:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8"
          >
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <h3 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Psychological Symptoms
              </h3>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Anxiety and depression</li>
                <li>• Difficulty concentrating</li>
                <li>• Decision-making challenges</li>
                <li>• Irritability and mood swings</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Physical Symptoms
              </h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Headaches and migraines</li>
                <li>• Fatigue and sleep issues</li>
                <li>• Digestive problems</li>
                <li>• Weakened immune system</li>
              </ul>
            </div>
          </motion.div>

          <motion.p variants={fadeIn}>
            It&apos;s not just the nature of the work that matters; how we respond to stressors plays an equally pivotal role in our mental wellbeing.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            The Power of Resilience and Hope
          </motion.h2>

          <motion.p variants={fadeIn}>
            Research repeatedly shows that resilience and hope are key protective factors for mental health—even in the most stressful occupations.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8"
          >
            <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-8 w-8 text-amber-700" />
                <h3 className="text-xl font-bold text-amber-800">Resilience: Bouncing Back from Adversity</h3>
              </div>
              <p className="text-amber-800">
                Resilience is the ability to &quot;bounce back&quot; from setbacks and adapt positively to stress. Resilient individuals are open to change, see challenges as opportunities for growth, and maintain a sense of purpose. It&apos;s not about being unaffected by stress, but about managing and learning from it.
              </p>
            </div>
            
            <div className="bg-green-50 p-5 rounded-xl border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-8 w-8 text-green-700" />
                <h3 className="text-xl font-bold text-green-800">Hope: Staying Motivated and Forward-Focused</h3>
              </div>
              <p className="text-green-800">
                Hope goes beyond wishful thinking. Psychologist C.R. Snyder conceptualizes hope as both the motivation to pursue goals (agency) and the ability to find pathways to achieve them, especially in the face of obstacles. People high in hope are more likely to see alternative solutions and stay motivated despite setbacks.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/6] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog63.jpg"
              alt="Resilient professional"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Making Mental Health Better at Work: What Can We Do?
          </motion.h2>

          <motion.p variants={fadeIn}>
            Based on research and practical insights, here are actionable ways we can all help improve mental health in the workplace:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <h3 className="flex items-center gap-2 text-xl font-semibold text-blue-800 mb-4">
              <Users className="h-5 w-5" />
              Practical Strategies for Workplace Mental Health
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">1. Recognize Signs and Sources of Stress</h4>
                <p className="text-blue-800 text-sm">Awareness is the first step. Monitor changes in mood, sleep, irritability, or productivity. Encourage open dialogues about workplace pressures.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">2. Foster a Supportive Environment</h4>
                <p className="text-blue-800 text-sm">Leaders should prioritize clear communication, involve employees in decision-making, and create policies that support work-life balance.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">3. Build Resilience</h4>
                <p className="text-blue-800 text-sm">Encourage regular breaks, promote healthy routines (sleep, nutrition, exercise), and provide opportunities for skill development and stress management workshops.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">4. Cultivate Hope</h4>
                <p className="text-blue-800 text-sm">Set realistic goals, celebrate progress (not just outcomes), and normalize setbacks as part of growth.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">5. Provide Access to Mental Health Resources</h4>
                <p className="text-blue-800 text-sm">Offer confidential counseling, reduce stigma by sharing mental health success stories, and create safe spaces for asking for help.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-700 mb-2">6. Practice Self-Care</h4>
                <p className="text-blue-800 text-sm">Individuals should practice self-compassion, seek support when needed, and engage in activities that nurture well-being.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog64.jpg"
              alt="Workplace wellness activity"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Conclusion
          </motion.h2>

          <motion.p variants={fadeIn}>
            Occupational stress is an inescapable part of modern working life, but it need not erode our mental health. By understanding the factors that influence stress—both in ourselves and our workplaces—and by actively fostering resilience and hope, we can strengthen our capacity to thrive at work and beyond.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 my-8 text-white shadow-lg"
          >
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <ArrowRight className="h-5 w-5" />
              Call to Action
            </h3>
            <p>
              Let&apos;s commit to making mental health a collective priority, supporting not only ourselves but the entire community with empathy, proactivity, and courage. Start today by having one conversation about mental health in your workplace.
            </p>
          </motion.div>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}