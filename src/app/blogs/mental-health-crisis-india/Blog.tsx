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
  AlertTriangle,
  Users,
  TrendingUp,
  Heart,
  Shield,
  ChevronLeft,
  Activity,
} from "lucide-react";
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

export default function MentalHealthWakeUpCall() {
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
      <main className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto  py-6">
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
            Mental Health in Today&apos;s Population: An Urgent Wake-Up Call
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Mental Health Awareness
            </Badge>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span> August 07, 2025</span>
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
              src="/blogs/blog51.jpg"
              alt="Person looking at sunrise representing mental health awareness"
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
            Mental health, once spoken of in hushed tones, is now recognized as a
            cornerstone of overall well-being. The World Health Organization (WHO,
            2018) defines mental health not just as the absence of illness, but as a
            state in which individuals realise their potential, handle the normal
            stresses of life, work productively, and contribute to their community.
            Yet, in today&apos;s fast-paced, hyperconnected world, sustaining good mental
            health has become a serious challenge.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            The Current Mental Health Landscape
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Globally, <em>1 in 8 people</em> live with a mental disorder (WHO, 2022). The
            spectrum ranges from anxiety and depression to emotional burnout and
            trauma-related disorders. These concerns affect everyone — from
            teenagers overwhelmed by academic and social pressures to adults
            navigating financial insecurities, job instability, and personal
            conflicts.
          </motion.p>

          <motion.p variants={fadeIn}>
            In India, the National Mental Health Survey (2016) revealed that nearly
            <strong> 14% of the population</strong> requires active mental health care. Despite
            this, a lack of awareness, persistent stigma, and limited accessibility
            to services keep many from seeking the help they need.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog52.jpg"
              alt="Statistics about mental health"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <AlertTriangle className="text-blue-500" size={28} />
            Why Therapy Is More Essential Than Ever
          </motion.h2>

          <motion.div variants={fadeIn} className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">1. Unmanageable Stress and Overloaded Lifestyles</h3>
              <p>
                Urban living, relentless competition, long working hours, and isolation
                have made chronic stress the new normal — often leading to anxiety,
                sleep issues, and burnout.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">2. Shrinking Social Support</h3>
              <p>
                With the decline of joint family systems and close-knit communities,
                many find themselves emotionally unsupported during crises.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">3. Escalating Depression and Suicide Rates</h3>
              <p>
                Depression is now the <strong>leading cause of disability</strong> worldwide, and
                suicide continues to be a top cause of death among young adults (WHO,
                2021).
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">4. Unhealed Childhood Trauma</h3>
              <p>
                Adverse childhood experiences (ACEs) — such as neglect, abuse, or loss
                — silently shape adult behavior, emotional responses, and even
                physical health.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">5. Preventive, Not Just Curative, Mental Health</h3>
              <p>
                Therapy isn&apos;t only for those in crisis. It&apos;s a proactive step toward
                <strong> emotional intelligence</strong>, <strong>self-awareness</strong>, and <strong>personal growth</strong>.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog53.jpg"
              alt="Therapist talking with client"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Heart className="text-blue-500" size={28} />
            Keys to Strong Mental Health
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Maintaining good mental health is a multi-dimensional process. It
            involves:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <Users className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Nurturing Positive Relationships:</strong> Emotional bonds provide stability and a sense of belonging.</span>
              </li>
              <li className="flex items-start gap-3">
                <Activity className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Living a Balanced Lifestyle:</strong> Sleep, nutrition, exercise, and time in nature contribute to mood regulation.</span>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Expressing Emotions Safely:</strong> Bottled-up feelings often lead to breakdowns. Safe expression is healing.</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Finding Purpose:</strong> Work, hobbies, or causes aligned with your values bring meaning to life.</span>
              </li>
              <li className="flex items-start gap-3">
                <Heart className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Practicing Mindfulness & Coping Skills:</strong> Techniques like deep breathing, journaling, and meditation boost resilience.</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Accessing Professional Support:</strong> Therapy offers evidence-based tools to break unhelpful patterns and manage distress.</span>
              </li>
              <li className="flex items-start gap-3">
                <Shield className="text-blue-500 mt-1 flex-shrink-0" size={18} />
                <span><strong>Limiting Negative Influences:</strong> Reducing exposure to toxic environments, online negativity, and digital overload helps preserve peace of mind.</span>
              </li>
            </ul>
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Shield className="text-blue-500" size={28} />
            Therapy: Your Safe Space to Heal and Grow
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Modern therapy goes far beyond diagnosis and treatment. It&apos;s a space for
            self-discovery, clarity, and healing. A trained therapist offers:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>A confidential and non-judgmental environment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Strategies to manage emotions, thoughts, and behaviors</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Support in dealing with trauma, anxiety, depression, or obsessive thinking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Help in navigating relationships, parenting, identity, or professional decisions</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Therapy empowers you to regain control, develop healthier perspectives,
            and lead a more intentional life.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog54.jpg"
              alt="Therapy session in progress"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Conclusion: Time to Prioritise What Matters
          </motion.h2>

          <motion.p variants={fadeIn} className="mb-6">
            Good mental health is not a luxury — it&apos;s a <strong>foundation</strong> for living
            well, working productively, and relating meaningfully. Whether you&apos;re
            navigating a crisis or simply seeking clarity and growth, <strong>therapy is a
            powerful ally</strong>. As the global mental health burden rises, it&apos;s time we
            normalize therapy, prioritize well-being, and build a society that
            supports mental health at every level.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-2xl font-bold text-blue-600">
              Your mind matters. Your story matters. Healing is not just possible
              — it&apos;s within reach.
            </p>
          </motion.div>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}