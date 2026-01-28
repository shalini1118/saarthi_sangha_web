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
  RotateCw,
  User,
  Ear,
  HeartPulse,
  ChevronLeft,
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
  name: "Ms. Rupanshi Mishra",
  role: "Professional Psychologist at Saarthi Sangha",
  socialHandle: "/find-psychologist/14",
  socialLink: "https://twitter.com/",
  avatar: "/mentors/rupansi.jpg",
};

export default function InvisibleWeightPage() {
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
            The Invisible Weight of Repetition
          </motion.h1>
                <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Women&apos;s Mental Health
            </Badge>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>June 15, 2025</span>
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
              src="/blogs/blog31.jpg"
              alt="Exhausted housewife"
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
            One of the most common patterns in the lives of housewives is
            routine. Routine that is not the comforting kind, but a cycle that
            rarely offers space for self-expression, exploration, or change.
          </motion.p>

          <motion.p variants={fadeIn}>
            Day after day, they perform the same tasks with little to no
            recognition. There are no weekends, no promotions, no salary hikes,
            no performance reviews just an endless loop of duties tied to
            caregiving. Over time, this repetition can begin to feel
            suffocating, dulling one&apos;s sense of purpose and leaving behind
            a gnawing sense of emptiness.
          </motion.p>

          <motion.p variants={fadeIn}>
            This kind of monotonous lifestyle, when combined with emotional
            neglect, can become a breeding ground for stress, anxiety, and even
            depression.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <User className="text-blue-500" size={28} />
            The Loss of Self: When Roles Replace Identity
          </motion.h2>

          <motion.p variants={fadeIn}>
            Most housewives are referred to in relation to others:
            someone&apos;s wife, someone&apos;s mother, or daughter-in-law.
            While family bonds are beautiful, they often come at the cost of
            Self identity. Many women give up careers, hobbies, education, or
            passions to support their families, only to later find themselves
            feeling invisible or irrelevant or just there- with no fulfillment
            at the end of the day. Just plain exhaustion.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog32.jpg"
              alt="Woman looking lost"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeIn}>
            This loss of individual identity, and the desire of being seen as a
            person beyond their domestic role creates a deep sense of internal
            conflict. Who are they outside of the kitchen or the children&apos;s
            routines? What are their dreams? Their needs?
          </motion.p>

          <motion.p variants={fadeIn}>
            Without answers to these questions, many women begin to feel
            disconnected from themselves, which leads to low self-worth,
            emotional fatigue, and in some cases, chronic loneliness.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Ear className="text-blue-500" size={28} />
            Unheard and Unseen
          </motion.h2>

          <motion.p variants={fadeIn}>
            In countless households, housewives&apos; voices are not part of
            decisions either big or small. They are expected to adjust,
            sacrifice, and stay quiet. This lack of acknowledgment, when
            repeated over months and years, can feel like emotional erasure.
          </motion.p>

          <motion.p variants={fadeIn}>
            Even when they try to express dissatisfaction or emotional
            exhaustion, they&apos;re often met with comments like:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  &quot;What stress? You&apos;re at home all day.&quot;
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  &quot;You have everything- a house, family, food. What more do
                  you need?&quot;
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  &quot;Other women are managing too, why can&apos;t you?&quot;
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            This invalidating environment fosters feelings of shame,
            helplessness, and guilt, making women question their emotions and
            suppress them further.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <HeartPulse className="text-blue-500" size={28} />
            The Mental Health Impact
          </motion.h2>

          <motion.p variants={fadeIn}>
            Due to all these factors, many housewives experience symptoms of:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Depression:</strong> Feeling sad, hopeless, or
                  emotionally numb for extended periods.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Anxiety:</strong> Worrying excessively about the
                  household, children, or self-worth.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Loneliness:</strong> Despite being surrounded by
                  family, they may feel emotionally disconnected.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Irritability or Emotional Burnout:</strong> Small
                  triggers can feel overwhelming due to built-up stress.
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Unfortunately, mental health is still a taboo topic in many Indian
            homes, with many still believing that it is a western concept that
            glorifies weakness or just lack of spiritual faith.
          </motion.p>

          <motion.p variants={fadeIn}>
            When coming to mental health of the housewives? Seeking help is seen
            as unnecessary or too dramatic, which leaves many women to suffer
            silently.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/6] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog33.jpg"
              alt="Woman sitting alone"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <RotateCw className="text-blue-500" size={28} />
            Therapy: A Path to Rediscovery and Emotional Well-being
          </motion.h2>

          <motion.p variants={fadeIn}>
            Therapy offers a space where women can explore their emotions
            without judgment, without interruption, and without guilt. It
            becomes a room where they are no longer just someone&apos;s wife or
            mother, they are simply themselves. It can help by:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Rediscover Identity:</strong> Through guided
                  reflection, women can reconnect with their passions, dreams,
                  and sense of self.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Emotional Validation:</strong> Simply being heard
                  &mdash; truly heard &mdash; can be incredibly healing.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Build Coping Skills:</strong> Therapists can help
                  manage stress, regulate emotions, and find healthy boundaries.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Improve Relationships:</strong> As self-worth grows,
                  communication in family life often improves.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Reduce Guilt and Shame:</strong> Therapy helps
                  untangle the internalized belief that &quot;taking care of
                  yourself is selfish.&quot;
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Therapy is not just for the mentally ill. It is a form of self-care
            and emotional hygiene, especially for women whose emotional needs
            are constantly deprioritized.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            It&apos;s Time We Listened
          </motion.h2>

          <motion.p variants={fadeIn}>
            It&apos;s time we stop measuring a woman&apos;s worth by how
            spotless her house is or how many meals she prepares. Being a
            housewife is a full-time role, but it should not come at the cost of
            one&apos;s mental health or selfhood.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-xl font-medium">
              If you&apos;re a housewife feeling emotionally drained, remember:
            </p>
            <p className="text-2xl font-bold text-blue-600 mt-4">
              You matter. Your feelings are valid. You deserve to be heard.
            </p>
          </motion.div>

          <motion.p variants={fadeIn}>
            Taking care of yourself is not an act of rebellion, it&apos;s an act
            of survival, and more importantly, self-love.
          </motion.p>

          <motion.p variants={fadeIn} className="text-xl font-medium">
            And therapy? It might just be the first step in helping you breathe,
            feel seen, and find your way back to yourself.
          </motion.p>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}
